import type { Response } from "express";
import type { AuthenticatedRequest } from "../Middlewares/authMiddleware.js"
import { createSupabaseUserClient } from "../Supabase/config.js";
import { uploadProfilePhotoService } from "../Services/profile_photoService.js";

export const uploadProfilePhoto = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
        const userId = req.authUser?.id;
        const accessToken = req.accessToken;
        const file = req.file;

        if (!userId || !accessToken) {
            res.status(401).json({
                success: false, message: "Auth reqd"
            })

            return;
        }

        if (!file) {
            res.status(400).json({
                success: false, message: "Profile photo reqd"
            })
            return;
        }

        const filePath = await uploadProfilePhotoService(accessToken, userId, file);

        const userSupabase = createSupabaseUserClient(accessToken);

        const { error } = await userSupabase
            .from("profiles")
            .update({ profile_url: filePath })
            .eq("id", userId)

        if (error) {
            res.status(500).json({
                success: false, message: "photo uploaded but oculd not update url in db"
            })
            return;
        }

        res.status(200).json({
            success: true, message: "profile photo updated", profile_url: filePath
        })

    } catch (error) {
        console.error("Error Uploading Profile Photo ")

        res.status(500).json({ success: false, message: "Internal Server Error" })
    }
}