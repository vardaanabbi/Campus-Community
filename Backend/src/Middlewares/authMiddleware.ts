import type { NextFunction, Request, Response } from "express";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../Supabase/config.js";
import { validateCollegeEmail } from "../Services/authService.js";

export interface AuthenticatedRequest extends Request {
    authUser?: User;
    accessToken?: string;
    verifiedEmail?: string;
}

const BEARER_HEADER_REGEX = /^Bearer\s+(\S+)$/i;

export const requireAuth = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            res.status(401).json({
                success: false,
                code: "MISSING_TOKEN",
                message: "Authorization Bearer token is required.",
            });
            return;
        }

        const match = BEARER_HEADER_REGEX.exec(authHeader.trim());
        const token = match?.[1];
        if (!token) {
            res.status(401).json({
                success: false,
                code: "MISSING_TOKEN",
                message: "Authorization header must use the Bearer token scheme.",
            });
            return;
        }

        const { data, error } = await supabase.auth.getUser(token);
        if (error || !data.user) {
            res.status(401).json({
                success: false,
                code: "INVALID_TOKEN",
                message: "Invalid or expired authentication token.",
            });
            return;
        }

        req.authUser = data.user;
        req.accessToken = token;
        next();
    } catch {
        res.status(500).json({
            success: false,
            code: "AUTH_VERIFICATION_ERROR",
            message: "Unable to verify authentication token.",
        });
    }
};

export const requireVerifiedCollegeEmail = (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
): void => {
    if (!req.authUser) {
        res.status(401).json({
            success: false,
            code: "MISSING_AUTH_USER",
            message: "Authentication is required before verifying email domain.",
        });
        return;
    }

    const validation = validateCollegeEmail(req.authUser);
    if (!validation.ok) {
        res.status(validation.status).json({
            success: false,
            code: validation.code,
            message: validation.message,
        });
        return;
    }

    req.verifiedEmail = validation.email;
    next();
};
