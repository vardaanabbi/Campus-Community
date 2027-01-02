import { Plus } from "lucide-react";
import PortalButton from "@/Components/Common/PortalButton";

interface CreatePostButtonProps {
    onClick?: () => void;
    className?: string;
}

const CreatePostButton = ({ onClick, className }: CreatePostButtonProps) => {
    return (
        <PortalButton
            type="button"
            variant="primary"
            onClick={onClick}
            className={className}
        >
            <Plus className="size-4 stroke-[2.5]" />
            <span>Create Post</span>
        </PortalButton>
    );
};

export default CreatePostButton;
