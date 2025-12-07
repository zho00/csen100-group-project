// src/pages/Login.tsx
import { Link, useLocation, useNavigate } from "react-router";
import { useEffect, useState } from "react";

const USERS_KEY = "clubhub_users";

const defaultUsers = [
  { username: "admin", password: "admin123" },
  { username: "user1", password: "password1" },
  { username: "user2", password: "password2" },
];

function getUsers() {
  if (typeof window === "undefined") return defaultUsers;

  const stored = localStorage.getItem(USERS_KEY);
  if (!stored) {
    localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
    return defaultUsers;
  }

  try {
    return JSON.parse(stored);
  } catch {
    return defaultUsers;
  }
}

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  useEffect(() => {
    const state = location.state as any;
    if (state?.justSignedUp) {
      setInfo("Account created successfully! You may now log in.");
      // Clear the state so it doesn't show again on refresh
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const handleLogin = () => {
    setError("");
    setInfo("");

    if (!username || !password) {
      setError("Please enter username and password");
      return;
    }

    const users = getUsers();
    const match = users.find(
      (u: any) => u.username === username && u.password === password
    );

    if (!match) {
      setError("Incorrect username or password");
      return;
    }

    localStorage.setItem(
      "clubhub_current_user",
      JSON.stringify({ username: match.username })
    );

    navigate("/foryou");
  };

  return (
    <div className="form-container">
      <h1>Login</h1>

      {info && <p style={{ color: "green", marginBottom: "1rem" }}>{info}</p>}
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

      <p style={{ marginTop: "1rem" }}>
        <Link to="/signup">Don’t have an account? Sign Up</Link>
      </p>

      <p>
        <Link to="/forgot">Forgot Password?</Link>
      </p>
    </div>
  );
}