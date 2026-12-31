import { createSupabaseUserClient } from "../Supabase/config.js";

export const uploadProfilePhotoService = async (
    accessToken: string,
    userId: string,
    file: Express.Multer.File
) => {

    const userSupabase = createSupabaseUserClient(accessToken);

    const filePath = `${userId}/profile-photo`; // in bucket of supabase 

    const { data, error } = await userSupabase
        .storage
        .from("profile_photo")
        .upload(filePath, file.buffer, {  // uload file buffer which is image 
            contentType: file.mimetype,
            upsert: true  // means create if it doesnt exist and update if it aleady exists 
        });

    if (error) {
        throw error;
    }

    return data.path;
};
