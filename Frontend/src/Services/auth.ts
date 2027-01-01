import axios from "axios";
import { apiClient } from "../lib/api";
import { supabase } from "../lib/supabase";

export interface VerifiedAuthUser {
    id: string;
    email: string;
    emailConfirmedAt: string | null;
    fullName: string | null;
}

export interface UserProfile {
    SID: string;
    id: string;
    full_name: string | null;
    email: string;
    department: string | null;
    user_type: string | null;
    created_at: string | null;
    academic_year: string | number | null;
    group: string | null;
    hosteler?: boolean | null;
    program?: string | null;
    profile_url?: string | null;
    google_profile_url?: string | null;
}

export interface UserRole {
    sid: string;
    role: string;
    community_id: string | null;
}

export interface ProfileOnboardingInfo {
    draft: {
        id: string;
        sid: string | null;
        email: string;
        full_name: string | null;
        department: string | null;
        academic_year: string | null;
        program: string | null;
        google_profile_url: string | null;
    };
    missingRequiredFields: string[];
    deferredNotes: string[];
    canAutoCreateProfile: false;
}

export type AuthVerifyResponse =
    | {
        success: true;
        authorized: true;
        code: "AUTHENTICATED";
        user: VerifiedAuthUser;
        isFirstTimeUser: false;
        profile: UserProfile;
        roles: UserRole[];
    }
    | {
        success: true;
        authorized: true;
        code: "PROFILE_REQUIRED";
        user: VerifiedAuthUser;
        isFirstTimeUser: true;
        profile: null;
        roles: [];
        profileOnboarding: ProfileOnboardingInfo;
    };

export interface AuthErrorResponse {
    success: false;
    code?: string;
    message?: string;
}

export interface ParsedAuthError {
    code: string;
    message: string;
    status?: number;
}

export const signInWithGoogle = async () => {
    const { data, error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
            redirectTo: `${window.location.origin}/auth/callback`,
        },
    });

    if (error) {
        throw new Error(error.message);
    }

    return data;
};

export const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
        throw new Error(error.message);
    }
};

export const verifyAuthWithBackend = async (
    accessToken: string
): Promise<AuthVerifyResponse> => {
    const response = await apiClient.get<AuthVerifyResponse>("/api/auth/verify", {
        headers: {
            Authorization: `Bearer ${accessToken}`,
        },
    }
    );

    return response.data;
};

export const registerProfileWithBackend = async (
    accessToken: string
): Promise<Extract<AuthVerifyResponse, { code: "AUTHENTICATED" }>> => {
    const response = await apiClient.post<
        Extract<AuthVerifyResponse, { code: "AUTHENTICATED" }>
    >(
        "/api/auth/register",
        {},
        {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        }
    );

    return response.data;
};

export const parseAuthVerifyError = (error: unknown): ParsedAuthError => {
    if (axios.isAxiosError<AuthErrorResponse>(error)) {
        const status = error.response?.status;
        const code = error.response?.data?.code;
        const serverMessage = error.response?.data?.message;

        if (serverMessage) {
            return {
                code: code ?? "BACKEND_ERROR",
                message: serverMessage,
                status,
            };
        }

        if (!error.response) {
            return {
                code: "BACKEND_UNREACHABLE",
                message:
                    "Could not reach the Campus Community backend API. Verify that the server is running and VITE_API_BASE_URL is configured.",
            };
        }

        return {
            code: code ?? "BACKEND_ERROR",
            message: `Authentication verification failed with status ${status ?? "unknown"}.`,
            status,
        };
    }

    if (error instanceof Error) {
        return {
            code: "CLIENT_ERROR",
            message: error.message,
        };
    }

    return {
        code: "UNKNOWN_ERROR",
        message: "An unexpected error occurred during authentication verification.",
    };
};
