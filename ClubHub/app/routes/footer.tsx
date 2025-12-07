// src/components/Footer.tsx
import React from "react";
import { Link } from "react-router";

export default function Footer() {
  return (
    <footer
      style={{
        marginTop: "6rem",
        padding: "3rem 1rem 2rem",
        background: "var(--primary-red)",
        color: "white",
        fontFamily: "var(--font-family)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "2rem",
          paddingBottom: "2rem",
          borderBottom: "1px solid rgba(255,255,255,0.15)",
        }}
      >
        {/* Brand + Tagline */}
        <div>
          <h2
            style={{
              fontSize: "1.8rem",
              margin: "0 0 0.5rem 0",
              fontWeight: 800,
            }}
          >
            ClubHub
          </h2>
          <p style={{ opacity: 0.9, fontSize: "0.95rem", lineHeight: "1.6" }}>
            Your one-stop platform for university clubs, events, and community.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ marginBottom: "1rem", fontWeight: 700 }}>Explore</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, opacity: 0.9 }}>
            <li style={{ marginBottom: "0.5rem" }}>
              <Link to="/foryou" style={{ color: "white", textDecoration: "none" }}>
                For You
              </Link>
            </li>
            <li style={{ marginBottom: "0.5rem" }}>
              <Link to="/events" style={{ color: "white", textDecoration: "none" }}>
                Events
              </Link>
            </li>
            <li style={{ marginBottom: "0.5rem" }}>
              <Link to="/clubs" style={{ color: "white", textDecoration: "none" }}>
                Clubs
              </Link>
            </li>
            <li style={{ marginBottom: "0.5rem" }}>
              <Link to="/friend" style={{ color: "white", textDecoration: "none" }}>
                Find a Buddy
              </Link>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 style={{ marginBottom: "1rem", fontWeight: 700 }}>Support</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, opacity: 0.9 }}>
            <li style={{ marginBottom: "0.5rem" }}>
              <Link to="/help" style={{ color: "white", textDecoration: "none" }}>
                Need Help?
              </Link>
            </li>
            <li style={{ marginBottom: "0.5rem" }}>
              <a
                href="mailto:support@clubhub.edu"
                style={{ color: "white", textDecoration: "none" }}
              >
                support@clubhub.edu
              </a>
            </li>
          </ul>
        </div>

        {/* Social / Fun */}
        <div>
          <h4 style={{ marginBottom: "1rem", fontWeight: 700 }}>Stay Connected</h4>
          <p style={{ opacity: 0.9, fontSize: "0.9rem" }}>
            Never miss free pizza again
          </p>
        </div>
      </div>

      {/* Bottom line */}
      <div
        style={{
          textAlign: "center",
          paddingTop: "1.5rem",
          fontSize: "0.85rem",
          opacity: 0.75,
        }}
      >
        © {new Date().getFullYear()} ClubHub • Made with ❤️ by Adam, Qamar, and Zeina
      </div>
    </footer>
  );
}