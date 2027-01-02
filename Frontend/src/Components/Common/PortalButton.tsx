import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PortalButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: "primary" | "secondary";
    size?: "sm" | "md";
}

const SIZE_CLASSES: Record<NonNullable<PortalButtonProps["size"]>, string> = {
    sm: "h-9 px-4 text-xs",
    md: "h-11 px-5 text-sm",
};

const PortalButton = ({
    children,
    variant = "primary",
    size = "md",
    type = "button",
    className,
    ...props
}: PortalButtonProps) => {
    return (
        <button
            type={type}
            className={cn(
                "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#515BCD]/35 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-55",
                variant === "primary"
                    ? "portal-btn-primary text-white"
                    : "portal-btn-secondary text-[#202432]",
                SIZE_CLASSES[size],
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
};

export default PortalButton;
