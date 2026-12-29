import { createContext, useContext } from "react";
import type { Session, User } from "@supabase/supabase-js";

export interface AuthContextValue {
    user: User | null;
    session: Session | null;
    loading: boolean;
    isAuthenticated: boolean;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const useAuth = (): AuthContextValue => {
    const context = useContext(AuthContext);      // hook to access the context value
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider.");
    }

    return context;
};
