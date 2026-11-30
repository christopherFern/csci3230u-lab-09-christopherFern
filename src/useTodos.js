import { useState } from "react";

const INITIAL_TODOS = [
  { id: 1, text: "Read the lab README", done: true },
  { id: 2, text: "Build the to-do list", done: false },
  { id: 3, text: "Add one of your own", done: false },
];

// A custom hook is a `use*` function that calls hooks. Your job: move the todos
// STATE and the three operations out of your old App and into here, so App
// stays thin. That move is "extracting a hook".
//
// TODO: replace the placeholder below with the real hook —
//   const [todos, setTodos] = useState(INITIAL_TODOS)
//   addTodo(text)   → append { id, text, done: false } (immutably, like Lab 08)
//   toggleTodo(id)  → flip `done` on the matching todo
//   deleteTodo(id)  → drop the matching todo
//   return { todos, addTodo, toggleTodo, deleteTodo }
export function useTodos() {
  const [todos, setTodos] = useState(INITIAL_TODOS);

  function addTodo(text) {
    setTodos((currentTodos) => {
      const highestId = currentTodos.reduce(
        (highest, todo) => Math.max(highest, todo.id),
        0,
      );

      return [
        ...currentTodos,
        { id: highestId + 1, text: text.trim(), done: false },
      ];
    });
  }

  function toggleTodo(id) {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    );
  }

  function deleteTodo(id) {
    setTodos((currentTodos) =>
      currentTodos.filter((todo) => todo.id !== id),
    );
  }

  return { todos, addTodo, toggleTodo, deleteTodo };
}
