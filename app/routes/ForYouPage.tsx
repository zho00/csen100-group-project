// app/routes/ForYouPage.tsx
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { globalSearchIndex } from "../data/searchIndex";
import { useTranslation } from 'react-i18next';

export default function ForYouPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const closeMobile = () => setMobileOpen(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const { i18n } = useTranslation();

  useEffect(() => {
    const theme = localStorage.getItem("theme") || "light";
    document.documentElement.setAttribute("data-theme", theme);
    setIsDarkMode(theme === "dark");
  }, []);
  
  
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

  <button onClick={() => console.log('i18n:', i18n)}>Debug i18n</button>

  return (
    <>
      <header className="fixed-header">
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <Link to="/foryou" className="logo" onClick={closeMobile}>
            ClubHub
          </Link>

          <button
            onClick={() => setSearchOpen(true)}
            className="search-btn"
            title="Search events & clubs"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </button>
        </div>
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

          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <Link 
              to="/help" 
              style={{
                color: "#ffcccc",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "1.1rem",
                padding: "8px 16px",
                borderRadius: "4px",
                border: "2px solid #ffcccc",
                transition: "all 0.3s ease",
                whiteSpace: "nowrap"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#ffcccc";
                e.currentTarget.style.color = "#840132";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#ffcccc";
              }}
            >
              Need Help?
            </Link>
            
            <Link 
              to="/friend" 
              style={{
                color: "#ffcccc",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "1.1rem",
                padding: "8px 16px",
                borderRadius: "4px",
                border: "2px solid #ffcccc",
                transition: "all 0.3s ease",
                whiteSpace: "nowrap",
                marginLeft: "5px"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#ffcccc";
                e.currentTarget.style.color = "#840132";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#ffcccc";
              }}
            >
              Find a Buddy 👋
            </Link>
          </div>
          <div 
            className="notification-bell"
            onClick={() => alert(`You have 99 notifications!`)}
            title="FYP Notifications"
            style={{ 
              marginLeft: "10px",
              cursor: "pointer",
              padding: "8px",
              borderRadius: "50%",
              transition: "background-color 0.3s",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            <svg 
              width="22" 
              height="22" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            <span style={{
              position: "absolute",
              top: "5px",
              right: "5px",
              backgroundColor: "#ff5722",
              color: "white",
              borderRadius: "50%",
              padding: "2px 6px",
              fontSize: "12px",
              fontWeight: "bold",
              minWidth: "18px",
              textAlign: "center",
              boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
              transform: "translate(30%, -30%)"
            }}>
              99
            </span>
          </div>
    
          <button
            onClick={() => {
              const html = document.documentElement;
              const isDark = html.getAttribute("data-theme") === "dark";
              const newTheme = isDark ? "light" : "dark";
              html.setAttribute("data-theme", newTheme);
              localStorage.setItem("theme", newTheme);
              setIsDarkMode(!isDark);
            }}
            className="theme-toggle-btn"
            title="Toggle dark mode"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              {document.documentElement.getAttribute("data-theme") === "dark" ? (
                <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" />
              ) : (
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
              )}
            </svg>
          </button>

          <div style={{ display: 'flex', gap: '5px', alignItems: 'center', marginLeft: '10px' }}>
            <button 
              onClick={() => i18n.changeLanguage('en')}
              style={{
                padding: '5px 10px',
                background: i18n.language === 'en' ? '#840132' : 'transparent',
                color: i18n.language === 'en' ? 'white' : '#840132',
                border: '1px solid #840132',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '0.9rem',
                fontWeight: '600'
              }}
            >
              EN
            </button>
            <button 
              onClick={() => i18n.changeLanguage('ar')}
              style={{
                padding: '5px 10px',
                background: i18n.language === 'ar' ? '#840132' : 'transparent',
                color: i18n.language === 'ar' ? 'white' : '#840132',
                border: '1px solid #840132',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '0.9rem',
                fontWeight: '600'
              }}
            >
              عربي
            </button>
            <button 
              onClick={() => i18n.changeLanguage('gr')}
              style={{
                padding: '5px 10px',
                background: i18n.language === 'gr' ? '#840132' : 'transparent',
                color: i18n.language === 'gr' ? 'white' : '#840132',
                border: '1px solid #840132',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '0.9rem',
                fontWeight: '600'
              }}
            >
              ΕΛ
            </button>
          </div>

          <button onClick={() => { localStorage.clear(); window.location.href = "/"; }} className="logout">
            Logout
          </button>
        </nav>

        <button onClick={() => setMobileOpen(!mobileOpen)} className="mobile-menu-btn">
          {mobileOpen ? "×" : "Menu"}
        </button>
      </header>

      {searchOpen && (
        <div className="search-overlay open">
          <button onClick={() => { setSearchOpen(false); setSearchQuery(""); }} className="close-search">
            ×
          </button>
          
          <input
            type="text"
            placeholder="Search events, clubs, people..."
            autoFocus
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Escape" && setSearchOpen(false)}
          />

          <div className="search-results">
            {searchQuery.length > 1 && (
              <>
                {globalSearchIndex
                  .filter(item =>
                    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    item.club?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    item.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    item.description?.toLowerCase().includes(searchQuery.toLowerCase())
                  )
                  .slice(0, 10)
                  .map((result, i) => (
                    <div key={i} className="search-result-item" onClick={() => setSearchOpen(false)}>
                      <strong>{result.name}</strong>
                      <small>
                        {result.type === "event" ? "Event" : "Club"} • {result.club || result.category}
                      </small>
                    </div>
                  ))}

                {globalSearchIndex.filter(item => 
                    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    item.club?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    item.description?.toLowerCase().includes(searchQuery.toLowerCase())).length === 0 && 
                  <p style={{ color: "#ffaaaa", textAlign: "center", padding: "2rem" }}>
                    No results found for "{searchQuery}"
                  </p>
                }
              </>
            )}
          </div>
        </div>
      )}

      <nav className={`mobile-nav ${mobileOpen ? "open" : ""}`}>
          <Link to="/foryou" onClick={closeMobile}>For You</Link>
          <Link to="/events" onClick={closeMobile}>Events</Link>
          <Link to="/clubs" onClick={closeMobile}>Clubs</Link>
          
          <Link to="/help" onClick={closeMobile} style={{ color: "#ffcccc", padding: "10px 0" }}>
            Need Help?
          </Link>
          
          <Link to="/friend" onClick={closeMobile} style={{ color: "#ffcccc", padding: "10px 0" }}>
            Find a Buddy 👋
          </Link>
      </nav>

      <main style={{ 
        paddingTop: "120px", 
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