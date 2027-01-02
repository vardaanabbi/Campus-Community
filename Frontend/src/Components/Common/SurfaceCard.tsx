import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type SurfaceCardVariant =
    | "default"
    | "primary"
    | "teal"
    | "coral"
    | "lavender";

interface SurfaceCardProps {
    children: ReactNode;
    variant?: SurfaceCardVariant;
    interactive?: boolean;
    className?: string;
}

const VARIANT_CLASSES: Record<SurfaceCardVariant, string> = {
    default:
        "bg-[#F8FAFD] border-[#D6DFEC]/80 shadow-[0_8px_28px_-12px_rgba(32,36,50,0.08)]",
    primary:
        "bg-[radial-gradient(120%_100%_at_0%_0%,rgba(81,91,205,0.10),transparent_60%),linear-gradient(180deg,#F9FAFE_0%,#F1F4FC_100%)] border-[#515BCD]/18 shadow-[0_10px_30px_-12px_rgba(81,91,205,0.16)]",
    teal:
        "bg-[radial-gradient(120%_100%_at_100%_0%,rgba(77,155,139,0.12),transparent_60%),linear-gradient(180deg,#F8FCFB_0%,#EFF7F5_100%)] border-[#4D9B8B]/22 shadow-[0_10px_30px_-12px_rgba(77,155,139,0.14)]",
    coral:
        "bg-[radial-gradient(120%_100%_at_100%_0%,rgba(221,119,99,0.12),transparent_60%),linear-gradient(180deg,#FDF9F8_0%,#FAF1EF_100%)] border-[#DD7763]/22 shadow-[0_10px_30px_-12px_rgba(221,119,99,0.14)]",
    lavender:
        "bg-[radial-gradient(120%_100%_at_0%_0%,rgba(137,125,233,0.12),transparent_60%),linear-gradient(180deg,#FAF9FE_0%,#F3F1FC_100%)] border-[#897DE9]/22 shadow-[0_10px_30px_-12px_rgba(137,125,233,0.15)]",
};

const SurfaceCard = ({
    children,
    variant = "default",
    interactive = false,
    className,
}: SurfaceCardProps) => {
    return (
        <div
            className={cn(
                "rounded-3xl border p-6 transition-all duration-200",
                VARIANT_CLASSES[variant],
                interactive &&
                    "hover:border-[#BAC7DC] hover:shadow-[0_14px_34px_-12px_rgba(32,36,50,0.12)]",
                className
            )}
        >
            {children}
        </div>
    );
};

export default SurfaceCard;
