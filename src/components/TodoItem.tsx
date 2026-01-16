import { useState } from "react";
import { useTodo } from "../hooks/useTodo";
import type { Todo } from "../types/todo";

export default function TodoItem({ todo }: { todo: Todo }) {
  const { updateTodo, deleteTodo, toggleComplete, loading } = useTodo();
  const [edit, setEdit] = useState(false);
  const [text, setText] = useState(todo.text);

  function handleUpdate() {
    updateTodo(todo.id, text);
    setEdit(false);
  }

  return (
    <div className="mt-1 w-3xs flex justify-around space-x-3">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleComplete(todo.id)}
      />

      {edit ? (
        <>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={loading}
            className="border rounded-sm m-1 p-0 w-30"
          />
          <button onClick={handleUpdate} disabled={loading}>
            Save
          </button>
        </>
      ) : (
        <div className="w-2/3 flex justify-between items-center mx-1">
          <span className={`${todo.completed ? "line-through w-30 truncate" : "w-30 truncate"}`}>
            {todo.text}
          </span>
          <button onClick={() => setEdit(true)} disabled={loading}>
            Edit
          </button>
        </div>
      )}
      <button onClick={() => deleteTodo(todo.id)} disabled={loading}>
        Delete
      </button>
    </div>
  );
}
