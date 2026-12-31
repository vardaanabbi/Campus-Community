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
    | { status: "authorized"; data: Extract<AuthVerifyResponse, { code: "AUTHENTICATED" }> } // using extract we can extract particvular type of so many defined using union while configuring for typescript with some identical property for that type  
    | { status: "profile_required"; data: Extract<AuthVerifyResponse, { code: "PROFILE_REQUIRED" }> }
    | { status: "error"; error: ParsedAuthError };

const REJECTION_CODES_TO_SIGN_OUT = new Set([
    "INVALID_EMAIL_DOMAIN",
    "EMAIL_NOT_VERIFIED",
    "EMAIL_MISSING",
]);

const readOAuthRedirectError = (): ParsedAuthError | null => {  // for retreving error params from the OAuth redirect URL  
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
        }   // if the state is not loading or the ref has been completed or the session is loading then return  

        const accessToken = session?.access_token;
        if (!accessToken) {
            const timer = window.setTimeout(() => {
                if (hasCompletedRef.current) { //  if the verification process auth has been completed then return  
                    return;
                }
                hasCompletedRef.current = true;  // process completed but no session found 
                setState({
                    status: "error",
                    error: {
                        code: "NO_SESSION",
                        message:
                            "No authenticated Supabase session was found. Please sign in again with your @pec.edu.in Google account.",
                    },
                });
            }, 0);

            return () => window.clearTimeout(timer);   // cleanup 
        }

        let isCancelled = false;

        const verify = async () => {
            try {
                const result = await verifyAuthWithBackend(accessToken);
                if (isCancelled) {  // useeffect completd or cancelled due to unmounting 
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

    // Shared page layout styling
    const pageClass =
        "min-h-screen w-full flex items-center justify-center bg-background px-4 py-10";

    const cardClass =
        "w-full max-w-md rounded-2xl border border-white/80 bg-card p-7 shadow-[0_8px_30px_rgba(40,50,40,0.06)] sm:p-9";

    const buttonClass =
        "w-full rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-all hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60";

    if (state.status === "loading") {
        return (
            <main className={pageClass}>
                <section className={cardClass}>
                    <div className="mb-7 flex justify-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary">
                            <div className="h-7 w-7 animate-spin rounded-full border-[3px] border-primary/20 border-t-primary" />
                        </div>
                    </div>

                    <div className="space-y-2 text-center">
                        <h1 className="text-xl font-semibold tracking-tight text-foreground">
                            {loading
                                ? "Completing authentication..."
                                : "Verifying your college account..."}
                        </h1>

                        <p className="text-sm leading-6 text-muted-foreground">
                            Please wait while we securely verify your account.
                            This should only take a moment.
                        </p>
                    </div>

                    <div className="mt-8 border-t border-border pt-5 text-center">
                        <p className="text-xs text-muted-foreground">
                            Campus Community
                        </p>
                    </div>
                </section>
            </main>
        );
    }

    if (state.status === "error") {
        return (
            <main className={pageClass}>
                <section className={cardClass} role="alert">
                    <div className="mb-6 flex justify-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                className="h-7 w-7"
                            >
                                <circle cx="12" cy="12" r="9" />
                                <path d="M12 8v5" />
                                <path d="M12 16.5h.01" />
                            </svg>
                        </div>
                    </div>

                    <div className="space-y-2 text-center">
                        <h1 className="text-xl font-semibold tracking-tight text-foreground">
                            Authentication failed
                        </h1>

                        <p className="text-sm leading-6 text-muted-foreground">
                            We couldn't complete your sign-in. Please try again.
                        </p>
                    </div>

                    <div className="mt-6 rounded-xl border border-red-100 bg-red-50/70 p-4">
                        <p className="text-sm leading-6 text-red-800">
                            {state.error.message}
                        </p>

                        <p className="mt-2 text-xs text-red-600/80">
                            Error code: {state.error.code}
                        </p>
                    </div>

                    <button
                        className={`${buttonClass} mt-6`}
                        onClick={handleReturnToSignIn}
                        disabled={signingOut}
                    >
                        {signingOut ? "Signing out..." : "Back to Sign In"}
                    </button>

                    <p className="mt-6 text-center text-xs text-muted-foreground">
                        Campus Community
                    </p>
                </section>
            </main>
        );
    }

    if (state.status === "profile_required") {
        return (
            <main className={pageClass}>
                <section className={cardClass}>
                    <div className="mb-6 flex justify-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-primary">
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                className="h-7 w-7"
                            >
                                <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z" />
                                <path d="M8.5 12l2.3 2.3 4.7-4.7" />
                            </svg>
                        </div>
                    </div>

                    <div className="space-y-2 text-center">
                        <h1 className="text-xl font-semibold tracking-tight text-foreground">
                            College account verified
                        </h1>

                        <p className="text-sm leading-6 text-muted-foreground">
                            Your account is verified. We just need some
                            additional information to set up your profile.
                        </p>
                    </div>

                    <div className="mt-6 rounded-xl bg-muted p-4">
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                            Signed in as
                        </p>
                        <p className="mt-1 break-all text-sm font-medium text-foreground">
                            {state.data.user.email}
                        </p>
                    </div>

                    <div className="mt-4 space-y-3">
                        <p className="text-sm font-semibold text-foreground">
                            Missing information
                        </p>

                        <div className="flex flex-wrap gap-2">
                            {state.data.profileOnboarding.missingRequiredFields.map(
                                (field) => (
                                    <span
                                        key={field}
                                        className="rounded-lg bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground"
                                    >
                                        {field}
                                    </span>
                                )
                            )}
                        </div>
                    </div>

                    {state.data.profileOnboarding.deferredNotes.length > 0 && (
                        <div className="mt-5 space-y-2">
                            {state.data.profileOnboarding.deferredNotes.map(
                                (note) => (
                                    <p
                                        key={note}
                                        className="text-xs leading-5 text-muted-foreground"
                                    >
                                        {note}
                                    </p>
                                )
                            )}
                        </div>
                    )}

                    <button
                        className={`${buttonClass} mt-7`}
                        onClick={handleReturnToSignIn}
                        disabled={signingOut}
                    >
                        {signingOut ? "Signing out..." : "Sign out"}
                    </button>
                </section>
            </main>
        );
    }

    return (
        <main className={pageClass}>
            <section className={cardClass}>
                <div className="mb-6 flex justify-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-primary">
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            className="h-7 w-7"
                        >
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                    </div>
                </div>

                <div className="space-y-2 text-center">
                    <h1 className="text-xl font-semibold tracking-tight text-foreground">
                        Authentication verified
                    </h1>

                    <p className="text-sm leading-6 text-muted-foreground">
                        You're successfully signed in to Campus Community.
                    </p>
                </div>

                <div className="mt-7 space-y-4 rounded-xl bg-muted p-4">
                    <div>
                        <p className="text-xs font-medium text-muted-foreground">
                            College email
                        </p>
                        <p className="mt-1 break-all text-sm font-medium text-foreground">
                            {state.data.user.email}
                        </p>
                    </div>

                    <div className="border-t border-border pt-3">
                        <p className="text-xs font-medium text-muted-foreground">
                            Student ID
                        </p>
                        <p className="mt-1 text-sm font-medium text-foreground">
                            {state.data.profile.SID}
                        </p>
                    </div>

                    <div className="border-t border-border pt-3">
                        <p className="text-xs font-medium text-muted-foreground">
                            Assigned roles
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                            {state.data.roles.length > 0 ? (
                                state.data.roles.map((role) => (
                                    <span
                                        key={role.role}
                                        className="rounded-lg bg-secondary px-3 py-1.5 text-xs font-medium capitalize text-secondary-foreground"
                                    >
                                        {role.role}
                                    </span>
                                ))
                            ) : (
                                <span className="text-sm text-muted-foreground">
                                    None
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                <button
                    className={`${buttonClass} mt-6`}
                    onClick={handleReturnToSignIn}
                    disabled={signingOut}
                >
                    {signingOut ? "Signing out..." : "Sign out"}
                </button>
            </section>
        </main>
    );
};

export default AuthCallback;
