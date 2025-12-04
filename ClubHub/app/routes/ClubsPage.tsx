// app/routes/clubs.tsx
import React, { useState } from "react";
import { Link, useLocation } from "react-router";

export default function ClubsPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const closeMobile = () => setMobileOpen(false);

  const yourClubs = [
    { name: "Robotics Club", members: "127", category: "Engineering", img: "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?w=800&q=80" },
    { name: "Photography Society", members: "89", category: "Arts", img: "https://images.unsplash.com/photo-1542038784456-1ea8e935155e?w=800&q=80" },
    { name: "Debate Union", members: "64", category: "Academic", img: "https://images.unsplash.com/photo-1582213782179-2034a40f0a1a?w=800&q=80" },
  ];

  const recommendedClubs = [
    { name: "Women in STEM", members: "312", category: "Support", img: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&q=80" },
    { name: "Game Dev Society", members: "198", category: "Tech", img: "https://images.unsplash.com/photo-1556438064-2d7646166914?w=800&q=80" },
    { name: "Salsa Dancing", members: "156", category: "Culture", img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80" },
    { name: "Entrepreneurship Hub", members: "243", category: "Business", img: "https://images.unsplash.com/photo-1559136555-9303b3202037?w=800&q=80" },
    { name: "Environmental Action", members: "178", category: "Activism", img: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80" },
    { name: "Anime & Manga Club", members: "221", category: "Culture", img: "https://images.unsplash.com/photo-1578662996442-48f60103fcbf?w=800&q=80" },
  ];

  const renderCard = (c: any) => (
    <div className="card" key={c.name}>
      <img src={c.img} alt={c.name} className="card-img" />
      <div className="card-text">
        <h3 className="card-title">{c.name}</h3>
        <p className="card-subtitle">{c.members} members • {c.category}</p>
        <button className="join-btn" onClick={() => alert(`Joined ${c.name}!`)}>
          Join Club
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
        <section id="yourclubs">
          <h2 className="section-title">Your Clubs</h2>
          <div className="cards-grid">
            {yourClubs.length === 0 ? (
              <p style={{ textAlign: "center", padding: "4rem", color: "#666" }}>
                You haven't joined any clubs yet!
              </p>
            ) : yourClubs.map(renderCard)}
          </div>
        </section>

        <section id="recommendedclubs" style={{ marginTop: "5rem" }}>
          <h2 className="section-title">Recommended Clubs</h2>
          <div className="cards-grid">{recommendedClubs.map(renderCard)}</div>
        </section>
      </main>
    </>
  );
}