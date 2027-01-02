import {
    CalendarDays,
    Clock,
    Inbox,
    User,
    Users,
    X,
} from "lucide-react";
import UserAvatar from "@/Components/Common/UserAvatar";
import NavigationItem from "@/Components/Layout/NavigationItem";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.png";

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
                    className="fixed inset-0 z-40 bg-[#1B1F2B]/45 backdrop-blur-[2px] lg:hidden"
                />
            )}

            <aside
                className={cn(
                    "fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col bg-[radial-gradient(120%_55%_at_15%_0%,rgba(81,91,205,0.24),transparent_60%),linear-gradient(180deg,#1B1F2B_0%,#161923_100%)] px-4 py-5 text-[#F4F6FA] transition-transform duration-200 ease-out lg:static lg:h-full lg:w-[248px] lg:translate-x-0 lg:rounded-3xl lg:border lg:border-white/8 lg:shadow-[0_20px_48px_-16px_rgba(20,24,36,0.45)]",
                    mobileOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                {/* Brand Header */}
                <div className="flex items-center justify-between px-1.5 pb-6">
                    <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15">
                            <img
                                src={logo}
                                alt="Campus Community logo"
                                className="size-7 object-contain"
                            />
                        </div>
                        <div className="leading-tight">
                            <p className="text-sm font-bold tracking-tight text-white">
                                Campus Community
                            </p>
                            <p className="text-[11px] font-medium text-[#8E97AB]">
                                Student Portal
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onCloseMobile}
                        aria-label="Close navigation"
                        className="rounded-xl p-1.5 text-[#8E97AB] transition-colors hover:bg-white/10 hover:text-white lg:hidden"
                    >
                        <X className="size-5" />
                    </button>
                </div>

                {/* Section Label */}
                <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-[#6D768A]">
                    Workspace
                </p>

                {/* Navigation */}
                <nav
                    aria-label="Primary navigation"
                    className="flex-1 space-y-1.5 overflow-y-auto pr-0.5"
                >
                    {NAV_ITEMS.map((item) => (
                        <NavigationItem
                            key={item.to}
                            label={item.label}
                            to={item.to}
                            icon={item.icon}
                            onClick={onCloseMobile}
                        />
                    ))}
                </nav>

                {/* Bottom User Profile Area */}
                <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-3 backdrop-blur-xs">
                    <div className="flex items-center gap-3">
                        <UserAvatar
                            name="Aarav Gupta"
                            size="sm"
                            accentColor="lavender"
                            className="ring-white/20"
                        />
                        <div className="min-w-0 flex-1 leading-tight">
                            <p className="truncate text-xs font-semibold text-white">
                                Aarav Gupta
                            </p>
                            <p className="mt-0.5 truncate text-[11px] text-[#8E97AB]">
                                @pec.edu.in · CSE 2027
                            </p>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
