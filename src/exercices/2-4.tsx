import { useState } from "react";
import type { Post } from "../types";

interface SearchablePostsProps {
  posts: Post[];
}

export function SearchablePosts({
  posts,
}: SearchablePostsProps) {
  const [query, setQuery] = useState("");

  const results = posts.filter((p) =>
    p.content.toLowerCase().includes(
      query.trim().toLowerCase()
    )
  );

  return (
    <>
      <label>
        <span className="sr-only">Rechercher une publication</span>
        <input
        placeholder="Rechercher une publication..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      </label>

      <ul>
        {results.map((p) => (
          <li key={p.id}>{p.content}</li>
        ))}
      </ul>
    </>
  );
}