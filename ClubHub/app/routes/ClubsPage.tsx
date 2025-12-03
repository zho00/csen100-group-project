// ClubsPage.tsx
import React, { useState } from "react";
import { Link, useLocation } from "react-router";

export default function ClubsPage() {
  const yourClubs = [
    {
      name: "Robotics Club",
      meetup: "Every Friday 4-6pm",
      events: ["Robotics Workshop", "Tech Expo 2025"],
      img: "/placeholder1.jpg",
    },
    // ...
  ];

  const recommendedClubs = [
    // Similar or different mock data
  ];

  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const closeMobile = () => setMobileOpen(false);

  const renderClubCard = (club) => (
    <div className="card" key={club.name}>
      <div className="card-text">
        <h3 className="card-title">{club.name}</h3>
        <p className="card-subtitle">{club.meetup}</p>
        <ul>
          {club.events.map((ev) => <li key={ev}>{ev}</li>)}
        </ul>
        <button className="button">Join Club</button>
      </div>
      <img src={club.img} alt={club.name} className="card-img" />
    </div>
  );

  return (
      <>
    {/* ======= FIXED HEADER WITH DROPDOWNS ======= */}
      <header className="fixed-header">
        <Link to="/foryou" className="logo" onClick={closeMobile}>
          ClubHub
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          {/* For You */}
          <div className="dropdown">
            <Link to="/foryou" className={location.pathname.startsWith("/foryou") ? "active" : ""}>
              For You
            </Link>
            <div className="dropdown-menu">
              <Link to="/foryou#yourevents" onClick={closeMobile}>Your Events</Link>
              <Link to="/foryou#recommendedevents" onClick={closeMobile}>Recommended Events</Link>
            </div>
          </div>

          {/* Events */}
          <div className="dropdown">
            <Link to="/events" className={location.pathname.startsWith("/events") ? "active" : ""}>
              Events
            </Link>
            <div className="dropdown-menu">
              <Link to="/events#upcoming" onClick={closeMobile}>Upcoming</Link>
              <Link to="/events#anticipating" onClick={closeMobile}>Anticipating</Link>
            </div>
          </div>

          {/* Clubs */}
          <div className="dropdown">
            <Link to="/clubs" className={location.pathname.startsWith("/clubs") ? "active" : ""}>
              Clubs
            </Link>
            <div className="dropdown-menu">
              <Link to="/clubs#yourclubs" onClick={closeMobile}>Your Clubs</Link>
              <Link to="/clubs#recommendedclubs" onClick={closeMobile}>Recommended Clubs</Link>
            </div>
          </div>

          <button onClick={() => { localStorage.clear(); window.location.href = "/"; }} className="logout">
            Logout
          </button>
        </nav>

        {/* Mobile Hamburger */}
        <button onClick={() => setMobileOpen(!mobileOpen)} className="mobile-menu-btn">
          {mobileOpen ? "✕" : "☰"}
        </button>
      </header>

      {/* Mobile Dropdown Menu */}
      <nav className={`mobile-nav ${mobileOpen ? "open" : ""}`}>
        <div className="mobile-dropdown">
          <strong>For You</strong>
          <Link to="/foryou#yourevents" onClick={closeMobile}>→ Your Events</Link>
          <Link to="/foryou#recommendedevents" onClick={closeMobile}>→ Recommended Events</Link>
        </div>
        <div className="mobile-dropdown">
          <strong>Events</strong>
          <Link to="/events#upcoming" onClick={closeMobile}>→ Upcoming</Link>
          <Link to="/events#anticipating" onClick={closeMobile}>→ Anticipating</Link>
        </div>
        <div className="mobile-dropdown">
          <strong>Clubs</strong>
          <Link to="/clubs#yourclubs" onClick={closeMobile}>→ Your Clubs</Link>
          <Link to="/clubs#recommendedclubs" onClick={closeMobile}>→ Recommended Clubs</Link>
        </div>
        <button onClick={() => { localStorage.clear(); window.location.href = "/"; closeMobile(); }} className="logout">
          Logout
        </button>
      </nav>
      {/* ======= END OF HEADER ======= */}
      <section id="yourclubs">
        <h2 className="section-title">Your Clubs</h2>
        {yourClubs.map(renderClubCard)}
      </section>
      <section id="recommendedclubs">
        <h2 className="section-title">Recommended Clubs</h2>
        {recommendedClubs.map(renderClubCard)}
      </section>
    </>
  );
}