import { useState } from "react";

export function TodoList() {
  const [todos, setTodos] = useState<string[]>([]);

  function add(t: string) {
    setTodos((prev) => [...prev, t]);
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => add(`Tâche ${todos.length + 1}`)}
      >
        Ajouter une tâche
      </button>

      <ul>
        {todos.map((todo) => (
          <li key={todo}>{todo}</li>
        ))}
      </ul>
    </div>
  );
}