import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "C:/Users/msptw/Desktop/Projects/csen100-group-project/ClubHub/app/routes/global.css";


export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const page = location.pathname.replace("/", "");

  const submenus = {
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

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <div className="menu-button" onClick={() => setOpen(!open)}>☰</div>
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <nav>
          {["events","foryou","clubs"].map((key) => (
            <div className="sidebar-item" key={key}>
              <Link to={`/${key}`} className={page === key ? "active" : ""}>
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </Link>
              {page === key && (
                <div className="submenu">
                  {submenus[key].map((item) => (
                    <span key={item.id} onClick={() => scrollTo(item.id)}>
                      {item.text}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}
