import { Bell, ChevronRight, Menu, Search } from "lucide-react";
import UserAvatar from "@/Components/Common/UserAvatar";
import { Input } from "@/Components/ui/input";

interface TopbarProps {
    title: string;
    onOpenMobileMenu: () => void;
}

const Topbar = ({ title, onOpenMobileMenu }: TopbarProps) => {
    return (
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-[#D6DFEC]/75 bg-[#F8FAFD]/85 px-4 backdrop-blur-md sm:px-7 lg:rounded-t-3xl lg:px-10">
            {/* Left: Mobile Menu Toggle + Breadcrumb / Page Title */}
            <div className="flex min-w-0 items-center gap-3">
                <button
                    type="button"
                    onClick={onOpenMobileMenu}
                    aria-label="Open navigation menu"
                    className="inline-flex size-9 items-center justify-center rounded-full border border-[#D6DFEC] bg-white text-[#202432] shadow-2xs transition-colors hover:bg-[#EFF3F8] lg:hidden"
                >
                    <Menu className="size-4" />
                </button>

                <div className="flex min-w-0 items-center gap-2">
                    <span className="hidden text-xs font-medium text-[#747D8C] sm:inline">
                        Campus Community
                    </span>
                    <ChevronRight className="hidden size-3.5 text-[#747D8C]/70 sm:inline" />
                    <h2 className="truncate text-base font-semibold tracking-tight text-[#202432] sm:text-lg">
                        {title}
                    </h2>
                </div>
            </div>

            {/* Right: Search + Notifications + Profile */}
            <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="relative hidden w-56 sm:block md:w-72">
                    <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#747D8C]" />
                    <Input
                        type="search"
                        placeholder="Search posts, clubs, events..."
                        aria-label="Search posts, clubs, and events"
                        className="h-9 rounded-full border-[#D6DFEC] bg-white/90 pl-9 pr-4 text-sm text-[#202432] shadow-2xs placeholder:text-[#747D8C] focus-visible:border-[#515BCD] focus-visible:bg-white focus-visible:ring-[#515BCD]/20"
                    />
                </div>

                <button
                    type="button"
                    aria-label="Notifications"
                    className="relative inline-flex size-9 items-center justify-center rounded-full border border-[#D6DFEC] bg-white/95 text-[#747D8C] shadow-2xs transition-all hover:border-[#C4D1E4] hover:bg-white hover:text-[#202432]"
                >
                    <Bell className="size-4" />
                    <span
                        aria-hidden="true"
                        className="absolute top-2 right-2 size-2 rounded-full bg-[#DD7763] ring-2 ring-white"
                    />
                </button>

                <div className="flex items-center gap-2.5 rounded-full border border-[#D6DFEC] bg-white/95 py-1 pr-3 pl-1 shadow-2xs">
                    <UserAvatar name="Aarav Gupta" size="sm" accentColor="primary" />
                    <div className="hidden leading-tight md:block">
                        <p className="text-xs font-semibold text-[#202432]">
                            Aarav Gupta
                        </p>
                        <p className="text-[11px] text-[#747D8C]">CSE · 2027</p>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Topbar;
