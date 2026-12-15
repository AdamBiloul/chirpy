import "./PostHeader.css";
import type { User } from "../types";
import { Avatar } from "./Avatar";
import { formatRelativeTime } from "../utils/date";

interface PostHeaderProps {
  author: User;
  createdAt: string;
}

export function PostHeader({
  author,
  createdAt,
}: PostHeaderProps) {
  return (
    <header className="post-card__header">
      <Avatar user={author} />

      <div className="post-card__meta">
        <strong className="post-card__name">{author.displayName}</strong>
        <span className="post-card__sub"> @{author.username}</span>

        <time className="post-card__sub" dateTime={createdAt}>
          {formatRelativeTime(createdAt)}
        </time>
      </div>
    </header>
  );
}