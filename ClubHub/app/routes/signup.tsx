// src/pages/Signup.tsx
import { Link, useNavigate } from "react-router";
import { useState } from "react";

const USERS_KEY = "clubhub_users";

export default function Signup() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const handleSignup = () => {
    setError("");

    if (!username || !password || !confirm) {
      setError("All fields are required");
      return;
    }

    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 4) {
      setError("Password must be at least 4 characters");
      return;
    }

    // Load existing users
    const existingUsers = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");

    // Check if username already exists
    if (existingUsers.some((u: any) => u.username === username)) {
      setError("Username already taken");
      return;
    }

    // Save new user
    const newUser = { username, password };
    existingUsers.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(existingUsers));

    // Redirect to login with success message
    navigate("/login", { state: { justSignedUp: true } });
  };

  return (
    <div className="form-container">
      <h1>Create Account</h1>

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

      <p style={{ marginTop: "1rem" }}>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}