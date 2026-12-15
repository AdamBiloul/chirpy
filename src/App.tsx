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
  const [posts, setPosts] = useState<Post[]>(initialPosts);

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
      header={<Header />}
      sidebar={<Suggestions users={users} />}
    >
      <NewPostForm onCreate={handleCreate} />

      <Feed
        posts={posts}
        onToggleLike={toggleLike}
      />
    </Layout>
  );
}

export default App;