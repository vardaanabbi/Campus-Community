import { useEffect, useMemo, useState } from "react";
import {
    Building2,
    CheckCircle2,
    Home,
    IdCard,
    Layers,
    Loader2,
    Mail,
    Shield,
    UserCheck,
    Users,
} from "lucide-react";
import PageHeader from "@/Components/Common/PageHeader";
import SurfaceCard from "@/Components/Common/SurfaceCard";
import UserAvatar from "@/Components/Common/UserAvatar";
import { useAuth } from "@/Context/useAuth";
import { supabase } from "@/lib/supabase";
import type { UserProfile, UserRole } from "@/Services/auth";

type ProfileDbState =
    | {
        userId: string;
        ok: true;
        profile: UserProfile | null;
        roles: UserRole[];
    }
    | {
        userId: string;
        ok: false;
        message: string;
    };

// Session-scoped cache so navigating back to /profile renders immediately without a loading flash.
let cachedProfileState: Extract<ProfileDbState, { ok: true }> | null = null;

const formatDisplayValue = (
    value: string | number | null | undefined,
    uppercase = false
): string => {
    if (value === null || value === undefined) {
        return "Not assigned";
    }
    const text = String(value).trim();
    if (!text) {
        return "Not assigned";
    }
    return uppercase ? text.toUpperCase() : text;
};

const formatUserType = (userType: string | null | undefined): string => {
    if (!userType || !userType.trim()) {
        return "Not assigned";
    }
    const cleaned = userType.trim();
    return cleaned.charAt(0).toUpperCase() + cleaned.slice(1).toLowerCase();
};

const formatRoleName = (role: string): string => {
    return role
        .split("_")
        .filter(Boolean)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
        .join(" ");
};

const formatHostellerStatus = (
    hosteler: boolean | null | undefined
): string => {
    if (hosteler === true) {
        return "Hosteller";
    }
    if (hosteler === false) {
        return "Day Scholar";
    }
    return "Not assigned";
};

const ProfilePage = () => {  // My Profile component 
    const { user, loading: authLoading } = useAuth();
    const userId = user?.id;

    const [dbState, setDbState] = useState<ProfileDbState | null>(() =>
        userId && cachedProfileState?.userId === userId
            ? cachedProfileState
            : null
    );

    useEffect(() => {
        if (authLoading) {
            return;
        }

        if (!userId) {
            cachedProfileState = null;
            return;
        }

        let isCancelled = false;  // state of useEffect 

        const fetchProfileFromDatabase = async () => {
            const { data: profile, error: profileError } = await supabase
                .from("Profiles")
                .select(
                    "SID, id, full_name, email, department, user_type, created_at, academic_year, group, hosteler, program, profile_url, google_profile_url"
                )
                .eq("id", userId)
                .maybeSingle<UserProfile>();

            if (isCancelled) {
                return;
            }

            if (profileError) {
                // Keep cached data visible if background refresh fails; show error only if uncached.
                if (cachedProfileState?.userId !== userId) {
                    setDbState({
                        userId,
                        ok: false,
                        message: profileError.message,
                    });
                }
                return;
            }

            if (!profile) {
                const nextState: Extract<ProfileDbState, { ok: true }> = {
                    userId,
                    ok: true,
                    profile: null,
                    roles: [],
                };
                cachedProfileState = nextState;
                setDbState(nextState);
                return;
            }

            const { data: roles, error: rolesError } = await supabase
                .from("Roles")
                .select("sid, role, community_id")
                .eq("sid", profile.SID)
                .returns<UserRole[]>();

            if (isCancelled) {
                return;
            }

            if (rolesError) {
                if (cachedProfileState?.userId !== userId) {
                    setDbState({
                        userId,
                        ok: false,
                        message: rolesError.message,
                    });
                }
                return;
            }

            const nextState: Extract<ProfileDbState, { ok: true }> = {
                userId,
                ok: true,
                profile,
                roles: roles ?? [],
            };
            cachedProfileState = nextState;
            setDbState(nextState);
        };

        void fetchProfileFromDatabase();

        return () => {  //cleanup function
            isCancelled = true;
        };
    }, [authLoading, userId]);

    const resolvedState =
        dbState && dbState.userId === userId
            ? dbState
            : userId && cachedProfileState?.userId === userId
              ? cachedProfileState
              : null;

    const profile = resolvedState?.ok ? resolvedState.profile : null;

    const { fullName, email, avatarUrl, detailItems } = useMemo(() => {
        const roles = resolvedState?.ok ? resolvedState.roles : [];

        const metadataName =
            user?.user_metadata &&
            typeof user.user_metadata === "object" &&
            typeof user.user_metadata["full_name"] === "string"
                ? user.user_metadata["full_name"]
                : undefined;

        const metadataAvatar =
            user?.user_metadata &&
            typeof user.user_metadata === "object" &&
            typeof user.user_metadata["avatar_url"] === "string"
                ? user.user_metadata["avatar_url"]
                : undefined;

        const assignedRolesText =
            roles.length > 0
                ? roles.map((item) => formatRoleName(item.role)).join(", ")
                : "Not assigned";

        return {
            fullName: profile?.full_name ?? metadataName ?? "Not assigned",
            email: profile?.email ?? user?.email ?? "Not assigned",
            avatarUrl:
                profile?.profile_url ??
                profile?.google_profile_url ??
                metadataAvatar,
            detailItems: [
                {
                    label: "SID",
                    value: formatDisplayValue(profile?.SID),
                    icon: IdCard,
                    accent: "bg-[#515BCD]/12 text-[#515BCD]",
                },
                {
                    label: "Department",
                    value: formatDisplayValue(profile?.department, true),
                    icon: Building2,
                    accent: "bg-[#4D9B8B]/14 text-[#367A6C]",
                },
                {
                    label: "User Type",
                    value: formatUserType(profile?.user_type),
                    icon: UserCheck,
                    accent: "bg-[#897DE9]/14 text-[#5E52BA]",
                },
                {
                    label: "Assigned Role",
                    value: assignedRolesText,
                    icon: Shield,
                    accent: "bg-[#515BCD]/12 text-[#515BCD]",
                },
                {
                    label: "Hosteller Status",
                    value: formatHostellerStatus(profile?.hosteler),
                    icon: Home,
                    accent: "bg-[#DFA551]/18 text-[#9E6E24]",
                },
                {
                    label: "Group",
                    value: formatDisplayValue(profile?.group),
                    icon: Layers,
                    accent: "bg-[#DD7763]/14 text-[#B5513D]",
                },
            ] as const,
        };
    }, [profile, resolvedState, user]);

    if (authLoading || (userId && !resolvedState)) {   // loading state ( only on very first uncached load )
        return (
            <section className="space-y-6">
                <PageHeader
                    title="My Profile"
                    description="Your verified student details and community memberships."
                />
                <SurfaceCard
                    variant="default"
                    className="flex min-h-56 flex-col items-center justify-center gap-3 text-center"
                >
                    <Loader2 className="size-6 animate-spin text-[#515BCD]" />
                    <p className="text-sm font-medium text-[#747D8C]">
                        Loading your profile...
                    </p>
                </SurfaceCard>
            </section>
        );
    }

    if (!userId) {
        return (
            <section className="space-y-6">
                <PageHeader
                    title="My Profile"
                    description="Your verified student details and community memberships."
                />
                <SurfaceCard variant="coral" className="text-center">
                    <p className="text-sm font-semibold text-[#202432]">
                        You are not signed in
                    </p>
                    <p className="mt-1 text-xs text-[#747D8C]">
                        Sign in with your verified @pec.edu.in account to view
                        your profile.
                    </p>
                </SurfaceCard>
            </section>
        );
    }

    if (resolvedState && resolvedState.ok === false && "message" in resolvedState) {
        return (
            <section className="space-y-6">
                <PageHeader
                    title="My Profile"
                    description="Your verified student details and community memberships."
                />
                <SurfaceCard variant="coral" className="text-center">
                    <p className="text-sm font-semibold text-[#9E4230]">
                        Unable to load profile from database
                    </p>
                    <p className="mt-1 text-xs text-[#747D8C]">
                        {resolvedState.message}
                    </p>
                </SurfaceCard>
            </section>
        );
    }

    return (
        <section className="space-y-8">
            <PageHeader
                title="My Profile"
                description="Your verified student details and community memberships."
            />

            {/* Section 1: Basic Details */}
            <div className="space-y-4">
                <h2 className="text-base font-semibold tracking-tight text-[#202432]">
                    Basic Details
                </h2>

                {/* Prominent Overview Card */}
                <SurfaceCard variant="primary" className="p-6 sm:p-7">
                    <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
                        <UserAvatar
                            name={fullName}
                            imageUrl={avatarUrl ?? undefined}
                            size="lg"
                            accentColor="primary"
                            className="size-16 text-lg"
                        />

                        <div className="min-w-0 flex-1 space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2.5">
                                <h3 className="truncate text-xl font-bold tracking-tight text-[#202432]">
                                    {fullName}
                                </h3>
                                <span className="inline-flex items-center gap-1 rounded-full border border-[#4D9B8B]/25 bg-[#4D9B8B]/12 px-2.5 py-0.5 text-xs font-semibold text-[#367A6C]">
                                    <CheckCircle2 className="size-3.5" />
                                    Verified Student
                                </span>
                            </div>

                            <p className="flex items-center gap-2 text-sm text-[#747D8C]">
                                <Mail className="size-4 shrink-0" />
                                <span className="truncate">{email}</span>
                            </p>
                        </div>
                    </div>
                </SurfaceCard>

                {/* Read-only Information Grid */}
                <SurfaceCard variant="default" className="p-5 sm:p-6">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {detailItems.map(({ label, value, icon: Icon, accent }) => (
                            <div
                                key={label}
                                className="flex items-start gap-3.5 rounded-2xl border border-[#D6DFEC]/75 bg-white/80 p-4"
                            >
                                <span
                                    className={`flex size-9 shrink-0 items-center justify-center rounded-xl ${accent}`}
                                >
                                    <Icon className="size-4" />
                                </span>
                                <div className="min-w-0">
                                    <p className="text-xs font-medium text-[#747D8C]">
                                        {label}
                                    </p>
                                    <p className="mt-0.5 truncate text-sm font-semibold text-[#202432]">
                                        {value}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </SurfaceCard>
            </div>

            {/* Section 2: Clubs & Societies */}
            <div className="space-y-4">
                <h2 className="text-base font-semibold tracking-tight text-[#202432]">
                    Clubs &amp; Societies
                </h2>

                <SurfaceCard
                    variant="teal"
                    className="flex flex-col items-center justify-center px-6 py-12 text-center"
                >
                    <div className="flex size-14 items-center justify-center rounded-2xl border border-[#4D9B8B]/25 bg-white/85 text-[#367A6C] shadow-xs">
                        <Users className="size-6" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-[#202432]">
                        No memberships yet
                    </h3>
                    <p className="mt-1 max-w-sm text-sm text-[#747D8C]">
                        Your joined clubs and societies will appear here.
                    </p>
                </SurfaceCard>
            </div>
        </section>
    );
};

export default ProfilePage;
