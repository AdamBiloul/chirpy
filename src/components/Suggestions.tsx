import "./Suggestions.css";
import type { User } from "../types";
import { SuggestionItem } from "./SuggestionItem";

interface SuggestionsProps {
  users: User[];
}

export function Suggestions({ users }: SuggestionsProps) {
  return (
    <section className="suggestions">
      <h2 className="suggestions__title">Qui suivre</h2>

      <ul className="suggestions__list">
        {users.map((user) => (
          <SuggestionItem key={user.id} user={user} />
        ))}
      </ul>
    </section>
  );
}