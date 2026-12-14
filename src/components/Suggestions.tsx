import "./Suggestions.css";
import type { User } from "../types";
import { SuggestionItem } from "./SuggestionItem";

interface SuggestionsProps {
  users: User[];
}

export function Suggestions({ users }: SuggestionsProps) {
  return (
    <section>
      <h2>Qui suivre</h2>

      <ul className="suggestions-list">
        {users.map((user) => (
          <SuggestionItem key={user.id} user={user} />
        ))}
      </ul>
    </section>
  );
}