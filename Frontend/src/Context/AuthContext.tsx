import { useEffect, useMemo, useState, type ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";
import { AuthContext, type AuthContextValue } from "./useAuth";

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {  // context provider
    const [session, setSession] = useState<Session | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {  // mounting & unmounting in useffect 
        let isMounted = true;

        // onAuthStateChange emits INITIAL_SESSION after Supabase finishes restoring
        // any persisted session or processing an OAuth PKCE callback in the URL.
        const {
            data: { subscription },  // format in which this listener returns data
        } = supabase.auth.onAuthStateChange((_event, nextSession) => {
            if (!isMounted) {  // if cmoponent is not mounted then do nothing ( prevents memory leak )
                return;
            }
            setSession(nextSession);  // updates latest session received by supabase
            setLoading(false);
        });

        return () => {
            isMounted = false; // unmounting (memory leak prevention)
            subscription.unsubscribe(); // unsubscribe from the onAuthStateChange listener
            // matlab listener is removed , subscribe means listener attached 
        };
    }, []);

    const value = useMemo<AuthContextValue>(  // for avoiding unnecessary re-creation of this object 
        () => ({
            user: session?.user ?? null,
            session,
            loading,
            isAuthenticated: Boolean(session?.user),
        }),
        [session, loading]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
