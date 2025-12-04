
import { Link } from "react-router";

export default function LandingPage() {
  return (
    <div className="hero">
      <div className="hero-content">
        <h1>Discover Your<br />University Community</h1>
        <p>Join clubs, RSVP to events, and never miss free food again.</p>
        <div className="hero-buttons">
          <Link to="/login" className="btn-primary">Login</Link>
          <Link to="/signup" className="btn-secondary">Sign Up</Link>
        </div>
      </div>
    </div>
  );
}