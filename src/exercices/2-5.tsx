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
      <input
        name="content"
        placeholder="Écrire un message..."
      />

      <button type="submit">
        OK
      </button>
    </form>
  );
}