import { useState, type FormEvent } from "react";
import { useAuth } from "../context/AuthContext";
import "./LoginForm.css";

export function LoginForm() {
  const { login } = useAuth();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = new FormData(event.currentTarget);
    setPending(true);
    setError("");
    try {
      await login(String(form.get("username")).trim(), String(form.get("password")));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Connexion impossible");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="login">
      <form onSubmit={handleSubmit}>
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
