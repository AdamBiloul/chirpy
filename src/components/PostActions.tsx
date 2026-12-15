import "./PostActions.css";

interface PostActionsProps {
  likes: number;
  comments: number;
  liked: boolean;
  onToggleLike: () => void;
}

export function PostActions({
  likes,
  comments,
  liked,
  onToggleLike,
}: PostActionsProps) {
  return (
    <footer className="post-actions">
      <button
        type="button"
        className="post-actions__btn"
        aria-pressed={liked}
        onClick={onToggleLike}
      >
        {liked ? "♥" : "♡"} {likes}
      </button>

      <button
        type="button"
        className="post-actions__btn"
      >
        💬 {comments}
      </button>
    </footer>
  );
}