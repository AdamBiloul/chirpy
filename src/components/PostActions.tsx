import "./PostActions.css";
interface PostActionsProps {
  likes: number;
  comments: number;
}

export function PostActions({
  likes,
  comments,
}: PostActionsProps) {
  return (
    <footer className="post-actions">
      <button type="button">
        ❤️ {likes}
      </button>

      <button type="button">
        💬 {comments}
      </button>
    </footer>
  );
}