import { Link } from "react-router-dom";

function Dashboard({ tasks }) {
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  return (
    <div className="page">
      <h1>Dashboard</h1>

      <p>
        Welcome to your Task Manager Dashboard.
      </p>

      <div className="stats">
        <div className="stat-card">
          <h2>{totalTasks}</h2>
          <p>Total Tasks</p>
        </div>

        <div className="stat-card">
          <h2>{pendingTasks}</h2>
          <p>Pending Tasks</p>
        </div>

        <div className="stat-card">
          <h2>{completedTasks}</h2>
          <p>Completed Tasks</p>
        </div>
      </div>

      <div className="dashboard-buttons">
        <Link to="/tasks">
          <button>View Tasks</button>
        </Link>

        <Link to="/add-task">
          <button>Add New Task</button>
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;