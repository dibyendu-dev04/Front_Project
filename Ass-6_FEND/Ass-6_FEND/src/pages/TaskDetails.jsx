import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function TaskDetails({ tasks, saveTasks }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const task = tasks.find(
    (item) => item.id.toString() === id
  );

  const [isEditing, setIsEditing] = useState(false);

  const [description, setDescription] = useState(
    task?.description || ""
  );

  const [priority, setPriority] = useState(
    task?.priority || "Medium"
  );

  const [category, setCategory] = useState(
    task?.category || "College"
  );

  const [dueDate, setDueDate] = useState(
    task?.dueDate || ""
  );

  if (!task) {
    return (
      <div className="page">
        <h1>Task Not Found</h1>
        <button onClick={() => navigate("/tasks")}>
          Back to Tasks
        </button>
      </div>
    );
  }

  const handleUpdate = (e) => {
    e.preventDefault();

    const updatedTasks = tasks.map((item) =>
      item.id === task.id
        ? {
            ...item,
            description,
            priority,
            category,
            dueDate,
          }
        : item
    );

    saveTasks(updatedTasks);

    setIsEditing(false);
  };

  return (
    <div className="page">
      <div className="details-container">
        <h1>Task Details</h1>

        {isEditing ? (
          <form onSubmit={handleUpdate}>
            <label>Description</label>

            <input
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
            />

            <label>Priority</label>

            <select
              value={priority}
              onChange={(e) =>
                setPriority(e.target.value)
              }
            >
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>

            <label>Category</label>

            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
            >
              <option>College</option>
              <option>Project</option>
              <option>Personal</option>
              <option>Work</option>
            </select>

            <label>Due Date</label>

            <input
              type="date"
              value={dueDate}
              onChange={(e) =>
                setDueDate(e.target.value)
              }
            />

            <button type="submit">
              Save Changes
            </button>
          </form>
        ) : (
          <>
            <div className="details-card">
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
            </div>

            <button
              onClick={() => setIsEditing(true)}
            >
              Edit Task
            </button>

            <button
              onClick={() => navigate("/tasks")}
            >
              Back to Tasks
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default TaskDetails;