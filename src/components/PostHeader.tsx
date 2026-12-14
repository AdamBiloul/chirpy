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
    <header className="post-header">
      <Avatar user={author} />

      <div>
        <strong>{author.displayName}</strong>
        <span> @{author.username}</span>

        <time dateTime={createdAt}>
          {formatRelativeTime(createdAt)}
        </time>
      </div>
    </header>
  );
}