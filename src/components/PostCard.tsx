import type { Post } from "../types";
import { PostHeader } from "./PostHeader";
import { PostBody } from "./PostBody";
import { PostActions } from "./PostActions";

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <article className="post-card">
      <PostHeader
        author={post.author}
        createdAt={post.createdAt}
      />

      <PostBody content={post.content} />

      <PostActions
        likes={post.likes}
        comments={post.comments}
      />
    </article>
  );
}