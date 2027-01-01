import { useState } from "react";
import { useForm } from "react-hook-form";
import {
    AlertCircle,
    CheckCircle2,
    GraduationCap,
    IdCard,
    Loader2,
    LogOut,
    Mail,
} from "lucide-react";
import campusIllustration from "@/assets/campus-illustration.svg";
import UserAvatar from "@/Components/Common/UserAvatar";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import {
    parseAuthVerifyError,
    registerProfileWithBackend,
    type AuthVerifyResponse,
    type ParsedAuthError,
    type ProfileOnboardingInfo,
    type VerifiedAuthUser,
} from "@/Services/auth";

interface CompleteRegistrationProps {
    user: VerifiedAuthUser;
    draft: ProfileOnboardingInfo["draft"];
    accessToken: string;
    onSuccess: (
        result: Extract<AuthVerifyResponse, { code: "AUTHENTICATED" }>
    ) => void;
    onSignOut: () => void;
    signingOut: boolean;
}

interface RegistrationFormValues {
    sid: string;
}

const CompleteRegistration = ({
    user,
    draft,
    accessToken,
    onSuccess,
    onSignOut,
    signingOut,
}: CompleteRegistrationProps) => {
    const [submitError, setSubmitError] = useState<ParsedAuthError | null>(null);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<RegistrationFormValues>({
        defaultValues: { sid: "" },
    });

    const displayName = draft.full_name ?? user.fullName ?? "PEC Student";
    const profilePictureUrl = draft.google_profile_url ?? undefined;
    const extractedTags = [
        draft.program?.toUpperCase(),
        draft.department?.toUpperCase(),
        draft.academic_year ? `Batch ${draft.academic_year}` : null,
    ].filter((tag): tag is string => Boolean(tag));

    const onSubmit = async (values: RegistrationFormValues) => {
        setSubmitError(null);
        const trimmedSid = values.sid.trim();

        try {
            const result = await registerProfileWithBackend(
                accessToken,
                trimmedSid
            );
            onSuccess(result);
        } catch (error) {
            setSubmitError(parseAuthVerifyError(error));
        }
    };

    return (
        <main className="min-h-screen w-full bg-background lg:grid lg:grid-cols-12">
            {/* Left visual panel */}
            <aside className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#515BCD] via-[#5E66D4] to-[#897DE9] px-6 py-7 text-white sm:px-10 lg:col-span-5 lg:px-12 lg:py-12 xl:col-span-6">
                {/* Soft decorative background accents */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-white/10 blur-2xl"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -bottom-24 size-80 rounded-full bg-[#4D9B8B]/25 blur-3xl"
                />

                {/* Top Brand */}
                <div className="relative z-10 flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25 backdrop-blur-xs">
                        <GraduationCap className="size-5 text-white" />
                    </div>
                    <div className="leading-tight">
                        <p className="text-base font-bold tracking-tight">
                            Campus Community
                        </p>
                        <p className="text-xs text-white/75">
                            Student Portal
                        </p>
                    </div>
                </div>

                {/* Illustration & Copy */}
                <div className="relative z-10 my-6 hidden flex-col items-center text-center lg:my-auto lg:flex">
                    <img
                        src={campusIllustration}
                        alt="Campus Community student portal illustration"
                        className="w-full max-w-md drop-shadow-[0_18px_36px_rgba(32,36,50,0.22)]"
                    />
                    <div className="mt-8 max-w-md space-y-3">
                        <h2 className="text-2xl font-bold tracking-tight xl:text-3xl">
                            Your campus. Your community. Your space.
                        </h2>
                        <p className="text-sm leading-relaxed text-white/85">
                            Connect with department announcements, campus clubs,
                            events, and classmates across PEC—all in one
                            verified place.
                        </p>
                    </div>
                </div>

                {/* Compact mobile headline */}
                <div className="relative z-10 mt-5 space-y-1.5 lg:hidden">
                    <h2 className="text-xl font-bold tracking-tight">
                        Your campus. Your community. Your space.
                    </h2>
                    <p className="text-xs leading-relaxed text-white/85 sm:text-sm">
                        Connect with departments, clubs, and campus updates in
                        one verified portal.
                    </p>
                </div>

                {/* Bottom subtle note */}
                <p className="relative z-10 hidden text-xs text-white/70 lg:block">
                    Verified @pec.edu.in institutional access
                </p>
            </aside>

            {/* Right registration panel */}
            <section className="flex items-center justify-center px-4 py-8 sm:px-8 lg:col-span-7 lg:px-12 lg:py-12 xl:col-span-6">
                <div className="w-full max-w-md rounded-3xl border border-border/80 bg-card p-6 shadow-[0_12px_40px_rgba(32,36,50,0.08)] sm:p-9">
                    {/* Heading */}
                    <div className="space-y-1.5">
                        <h1 className="text-2xl font-bold tracking-tight text-foreground">
                            Complete Your Registration
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Just one more step to join your campus community.
                        </p>
                    </div>

                    {/* Read-only Google Account Info */}
                    <div className="mt-6 rounded-2xl border border-border/80 bg-muted/70 p-4">
                        <div className="flex items-center gap-3.5">
                            <UserAvatar
                                name={displayName}
                                imageUrl={profilePictureUrl}
                                size="lg"
                                accentColor="primary"
                            />
                            <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                    <p className="truncate text-sm font-semibold text-foreground">
                                        {displayName}
                                    </p>
                                    <span className="inline-flex items-center gap-1 rounded-full bg-[#4D9B8B]/14 px-2 py-0.5 text-[11px] font-semibold text-[#367A6C]">
                                        <CheckCircle2 className="size-3" />
                                        Verified
                                    </span>
                                </div>
                                <p className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-muted-foreground">
                                    <Mail className="size-3.5 shrink-0" />
                                    <span className="truncate">{user.email}</span>
                                </p>
                            </div>
                        </div>

                        {extractedTags.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-1.5 border-t border-border/70 pt-3">
                                {extractedTags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground ring-1 ring-border/80"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Registration Form */}
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        noValidate
                        className="mt-6 space-y-5"
                    >
                        <div className="space-y-2">
                            <Label
                                htmlFor="sid"
                                className="text-sm font-semibold text-foreground"
                            >
                                Student ID (SID)
                            </Label>
                            <div className="relative">
                                <IdCard className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    id="sid"
                                    type="text"
                                    autoComplete="off"
                                    placeholder="Enter your Student ID"
                                    disabled={isSubmitting || signingOut}
                                    aria-invalid={Boolean(errors.sid)}
                                    className="h-11 rounded-xl border-border bg-white pl-10 pr-4 text-sm text-foreground shadow-2xs transition-colors placeholder:text-muted-foreground hover:border-[#515BCD]/50 focus-visible:border-[#515BCD] focus-visible:ring-[#515BCD]/25 aria-invalid:border-[#DD7763] aria-invalid:ring-[#DD7763]/20"
                                    {...register("sid", {
                                        required:
                                            "Student ID (SID) is required.",
                                        validate: (value) =>
                                            value.trim().length > 0 ||
                                            "Student ID (SID) cannot be blank.",
                                    })}
                                />
                            </div>
                            {errors.sid && (
                                <p
                                    role="alert"
                                    className="flex items-center gap-1.5 text-xs font-medium text-[#B95642]"
                                >
                                    <AlertCircle className="size-3.5 shrink-0" />
                                    <span>{errors.sid.message}</span>
                                </p>
                            )}
                        </div>

                        {submitError && (
                            <div
                                role="alert"
                                className="flex items-start gap-2.5 rounded-xl border border-[#DD7763]/35 bg-[#DD7763]/10 p-3.5 text-xs text-[#9E4230]"
                            >
                                <AlertCircle className="mt-0.5 size-4 shrink-0 text-[#DD7763]" />
                                <div className="space-y-0.5">
                                    <p className="font-semibold">
                                        {submitError.message}
                                    </p>
                                    <p className="text-[11px] opacity-80">
                                        Code: {submitError.code}
                                    </p>
                                </div>
                            </div>
                        )}

                        <Button
                            type="submit"
                            disabled={isSubmitting || signingOut}
                            className="h-11 w-full rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-sm shadow-[#515BCD]/25 transition-all hover:bg-[#434CB8] hover:shadow-md hover:shadow-[#515BCD]/30 focus-visible:ring-3 focus-visible:ring-[#515BCD]/40 disabled:opacity-60"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="size-4 animate-spin" />
                                    <span>Completing Registration...</span>
                                </>
                            ) : (
                                "Complete Registration"
                            )}
                        </Button>
                    </form>

                    {/* Footer */}
                    <div className="mt-7 flex flex-col items-center justify-between gap-3 border-t border-border/70 pt-5 sm:flex-row">
                        <span className="text-xs font-medium text-muted-foreground">
                            Campus Community
                        </span>
                        <button
                            type="button"
                            onClick={onSignOut}
                            disabled={isSubmitting || signingOut}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground disabled:opacity-50"
                        >
                            <LogOut className="size-3.5" />
                            <span>
                                {signingOut
                                    ? "Signing out..."
                                    : "Use a different account"}
                            </span>
                        </button>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default CompleteRegistration;
