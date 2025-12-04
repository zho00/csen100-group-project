// login.tsx
import { Link, useLocation, useNavigate } from "react-router";
import { useEffect, useState } from "react";

const USERS_KEY = "clubhub_users";

// Default demo users (kept from your original file)
const defaultUsers = [
  { username: "admin", password: "admin123" },
  { username: "user1", password: "password1" },
  { username: "user2", password: "password2" },
];

function getUsers() {
  if (typeof window === "undefined") return defaultUsers;

  const stored = localStorage.getItem(USERS_KEY);
  if (!stored) {
    // If nothing stored yet, seed localStorage with the defaults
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
      if (typeof window !== "undefined") {
        window.history.replaceState({}, document.title);
      }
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

    // Just to be sure the click handler runs
    console.log("Login success for", match.username);

    if (typeof window !== "undefined") {
      localStorage.setItem(
        "clubhub_current_user",
        JSON.stringify({ username: match.username })
      );
    }

    // ⬇️ IMPORTANT: go to an existing route.
    // If your main page is "/", this is correct.
    // If your main page is e.g. "/dashboard", change it here.
    navigate("/foryou");
  };

  return (
    <div className="auth-container">
      <h1 className="auth-title">Login</h1>

      {info && <p className="text-green-600 text-sm mb-2">{info}</p>}
      {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

      <input
        type="text"
        placeholder="Enter username"
        className="form-input"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Enter password"
        className="form-input"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="button" onClick={handleLogin}>
        Login
      </button>

      <p className="mt-2 text-sm">
        <Link to="/signup">Don’t have an account? Sign Up</Link>
      </p>

      <p className="mt-1 text-sm">
        <Link to="/forgot">Forgot Password?</Link>
      </p>
    </div>
  );
}
