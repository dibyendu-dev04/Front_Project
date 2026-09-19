import {
  Link,
  useNavigate
} from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const token =
    localStorage.getItem("token");

  const username =
    localStorage.getItem("username");


  const handleLogout = () => {

    // Remove authentication

    localStorage.removeItem("token");

    localStorage.removeItem("username");

    navigate("/login");
  };


  return (

    <nav className="navbar">

      <h2>Task Manager</h2>


      {token && (

        <div className="nav-links">

          <Link to="/dashboard">
            Dashboard
          </Link>

          <Link to="/tasks">
            Tasks
          </Link>

          <Link to="/add-task">
            Add Task
          </Link>

          <Link to="/completed">
            Completed
          </Link>

          <span className="username">
            Welcome, {username}
          </span>

          <button
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      )}

    </nav>
  );
}

export default Navbar;