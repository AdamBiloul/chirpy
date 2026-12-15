import "./FeedToolbar.css";

interface FeedToolbarProps {
  query: string;
  onQueryChange: (value: string) => void;
}

export function FeedToolbar({
  query,
  onQueryChange,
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
    </div>
  );
}