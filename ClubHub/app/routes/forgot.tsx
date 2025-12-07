// src/pages/ForgotPassword.tsx
import React, { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";

export default function ForgotPassword() {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!username.trim()) {
        setError("Please enter your username");
        return;
    }

    setIsLoading(true);

    // Simulate sending a verification code (in a real app you'd call an API)
    setTimeout(() => {
        setIsLoading(false);
        setMessage(
        `A verification code has been sent to the email linked with "${username}". ` +
        `(This is a demo — check your browser console.)`
        );
        console.log(`Verification code for user: ${username} → 496621`);
    }, 1200);
    };

    return (
    <div className="form-container">
        <h1 style={{ marginBottom: "0.5rem", color: "var(--primary-red)" }}>
        Forgot Password?
        </h1>
        <p style={{ marginBottom: "2rem", color: "var(--text-gray)", fontSize: "0.95rem" }}>
        Enter your username and we’ll send a verification code to your registered email.
        </p>

        <form onSubmit={handleSubmit}>
        <input
            type="text"
            placeholder="Username"
            className="form-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={isLoading}
            autoFocus
        />

        {error && <p className="form-error">{error}</p>}
        {message && (
            <p style={{ color: "#2e8b57", background: "#e8f5e9", padding: "0.75rem", borderRadius: "6px", fontSize: "0.9rem" }}>
            {message}
            </p>
        )}

        <button
            type="submit"
            className="button"
            disabled={isLoading}
            style={{
            opacity: isLoading ? 0.7 : 1,
            cursor: isLoading ? "not-allowed" : "pointer",
            position: "relative",
            }}
        >
            {isLoading ? "Sending Code..." : "Send Verification Code"}
        </button>
        </form>

        <div style={{ marginTop: "1.5rem", textAlign: "center", fontSize: "0.9rem" }}>
        <Link
            to="/login"
            style={{
            color: "var(--primary-red)",
            textDecoration: "none",
            fontWeight: 600,
            }}
        >
            ← Back to Login
        </Link>
        </div>

      {/* Optional: Add a note for demo users */}
        <div
        style={{
            marginTop: "2rem",
            padding: "1rem",
            background: "var(--light-gray)",
            borderRadius: "8px",
            fontSize: "0.85rem",
            color: "var(--text-gray)",
            textAlign: "center",
        }}
        >
        </div>
    </div>
    );
}