import { Link } from "react-router";
import "./SuggestionItem.css";
import type { User } from "../types";
import { Avatar } from "./Avatar";

interface SuggestionItemProps {
  user: User;
  isFollowing: boolean;
  onToggleFollow?: (userId: string) => void;
}

export function SuggestionItem({
  user,
  isFollowing,
  onToggleFollow,
}: SuggestionItemProps) {
  return (
    <li className="user-row">
      <Avatar user={user} size={38} />

      <div className="user-row__meta">
        <Link to={`/profile/${user.username}`} className="user-row__name">
          {user.displayName}
        </Link>
        <span className="user-row__handle">
          @{user.username}
        </span>
      </div>

      <button
        type="button"
        className="btn btn--outline btn--sm"
        aria-pressed={isFollowing}
        disabled={!onToggleFollow}
        onClick={() => onToggleFollow?.(user.id)}
      >
        {isFollowing ? "Suivi" : "Suivre"}
      </button>
    </li>
  );
}
