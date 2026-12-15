interface TodoItemProps {
  id: string;
  text: string;
  onDelete: (id: string) => void;
}

export function TodoItem({
  id,
  text,
  onDelete,
}: TodoItemProps) {
  return (
    <li>
      {text}

      <button
        type="button"
        onClick={() => onDelete(id)}
      >
        Supprimer
      </button>
    </li>
  );
}