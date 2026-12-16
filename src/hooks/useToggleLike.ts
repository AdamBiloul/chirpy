import { useMutation, useQueryClient, type InfiniteData } from "@tanstack/react-query";
import { apiFetch } from "../api/client";
import type { Post } from "../types";
import type { PostPage } from "./usePosts";

type FeedData = InfiniteData<PostPage, number>;

function updateLike(data: FeedData, id: string, change: (post: Post) => Post) {
  return {
    ...data,
    pages: data.pages.map(page => ({
      ...page,
      posts: page.posts.map(post => post.id === id ? change(post) : post),
    })),
  };
}

export function useToggleLike() {
  const qc = useQueryClient();
  const filter = { queryKey: ["posts"] };
  return useMutation({
    mutationFn: async (postId: string): Promise<Post> => {
      const response = await apiFetch("/posts/" + encodeURIComponent(postId) + "/like", {
        method: "POST",
      });
      return response.json();
    },
    onMutate: async (postId) => {
      await qc.cancelQueries(filter);
      const previous = qc.getQueriesData<FeedData>(filter);
      qc.setQueriesData<FeedData>(filter, data => data && updateLike(data, postId, post => ({
        ...post,
        likedByMe: !post.likedByMe,
        likes: post.likes + (post.likedByMe ? -1 : 1),
      })));
      return previous;
    },
    onError: (_error, postId, previous) => {
      for (const [key, data] of previous ?? []) {
        const original = data?.pages.flatMap(page => page.posts).find(p => p.id === postId);
        if (!original) continue;
        qc.setQueryData<FeedData>(key, current => current && updateLike(current, postId, post => ({
          ...post, likedByMe: original.likedByMe, likes: original.likes,
        })));
      }
    },
    onSettled: () => qc.invalidateQueries(filter),
  });
}
