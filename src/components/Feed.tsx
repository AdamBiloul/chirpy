import { useDeletePost } from "../hooks/useDeletePost";
import "./Feed.css";
import type { Post } from "../types";
import { PostCard } from "./PostCard";

interface FeedProps {
  currentUserId: string;
  posts: Post[];
  onToggleLike?: (postId: string) => void;
}

export function Feed({
  currentUserId,
  posts,
  onToggleLike,
}: FeedProps) {
  const remove = useDeletePost();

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
      {remove.error && <p role="alert">{remove.error.message}</p>}
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          canEdit={currentUserId === post.author.id}
          onDelete={currentUserId === post.author.id && !remove.isPending
            ? () => remove.mutate(post.id)
            : undefined}
          onToggleLike={onToggleLike ? () => onToggleLike(post.id) : undefined}
        />
      ))}
    </section>
  );
}
