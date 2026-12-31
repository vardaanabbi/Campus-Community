import { cn } from "@/lib/utils";

export type PostCategory = "Announcement" | "Event" | "General Update";

interface CategoryBadgeProps {
    category: PostCategory;
    className?: string;
}

const CATEGORY_STYLES: Record<PostCategory, string> = {
    Announcement:
        "bg-[#515BCD]/10 text-[#515BCD] border-[#515BCD]/20",
    Event:
        "bg-[#4D9B8B]/12 text-[#367A6C] border-[#4D9B8B]/25",
    "General Update":
        "bg-[#897DE9]/12 text-[#5E52BA] border-[#897DE9]/25",
};

const CATEGORY_DOTS: Record<PostCategory, string> = {
    Announcement: "bg-[#515BCD]",
    Event: "bg-[#4D9B8B]",
    "General Update": "bg-[#897DE9]",
};

const CategoryBadge = ({ category, className }: CategoryBadgeProps) => {
    return (
        <span
            className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium whitespace-nowrap",
                CATEGORY_STYLES[category],
                className
            )}
        >
            <span className={cn("size-1.5 rounded-full", CATEGORY_DOTS[category])} />
            {category}
        </span>
    );
};

export default CategoryBadge;
