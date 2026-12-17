export const TOKEN_KEY = "chirpy.token";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

export async function apiFetch(path: string, options: RequestInit = {}): Promise<Response> {
  const headers = new Headers(options.headers);
  if (!headers.has("Content-Type")) headers.set("Content-Type", "application/json");
  const token = localStorage.getItem(TOKEN_KEY);
  const sendToken = token && !headers.has("Authorization");
  if (sendToken) {
    headers.set("Authorization", "Bearer " + token);
  }
  const res = await fetch(API_URL + path, { ...options, headers });
  // Une réponse tardive ne doit pas fermer la session d'un autre compte.
  if (res.status === 401 && sendToken && token === localStorage.getItem(TOKEN_KEY)) {
    window.dispatchEvent(new Event("chirpy:logout"));
  }
  if (!res.ok) {
    const body: { error?: string } = await res.json().catch(() => ({}));
    throw new Error(body.error ?? "HTTP " + res.status);
  }
  return res;
}
