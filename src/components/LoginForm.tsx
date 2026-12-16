import { useState, type FormEvent } from "react";
import { apiFetch } from "../api/client";
import { saveToken } from "../api/auth";
import "./LoginForm.css";

export function LoginForm({ onLogin }: { onLogin: () => void }) {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = new FormData(event.currentTarget);
    setPending(true);
    setError("");
    try {
      const response = await apiFetch("/auth/login", {
        method: "POST",
        body: JSON.stringify({
          username: String(form.get("username")).trim(),
          password: form.get("password"),
        }),
      });
      const { token }: { token: unknown } = await response.json();
      if (typeof token !== "string" || !token) throw new Error("Session invalide");
      saveToken(token);
      onLogin();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Connexion impossible");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="login">
      <form onSubmit={login}>
        <h1>Chirpy</h1>
        <p>Connecte-toi pour retrouver ton fil et tes favoris.</p>
        <label>Nom d’utilisateur
          <input name="username" autoComplete="username" required />
        </label>
        <label>Mot de passe
          <input name="password" type="password" autoComplete="current-password" required />
        </label>
        {error && <p role="alert">{error}</p>}
        <button className="btn btn--primary" disabled={pending} type="submit">
          {pending ? "Connexion…" : "Se connecter"}
        </button>
      </form>
    </main>
  );
}
