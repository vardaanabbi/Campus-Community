import { createContext, useContext } from "react";
import type { Session, User } from "@supabase/supabase-js";

export interface AuthContextValue {
    user: User | null;        // user data
    session: Session | null;    // session data
    loading: boolean;           // checking loading state ( it's true initially and becomes false when session is loaded )
    isAuthenticated: boolean;   // checking authentication state ( it's true when user is logged in )
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const useAuth = (): AuthContextValue => {
    const context = useContext(AuthContext);      // hook to access the context value
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider.");
    }

    return context;
};
