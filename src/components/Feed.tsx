import "./Feed.css";
import type { Post } from "../types";
import { PostCard } from "./PostCard";

interface FeedProps {
  posts: Post[];
}

export function Feed({ posts }: FeedProps) {
  if (posts.length === 0) {
    return (
      <div className="empty-feed">
        <h2>Aucun post pour l'instant</h2>
        <p>Les prochaines publications apparaîtront ici.</p>
      </div>
    );
  }

  return (
    <section className="feed">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </section>
  );
}