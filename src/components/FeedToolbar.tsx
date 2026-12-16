import "./FeedToolbar.css";

export type SortMode = "recent" | "popular" | "favorites";

interface FeedToolbarProps {
  query: string;
  onQueryChange: (value: string) => void;
  sort: SortMode;
  onSortChange: (value: SortMode) => void;
}

export function FeedToolbar({
  query,
  onQueryChange,
  sort,
  onSortChange,
}: FeedToolbarProps) {
  return (
    <div className="feed-toolbar">
      <label htmlFor="search" className="sr-only">
        Rechercher dans les publications
      </label>

      <input
        id="search"
        type="search"
        placeholder="Rechercher dans le fil..."
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
      />

      <div className="segmented">
        <button
          type="button"
          className="segmented__btn"
          aria-pressed={sort === "recent"}
          onClick={() => onSortChange("recent")}
        >
          Récents
        </button>

        <button
          type="button"
          className="segmented__btn"
          aria-pressed={sort === "popular"}
          onClick={() => onSortChange("popular")}
        >
          Populaires
        </button>
        <button
          type="button"
          className="segmented__btn"
          aria-pressed={sort === "favorites"}
          onClick={() => onSortChange("favorites")}
        >
          Favoris
        </button>
      </div>
    </div>
  );
}
