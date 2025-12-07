// app/routes/events.tsx
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { globalSearchIndex } from "../data/searchIndex";
import Footer from "./footer";


export default function EventsPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const closeMobile = () => setMobileOpen(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(false);

useEffect(() => {
  const theme = localStorage.getItem("theme") || "light";
  document.documentElement.setAttribute("data-theme", theme);
  setIsDarkMode(theme === "dark");
}, []
);

  const upcomingEvents = [
    { name: "Spring Career Fair", club: "Career Center", date: "Mar 25 • 10AM–4PM", description: "200+ companies recruiting", img: "https://miamioh.edu/centers-institutes/career-center/prepare/career-fairs/_images/26-scf_localist.jpg" },
    { name: "Concert: Indie Night", club: "Music Society", date: "Mar 29 • 8PM", description: "Local bands + food trucks", img: "https://imgs.search.brave.com/E_6xRIIgXNiBlqKBifwbHuPLJPG8TYs654Zaa3PFGaM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvNTk5/OTUxODA3L3Bob3Rv/L2ZhbnMtd2F0Y2hp/bmctdGhlLWJhbmQt/cGxheWluZy1tdXNp/Yy5qcGc_cz02MTJ4/NjEyJnc9MCZrPTIw/JmM9RTRLSW8zV3Yw/d3R5ZVowb2pFd01U/WjQtbDhDV0RjMzVl/czJFMnNrb2JzND0" },
    { name: "Robotics Expo", club: "Robotics Club", date: "Apr 3 • 2PM–6PM", description: "Student-built robots in action", img: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800&q=80" },
    { name: "Mental Health Workshop", club: "Wellness Collective", date: "Apr 7 • 5PM", description: "Free therapy dogs + mindfulness", img: "https://imgs.search.brave.com/3KHmxWN-kHnGPVm2GSJkE_kOrBB8qRjBCtLlBo4aGwE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/ZnJlZS1waG90by9w/ZW9wbGUtc2hhcmlu/Zy1mZWVsaW5ncy1l/bW90aW9ucy1ncm91/cC10aGVyYXB5LXNl/c3Npb25fMjMtMjE1/MTA3Mzk3NS5qcGc_/c2VtdD1haXNfaHli/cmlkJnc9NzQwJnE9/ODA" },
  ];

  const anticipatingEvents = [
    { name: "TEDx University 2025", club: "TEDx Team", date: "May 10 • All Day", description: "Ideas worth spreading", img: "https://imgs.search.brave.com/5QltkmSdlXPf8Pr3sbsTOCIhoHi6VM6bh_dwVcuU6eA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90ZWR4/bGVpZGVudW5pdmVy/c2l0eS5vcmcvd3At/Y29udGVudC91cGxv/YWRzLzIwMjMvMDIv/dGVkeC13ZWJzaXRl/LW9uZS5qcGVnP3c9/MTAyNA" },
    { name: "Cultural Food Festival", club: "International Students", date: "May 17 • 12PM–8PM", description: "30+ countries represented", img: "https://imgs.search.brave.com/_b1Ww9vj0JoaAkWlo-LO5sQbrKGVGcM79QT8LmYuzTY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zMy5h/bWF6b25hd3MuY29t/L3RodW1ibmFpbHMu/dGhlY3JpbXNvbi5j/b20vcGhvdG9zLzIw/MjQvMDMvMjYvMDEx/MDQ2XzEzNjk3NDYu/anBnLjE1MDB4MTAw/N19xOTVfY3JvcC1z/bWFydF91cHNjYWxl/LmpwZw" },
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
                  5
                </span>
              </div>
      
                <button
                  onClick={() => {
                    const html = document.documentElement;
                    const isDark = html.getAttribute("data-theme") === "dark";
                    const newTheme = isDark ? "light" : "dark";
                    html.setAttribute("data-theme", newTheme);
                    localStorage.setItem("theme", newTheme);
                    // Force re-render by updating state (optional but clean)
                    setIsDarkMode(!isDark);
                  }}
                  className="theme-toggle-btn"
                  title="Toggle dark mode"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    {document.documentElement.getAttribute("data-theme") === "dark" ? (
                      // SUN ICON (when in dark mode)
                      <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" />
                    ) : (
                      // MOON ICON (when in light mode)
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
                
                <Link to="/help" onClick={closeMobile} style={{ color: "#ffcccc", padding: "10px 0" }}>
                  Need Help?
                </Link>
                
                <Link to="/friend" onClick={closeMobile} style={{ color: "#ffcccc", padding: "10px 0" }}>
                  Find a Buddy 👋
                </Link>
                
                <button onClick={() => { localStorage.clear(); window.location.href = "/"; }} className="logout">
                  Logout
                </button>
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
            <Footer/>
      
    </>
  );
}