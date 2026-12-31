import { cn } from "@/lib/utils";

interface UserAvatarProps {
    name: string;
    imageUrl?: string;
    size?: "sm" | "md" | "lg";
    accentColor?: "primary" | "teal" | "coral" | "amber" | "lavender";
    className?: string;
}

const SIZE_CLASSES: Record<NonNullable<UserAvatarProps["size"]>, string> = {
    sm: "size-8 text-xs",
    md: "size-10 text-sm",
    lg: "size-12 text-base",
};

const ACCENT_CLASSES: Record<
    NonNullable<UserAvatarProps["accentColor"]>,
    string
> = {
    primary: "bg-[#515BCD]/12 text-[#515BCD]",
    teal: "bg-[#4D9B8B]/14 text-[#3A7D6F]",
    coral: "bg-[#DD7763]/14 text-[#B95642]",
    amber: "bg-[#DFA551]/18 text-[#9E6E24]",
    lavender: "bg-[#897DE9]/14 text-[#6155C2]",
};

const getInitials = (name: string): string => {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) {
        return "?";
    }
    if (parts.length === 1) {
        return parts[0].slice(0, 2).toUpperCase();
    }
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

const UserAvatar = ({
    name,
    imageUrl,
    size = "md",
    accentColor = "primary",
    className,
}: UserAvatarProps) => {
    if (imageUrl) {
        return (
            <img
                src={imageUrl}
                alt={name}
                className={cn(
                    "shrink-0 rounded-full object-cover ring-2 ring-white shadow-xs",
                    SIZE_CLASSES[size],
                    className
                )}
            />
        );
    }

    return (
        <div
            aria-label={name}
            className={cn(
                "flex shrink-0 items-center justify-center rounded-full font-semibold ring-2 ring-white shadow-xs select-none",
                SIZE_CLASSES[size],
                ACCENT_CLASSES[accentColor],
                className
            )}
        >
            {getInitials(name)}
        </div>
    );
};

export default UserAvatar;
