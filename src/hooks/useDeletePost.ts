import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "../api/client";

export function useDeletePost() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await apiFetch("/posts/" + encodeURIComponent(id), { method: "DELETE" });
    },
    onSuccess: () => client.invalidateQueries({ queryKey: ["posts"] }),
  });
}
