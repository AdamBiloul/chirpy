import "./Feed.css";
import type { Post } from "../types";
import { PostCard } from "./PostCard";

interface FeedProps {
  posts: Post[];
  onDelete?: (postId: string) => void;
  onToggleLike?: (postId: string) => void;
}

export function Feed({
  posts,
  onToggleLike,
  onDelete,
}: FeedProps) {
  if (posts.length === 0) {
    return (
      <div className="feed-empty">
        <h2 className="feed-empty__title">
          Aucun post pour l'instant
        </h2>
        <p>Les prochaines publications apparaîtront ici.</p>
      </div>
    );
  }

  return (
    <section className="feed">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onDelete={onDelete ? () => onDelete(post.id) : undefined}
          onToggleLike={onToggleLike ? () => onToggleLike(post.id) : undefined}
        />
      ))}
    </section>
  );
}
