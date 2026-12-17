import { useState, type FormEvent } from "react";
import { Link, Navigate, useLocation, useNavigate, type Location } from "react-router";
import { Field } from "../components/Field";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import "../components/LoginForm.css";

export function LoginPage() {
  const { status, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: Location } | null)?.from ?? "/feed";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError("");
    try {
      await login(username.trim(), password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Connexion impossible");
      setPending(false);
    }
  }

  if (status === "loading") return <p role="status">Vérification de la session…</p>;
  // Pendant l'envoi, handleSubmit choisit la destination après authentification.
  if (status === "authed" && !pending) return <Navigate to="/feed" replace />;

  return (
    <Layout header={<Header />}>
      <div className="login">
        <form onSubmit={handleSubmit}>
          <h2>Connexion</h2>
          <p>Connecte-toi pour retrouver ton fil et tes favoris.</p>
          <Field id="username" label="Identifiant">
            <input
              id="username" name="username" autoComplete="username" required
              value={username} onChange={e => setUsername(e.target.value)}
            />
          </Field>
          <Field id="password" label="Mot de passe">
            <input
              id="password" name="password" type="password" autoComplete="current-password" required
              value={password} onChange={e => setPassword(e.target.value)}
            />
          </Field>
          {error && <p role="alert">{error}</p>}
          <button className="btn btn--primary" disabled={pending} type="submit">
            {pending ? "Connexion…" : "Se connecter"}
          </button>
          <p>Pas encore de compte ? <Link to="/register">Créer un compte</Link></p>
        </form>
      </div>
    </Layout>
  );
}
