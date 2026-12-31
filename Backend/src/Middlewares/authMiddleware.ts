import type { NextFunction, Request, Response } from "express";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../Supabase/config.js";
import { validateCollegeEmail } from "../Services/authService.js";

// customized request interface to add custom properties
export interface AuthenticatedRequest extends Request {
    authUser?: User;
    accessToken?: string;
    verifiedEmail?: string;
}

const BEARER_HEADER_REGEX = /^Bearer\s+(\S+)$/i;

// middleware 1 => checks if token is valid
export const requireAuth = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        console.log("1. requireAuth middleware reached");
        const authHeader = req.headers.authorization;  // frontend se req ayu thriough verify with backend function 
        console.log("2. Authorization header present:", !!authHeader);
        if (!authHeader) {
            res.status(401).json({
                success: false,
                code: "MISSING_TOKEN",
                message: "Authorization Bearer token is required.",
            });
            return;
        }

        const match = BEARER_HEADER_REGEX.exec(authHeader.trim()); // executes regex and returns an array wiht matched item and token (index 0 and 1 respectively) extracts token from header
        const token = match?.[1]; // extracts token from array
        if (!token) {
            res.status(401).json({
                success: false,
                code: "MISSING_TOKEN",
                message: "Authorization header must use the Bearer token scheme.",
            });
            return;
        }

        const { data, error } = await supabase.auth.getUser(token); // checks if this ser has been issued a access token in auth.users table of supabase and is it valid ? 
        if (error || !data.user) { // if there is no such token is issued
            res.status(401).json({
                success: false,
                code: "INVALID_TOKEN",
                message: "Invalid or expired token.",
            });
            return;
        }

        req.authUser = data.user;  // metadata linked to tat access token it got during google auth  // req me user daal diya 
        req.accessToken = token;    // req me token daal diya 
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

    req.verifiedEmail = validation.email;   // if everything get right then we insert email into request 
    next();
};
