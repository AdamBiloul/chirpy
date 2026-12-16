import "./PostActions.css";

interface PostActionsProps {
  likes: number;
  comments?: number | undefined;
  liked: boolean;
  canDelete: boolean;
  onDelete?: () => void;
  onToggleLike?: () => void;
}

export function PostActions({
  likes,
  comments,
  liked,
  onToggleLike,
  canDelete,
  onDelete,
}: PostActionsProps) {
  return (
    <footer className="post-actions">
      <button
        type="button"
        className="post-actions__btn"
        aria-pressed={liked}
        disabled={!onToggleLike}
        onClick={onToggleLike}
      >
        {liked ? "♥" : "♡"} {likes}
      </button>

      {comments !== undefined && (
        <button type="button" className="post-actions__btn">
          💬 {comments}
        </button>
      )}
      {canDelete && onDelete && (
        <button
          type="button"
          className="post-actions__btn post-actions__delete"
          onClick={onDelete}
        >
          Supprimer
        </button>
      )}
    </footer>
  );
}
