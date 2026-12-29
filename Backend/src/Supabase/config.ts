import {
    createClient,
    type SupabaseClient,
    type SupabaseClientOptions,
} from "@supabase/supabase-js";
import ws from "ws";   // for real time connecion an updates without refreshing the page 

type RealtimeTransport = NonNullable<
    NonNullable<SupabaseClientOptions<"public">["realtime"]>["transport"]
>;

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
    realtime: {
        transport: ws as unknown as RealtimeTransport,
    },
};
// servr side client 

export const supabase: SupabaseClient = createClient(
    supabaseUrl,
    supabasePublishableKey,
    serverAuthOptions
);

// user side client (created seerately for maintaining row level security by checking access token )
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
