import "./PostActions.css";

interface PostActionsProps {
  likes: number;
  comments?: number | undefined;
  liked: boolean;
  favorite: boolean;
  onToggleFavorite?: () => void;
  canDelete: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
  onToggleLike?: () => void;
}

export function PostActions({
  likes,
  comments,
  liked,
  favorite,
  onToggleFavorite,
  onToggleLike,
  canDelete,
  onEdit,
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

      <button
        type="button"
        className="post-actions__btn"
        aria-pressed={favorite}
        disabled={!onToggleFavorite}
        onClick={onToggleFavorite}
      >
        <span aria-hidden="true">{favorite ? "★" : "☆"}</span> Favori
      </button>

      {comments !== undefined && (
        <button type="button" className="post-actions__btn">
          💬 {comments}
        </button>
      )}
      {onEdit && (
        <button type="button" className="post-actions__btn" onClick={onEdit}>
          Modifier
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
