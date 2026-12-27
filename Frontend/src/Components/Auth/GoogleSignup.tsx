import { useState } from "react";
import { signInWithGoogle } from "../../Services/auth.ts";

const GoogleSignup = () => {
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGoogleSignup = async () => {
        setError(null);
        setSubmitting(true);

        try {
            await signInWithGoogle();
        } catch (err) {
            const message =
                err instanceof Error
                    ? err.message
                    : "Unable to start Google sign-in.";
            setError(message);
            setSubmitting(false);
        }
    };

    return (
        <div>
            <button onClick={handleGoogleSignup} disabled={submitting}>
                <img src="/google.svg" alt="Google" />
                {submitting ? "Redirecting to Google..." : "Continue with Google"}
            </button>
            {error && <p role="alert">{error}</p>}
        </div>
    );
};

export default GoogleSignup;
