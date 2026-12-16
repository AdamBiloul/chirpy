import { useState } from "react";
import { PostSchema } from "../schemas/post";
import { useToggleFavorite } from "../hooks/useToggleFavorite";
import { useEditPost } from "../hooks/useEditPost";
import "./NewPostForm.css";
import "./PostCard.css";
import type { Post } from "../types";
import { PostHeader } from "./PostHeader";
import { PostBody } from "./PostBody";
import { PostActions } from "./PostActions";
import { ImagePostBody } from "./ImagePostBody";

interface PostCardProps {
  post: Post;
  canEdit: boolean;
  onDelete?: () => void;
  onToggleLike?: () => void;
}

export function PostCard({
  post,
  canEdit,
  onToggleLike,
  onDelete,
}: PostCardProps) {
  const [draft, setDraft] = useState<string | null>(null);
  const edit = useEditPost();
  const favorite = useToggleFavorite();
  const result = PostSchema.safeParse({ content: draft });

  if (canEdit && draft !== null) {
    return (
      <article className="post-card">
        <PostHeader author={post.author} createdAt={post.createdAt} />
        <form className="post-form" onSubmit={(event) => {
          event.preventDefault();
          if (!result.success || edit.isPending) return;
          edit.mutate({ id: post.id, content: result.data.content }, {
            onSuccess: () => setDraft(null),
          });
        }}>
          <textarea
            aria-label="Modifier la publication"
            aria-invalid={!result.success}
            value={draft}
            readOnly={edit.isPending}
            onChange={(event) => {
              setDraft(event.target.value);
              if (edit.error) edit.reset();
            }}
          />
          {!result.success && <p role="alert">{result.error.issues[0]?.message}</p>}
          {edit.error && <p role="alert">{edit.error.message}</p>}
          <div className="post-form__footer">
            <button type="submit" className="segmented__btn" disabled={!result.success || edit.isPending}>
              {edit.isPending ? "Enregistrement…" : "Enregistrer"}
            </button>
            <button type="button" className="post-actions__btn" disabled={edit.isPending}
              onClick={() => { edit.reset(); setDraft(null); }}>
              Annuler
            </button>
          </div>
        </form>
      </article>
    );
  }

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

      {favorite.error && <p role="alert">{favorite.error.message}</p>}
      <PostActions
        favorite={post.favoritedByMe}
        onToggleFavorite={favorite.isPending ? undefined : () => favorite.mutate(post.id)}
        onEdit={canEdit ? () => setDraft(post.content) : undefined}
        likes={post.likes}
        comments={post.comments}
        liked={post.likedByMe}
        onToggleLike={onToggleLike}
        canDelete={Boolean(onDelete)}
        onDelete={onDelete}
      />
    </article>
  );
}
