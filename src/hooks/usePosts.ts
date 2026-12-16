import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "../api/client";
import type { Post } from "../types";

export function usePosts() {
  return useQuery({
    queryKey: ["posts"],
    queryFn: async ({ signal }): Promise<Post[]> => {
      const response = await apiFetch("/posts", { signal });
      return response.json();
    },
  });
}
