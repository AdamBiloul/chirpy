import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "../api/client";

export function useEditPost() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, content }: { id: string; content: string }) => {
      await apiFetch("/posts/" + encodeURIComponent(id), {
        method: "PATCH",
        body: JSON.stringify({ content }),
      });
    },
    onSuccess: () => client.invalidateQueries({ queryKey: ["posts"] }),
  });
}
