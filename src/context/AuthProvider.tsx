import { useCallback, useEffect, useReducer, type ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { apiFetch, TOKEN_KEY } from "../api/client";
import type { User } from "../types";
import { AuthContext, type AuthState, type AuthAction } from "./AuthContext";

function authReducer(_state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "login":
      return { status: "authed", user: action.user };
    case "logout":
      return { status: "anon" };
  }
}

function initAuth(): AuthState {
  return localStorage.getItem(TOKEN_KEY) ? { status: "loading" } : { status: "anon" };
}

interface AuthResponse {
  token: string;
  user: User;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, undefined, initAuth);
  const queryClient = useQueryClient();

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    queryClient.clear();
    dispatch({ type: "logout" });
  }, [queryClient]);

  useEffect(() => {
    window.addEventListener("chirpy:logout", logout);
    return () => window.removeEventListener("chirpy:logout", logout);
  }, [logout]);

  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === TOKEN_KEY || event.key === null) window.location.reload();
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) return;
    const controller = new AbortController();
    // Un second F5 pendant la vérification ne doit pas effacer la session.
    const cancel = () => controller.abort();
    window.addEventListener("pagehide", cancel);
    apiFetch("/auth/me", { signal: controller.signal })
      .then(response => response.json())
      .then((user: User) => dispatch({ type: "login", user }))
      .catch((error: Error) => {
        if (!controller.signal.aborted && error.name !== "AbortError") logout();
      });
    return () => {
      window.removeEventListener("pagehide", cancel);
      cancel();
    };
  }, [logout]);

  async function authenticate(path: string, body: object) {
    const response = await apiFetch(path, { method: "POST", body: JSON.stringify(body) });
    const { token, user }: AuthResponse = await response.json();
    localStorage.setItem(TOKEN_KEY, token);
    queryClient.clear();
    dispatch({ type: "login", user });
  }

  function login(username: string, password: string) {
    return authenticate("/auth/login", { username, password });
  }

  function register(username: string, password: string, displayName: string) {
    return authenticate("/auth/register", { username, password, displayName });
  }

  const user = state.status === "authed" ? state.user : null;
  return (
    <AuthContext.Provider value={{ status: state.status, user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
