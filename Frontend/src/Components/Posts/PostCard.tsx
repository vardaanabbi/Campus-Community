import { Calendar, FileText, Image as ImageIcon } from "lucide-react";
import CategoryBadge from "@/Components/Common/CategoryBadge";
import UserAvatar from "@/Components/Common/UserAvatar";
import type { PostItem } from "@/data/mockPosts";
import { cn } from "@/lib/utils";

interface PostCardProps {
    post: PostItem;
}

const ROLE_BADGE_STYLES: Record<PostItem["authorRole"], string> = {
    Professor: "bg-[#515BCD]/10 text-[#515BCD]",
    CR: "bg-[#DFA551]/18 text-[#94641D]",
    "Club Head": "bg-[#DD7763]/14 text-[#B5513D]",
};

const PostCard = ({ post }: PostCardProps) => {
    return (
        <article className="rounded-2xl border border-border/80 bg-card p-5 shadow-xs transition-shadow hover:shadow-md sm:p-6">
            {/* Header: Author + Community + Category */}
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                    <UserAvatar
                        name={post.authorName}
                        accentColor={post.authorAvatarColor}
                        size="md"
                    />
                    <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="truncate text-sm font-semibold text-foreground">
                                {post.authorName}
                            </span>
                            <span
                                className={cn(
                                    "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                                    ROLE_BADGE_STYLES[post.authorRole]
                                )}
                            >
                                {post.authorRole}
                            </span>
                        </div>
                        <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
                            <span className="truncate font-medium text-foreground/75">
                                {post.communityName}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1">
                                <Calendar className="size-3" />
                                {post.publishedAt}
                            </span>
                        </div>
                    </div>
                </div>

                <CategoryBadge category={post.category} />
            </div>

            {/* Body */}
            <div className="mt-4 space-y-2">
                <h2 className="text-base font-semibold leading-snug text-foreground sm:text-lg">
                    {post.title}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                    {post.content}
                </p>
            </div>

            {/* Optional Attachment / Image Preview */}
            {post.attachment && (
                <div className="mt-4">
                    {post.attachment.type === "image" ? (
                        <div className="overflow-hidden rounded-xl border border-border/70 bg-gradient-to-br from-[#515BCD]/10 via-[#897DE9]/10 to-[#4D9B8B]/15 p-4">
                            <div className="flex items-center gap-3">
                                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/85 text-[#4D9B8B] shadow-xs">
                                    <ImageIcon className="size-5" />
                                </div>
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-medium text-foreground">
                                        {post.attachment.name}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        {post.attachment.meta}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3 rounded-xl border border-border/80 bg-muted/70 px-4 py-3">
                            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#515BCD]/12 text-[#515BCD]">
                                <FileText className="size-4" />
                            </div>
                            <div className="min-w-0">
                                <p className="truncate text-sm font-medium text-foreground">
                                    {post.attachment.name}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    {post.attachment.meta}
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </article>
    );
};

export default PostCard;
