import "./SuggestionItem.css";
import type { User } from "../types";
import { Avatar } from "./Avatar";

interface SuggestionItemProps {
  user: User;
}

export function SuggestionItem({ user }: SuggestionItemProps) {
  return (
    <li className="user-row">
      <Avatar user={user} size={38} />

      <div className="user-row__meta">
        <strong className="user-row__name">{user.displayName}</strong>
        <span className="user-row__handle">@{user.username}</span>
      </div>

      <button type="button" className="btn btn--outline btn--sm">
        Suivre
      </button>
    </li>
  );
}