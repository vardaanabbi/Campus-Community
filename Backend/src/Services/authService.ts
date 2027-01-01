import type { User } from "@supabase/supabase-js";
import { createSupabaseUserClient } from "../Supabase/config.js";

export const ALLOWED_COLLEGE_DOMAIN = "pec.edu.in";

export type AllowedRole = "cr" | "club_head" | "club_member";

export interface ProfileRecord {
    SID: string;
    id: string;
    full_name: string | null;
    email: string;
    department: string | null;
    user_type: string | null;
    created_at: string | null;
    academic_year: string | number | null;
    group: string | null;
    hosteler: boolean | null;
    program: string | null;
    profile_url: string | null;
    google_profile_url: string | null;
}


export interface ExtractedInfo {
    sid: string | null;
    academic_year: string | null;
    department: string | null;
    program: string | null;
    google_profile_url: string | null;
}

export interface RoleRecord {
    sid: string;
    role: AllowedRole | string;
    community_id: string | null;
}

export type CollegeEmailValidationResult =
    {
        ok: true;
        email: string;
    }
    | {
        ok: false;
        status: 403;
        code: "EMAIL_MISSING" | "EMAIL_NOT_VERIFIED" | "INVALID_EMAIL_DOMAIN";
        message: string;
    };

export interface FirstTimeProfilePreparation {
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

export type ProfileLookupResult =
    | {
        isFirstTimeUser: true;
        profile: null;
        roles: [];
    }
    | {
        isFirstTimeUser: false;
        profile: ProfileRecord;
        roles: RoleRecord[];
    };

// created a class for customized errors and also inherits error class

export type AuthServiceErrorCode =
    | "PROFILE_LOOKUP_FAILED"
    | "ROLES_LOOKUP_FAILED"
    | "MISSING_SID"
    | "DUPLICATE_SID"
    | "PROFILE_ALREADY_EXISTS"
    | "PROFILE_CREATION_FAILED";

export class AuthServiceError extends Error {
    public readonly code: AuthServiceErrorCode;
    public readonly status: number;

    constructor(
        code: AuthServiceErrorCode,
        message: string,
        status = 500
    ) {
        super(message);
        this.name = "AuthServiceError";
        this.code = code;
        this.status = status;
    }
}

// defined class and interfaces and exported them too , now writing a function that extract display name from user metadata

export const extractDisplayName = (user: User): string | null => {
    const metadata = user.user_metadata;
    if (!metadata || typeof metadata !== "object") {
        return null;
    }

    let fullName = metadata["full_name"];
    if (typeof fullName === "string" && fullName.trim().length > 0) {
        const [sid, ...namePart] = fullName.trim().split(/\s+/);
        fullName = namePart.join(" ");
        return fullName;
    }


    const name = metadata["name"];
    if (typeof name === "string" && name.trim().length > 0) {
        return name.trim();
    }

    return null;
};

export const extractSID = (user: User): string | null => {
    const metadata = user.user_metadata;
    if (!metadata || typeof metadata !== "object") {
        return null;
    }

    const fullName = metadata["full_name"];
    if (typeof fullName === "string" && fullName.trim().length > 0) {
        const firstToken = fullName.trim().split(/\s+/)[0] ?? "";
        const numericSid = firstToken.replace(/^[a-z]{2}/i, "");
        return /^\d+$/.test(numericSid) ? numericSid : null;
    }

    return null;
}

export const extractProfileUrl = (user: User): string | null => {
    const metadata = user.user_metadata;
    if (!metadata || typeof metadata !== "object") {
        return null;
    }

    const profileUrl = metadata["avatar_url"];
    if (typeof profileUrl === "string" && profileUrl.trim().length > 0) {
        return profileUrl.trim();
    }

    return null;
}

export const getExtractedInfo = (user: User): ExtractedInfo => {
    const rawEmail = user.email;
    const localPart = rawEmail?.split("@")[0];
    const codeSegment = localPart?.split(".")[1];

    const department =
        codeSegment && codeSegment.length > 4 ? codeSegment.slice(4) : null;
    let program =
        codeSegment && codeSegment.length >= 2 ? codeSegment.slice(0, 2) : null;
    if (program == "bt") {
        program = "b-tech"
    }

    else if (program === "mt") {
        program = "m-tech"
    }

    else {
        program = "phd"
    }

    const yearDigits =
        codeSegment && codeSegment.length >= 4 ? codeSegment.slice(2, 4) : null;
    const academic_year = yearDigits ? "20" + yearDigits : null;
    const sid = extractSID(user);
    const google_profile_url = extractProfileUrl(user);

    return {
        sid,
        academic_year,
        department,
        program,
        google_profile_url,
    };
};

export const validateCollegeEmail = (user: User): CollegeEmailValidationResult => {
    const rawEmail = user.email;
    if (typeof rawEmail !== "string" || rawEmail.trim().length === 0) {
        return {
            ok: false,
            status: 403,
            code: "EMAIL_MISSING",
            message: "No email address is associated with this account.",
        };
    }

    // Supabase Auth sets email_confirmed_at only after the email is verified.
    const metadataEmailVerified =
        user.user_metadata && typeof user.user_metadata === "object"
            ? user.user_metadata["email_verified"]
            : undefined;

    if (!user.email_confirmed_at || metadataEmailVerified === false) {
        return {
            ok: false,
            status: 403,
            code: "EMAIL_NOT_VERIFIED",
            message: "Your email address must be verified before accessing Campus Community.",
        };

        console.log(user.user_metadata)
    }

    const normalizedEmail = rawEmail.trim().toLowerCase();
    const parts = normalizedEmail.split("@");
    const localPart = parts[0];
    const domainPart = parts[1];

    if (
        parts.length !== 2 ||
        !localPart ||
        !domainPart ||
        domainPart !== ALLOWED_COLLEGE_DOMAIN
    ) {
        return {
            ok: false,
            status: 403,
            code: "INVALID_EMAIL_DOMAIN",
            message: `Only verified @${ALLOWED_COLLEGE_DOMAIN} email addresses are allowed.`,
        };
    }

    return {
        ok: true,
        email: normalizedEmail,
    };
};

export const getProfileAndRoles = async (
    accessToken: string,
    authUserId: string
): Promise<ProfileLookupResult> => {
    // User-scoped client ensures existing Supabase RLS policies are enforced.
    const userClient = createSupabaseUserClient(accessToken);

    const { data: profile, error: profileError } = await userClient
        .from("Profiles")
        .select("SID, id, full_name, email, department, user_type, created_at, academic_year, group , hosteler , program , profile_url , google_profile_url")
        .eq("id", authUserId)
        .maybeSingle<ProfileRecord>();

    if (profileError) {  // error agar koi clumn exist nhi krta ya fir rls policy fail ho jati hai 

        throw new AuthServiceError(
            "PROFILE_LOOKUP_FAILED",
            "Unable to look up the user profile. Check database configuration and RLS policies."
        );
    }

    if (!profile) {
        return {
            isFirstTimeUser: true,
            profile: null,
            roles: [],
        };
    }

    const { data: roles, error: rolesError } = await userClient
        .from("Roles")
        .select("sid, role, community_id")
        .eq("sid", profile.SID)
        .returns<RoleRecord[]>();

    if (rolesError) {
        throw new AuthServiceError(
            "ROLES_LOOKUP_FAILED",
            "Unable to retrieve assigned roles. Check database configuration and RLS policies."
        );
    }

    return {
        isFirstTimeUser: false,
        profile,
        roles: roles ?? [],
    };
};

export const prepareFirstTimeProfileDraft = (
    user: User,
    verifiedEmail: string,
    extractedInfo: ExtractedInfo
): FirstTimeProfilePreparation => {
    const fullName = extractDisplayName(user);
    const missingRequiredFields: string[] = [
        "user_type",
        "group",
        "hosteler",
        "profile_url",
    ];

    if (!extractedInfo.sid) {
        missingRequiredFields.unshift("SID");
    }

    if (!fullName) {
        missingRequiredFields.unshift("full_name");
    }

    return {
        draft: {
            id: user.id,
            sid: extractedInfo.sid,
            academic_year: extractedInfo.academic_year,
            department: extractedInfo.department,
            program: extractedInfo.program,
            email: verifiedEmail,
            full_name: fullName,
            google_profile_url: extractedInfo.google_profile_url
        },
        missingRequiredFields,
        deferredNotes: [
            "No profile row was created automatically because required institutional fields cannot be derived from Google OAuth.",
            "Faculty SID handling is currently deferred and must be defined before automated faculty onboarding.",
            "Roles cannot be self-assigned during signup; role assignment is an authorized administrative operation.",
        ],
        canAutoCreateProfile: false,
    };
};

export const registerStudentProfile = async (
    accessToken: string,
    authUser: User,
    verifiedEmail: string
): Promise<ProfileRecord> => {
    const trimmedSid = extractSID(authUser)?.trim() ?? "";
    if (!trimmedSid) {
        throw new AuthServiceError(
            "MISSING_SID",
            "Student ID (SID) could not be extracted from your Google account.",
            400
        );
    }

    // User-scoped client ensures Supabase RLS policies are enforced.
    const userClient = createSupabaseUserClient(accessToken);

    const { data: existingById, error: existingByIdError } = await userClient
        .from("Profiles")
        .select("SID")
        .eq("id", authUser.id)
        .maybeSingle<{ SID: string }>();

    if (existingByIdError) {
        throw new AuthServiceError(
            "PROFILE_LOOKUP_FAILED",
            "Unable to verify existing profile state. Check database configuration and RLS policies.",
            500
        );
    }

    if (existingById) {
        throw new AuthServiceError(
            "PROFILE_ALREADY_EXISTS",
            "A profile is already registered for this account.",
            409
        );
    }

    const { data: existingBySid, error: existingBySidError } = await userClient
        .from("Profiles")
        .select("SID")
        .eq("SID", trimmedSid)
        .maybeSingle<{ SID: string }>();

    if (existingBySidError) {
        throw new AuthServiceError(
            "PROFILE_LOOKUP_FAILED",
            "Unable to verify Student ID availability. Check database configuration and RLS policies.",
            500
        );
    }

    if (existingBySid) {
        throw new AuthServiceError(
            "DUPLICATE_SID",
            "This Student ID (SID) is already registered to another account.",
            409
        );
    }

    const extracted = getExtractedInfo(authUser);

    const insertPayload = {
        SID: trimmedSid,
        id: authUser.id,
        email: verifiedEmail,
        full_name: extractDisplayName(authUser),
        department: extracted.department,
        academic_year: extracted.academic_year,
        program: extracted.program,
        google_profile_url: extracted.google_profile_url,
        profile_url: null,
        user_type: "student",
        hosteler: false,
        group: null,
    };

    const { data: createdProfile, error: insertError } = await userClient
        .from("Profiles")
        .insert(insertPayload)
        .select(
            "SID, id, full_name, email, department, user_type, created_at, academic_year, group, hosteler, program, profile_url, google_profile_url"
        )
        .single<ProfileRecord>();

    if (insertError) {
        console.log(insertError);
        if (insertError.code === "23505") {
            const detail = `${insertError.message} ${insertError.details ?? ""}`.toLowerCase();
            if (detail.includes("(id)")) {
                throw new AuthServiceError(
                    "PROFILE_ALREADY_EXISTS",
                    "A profile is already registered for this account.",
                    409
                );
            }

            throw new AuthServiceError(
                "DUPLICATE_SID",
                "This Student ID (SID) is already registered to another account.",
                409
            );
        }
        console.log(insertError);
        throw new AuthServiceError(
            "PROFILE_CREATION_FAILED",
            "Unable to complete registration. Check database constraints and RLS insert policies.",
            500
        );
    }

    return createdProfile;
};
