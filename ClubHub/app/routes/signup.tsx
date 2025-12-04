// signup.tsx
import { Link } from "react-router";
import { useState } from "react";
import { useNavigate } from "react-router";

const USERS_KEY = "clubhub_users";

export default function Signup() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");   // use username, not email
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const handleSignup = () => {
    setError("");

    if (!username || !password || !confirm) {
      setError("Please fill in all fields");
      return;
    }

    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }

    if (typeof window === "undefined") {
      setError("Sign up is only available in the browser");
      return;
    }

    // Load existing users from localStorage
    const stored = localStorage.getItem(USERS_KEY);
    const users = stored ? JSON.parse(stored) : [];

    // Check if username already exists
    const exists = users.some((u: any) => u.username === username);
    if (exists) {
      setError("This username is already taken");
      return;
    }

    // Add new user and save
    users.push({ username, password });
    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    // Go back to login and optionally show a message there
    navigate("/login", { state: { justSignedUp: true } });
  };

  return (
    <div className="auth-container">
      <h1 className="auth-title">Create an account</h1>

      {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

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

      <input
        type="password"
        placeholder="Confirm Password"
        className="form-input"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
      />

      <button className="button" onClick={handleSignup}>
        Sign Up
      </button>

      <p className="mt-2 text-sm">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}
