import { Plus } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { cn } from "@/lib/utils";

interface CreatePostButtonProps {
    onClick?: () => void;
    className?: string;
}

const CreatePostButton = ({ onClick, className }: CreatePostButtonProps) => {
    return (
        <Button
            type="button"
            onClick={onClick}
            className={cn(
                "h-11 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm shadow-[#515BCD]/25 transition-all hover:bg-[#434CB8] hover:shadow-md hover:shadow-[#515BCD]/30 focus-visible:ring-3 focus-visible:ring-[#515BCD]/40 active:translate-y-px",
                className
            )}
        >
            <Plus className="size-4 stroke-[2.5]" />
            <span>Create Post</span>
        </Button>
    );
};

export default CreatePostButton;
