import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "../api/client";
import { useDeletePost } from "../hooks/useDeletePost";
import type { User } from "../types";
import "./Feed.css";
import type { Post } from "../types";
import { PostCard } from "./PostCard";

interface FeedProps {
  posts: Post[];
  onToggleLike?: (postId: string) => void;
}

export function Feed({
  posts,
  onToggleLike,
}: FeedProps) {
  const me = useQuery({
    queryKey: ["me"],
    queryFn: async (): Promise<User> => (await apiFetch("/auth/me")).json(),
  });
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
      {me.error && <p role="alert">{me.error.message}</p>}
      {remove.error && <p role="alert">{remove.error.message}</p>}
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          canEdit={me.data?.id === post.author.id}
          onDelete={me.data?.id === post.author.id && !remove.isPending
            ? () => remove.mutate(post.id)
            : undefined}
          onToggleLike={onToggleLike ? () => onToggleLike(post.id) : undefined}
        />
      ))}
    </section>
  );
}
