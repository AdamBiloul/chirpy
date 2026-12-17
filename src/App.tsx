import { FeedToolbar, type SortMode } from "./components/FeedToolbar";
import { useState } from "react";
import { AuthProvider } from "./context/AuthProvider";
import { useAuth } from "./context/AuthContext";
import { LoginForm } from "./components/LoginForm";
import type { User } from "./types";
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
  return <AuthProvider><Session /></AuthProvider>;
}

function Session() {
  const { status, user, logout } = useAuth();
  if (status === "loading") return <p role="status">Vérification de la session…</p>;
  if (!user) return <LoginForm />;
  return <Timeline me={user} logout={logout} />;
}

function Timeline({ me, logout }: { me: User; logout: () => void }) {
  const [followingIds, setFollowingIds] = useState<string[]>([]);

  function toggleFollow(userId: string) {
    setFollowingIds((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId]
    );
  }

  const createPost = useCreatePost();
  const toggleLike = useToggleLike();
  const [query, setQuery] = useState("");

  const [sort, setSort] = useState<SortMode>("recent");

  const search = query.trim().toLowerCase();
  const feed = usePosts(sort, search);
  const visiblePosts = feed.data?.pages.flatMap(page => page.posts) ?? [];
  const users = Array.from(
    new Map(visiblePosts.map(({ author }) => [author.id, author] as const)).values()
  );

  return (
    <Layout
      header={<Header followingCount={followingIds.length} username={me.username} onLogout={logout} />}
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
      {feed.error && <p role="alert">{feed.error.message}</p>}
      {feed.isPending ? (
        <p role="status">Chargement…</p>
      ) : !feed.data ? (
        <button type="button" onClick={() => feed.refetch()}>Réessayer</button>
      ) : search !== "" && visiblePosts.length === 0 ? (
        <p className="feed-empty" role="status">
          Aucun post ne contient « {query.trim()} ».
        </p>
      ) : sort === "favorites" && visiblePosts.length === 0 ? (
        <p className="feed-empty" role="status">Aucun favori pour le moment.</p>
      ) : (
        <Feed
          currentUserId={me.id}
          posts={visiblePosts}
          onToggleLike={toggleLike.isPending ? undefined : (id) => toggleLike.mutate(id)}
        />
      )}
      {feed.hasNextPage && (
        <button
          className="segmented__btn load-more"
          type="button"
          disabled={feed.isFetching || toggleLike.isPending}
          onClick={() => feed.fetchNextPage()}
        >
          {feed.isFetchingNextPage ? "Chargement…" : "Charger plus"}
        </button>
      )}
    </Layout>
  );
}

export default App;
