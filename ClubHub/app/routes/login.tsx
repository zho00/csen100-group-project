
// login.tsx
import { Link } from "react-router";
import { useState } from "react";
import { useNavigate } from "react-router";
// Simple data structure to store users
const users = [
  { username: "admin", password: "admin123" },
  { username: "user1", password: "password1" },
  { username: "user2", password: "password2" },
];

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const user = users.find(
      (u) => u.username === username && u.password === password
    );

    if (!user) {
      setError("Invalid username or password");
      return;
    }

    // Mock login, set localStorage for persisted "login"
    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("isAdmin", user.username === "admin" ? "true" : "false");

    if (user.username === "admin") {
      navigate("/admin"); // Assume admin page exists, or create mock
    } else {
      navigate("/foryou");
    }
  };

  return (
    <div className="form-container">
      <h1>Login</h1>
      {error && <p className="form-error">{error}</p>}
      <input
        type="text"
        placeholder="Username"
        className="form-input"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        className="form-input"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button className="button" onClick={handleLogin}>
        Login
      </button>
      <p>
        <Link to="/signup">Don’t have an account? Sign Up</Link>
      </p>
      <p>
        <Link to="/forgot">Forgot Password?</Link> {/* Mock link */}
      </p>
    </div>
  );
}
