import type { ReactNode } from "react";
import "./Field.css";

interface FieldProps {
  id: string;
  label: string;
  children: ReactNode;
  hint?: string;
  error?: string | null;
}

export function Field({
  id,
  label,
  children,
  hint,
  error,
}: FieldProps) {
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
      </label>

      {children}

      {hint && (
        <small id={id + "-hint"} className="field__hint">
          {hint}
        </small>
      )}

      {error && (
        <p
          id={id + "-error"}
          className="field__error"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}
