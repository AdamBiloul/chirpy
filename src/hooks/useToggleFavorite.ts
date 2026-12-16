import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "../api/client";

export function useToggleFavorite() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async (postId: string) => {
      await apiFetch("/posts/" + encodeURIComponent(postId) + "/favorite", {
        method: "POST",
      });
    },
    onSuccess: () => client.invalidateQueries({ queryKey: ["posts"] }),
  });
}
