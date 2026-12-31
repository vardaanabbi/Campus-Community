import { Bell, Menu, Search } from "lucide-react";
import UserAvatar from "@/Components/Common/UserAvatar";
import { Input } from "@/Components/ui/input";

interface TopbarProps {
    title: string;
    onOpenMobileMenu: () => void;
}

const Topbar = ({ title, onOpenMobileMenu }: TopbarProps) => {
    return (
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border/80 bg-card/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
            {/* Left: Mobile Menu Toggle + Page Title */}
            <div className="flex min-w-0 items-center gap-3">
                <button
                    type="button"
                    onClick={onOpenMobileMenu}
                    aria-label="Open navigation menu"
                    className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-white text-foreground shadow-2xs transition-colors hover:bg-muted lg:hidden"
                >
                    <Menu className="size-5" />
                </button>

                <div className="min-w-0">
                    <p className="truncate text-base font-semibold text-foreground sm:text-lg">
                        {title}
                    </p>
                </div>
            </div>

            {/* Right: Search + Notifications + Profile */}
            <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="relative hidden w-56 sm:block md:w-72">
                    <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Search announcements, clubs..."
                        aria-label="Search announcements and clubs"
                        className="h-9 rounded-full border-border bg-muted/70 pl-9 pr-4 text-sm placeholder:text-muted-foreground focus-visible:bg-white"
                    />
                </div>

                <button
                    type="button"
                    aria-label="Notifications"
                    className="relative inline-flex size-9 items-center justify-center rounded-full border border-border bg-white text-muted-foreground shadow-2xs transition-colors hover:bg-muted hover:text-foreground"
                >
                    <Bell className="size-4" />
                    <span
                        aria-hidden="true"
                        className="absolute top-2 right-2 size-2 rounded-full bg-[#DD7763] ring-2 ring-white"
                    />
                </button>

                <div className="flex items-center gap-2.5 rounded-full border border-border bg-white py-1 pr-3 pl-1 shadow-2xs">
                    <UserAvatar name="Aarav Gupta" size="sm" accentColor="primary" />
                    <div className="hidden leading-tight md:block">
                        <p className="text-xs font-semibold text-foreground">
                            Aarav Gupta
                        </p>
                        <p className="text-[11px] text-muted-foreground">CSE · 2027</p>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Topbar;
