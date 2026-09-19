import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [rememberUser, setRememberUser] = useState(false);
  const [error, setError] = useState("");

  // Password strength
  const getPasswordStrength = () => {
    if (password.length === 0) {
      return "";
    }

    if (password.length < 4) {
      return "Weak";
    }

    if (password.length < 8) {
      return "Medium";
    }

    return "Strong";
  };

  // Login function
  const handleLogin = (e) => {
    e.preventDefault();

    // Username validation
    if (username.trim() === "") {
      setError("Username is required");
      return;
    }

    // Password validation
    if (password.trim() === "") {
      setError("Password is required");
      return;
    }

    if (password.length < 4) {
      setError("Password must be at least 4 characters");
      return;
    }

    // Simulated JWT token
    const fakeJWT =
      "eyJhbGciOiJIUzI1NiJ9." +
      btoa(username) +
      ".task-manager-token";

    // Store token
    localStorage.setItem("token", fakeJWT);

    // Store username
    localStorage.setItem("username", username);

    // Remember user
    if (rememberUser) {
      localStorage.setItem("rememberUser", "true");
      localStorage.setItem(
        "rememberedUsername",
        username
      );
    } else {
      localStorage.removeItem("rememberUser");
      localStorage.removeItem("rememberedUsername");
    }

    setError("");

    // Go to Assignment 6 Dashboard
    navigate("/dashboard");
  };

  return (
    <div className="login-container">

      <form
        className="login-box"
        onSubmit={handleLogin}
      >

        <h1>Task Manager Login</h1>

        <p className="login-subtitle">
          Login to continue
        </p>

        {error && (
          <div className="error">
            {error}
          </div>
        )}

        {/* Username */}

        <label>Username</label>

        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
        />

        {/* Password */}

        <label>Password</label>

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        {/* Password Strength */}

        {password && (
          <p className="strength">
            Password Strength:{" "}
            <strong>
              {getPasswordStrength()}
            </strong>
          </p>
        )}

        {/* Remember User */}

        <label className="remember">

          <input
            type="checkbox"
            checked={rememberUser}
            onChange={(e) =>
              setRememberUser(e.target.checked)
            }
          />

          Remember User

        </label>

        <button
          type="submit"
          className="login-button"
        >
          Login
        </button>

      </form>

    </div>
  );
}

export default Login;