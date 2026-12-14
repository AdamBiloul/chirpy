import type { User } from "../types";
import { Avatar } from "./Avatar";

interface PostHeaderProps {
  author: User;
  createdAt: string;
}

export function PostHeader({ author, createdAt }: PostHeaderProps) {
  return (
    <header className="post-header">
      <Avatar user={author} />

      <div>
        <strong>{author.displayName}</strong>
        <span> @{author.username}</span>

        <time dateTime={createdAt}>
          {" "}
          {new Date(createdAt).toLocaleString("fr-FR", {
            dateStyle: "short",
            timeStyle: "short",
          })}
        </time>
      </div>
    </header>
  );
}