import { useState } from "react";
import { useTodo } from "../hooks/useTodo";

export default function TodoForm() {
  const [text, setText] = useState("");
  const { createTodo, loading } = useTodo();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!text.trim()) return;

    createTodo(text);
    setText("");
  }

  return (
      <form onSubmit={handleSubmit} className="space-x-5 mb-3">
        <input
          type="text"
          placeholder="add task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={loading}
          className="border rounded-sm p-1"
        />
        <button type="submit" className="bg-white" disabled={loading}>
          Add
        </button>
      </form>
  );
}
