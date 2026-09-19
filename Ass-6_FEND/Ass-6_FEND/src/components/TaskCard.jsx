import { Link } from "react-router-dom";

function TaskCard({ task, onDelete, onComplete }) {
  return (
    <div className="task-card">
      <h2>{task.description}</h2>

      <p>
        <strong>Priority:</strong> {task.priority}
      </p>

      <p>
        <strong>Category:</strong> {task.category}
      </p>

      <p>
        <strong>Due:</strong> {task.dueDate}
      </p>

      <p>
        <strong>Status:</strong> {task.status}
      </p>

      <Link to={`/tasks/${task.id}`}>
        <button>Details</button>
      </Link>

      <button onClick={() => onComplete(task.id)}>
        Complete
      </button>

      <button onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </div>
  );
}

export default TaskCard;