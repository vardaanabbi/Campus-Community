import PostCard from "@/Components/Posts/PostCard";
import type { PostItem } from "@/data/mockPosts";

interface PostFeedProps {
    posts: PostItem[];
}

const PostFeed = ({ posts }: PostFeedProps) => {
    return (
        <div className="space-y-4">
            {posts.map((post) => (
                <PostCard key={post.id} post={post} />
            ))}
        </div>
    );
};

export default PostFeed;
