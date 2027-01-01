import type { Response } from "express";
import type { AuthenticatedRequest } from "../Middlewares/authMiddleware.js";
import {
    AuthServiceError,
    extractDisplayName,
    getExtractedInfo,
    getProfileAndRoles,
    prepareFirstTimeProfileDraft,
    registerStudentProfile,
} from "../Services/authService.js";

export const verifyAuth = async (
    req: AuthenticatedRequest,
    res: Response
): Promise<void> => {
    const authUser = req.authUser;
    const accessToken = req.accessToken;
    const verifiedEmail = req.verifiedEmail;

    if (!authUser || !accessToken || !verifiedEmail) {
        res.status(401).json({
            success: false,
            code: "UNAUTHENTICATED",
            message: "Authenticated user context is missing.",
        });
        return;
    }

    const verifiedUserPayload = {
        id: authUser.id,
        email: verifiedEmail,
        emailConfirmedAt: authUser.email_confirmed_at ?? null,
        fullName: extractDisplayName(authUser),
    };

    try {
        const lookup = await getProfileAndRoles(accessToken, authUser.id);

        if (lookup.isFirstTimeUser) {
            const profileOnboarding = prepareFirstTimeProfileDraft(
                authUser,
                verifiedEmail,
                getExtractedInfo(authUser)
            );

            res.status(200).json({
                success: true,
                authorized: true,
                code: "PROFILE_REQUIRED",
                user: verifiedUserPayload,
                isFirstTimeUser: true,
                profile: null,
                roles: [],
                profileOnboarding,
            });
            return;
        }

        res.status(200).json({
            success: true,
            authorized: true,
            code: "AUTHENTICATED",
            user: verifiedUserPayload,
            isFirstTimeUser: false,
            profile: lookup.profile,
            roles: lookup.roles,
        });
    } catch (error) {
        if (error instanceof AuthServiceError) {
            res.status(error.status).json({
                success: false,
                code: error.code,
                message: error.message,
            });
            return;
        }

        res.status(500).json({
            success: false,
            code: "AUTH_VERIFY_FAILED",
            message: "An unexpected error occurred while verifying your account.",
        });
    }
};

export const registerAuthProfile = async (
    req: AuthenticatedRequest,
    res: Response
): Promise<void> => {
    const authUser = req.authUser;
    const accessToken = req.accessToken;
    const verifiedEmail = req.verifiedEmail;

    if (!authUser || !accessToken || !verifiedEmail) {
        res.status(401).json({
            success: false,
            code: "UNAUTHENTICATED",
            message: "Authenticated user context is missing.",
        });
        return;
    }

    const body = req.body as { sid?: unknown } | undefined;

    try {
        const profile = await registerStudentProfile(
            accessToken,
            authUser,
            verifiedEmail,
            body?.sid
        );

        res.status(201).json({
            success: true,
            authorized: true,
            code: "AUTHENTICATED",
            user: {
                id: authUser.id,
                email: verifiedEmail,
                emailConfirmedAt: authUser.email_confirmed_at ?? null,
                fullName: extractDisplayName(authUser),
            },
            isFirstTimeUser: false,
            profile,
            roles: [],
        });
    } catch (error) {
        if (error instanceof AuthServiceError) {
            res.status(error.status).json({
                success: false,
                code: error.code,
                message: error.message,
            });
            return;
        }

        res.status(500).json({
            success: false,
            code: "REGISTRATION_FAILED",
            message: "An unexpected error occurred while completing registration.",
        });
    }
};
