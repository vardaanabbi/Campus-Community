import { Megaphone, Sparkles } from "lucide-react";
import PageHeader from "@/Components/Common/PageHeader";
import SurfaceCard from "@/Components/Common/SurfaceCard";
import CreatePostButton from "@/Components/Posts/CreatePostButton";
import PostFeed from "@/Components/Posts/PostFeed";
import { MOCK_POSTS } from "@/data/mockPosts";

const PostsPage = () => {
    return (
        <section className="space-y-7">
            <PageHeader
                title="Inbox"
                description="Announcements, events, and updates from your communities and departments."
                action={<CreatePostButton />}
            />

            {/* Asymmetrical feed + supporting bento column */}
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
                <div className="lg:col-span-8">
                    <PostFeed posts={MOCK_POSTS} />
                </div>

                <aside className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:sticky lg:top-24 lg:col-span-4 lg:grid-cols-1">
                    <SurfaceCard variant="lavender" interactive>
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5E52BA]">
                            <Sparkles className="size-3.5" />
                            <span>Campus Pulse</span>
                        </div>
                        <p className="mt-2.5 text-base font-semibold text-[#202432]">
                            {MOCK_POSTS.length} recent updates
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#747D8C]">
                            Stay caught up with department notices, club events,
                            and class announcements across PEC.
                        </p>
                    </SurfaceCard>

                    <SurfaceCard variant="coral" interactive>
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B5513D]">
                            <Megaphone className="size-3.5" />
                            <span>Verified Channel</span>
                        </div>
                        <p className="mt-2.5 text-base font-semibold text-[#202432]">
                            Official &amp; peer posts
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#747D8C]">
                            Posts are published by verified professors, CRs, and
                            club heads within your communities.
                        </p>
                    </SurfaceCard>
                </aside>
            </div>
        </section>
    );
};

export default PostsPage;
