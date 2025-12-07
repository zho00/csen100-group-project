// app/routes/clubs.tsx
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { globalSearchIndex } from "../data/searchIndex";
import Footer from "./footer";


export default function ClubsPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const closeMobile = () => setMobileOpen(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(false);

// ADD THIS AFTER the useState declarations:
useEffect(() => {
  const theme = localStorage.getItem("theme") || "light";
  document.documentElement.setAttribute("data-theme", theme);
  setIsDarkMode(theme === "dark");
}, []);

    const yourClubs = [
    { name: "Robotics Club", members: "127", category: "Engineering", img: "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?w=800&q=80" },
    { name: "Photography Society", members: "89", category: "Arts", img: "https://imgs.search.brave.com/ojP9mf0O0SjNw9d45O-FqqOtvj7PyG_pWAVjSmi1goo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNDYv/ODk2Lzk4OS9zbWFs/bC93b21hbi13aXRo/LWEtY2FtZXJhLW9u/LWEtYmVhdXRpZnVs/LWJhY2tncm91bmQt/Zm9yLXdvcmxkZ3Jh/cGh5LWRheS1waG90/by5qcGc" },
    { name: "Debate Union", members: "64", category: "Academic", img: "https://imgs.search.brave.com/5rVmUweVpDW0PI8jT269MvcqFPpEsVhhXmWXJJQEcEs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy9h/L2FlL1N0ZXBoZW5f/RnJ5X2F0X3RoZV9D/YW1icmlkZ2VfVW5p/b24uanBn" },
  ];

  const recommendedClubs = [
    { name: "Women in STEM", members: "312", category: "Support", img: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&q=80" },
    { name: "Game Dev Society", members: "198", category: "Tech", img: "https://images.unsplash.com/photo-1556438064-2d7646166914?w=800&q=80" },
    { name: "Salsa Dancing", members: "156", category: "Culture", img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80" },
    { name: "Entrepreneurship Hub", members: "243", category: "Business", img: "https://imgs.search.brave.com/Qeth4oQxxXTErm_StngLc_7A4SMSl2xEzeZM_-_h_Fo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9lbnRy/ZXByZW5ldXJzaGlw/LWNvbmNlcHQtc2lk/ZS12aWV3LXlvdW5n/LWJ1c2luZXNzbWFu/LXBvaW50aW5nLWNv/bmNyZXRlLXdhbGwt/cm9ja2V0LXNrZXRj/aC05NDA5ODMyOC5q/cGc" },
    { name: "Environmental Action", members: "178", category: "Activism", img: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80" },
    { name: "Anime & Manga Club", members: "221", category: "Culture", img: "https://imgs.search.brave.com/qggdlnEMroQnSj34OVnlVoc4RulFcrxDt5Y24z75Fig/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pMC53/cC5jb20vZDJqdjkw/MDNiZXc3YWcuY2xv/dWRmcm9udC5uZXQv/dXBsb2Fkcy9PbmUt/UGllY2UtTWFuZ2Eu/anBnP3NzbD0x" },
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
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <Link to="/foryou" className="logo" onClick={closeMobile}>
                  ClubHub
                </Link>
      
                {/* BEAUTIFUL SEARCH BUTTON NEXT TO LOGO */}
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

                 <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                  {/* NEED HELP BUTTON - Red/maroon theme */}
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
                  
                  {/* FIND A BUDDY QUIZ BUTTON - Same red/maroon theme */}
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
                  onClick={() => alert(`You have 2 new event notifications!`)}
                  title="Event Notifications"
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
                    9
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
                <Link to="/profile" className="profile-icon" title="Profile">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
                  alt="Profile"
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    cursor: "pointer"
                  }}
                />
              </Link>

                <button onClick={() => { localStorage.clear(); window.location.href = "/"; }} className="logout">
                  Logout
                </button>
              </nav>
      
              <button onClick={() => setMobileOpen(!mobileOpen)} className="mobile-menu-btn">
                {mobileOpen ? "×" : "Menu"}
              </button>
            </header>
      
            {/* UNIVERSAL SEARCH OVERLAY — WORKS ON EVERY PAGE */}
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
              {/* mobile menu — unchanged */}
              <Link to="/foryou" onClick={closeMobile}>For You</Link>
              <Link to="/events" onClick={closeMobile}>Events</Link>
              <Link to="/clubs" onClick={closeMobile}>Clubs</Link>
              
              {/* ============= ADD THESE 2 BUTTONS TO MOBILE MENU ============= */}
              {/* NEED HELP BUTTON (Mobile) */}
              <Link to="/help" onClick={closeMobile} style={{ color: "#ffcccc", padding: "10px 0" }}>
                Need Help?
              </Link>
              
              {/* FIND A BUDDY BUTTON (Mobile) */}
              <Link to="/friend" onClick={closeMobile} style={{ color: "#ffcccc", padding: "10px 0" }}>
                Find a Buddy 👋
              </Link>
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
            <Footer/>
      
    </>
  );
}