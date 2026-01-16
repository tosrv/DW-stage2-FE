import { useState, type ReactNode } from "react";
import type { Todo } from "../types/todo";
import { TodoContext } from "./TodoContext";

type Props = {
  children: ReactNode;
};

export function TodoProvider({ children }: Props) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);
  const [idCounter, setIdCounter] = useState(1);

  function createTodo(text: string) {
    setLoading(true);
    const newTodo: Todo = { id: idCounter, text, completed: false };
    setTodos((prev) => [newTodo, ...prev]);
    setIdCounter((prev) => prev + 1);
    setTimeout(() => {
      setLoading(false);
    }, 500);
  }

  function updateTodo(id: number, text: string) {
    setLoading(true);
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text } : todo))
    );
    setTimeout(() => {
      setLoading(false);
    }, 500);
  }

  function deleteTodo(id: number) {
    setLoading(true);
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
    setTimeout(() => {
      setLoading(false);
    }, 500);
  }

  function toggleComplete(id: number) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  return (
    <TodoContext.Provider
      value={{
        todos,
        createTodo,
        updateTodo,
        deleteTodo,
        toggleComplete,
        loading,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}
