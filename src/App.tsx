import { FeedToolbar, type SortMode } from "./components/FeedToolbar";
import { useState } from "react";
import { Header } from "./components/Header";
import { Feed } from "./components/Feed";
import { Layout } from "./components/Layout";
import { Suggestions } from "./components/Suggestions";
import { users } from "./data/seed";
import { usePosts } from "./hooks/usePosts";
import "./App.css";

function App() {
  const [followingIds, setFollowingIds] = useState<string[]>([]);

  function toggleFollow(userId: string) {
    setFollowingIds((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId]
    );
  }

  const { posts, loading, error } = usePosts();
  const [query, setQuery] = useState("");

  const [sort, setSort] = useState<SortMode>("recent");

  if (loading) return <p role="status">Chargement…</p>;
  if (error) return <p role="alert">Erreur : {error.message}</p>;

  const search = query.trim().toLowerCase();

  const visiblePosts = posts
    .filter((post) =>
      post.content.toLowerCase().includes(search)
    )
    .sort((a, b) =>
      sort === "recent"
        ? Date.parse(b.createdAt) - Date.parse(a.createdAt)
        : b.likes - a.likes
    );

  return (
    <Layout
      header={<Header followingCount={followingIds.length} />}
      sidebar={
        <Suggestions
          users={users}
          followingIds={followingIds}
          onToggleFollow={toggleFollow}
        />
      }
    >
      <FeedToolbar
        query={query}
        onQueryChange={setQuery}
        sort={sort}
        onSortChange={setSort}
      />

      {search !== "" && visiblePosts.length === 0 ? (
        <p className="feed-empty" role="status">
          Aucun post ne contient « {query.trim()} ».
        </p>
      ) : (
        <Feed posts={visiblePosts} />
      )}
    </Layout>
  );
}

export default App;
