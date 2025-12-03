// Header.tsx
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
    const [open, setOpen] = useState(false);
    const location = useLocation();
    const page = location.pathname.replace("/", "");

  // Mock logged in state
    const isLoggedIn = localStorage.getItem("loggedIn") === "true";

  if (!isLoggedIn) return null; // No header before login

    const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("isAdmin");
    window.location.href = "/"; // Back to home
    };

    const submenus = {
    events: [
        { text: "Upcoming", path: "#upcoming" },
        { text: "Anticipating", path: "#anticipating" },
    ],
    foryou: [
        { text: "Your Events", path: "#yourevents" },
        { text: "Recommended Events", path: "#recommendedevents" },
    ],
    clubs: [
        { text: "Your Clubs", path: "#yourclubs" },
        { text: "Recommended Clubs", path: "#recommendedclubs" },
    ],
    };

    return (
    <header className="header">
        <Link to="/foryou" className="header-logo">ClubHub</Link>
        <nav>
        <ul className={`nav-list ${open ? "open" : ""}`}>
            {["events", "foryou", "clubs"].map((key) => (
            <li className="nav-item" key={key}>
                <Link to={`/${key}`} className={`nav-link ${page === key ? "active" : ""}`}>
                {key.charAt(0).toUpperCase() + key.slice(1)}
                </Link>
                <ul className="dropdown">
                {submenus[key]?.map((item) => (
                    <li key={item.text}>
                    <Link to={`/${key}${item.path}`} className="dropdown-link">
                        {item.text}
                    </Link>
                    </li>
                ))}
                </ul>
            </li>
            ))}
            <li className="nav-item">
            <button onClick={handleLogout} className="nav-link">Logout</button>
            </li>
        </ul>
        </nav>
        <div className="hamburger" onClick={() => setOpen(!open)}>☰</div>
    </header>
    );
}