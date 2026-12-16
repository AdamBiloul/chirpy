import { getToken } from "./auth";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

export async function apiFetch(path: string, options: RequestInit = {}): Promise<Response> {
  const headers = new Headers(options.headers);
  if (!headers.has("Content-Type")) headers.set("Content-Type", "application/json");
  const token = path === "/auth/login" ? null : getToken();
  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", "Bearer " + token);
  }
  const res = await fetch(API_URL + path, { ...options, headers });
  if (!res.ok) {
    const body: { error?: string } = await res.json().catch(() => ({}));
    throw new Error(body.error ?? "HTTP " + res.status);
  }
  return res;
}
