import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./global.css";

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const page = location.pathname.replace("/", "");

  const submenus: Record<string, { text: string; id: string }[]> = {
    events: [
      { text: "Upcoming", id: "upcoming" },
      { text: "Anticipating", id: "anticipating" },
    ],
    foryou: [
      { text: "Your Clubs", id: "yourclubs" },
      { text: "Recommended", id: "recommended" },
    ],
    clubs: [
      { text: "Your Clubs", id: "yourclubs" },
      { text: "Discover", id: "discover" },
    ],
  };

  const handleSubmenuClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <div className="menu-button" onClick={() => setOpen(!open)}>
        ☰
      </div>

      <aside className={`sidebar ${open ? "open" : ""}`}>
        <nav>
          {/* EVENTS */}
          <div className="sidebar-item">
            <Link to="/events" className={page === "events" ? "active" : ""}>
              Events
            </Link>

            {page === "events" && (
              <div className="submenu fade-in">
                {submenus.events.map(({ text, id }) => (
                  <span
                    key={id}
                    onClick={() => handleSubmenuClick(id)}
                    className={
                      window.location.hash === `#${id}`
                        ? "submenu-active"
                        : ""
                    }
                  >
                    {text}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* FOR YOU */}
          <div className="sidebar-item">
            <Link to="/foryou" className={page === "foryou" ? "active" : ""}>
              For You
            </Link>

            {page === "foryou" && (
              <div className="submenu fade-in">
                {submenus.foryou.map(({ text, id }) => (
                  <span
                    key={id}
                    onClick={() => handleSubmenuClick(id)}
                  >
                    {text}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* CLUBS */}
          <div className="sidebar-item">
            <Link to="/clubs" className={page === "clubs" ? "active" : ""}>
              Clubs
            </Link>

            {page === "clubs" && (
              <div className="submenu fade-in">
                {submenus.clubs.map(({ text, id }) => (
                  <span
                    key={id}
                    onClick={() => handleSubmenuClick(id)}
                  >
                    {text}
                  </span>
                ))}
              </div>
            )}
          </div>
        </nav>
      </aside>
    </>
  );
}
