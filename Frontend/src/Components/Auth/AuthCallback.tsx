import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/useAuth";
import {
    parseAuthVerifyError,
    signOut,
    verifyAuthWithBackend,
    type AuthVerifyResponse,
    type ParsedAuthError,
} from "../../Services/auth";

type CallbackState =
    | { status: "loading" }
    | { status: "authorized"; data: Extract<AuthVerifyResponse, { code: "AUTHENTICATED" }> }
    | { status: "profile_required"; data: Extract<AuthVerifyResponse, { code: "PROFILE_REQUIRED" }> }
    | { status: "error"; error: ParsedAuthError };

const REJECTION_CODES_TO_SIGN_OUT = new Set([
    "INVALID_EMAIL_DOMAIN",
    "EMAIL_NOT_VERIFIED",
    "EMAIL_MISSING",
]);

const readOAuthRedirectError = (): ParsedAuthError | null => {
    const searchParams = new URLSearchParams(window.location.search);
    const hashString = window.location.hash.startsWith("#")
        ? window.location.hash.slice(1)
        : window.location.hash;
    const hashParams = new URLSearchParams(hashString);

    const errorCode = searchParams.get("error") ?? hashParams.get("error");
    const errorDescription =
        searchParams.get("error_description") ??
        hashParams.get("error_description");

    if (!errorCode && !errorDescription) {
        return null;
    }

    return {
        code: errorCode ?? "OAUTH_REDIRECT_ERROR",
        message:
            errorDescription ??
            "Google authentication could not be completed. Please try again.",
    };
};

const AuthCallback = () => {
    const navigate = useNavigate();
    const { session, loading } = useAuth();
    const hasCompletedRef = useRef(false);
    const [state, setState] = useState<CallbackState>(() => {
        const redirectError = readOAuthRedirectError();
        if (redirectError) {
            return { status: "error", error: redirectError };
        }
        return { status: "loading" };
    });
    const [signingOut, setSigningOut] = useState(false);

    useEffect(() => {
        if (state.status !== "loading" || hasCompletedRef.current || loading) {
            return;
        }

        const accessToken = session?.access_token;
        if (!accessToken) {
            const timer = window.setTimeout(() => {
                if (hasCompletedRef.current) {
                    return;
                }
                hasCompletedRef.current = true;
                setState({
                    status: "error",
                    error: {
                        code: "NO_SESSION",
                        message:
                            "No authenticated Supabase session was found. Please sign in again with your @pec.edu.in Google account.",
                    },
                });
            }, 0);

            return () => window.clearTimeout(timer);
        }

        let isCancelled = false;

        const verify = async () => {
            try {
                const result = await verifyAuthWithBackend(accessToken);
                if (isCancelled) {
                    return;
                }

                hasCompletedRef.current = true;
                if (result.code === "PROFILE_REQUIRED") {
                    setState({ status: "profile_required", data: result });
                } else {
                    setState({ status: "authorized", data: result });
                }
            } catch (error) {
                if (isCancelled) {
                    return;
                }

                hasCompletedRef.current = true;
                const parsed = parseAuthVerifyError(error);
                setState({ status: "error", error: parsed });

                if (REJECTION_CODES_TO_SIGN_OUT.has(parsed.code)) {
                    try {
                        await signOut();
                    } catch {
                        // Preserve the rejection message even if local sign-out fails.
                    }
                }
            }
        };

        void verify();

        return () => {
            isCancelled = true;
        };
    }, [loading, session, state.status]);

    const handleReturnToSignIn = async () => {
        setSigningOut(true);
        try {
            if (session) {
                await signOut();
            }
        } catch {
            // Still navigate back to sign-in.
        } finally {
            setSigningOut(false);
            navigate("/", { replace: true });
        }
    };

    if (state.status === "loading") {
        return (
            <div>
                <h2>
                    {loading
                        ? "Completing authentication..."
                        : "Verifying your college account..."}
                </h2>
            </div>
        );
    }

    if (state.status === "error") {
        return (
            <div role="alert">
                <h2>Authentication failed</h2>
                <p>{state.error.message}</p>
                <p>Error code: {state.error.code}</p>
                <button onClick={handleReturnToSignIn} disabled={signingOut}>
                    {signingOut ? "Signing out..." : "Back to Sign In"}
                </button>
            </div>
        );
    }

    if (state.status === "profile_required") {
        return (
            <div>
                <h2>College account verified — profile required</h2>
                <p>Signed in as: {state.data.user.email}</p>
                <p>
                    No matching record was found in <code>Profiles</code>. Profile
                    creation requires additional institutional details before it can
                    be saved.
                </p>
                <p>
                    Missing fields:{" "}
                    {state.data.profileOnboarding.missingRequiredFields.join(", ")}
                </p>
                <ul>
                    {state.data.profileOnboarding.deferredNotes.map((note) => (
                        <li key={note}>{note}</li>
                    ))}
                </ul>
                <button onClick={handleReturnToSignIn} disabled={signingOut}>
                    {signingOut ? "Signing out..." : "Sign out"}
                </button>
            </div>
        );
    }

    return (
        <div>
            <h2>Authentication verified</h2>
            <p>Signed in as: {state.data.user.email}</p>
            <p>SID: {state.data.profile.SID}</p>
            <p>
                Assigned roles:{" "}
                {state.data.roles.length > 0
                    ? state.data.roles.map((r) => r.role).join(", ")
                    : "None"}
            </p>
            <button onClick={handleReturnToSignIn} disabled={signingOut}>
                {signingOut ? "Signing out..." : "Sign out"}
            </button>
        </div>
    );
};

export default AuthCallback;
