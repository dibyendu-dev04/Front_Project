import { useState } from "react";
import { Link } from "react-router-dom";

function Tasks({ tasks, saveTasks }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const handleDelete = (id) => {
    const updatedTasks = tasks.filter(
      (task) => task.id !== id
    );

    saveTasks(updatedTasks);
  };

  const handleComplete = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id
        ? {
            ...task,
            status:
              task.status === "Completed"
                ? "Pending"
                : "Completed",
          }
        : task
    );

    saveTasks(updatedTasks);
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.description
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      task.category
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      task.status === filter ||
      task.priority === filter ||
      task.category === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="page">
      <h1>Tasks</h1>

      <div className="task-controls">
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
          <option value="High">High Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="Low">Low Priority</option>
          <option value="College">College</option>
          <option value="Project">Project</option>
        </select>
      </div>

      {filteredTasks.length === 0 ? (
        <p className="no-tasks">
          No tasks found.
        </p>
      ) : (
        <div className="task-list">
          {filteredTasks.map((task) => (
            <div className="task-card" key={task.id}>
              <h2>{task.description}</h2>

              <p>
                <strong>Priority:</strong>{" "}
                {task.priority}
              </p>

              <p>
                <strong>Category:</strong>{" "}
                {task.category}
              </p>

              <p>
                <strong>Due Date:</strong>{" "}
                {task.dueDate}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                {task.status}
              </p>

              <div className="task-buttons">
                <Link to={`/tasks/${task.id}`}>
                  <button>View Details</button>
                </Link>

                <button
                  onClick={() =>
                    handleComplete(task.id)
                  }
                >
                  {task.status === "Completed"
                    ? "Mark Pending"
                    : "Complete"}
                </button>

                <button
                  className="delete-button"
                  onClick={() =>
                    handleDelete(task.id)
                  }
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Tasks;