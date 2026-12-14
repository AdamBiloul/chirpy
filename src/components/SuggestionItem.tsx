import "./SuggestionItem.css";
import type { User } from "../types";
import { Avatar } from "./Avatar";

interface SuggestionItemProps {
  user: User;
}

export function SuggestionItem({ user }: SuggestionItemProps) {
  return (
    <li className="suggestion-item">
      <Avatar user={user} size={38} />

      <div className="suggestion-info">
        <strong>{user.displayName}</strong>
        <span>@{user.username}</span>
      </div>

      <button type="button" className="follow-button">
        Suivre
      </button>
    </li>
  );
}