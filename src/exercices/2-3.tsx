import { useState } from "react";

export function LikeButton() {
  const [like, setLike] = useState({
    count: 0,
    byMe: false,
  });

  function toggle() {
    setLike((prev) => ({
      byMe: !prev.byMe,
      count: prev.byMe
        ? prev.count - 1
        : prev.count + 1,
    }));
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={like.byMe}
    >
      {like.byMe ? "♥" : "♡"} {like.count}
    </button>
  );
}