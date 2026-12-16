import { FeedToolbar, type SortMode } from "./components/FeedToolbar";
import { useState } from "react";
import { Header } from "./components/Header";
import { Feed } from "./components/Feed";
import { Layout } from "./components/Layout";
import { Suggestions } from "./components/Suggestions";
import { NewPostForm } from "./components/NewPostForm";
import { useCreatePost } from "./hooks/useCreatePost";
import { useToggleLike } from "./hooks/useToggleLike";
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

  const { data: posts = [], isPending, error } = usePosts();
  const createPost = useCreatePost();
  const toggleLike = useToggleLike();
  const [query, setQuery] = useState("");

  const [sort, setSort] = useState<SortMode>("recent");

  if (isPending) return <p role="status">Chargement…</p>;
  if (error) return <p role="alert">Erreur : {error.message}</p>;

  const users = Array.from(
    new Map(posts.map(({ author }) => [author.id, author] as const)).values()
  );

  const search = query.trim().toLowerCase();

  const visiblePosts = posts
    .filter((post) =>
      (sort !== "favorites" || post.favoritedByMe) &&
      post.content.toLowerCase().includes(search)
    )
    .sort((a, b) =>
      sort !== "popular"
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
      <NewPostForm
        onCreate={(content, onSuccess) => createPost.mutate(content, { onSuccess })}
        pending={createPost.isPending}
        serverError={createPost.error?.message}
        onEdit={createPost.reset}
      />
      <FeedToolbar
        query={query}
        onQueryChange={setQuery}
        sort={sort}
        onSortChange={setSort}
      />

      {toggleLike.error && <p role="alert">{toggleLike.error.message}</p>}
      {search !== "" && visiblePosts.length === 0 ? (
        <p className="feed-empty" role="status">
          Aucun post ne contient « {query.trim()} ».
        </p>
      ) : sort === "favorites" && visiblePosts.length === 0 ? (
        <p className="feed-empty" role="status">Aucun favori pour le moment.</p>
      ) : (
        <Feed
          posts={visiblePosts}
          onToggleLike={toggleLike.isPending ? undefined : (id) => toggleLike.mutate(id)}
        />
      )}
    </Layout>
  );
}

export default App;
