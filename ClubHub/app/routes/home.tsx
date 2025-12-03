// home.tsx
import { Link } from "react-router-dom";
// Assume global.css is imported in app root or here if needed
// import "./global.css"; // If not global

export default function Welcome() {
  return (
    <div className="hero">
      <h1 className="hero-title">Welcome to ClubHub</h1>
      <div className="hero-buttons">
        <Link to="/login" className="button">
          Login
        </Link>
        <Link to="/signup" className="button">
          Sign Up
        </Link>
      </div>
    </div>
  );
}