import { Link } from "react-router";
import "./styles.css";

export default function Welcome() {
  return (
    <div className="container">
      <div className="banner">
        <img src='/logo.png' alt="ClubHub Logo" className="logo" />
        <h1 className="title">Welcome to ClubHub</h1>
      </div>

      <div className="button-container">
        <Link to="/login" className="button login-button">
          Login
        </Link>

        <Link to="/signup" className="button signup-button">
          Sign Up
        </Link>
      </div>
    </div>
  );
}
