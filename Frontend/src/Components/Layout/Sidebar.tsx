import { NavLink } from "react-router-dom";
import {
    CalendarDays,
    Clock,
    GraduationCap,
    Inbox,
    User,
    Users,
    X,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
    mobileOpen: boolean;
    onCloseMobile: () => void;
}

const NAV_ITEMS = [
    { label: "Posts", to: "/posts", icon: Inbox },
    { label: "Communities", to: "/communities", icon: Users },
    { label: "Events", to: "/events", icon: CalendarDays },
    { label: "Timetable", to: "/timetable", icon: Clock },
    { label: "Profile", to: "/profile", icon: User },
] as const;

const Sidebar = ({ mobileOpen, onCloseMobile }: SidebarProps) => {
    return (
        <>
            {/* Mobile backdrop */}
            {mobileOpen && (
                <div
                    onClick={onCloseMobile}
                    aria-hidden="true"
                    className="fixed inset-0 z-40 bg-[#202432]/30 backdrop-blur-[1px] lg:hidden"
                />
            )}

            <aside
                className={cn(
                    "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-sidebar-border bg-sidebar px-4 py-5 transition-transform duration-200 ease-out lg:static lg:translate-x-0",
                    mobileOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                {/* Brand Header */}
                <div className="flex items-center justify-between px-2 pb-6">
                    <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm shadow-[#515BCD]/25">
                            <GraduationCap className="size-5" />
                        </div>
                        <div className="leading-tight">
                            <p className="text-sm font-bold tracking-tight text-foreground">
                                Campus Community
                            </p>
                            <p className="text-[11px] font-medium text-muted-foreground">
                                Student Portal
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onCloseMobile}
                        aria-label="Close navigation"
                        className="rounded-xl p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground lg:hidden"
                    >
                        <X className="size-5" />
                    </button>
                </div>

                {/* Navigation */}
                <nav aria-label="Primary navigation" className="flex-1 space-y-1.5">
                    {NAV_ITEMS.map(({ label, to, icon: Icon }) => (
                        <NavLink
                            key={to}
                            to={to}
                            onClick={onCloseMobile}
                            className={({ isActive }) =>
                                cn(
                                    "flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium transition-colors",
                                    isActive
                                        ? "bg-primary text-primary-foreground shadow-sm shadow-[#515BCD]/20"
                                        : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                                )
                            }
                        >
                            <Icon className="size-4 shrink-0" />
                            <span>{label}</span>
                        </NavLink>
                    ))}
                </nav>

                {/* Subtle Campus Tag */}
                <div className="mt-6 rounded-2xl border border-border/80 bg-muted/60 px-4 py-3">
                    <p className="text-xs font-semibold text-foreground">
                        PEC Campus Network
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                        Verified @pec.edu.in portal
                    </p>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
