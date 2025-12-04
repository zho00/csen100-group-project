// home.tsx
import { Link } from "react-router";

export default function Welcome() {
  return (
    <div className="hero">
      <div className="hero-overlay" />
      <h1>Discover Your Community</h1>
      <p>Join clubs, RSVP to events, and never miss free pizza again.</p>
      <div className="hero-buttons">
        <Link to="/login" className="btn-primary">Get Started</Link>
        <Link to="/clubs" className="btn-secondary">Browse Clubs</Link>
      </div>
    </div>
  );
}