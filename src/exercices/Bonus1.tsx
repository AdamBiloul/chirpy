import { useState } from "react";

interface Post {
  id: string;
  content: string;
}

export function PostList() {
  const [posts, setPosts] = useState<Post[]>([]);

  function addPost() {
    setPosts([
      { id: "p-1", content: "Hello" }
    ]);
  }

  return (
    <div>
      <button type="button" onClick={addPost}>
        Ajouter un post
      </button>

      {posts.map((post) => (
        <p key={post.id}>{post.content}</p>
      ))}
    </div>
  );
}