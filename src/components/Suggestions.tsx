import "./Suggestions.css";
import type { User } from "../types";
import { SuggestionItem } from "./SuggestionItem";

interface SuggestionsProps {
  users: User[];
  followingIds: string[];
  onToggleFollow?: (userId: string) => void;
}

export function Suggestions({
  users,
  followingIds,
  onToggleFollow,
}: SuggestionsProps) {
  return (
    <section className="suggestions">
      <h2 className="suggestions__title">Qui suivre</h2>

      <ul className="suggestions__list">
        {users.map((user) => (
          <SuggestionItem
            key={user.id}
            user={user}
            isFollowing={followingIds.includes(user.id)}
            onToggleFollow={onToggleFollow}
          />
        ))}
      </ul>
    </section>
  );
}
