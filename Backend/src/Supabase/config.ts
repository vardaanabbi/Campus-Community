import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL;
const supabasePublishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabasePublishableKey) {
    throw new Error(
        "Missing required environment variables: SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY"
    );
}

const serverAuthOptions = {
    auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
    },
};

export const supabase: SupabaseClient = createClient(
    supabaseUrl,
    supabasePublishableKey,
    serverAuthOptions
);

export const createSupabaseUserClient = (accessToken: string): SupabaseClient => {
    return createClient(supabaseUrl, supabasePublishableKey, {
        ...serverAuthOptions,
        global: {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        },
    });
};
