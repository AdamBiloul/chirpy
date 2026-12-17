import { useEffect } from "react";
import { useParams } from "react-router";
import { Feed } from "../components/Feed";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { usePosts } from "../hooks/usePosts";
import { useToggleLike } from "../hooks/useToggleLike";
import "./ProfilePage.css";

export function ProfilePage() {
  const { username = "" } = useParams();
  const { user } = useAuth();
  const feed = usePosts();
  const { hasNextPage, isFetching, isError, fetchNextPage } = feed;
  const like = useToggleLike();

  // Le fil charge dix posts à la fois. Le profil doit compter toutes les pages.
  useEffect(() => {
    if (hasNextPage && !isFetching && !isError) void fetchNextPage();
  }, [hasNextPage, isFetching, isError, fetchNextPage]);

  const posts = feed.data?.pages.flatMap(page => page.posts)
    .filter(post => post.author.username === username.toLowerCase()) ?? [];
  const author = posts[0]?.author;
  const likes = posts.reduce((sum, post) => sum + post.likes, 0);

  if (!user) return null;

  return (
    <Layout header={<Header />}>
      {feed.error ? (
        <div role="alert">
          <p>{feed.error.message}</p>
          <button className="btn btn--outline" type="button" onClick={() => feed.refetch()}>
            Réessayer
          </button>
        </div>
      ) : feed.isPending || hasNextPage ? (
        <p role="status">Chargement du profil…</p>
      ) : (
        <>
          <section className="profile">
            <h2>{author?.displayName} @{author?.username ?? username}</h2>
            {author?.bio && <p>{author.bio}</p>}
            <p className="profile__stats">
              {posts.length} post{posts.length === 1 ? "" : "s"} · {likes} like{likes === 1 ? " reçu" : "s reçus"}
            </p>
          </section>
          {like.error && <p role="alert">{like.error.message}</p>}
          <Feed
            posts={posts}
            currentUserId={user.id}
            onToggleLike={like.isPending ? undefined : id => like.mutate(id)}
          />
        </>
      )}
    </Layout>
  );
}
