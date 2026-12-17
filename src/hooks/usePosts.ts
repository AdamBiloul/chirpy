import { useInfiniteQuery } from "@tanstack/react-query";
import { apiFetch } from "../api/client";
import type { SortMode } from "../components/FeedToolbar";
import type { Post } from "../types";

export interface PostPage {
  posts: Post[];
  nextOffset?: number;
}

export function usePosts(sort: SortMode = "recent", search = "") {
  return useInfiniteQuery({
    queryKey: ["posts", sort, search],
    initialPageParam: 0,
    queryFn: async ({ pageParam, signal }): Promise<PostPage> => {
      const params = new URLSearchParams({
        limit: "10", offset: String(pageParam), sort, search,
      });
      const response = await apiFetch("/posts?" + params, { signal });
      const posts: Post[] = await response.json();
      return response.headers.get("X-Has-More") === "true" && posts.length
        ? { posts, nextOffset: pageParam + posts.length }
        : { posts };
    },
    getNextPageParam: page => page.nextOffset,
  });
}
