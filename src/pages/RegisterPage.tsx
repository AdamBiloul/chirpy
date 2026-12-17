import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import { z } from "zod";
import { Field } from "../components/Field";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { registerSchema } from "../schemas/register";
import "../components/LoginForm.css";

type FormValues = z.infer<typeof registerSchema>;

export function RegisterPage() {
  const { status, register } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState<FormValues>({ username: "", displayName: "", password: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string[]>>>({});
  const [serverError, setServerError] = useState("");
  const [pending, setPending] = useState(false);

  function update(field: keyof FormValues, value: string) {
    setValues({ ...values, [field]: value });
    setErrors({ ...errors, [field]: undefined });
    setServerError("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setServerError("");
    const result = registerSchema.safeParse(values);
    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }

    const { username, password, displayName } = result.data;
    setPending(true);
    try {
      await register(username, password, displayName);
      navigate("/feed", { replace: true });
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Inscription impossible");
      setPending(false);
    }
  }

  if (status === "loading") return <p role="status">Vérification de la session…</p>;
  // Pendant l'envoi, handleSubmit choisit la destination après authentification.
  if (status === "authed" && !pending) return <Navigate to="/feed" replace />;

  return (
    <Layout header={<Header />}>
      <div className="login">
        <form onSubmit={handleSubmit} noValidate>
          <h2>Créer un compte</h2>
          <Field id="username" label="Identifiant" error={errors.username?.[0]}>
            <input
              id="username" name="username" autoComplete="username" required
              aria-invalid={!!errors.username} aria-describedby={errors.username && "username-error"}
              value={values.username} onChange={e => update("username", e.target.value)}
            />
          </Field>
          <Field id="displayName" label="Nom affiché" error={errors.displayName?.[0]}>
            <input
              id="displayName" name="displayName" autoComplete="nickname" required
              aria-invalid={!!errors.displayName} aria-describedby={errors.displayName && "displayName-error"}
              value={values.displayName} onChange={e => update("displayName", e.target.value)}
            />
          </Field>
          <Field id="password" label="Mot de passe" error={errors.password?.[0]}>
            <input
              id="password" name="password" type="password" autoComplete="new-password" required
              aria-invalid={!!errors.password} aria-describedby={errors.password && "password-error"}
              value={values.password} onChange={e => update("password", e.target.value)}
            />
          </Field>
          {serverError && <p role="alert">{serverError}</p>}
          <button className="btn btn--primary" disabled={pending} type="submit">
            {pending ? "Inscription…" : "Créer un compte"}
          </button>
          <p>Déjà un compte ? <Link to="/login">Se connecter</Link></p>
        </form>
      </div>
    </Layout>
  );
}
