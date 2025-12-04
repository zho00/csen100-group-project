// app/routes/events.tsx
import React, { useState } from "react";
import { Link, useLocation } from "react-router";

export default function EventsPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const closeMobile = () => setMobileOpen(false);

  const upcomingEvents = [
    { name: "Spring Career Fair", club: "Career Center", date: "Mar 25 • 10AM–4PM", description: "200+ companies recruiting", img: "https://images.unsplash.com/photo-1542744173-8e7e5348f7e2?w=800&q=80" },
    { name: "Concert: Indie Night", club: "Music Society", date: "Mar 29 • 8PM", description: "Local bands + food trucks", img: "https://images.unsplash.com/photo-1540039156060-2bf4d7b1a5e6?w=800&q=80" },
    { name: "Robotics Expo", club: "Robotics Club", date: "Apr 3 • 2PM–6PM", description: "Student-built robots in action", img: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800&q=80" },
    { name: "Mental Health Workshop", club: "Wellness Collective", date: "Apr 7 • 5PM", description: "Free therapy dogs + mindfulness", img: "https://images.unsplash.com/photo-1604883355226-1d36f6f6d2b9?w=800&q=80" },
  ];

  const anticipatingEvents = [
    { name: "TEDx University 2025", club: "TEDx Team", date: "May 10 • All Day", description: "Ideas worth spreading", img: "https://images.unsplash.com/photo-1540575467063-8d5e9e8df8e1?w=800&q=80" },
    { name: "Cultural Food Festival", club: "International Students", date: "May 17 • 12PM–8PM", description: "30+ countries represented", img: "https://images.unsplash.com/photo-1517248135467-2c7ed3ed2f9f?w=800&q=80" },
    { name: "End-of-Year Ball", club: "Student Union", date: "May 30 • 9PM", description: "Black tie • Live orchestra", img: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80" },
  ];

  const renderCard = (e: any) => (
    <div className="card" key={e.name}>
      <img src={e.img} alt={e.name} className="card-img" />
      <div className="card-text">
        <h3 className="card-title">{e.name}</h3>
        <p className="card-subtitle">{e.club} • {e.date}</p>
        <p style={{ margin: "0.75rem 0", lineHeight: "1.5" }}>{e.description}</p>
        <button className="join-btn" onClick={() => alert(`RSVP'd to ${e.name}!`)}>
          RSVP
        </button>
      </div>
    </div>
  );

  return (
    <>
      <header className="fixed-header">
              <Link to="/foryou" className="logo" onClick={closeMobile}>ClubHub</Link>
      
              <nav className="desktop-nav">
                <div className="dropdown">
                  <Link to="/foryou" className={location.pathname.startsWith("/foryou") ? "active" : ""}>
                    For You
                  </Link>
                  <div className="dropdown-menu">
                    <Link to="/foryou" onClick={closeMobile}>Your Events</Link>
                    <Link to="/foryou#recommendedevents" onClick={closeMobile}>Recommended Events</Link>
                  </div>
                </div>
                {/* Events & Clubs dropdowns — same as before */}
                <div className="dropdown">
                  <Link to="/events" className={location.pathname.startsWith("/events") ? "active" : ""}>
                    Events
                  </Link>
                  <div className="dropdown-menu">
                    <Link to="/events" onClick={closeMobile}>Upcoming</Link>
                    <Link to="/events#anticipating" onClick={closeMobile}>Anticipating</Link>
                  </div>
                </div>
                <div className="dropdown">
                  <Link to="/clubs" className={location.pathname.startsWith("/clubs") ? "active" : ""}>
                    Clubs
                  </Link>
                  <div className="dropdown-menu">
                    <Link to="/clubs" onClick={closeMobile}>Your Clubs</Link>
                    <Link to="/clubs#recommendedclubs" onClick={closeMobile}>Recommended Clubs</Link>
                  </div>
                </div>

                <button
                  onClick={() => {
                    const newTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
                    document.documentElement.setAttribute("data-theme", newTheme);
                    localStorage.setItem("theme", newTheme);
                  }}
                  className="theme-toggle"
                  style={{ background: "none", border: "none", fontSize: "1.4rem", cursor: "pointer" }}
                >
                  {document.documentElement.getAttribute("data-theme") === "dark" ? "Sun" : "Moon"}
                </button>

                <button onClick={() => { localStorage.clear(); window.location.href = "/"; }} className="logout">
                  Logout
                </button>
              </nav>
      
              <button onClick={() => setMobileOpen(!mobileOpen)} className="mobile-menu-btn">
                {mobileOpen ? "×" : "Menu"}
              </button>
            </header>
      
            <nav className={`mobile-nav ${mobileOpen ? "open" : ""}`}>
              {/* mobile menu — unchanged */}
            </nav>

      <main style={{ 
        paddingTop: "120px",     // This is the key — same as Events page
        maxWidth: "1200px", 
        margin: "0 auto", 
        paddingLeft: "1rem",
        paddingRight: "1rem"
      }}>
        <section id="upcoming">
          <h2 className="section-title">Upcoming Events</h2>
          <div className="cards-grid">{upcomingEvents.map(renderCard)}</div>
        </section>

        <section id="anticipating" style={{ marginTop: "5rem" }}>
          <h2 className="section-title">Most Anticipated</h2>
          <div className="cards-grid">{anticipatingEvents.map(renderCard)}</div>
        </section>
      </main>
    </>
  );
}