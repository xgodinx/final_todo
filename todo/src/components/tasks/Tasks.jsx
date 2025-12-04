import { useSelector, useDispatch } from "react-redux";
import { deleteTask, toggleComplete } from "../../store/tasksSlice";
import { useState } from "react";
import "./Tasks.css";

export default function Tasks() {
  const tasks = useSelector((state) => state.tasks.list);
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="tasks-container">
      <input
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="tasks-search"
      />

      {filteredTasks.length === 0 ? (
        <div className="tasks-empty">
          <p>No tasks found</p>
        </div>
      ) : (
        <ul className="tasks-list">
          {filteredTasks.map((task) => (
            <li key={task.id}>
              <span className={task.completed ? "completed" : ""}>
                {task.title}
              </span>
              <div className="tasks-buttons">
                <button
                  className="done-btn"
                  onClick={() => dispatch(toggleComplete(task.id))}
                >
                  {task.completed ? "Undo" : "Done"}
                </button>
                <button
                  className="delete-btn"
                  onClick={() => dispatch(deleteTask(task.id))}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
