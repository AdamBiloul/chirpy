import type { Post } from "../types";
import { PostCard } from "./PostCard";

interface FeedProps {
  posts: Post[];
}

export function Feed({ posts }: FeedProps) {
  return (
    <section className="feed">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </section>
  );
}