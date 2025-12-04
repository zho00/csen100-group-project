// app/routes/ForYouPage.tsx
import React, { useState } from "react";
import { Link, useLocation } from "react-router";

export default function ForYouPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const closeMobile = () => setMobileOpen(false);

  // === REAL-LOOKING MOCK DATA ===
  const yourEvents = [
    {
      name: "AI & Pizza Night",
      club: "Artificial Intelligence Society",
      date: "Tomorrow • 6:30 PM",
      description: "Guest speaker from Google + free Domino's!",
      img: "https://images.unsplash.com/photo-1634942537034-2531766767d1?w=800&q=80",
    },
    {
      name: "Hackathon 2025 Kickoff",
      club: "CS Department",
      date: "Sat, Mar 15 • All Day",
      description: "48-hour coding marathon • $5,000 in prizes",
      img: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
    },
    {
      name: "Women in Tech Panel",
      club: "WiCS",
      date: "Fri, Mar 21 • 5:00 PM",
      description: "Industry leaders share their journey",
      img: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&q=80",
    },
  ];

  const recommendedEvents = [
    {
      name: "Sunset Rooftop Yoga",
      club: "Wellness Collective",
      date: "Every Tuesday • 7:00 PM",
      description: "Free yoga + breathtaking campus views",
      img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80",
    },
    {
      name: "Karaoke Night",
      club: "International Students Association",
      date: "Friday • 9:00 PM",
      description: "Sing your heart out • All languages welcome!",
      img: "https://media.istockphoto.com/id/1317095110/photo/group-of-happy-friends-singing-karaoke-during-a-night-party-at-the-pub.jpg?s=612x612&w=0&k=20&c=fRSJ57HTB5vq3VEOiqzikFVd94-FjtEx4Ug0S2HrdS4=",
    },
    {
      name: "Startup Pitch Competition",
      club: "Entrepreneurship Club",
      date: "Mar 28 • 4:00 PM",
      description: "Win $2,000 seed funding • Shark Tank style",
      img: "https://www.merchantmaverick.com/wp-content/uploads/2020/12/bigstock-Business-Presentation-African-395032739.jpg",
    },
    {
      name: "Game Dev Jam",
      club: "Game Development Society",
      date: "Apr 5–6 • 24 hours",
      description: "Build a game from scratch • Prizes + pizza",
      img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80",
    },
    {
      name: "Photography Walk",
      club: "Photography Club",
      date: "Sunday • 3:00 PM",
      description: "Explore campus hidden spots with pros",
      img: "https://img.freepik.com/premium-photo/woman-photographing-forest_1048944-13656055.jpg?semt=ais_hybrid&w=740&q=80",
    },
    {
      name: "Latin Dance Social",
      club: "Salsa Society",
      date: "Thu, Mar 20 • 8:00 PM",
      description: "Beginner-friendly • No partner needed",
      img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80",
    },
  ];

  const renderEventCard = (e: any) => (
    <div className="card" key={e.name}>
      <img src={e.img} alt={e.name} className="card-img" />
      <div className="card-text">
        <h3 className="card-title">{e.name}</h3>
        <p className="card-subtitle">{e.club} • {e.date}</p>
        <p style={{ margin: "0.75rem 0", lineHeight: "1.5" }}>{e.description}</p>
        <button
          className="join-btn"
          onClick={() => alert(`RSVP'd to "${e.name}"!`)}
        >
          RSVP
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* HEADER — unchanged */}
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

      {/* === FIXED CONTENT THAT WILL NEVER BE HIDDEN === */}
      <main style={{ 
        paddingTop: "120px",     // This is the key — same as Events page
        maxWidth: "1200px", 
        margin: "0 auto", 
        paddingLeft: "1rem",
        paddingRight: "1rem"
      }}>
        <section id="yourevents">
          <h2 className="section-title">Your Events</h2>
          <div className="cards-grid">
            {yourEvents.length === 0 ? (
              <p style={{ textAlign: "center", color: "#666", padding: "4rem 0" }}>
                You haven't RSVP'd to any events yet!
              </p>
            ) : (
              yourEvents.map(renderEventCard)
            )}
          </div>
        </section>

        <section id="recommendedevents" style={{ marginTop: "5rem" }}>
          <h2 className="section-title">Recommended For You</h2>
          <div className="cards-grid">
            {recommendedEvents.map(renderEventCard)}
          </div>
        </section>
      </main>
    </>
  );
}