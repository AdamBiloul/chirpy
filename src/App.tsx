import { useState } from "react";
import { Header } from "./components/Header";
import { Feed } from "./components/Feed";
import { Layout } from "./components/Layout";
import { Suggestions } from "./components/Suggestions";
import { posts as initialPosts, users } from "./data/seed";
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

  return (
    <Layout
      header={<Header />}
      sidebar={<Suggestions users={users} />}
    >
      <Feed
        posts={posts}
        onToggleLike={toggleLike}
      />
    </Layout>
  );
}

export default App;