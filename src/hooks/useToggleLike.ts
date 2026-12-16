import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "../api/client";
import type { Post } from "../types";

export function useToggleLike() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (postId: string): Promise<Post> => {
      const response = await apiFetch(`/posts/${encodeURIComponent(postId)}/like`, {
        method: "POST",
      });
      return response.json();
    },
    onMutate: async (postId) => {
      await qc.cancelQueries({ queryKey: ["posts"] });
      const previous = qc.getQueryData<Post[]>(["posts"])?.find(p => p.id === postId);
      qc.setQueryData<Post[]>(["posts"], posts => posts?.map(post =>
        post.id === postId
          ? { ...post, likedByMe: !post.likedByMe, likes: post.likes + (post.likedByMe ? -1 : 1) }
          : post
      ));
      return previous;
    },
    onError: (_error, postId, previous) => {
      if (!previous) return;
      qc.setQueryData<Post[]>(["posts"], posts => posts?.map(post =>
        post.id === postId
          ? { ...post, likedByMe: previous.likedByMe, likes: previous.likes }
          : post
      ));
    },
    onSettled: () => qc.invalidateQueries({ queryKey: ["posts"] }),
  });
}
