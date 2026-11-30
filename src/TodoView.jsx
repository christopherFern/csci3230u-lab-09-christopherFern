import { useParams } from "react-router-dom";
import TodoList from "./TodoList.jsx";

// This component is rendered by the route "/:filter" (see App.jsx). Read the
// filter straight from the URL and show only the matching todos.
//
// TODO:
//   const { filter } = useParams()   // "all" | "active" | "completed"
//   build `visible` from `todos`: active = not done, completed = done, all = everything
//   render <TodoList todos={visible} ... />
export default function TodoView({ todos, onToggle, onDelete }) {
  const { filter } = useParams();

  let visible = todos;

  if (filter === "active") {
    visible = todos.filter((todo) => !todo.done);
  } else if (filter === "completed") {
    visible = todos.filter((todo) => todo.done);
  }

  return (
    <TodoList
      todos={visible}
      onToggle={onToggle}
      onDelete={onDelete}
    />
  );
}