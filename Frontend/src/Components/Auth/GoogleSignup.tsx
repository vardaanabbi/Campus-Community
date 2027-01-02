import { useState } from "react";
import logo from "@/assets/logo.png";

import { signInWithGoogle } from "../../Services/auth.ts";

import { Button } from "@/Components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/Components/ui/card";
import { Field, FieldDescription, FieldGroup } from "@/Components/ui/field";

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
        <div className="flex min-h-screen items-center justify-center bg-muted/40 px-4 py-10">
            <Card className="w-full max-w-md shadow-lg">
                <CardHeader className="items-center space-y-4 text-center">
                    <div className="flex size-14 items-center justify-center rounded-2xl border border-[#515BCD]/20 bg-[#515BCD]/10">
                        <img
                            src={logo}
                            alt="Campus Community logo"
                            className="size-10 object-contain"
                        />
                    </div>

                    <div className="space-y-2">
                        <CardTitle className="text-2xl font-bold tracking-tight">
                            Campus Community
                        </CardTitle>

                        <CardDescription>
                            Your campus. Your community. Everything in one place.
                        </CardDescription>
                    </div>
                </CardHeader>

                <CardContent>
                    <FieldGroup>
                        <Field>
                            <Button
                                type="button"
                                variant="outline"
                                className="h-11 w-full gap-3"
                                onClick={handleGoogleSignup}
                                disabled={submitting}
                            >
                                {submitting ? (
                                    "Redirecting to Google..."
                                ) : (
                                    <>
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 48 48"
                                            className="size-5"
                                            aria-hidden="true"
                                        >
                                            <path
                                                fill="#EA4335"
                                                d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
                                            />
                                            <path
                                                fill="#4285F4"
                                                d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.48-4.72 7.18l7.4 5.74c4.32-3.98 7.36-9.84 7.36-17.39Z"
                                            />
                                            <path
                                                fill="#FBBC05"
                                                d="M10.54 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.89.93 7.57 2.56 10.78l7.98-6.19Z"
                                            />
                                            <path
                                                fill="#34A853"
                                                d="M24 48c6.48 0 11.94-2.13 15.92-5.79l-7.4-5.74c-2.05 1.38-4.67 2.19-8.52 2.19-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
                                            />
                                        </svg>

                                        Continue with Google
                                    </>
                                )}
                            </Button>
                        </Field>

                        {error && (
                            <p role="alert" className="text-center text-sm text-destructive">
                                {error}
                            </p>
                        )}

                        <FieldDescription className="text-center">
                            Access exclusively for verified{" "}
                            <span className="font-medium text-foreground">
                                @pec.edu.in
                            </span>{" "}
                            accounts.
                        </FieldDescription>
                    </FieldGroup>
                </CardContent>

                <div className="px-6 pb-6 text-center text-xs text-muted-foreground">
                    Built for the campus community.
                </div>
            </Card>
        </div>
    );
};

export default GoogleSignup;