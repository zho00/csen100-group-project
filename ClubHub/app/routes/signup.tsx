// signup.tsx
import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom"; // Add for redirect

export default function Signup() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const handleSignup = () => {
    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }
    // Mock signup
    navigate("/login"); // Redirect to login after mock signup
  };

  return (
    <div className="form-container">
      <h1>Create Account</h1>
      {error && <p className="form-error">{error}</p>}
      <input
        type="email"
        placeholder="Email"
        className="form-input"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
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
      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}