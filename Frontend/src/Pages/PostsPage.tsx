import PageHeader from "@/Components/Common/PageHeader";
import CreatePostButton from "@/Components/Posts/CreatePostButton";
import PostFeed from "@/Components/Posts/PostFeed";
import { MOCK_POSTS } from "@/data/mockPosts";

const PostsPage = () => {
    return (
        <section className="space-y-6">
            <PageHeader
                title="Inbox"
                description="Announcements, events, and updates from your communities and departments."
                action={<CreatePostButton />}
            />

            <PostFeed posts={MOCK_POSTS} />
        </section>
    );
};

export default PostsPage;
