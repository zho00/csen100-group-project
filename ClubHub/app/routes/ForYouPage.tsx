// ForYouPage.tsx
import React, { useState } from "react";
import { Link, useLocation } from "react-router";

export default function ForYouPage() {
  const yourEvents = [
    // Similar to upcomingEvents
    {
      name: "Your Event 1",
      club: "Club A",
      date: "Date",
      description: "Desc",
      img: "/placeholder.jpg",
    },
    // Add more mock
  ];

  const recommendedEvents = [
    // Similar
  ];

  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const closeMobile = () => setMobileOpen(false);

  const renderEventCard = (e) => (
    <div className="card" key={e.name}>
      <div className="card-text">
        <h3 className="card-title">{e.name}</h3>
        <p className="card-subtitle">{e.club} - {e.date}</p>
        <p>{e.description}</p>
        <button className="button">RSVP</button>
      </div>
      <img src={e.img} alt={e.name} className="card-img" />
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
      <section id="yourevents">
        <h2 className="section-title">Your Events</h2>
        {yourEvents.map(renderEventCard)}
      </section>
      <section id="recommendedevents">
        <h2 className="section-title">Recommended Events</h2>
        {recommendedEvents.map(renderEventCard)}
      </section>
    </>
  );
}