import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddTask({ tasks, saveTasks }) {
  const navigate = useNavigate();

  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("College");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!description.trim()) {
      alert("Task description is required.");
      return;
    }

    if (!dueDate) {
      alert("Please select a due date.");
      return;
    }

    const newTask = {
      id: Date.now(),
      description,
      priority,
      category,
      dueDate,
      status: "Pending",
    };

    saveTasks([...tasks, newTask]);

    navigate("/tasks");
  };

  return (
    <div className="page">
      <div className="form-container">
        <h1>Add New Task</h1>

        <form onSubmit={handleSubmit}>
          <label>Task Description</label>

          <input
            type="text"
            placeholder="Enter task description"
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
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <label>Category</label>

          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value)
            }
          >
            <option value="College">College</option>
            <option value="Project">Project</option>
            <option value="Personal">Personal</option>
            <option value="Work">Work</option>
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
            Add Task
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddTask;