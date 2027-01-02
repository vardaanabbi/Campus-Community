import { NavLink } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavigationItemProps {
    label: string;
    to: string;
    icon: LucideIcon;
    onClick?: () => void;
}

const NavigationItem = ({
    label,
    to,
    icon: Icon,
    onClick,
}: NavigationItemProps) => {
    return (
        <NavLink
            to={to}
            onClick={onClick}
            className={({ isActive }) =>
                cn(
                    "group flex items-center gap-3 rounded-2xl border px-3.5 py-2.5 text-sm font-medium transition-all duration-200",
                    isActive
                        ? "border-[#897DE9]/45 bg-gradient-to-r from-[#515BCD] via-[#5F68D8] to-[#897DE9]/85 text-white shadow-[0_8px_22px_-6px_rgba(81,91,205,0.6)]"
                        : "border-transparent text-[#A8B0C2] hover:border-white/8 hover:bg-white/6 hover:text-white"
                )
            }
        >
            {({ isActive }) => (
                <>
                    <span
                        className={cn(
                            "flex size-8 shrink-0 items-center justify-center rounded-xl transition-colors",
                            isActive
                                ? "bg-white/15 text-white"
                                : "bg-white/5 text-[#8E97AB] group-hover:bg-white/10 group-hover:text-white"
                        )}
                    >
                        <Icon className="size-4" strokeWidth={2} />
                    </span>
                    <span className="truncate">{label}</span>
                </>
            )}
        </NavLink>
    );
};

export default NavigationItem;
