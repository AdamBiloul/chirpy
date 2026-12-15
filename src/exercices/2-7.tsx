import { useState } from "react";

export function Todos() {
  const [todos, setTodos] = useState([
    { id: "a", text: "Apprendre React" },
    { id: "b", text: "Finir le TP" },
    { id: "c", text: "Se reposer" },
  ]);

  function remove(id: string) {
    setTodos((prev) =>
      prev.filter((t) => t.id !== id)
    );
  }

  return (
    <ul>
      {todos.map((t) => (
        <li key={t.id}>
          <label>
        <span className="sr-only">Modifier la tâche</span>
        <input defaultValue={t.text} />
      </label>

          <button
            type="button"
            onClick={() => remove(t.id)}
          >
            Supprimer
          </button>
        </li>
      ))}
    </ul>
  );
}