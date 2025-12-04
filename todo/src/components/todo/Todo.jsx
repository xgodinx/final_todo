import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../../store/tasksSlice";
import "./Todo.css";
export default function Todo() {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return;
    dispatch(addTask({ id: Date.now(), title, completed: false }));
    setTitle("");

    setMessage("Task added to Tasks!");
    setTitle("");
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New task"
      />
      <button type="submit">Add Task</button>
      <p>{message && <span className="toast">{message}</span>}</p>
    </form>
  );
}
