import { FeedToolbar, type SortMode } from "../components/FeedToolbar";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Header } from "../components/Header";
import { Feed } from "../components/Feed";
import { Layout } from "../components/Layout";
import { Suggestions } from "../components/Suggestions";
import { NewPostForm } from "../components/NewPostForm";
import { useCreatePost } from "../hooks/useCreatePost";
import { useToggleLike } from "../hooks/useToggleLike";
import { useFollowing } from "../hooks/useFollowing";
import { usePosts } from "../hooks/usePosts";
import "../App.css";

export function FeedPage() {
  const { user: me } = useAuth();
  const { following, change } = useFollowing();
  const followed = following.data ?? [];
  const followingIds = followed.map(user => user.id);

  const createPost = useCreatePost();
  const toggleLike = useToggleLike();
  const [query, setQuery] = useState("");

  const [sort, setSort] = useState<SortMode>("recent");

  const search = query.trim().toLowerCase();
  const feed = usePosts(sort, search);
  const visiblePosts = feed.data?.pages.flatMap(page => page.posts) ?? [];
  // Un abonnement reste accessible même si le filtre masque les posts de son auteur.
  const authors = visiblePosts.map(post => post.author);
  const users = new Map([...authors, ...followed].map(user => [user.id, user]));
  if (me) users.delete(me.id);

  if (!me) return null;

  return (
    <Layout
      header={<Header />}
      sidebar={
        <Suggestions
          users={[...users.values()]}
          followingIds={followingIds}
          onToggleFollow={following.data && !change.isPending ? change.mutate : undefined}
        />
      }
    >
      {following.isPending && <p role="status">Chargement des abonnements…</p>}
      {following.error && (
        <p role="alert">
          {following.error.message}{" "}
          <button className="btn btn--outline btn--sm" onClick={() => following.refetch()}>
            Réessayer
          </button>
        </p>
      )}
      {change.error && <p role="alert">{change.error.message}</p>}
      {following.data && (
        <p className="following-count" aria-live="polite">
          Vous suivez {followingIds.length} compte{followingIds.length !== 1 ? "s" : ""}
        </p>
      )}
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
