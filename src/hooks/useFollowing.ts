import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "../api/client";
import type { User } from "../types";

export function useFollowing() {
  const client = useQueryClient();
  const queryKey = ["following"];
  const path = "/users/me/following";
  const following = useQuery({
    queryKey,
    queryFn: async ({ signal }): Promise<User[]> =>
      (await apiFetch(path, { signal })).json(),
  });

  const change = useMutation({
    mutationFn: async (userId: string) => {
      const followed = following.data?.some(user => user.id === userId);
      await apiFetch(path + "/" + encodeURIComponent(userId), {
        method: followed ? "DELETE" : "PUT",
      });
    },
    onSuccess: () => client.invalidateQueries({ queryKey }),
  });

  return { following, change };
}
