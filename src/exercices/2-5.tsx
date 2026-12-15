import type { FormEvent } from "react";

export function Form() {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const data = new FormData(e.currentTarget);
    const content = String(data.get("content") ?? "");

    console.log(content);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        <span className="sr-only">Votre message</span>
        <input
        name="content"
        placeholder="Écrire un message..."
      />
      </label>

      <button type="submit">
        OK
      </button>
    </form>
  );
}