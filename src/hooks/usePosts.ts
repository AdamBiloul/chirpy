import { useEffect, useState } from "react";
import { apiFetch } from "../api/client";
import type { Post } from "../types";

export function usePosts() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();

    apiFetch("/posts", { signal: ctrl.signal })
      .then((res) => res.json())
      .then((data: Post[]) => {
        if (!ctrl.signal.aborted) setPosts(data);
      })
      .catch((err: Error) => {
        if (!ctrl.signal.aborted && err.name !== "AbortError") setError(err);
      })
      .finally(() => {
        if (!ctrl.signal.aborted) setLoading(false);
      });

    return () => ctrl.abort();
  }, []);

  return { posts, loading, error };
}
