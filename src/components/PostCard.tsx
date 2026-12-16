import { currentUser } from "../data/seed";
import "./PostCard.css";
import type { Post } from "../types";
import { PostHeader } from "./PostHeader";
import { PostBody } from "./PostBody";
import { PostActions } from "./PostActions";
import { ImagePostBody } from "./ImagePostBody";

interface PostCardProps {
  post: Post;
  onDelete?: () => void;
  onToggleLike?: () => void;
}

export function PostCard({
  post,
  onToggleLike,
  onDelete,
}: PostCardProps) {
  return (
    <article className="post-card">
      <PostHeader
        author={post.author}
        createdAt={post.createdAt}
      />

      {post.kind === "image" ? (
        <ImagePostBody
          content={post.content}
          imageUrl={post.imageUrl}
        />
      ) : (
        <PostBody content={post.content} />
      )}

      <PostActions
        likes={post.likes}
        comments={post.comments}
        liked={post.likedByMe}
        onToggleLike={onToggleLike}
        canDelete={post.author.id === currentUser.id}
        onDelete={onDelete}
      />
    </article>
  );
}
