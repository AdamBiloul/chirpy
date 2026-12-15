import { FeedToolbar, type SortMode } from "./components/FeedToolbar";
import { useState } from "react";
import { Header } from "./components/Header";
import { Feed } from "./components/Feed";
import { Layout } from "./components/Layout";
import { Suggestions } from "./components/Suggestions";
import { NewPostForm } from "./components/NewPostForm";
import {
  posts as initialPosts,
  users,
  currentUser,
} from "./data/seed";
import type { Post } from "./types";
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

  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [query, setQuery] = useState("");

  const [sort, setSort] = useState<SortMode>("recent");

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

  function toggleLike(postId: string) {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              likedByMe: !p.likedByMe,
              likes: p.likedByMe
                ? p.likes - 1
                : p.likes + 1,
            }
          : p
      )
    );
  }

  function handleDelete(postId: string) {
    setPosts((prev) =>
      prev.filter((post) =>
        post.id !== postId ||
        post.author.id !== currentUser.id
      )
    );
  }

  function handleCreate(content: string) {
    const newPost: Post = {
      id: crypto.randomUUID(),
      kind: "text",
      author: currentUser,
      content,
      createdAt: new Date().toISOString(),
      likes: 0,
      comments: 0,
      likedByMe: false,
    };

    setPosts((prev) => [newPost, ...prev]);
  }

  return (
    <Layout
      header={<Header followingCount={followingIds.length} />}
      sidebar={<Suggestions
          users={users}
          followingIds={followingIds}
          onToggleFollow={toggleFollow}
        />}
    >
      <NewPostForm onCreate={handleCreate} />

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
  <Feed
    posts={visiblePosts}
    onToggleLike={toggleLike}
    onDelete={handleDelete}
  />
)}
    </Layout>
  );
}

export default App;