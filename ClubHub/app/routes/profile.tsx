// app/routes/profile.tsx
import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { globalSearchIndex } from "../data/searchIndex";

type UserProfile = {
  fullName: string;
  email: string;
  major: string;
  year: string;
  bio: string;
  interests: string;
  avatarUrl: string;
};

const DEFAULT_PROFILE: UserProfile = {
  fullName: "",
  email: "",
  major: "",
  year: "",
  bio: "",
  interests: "",
  avatarUrl: "https://cdn-icons-png.flaticon.com/512/847/847969.png",
};

export default function ProfilePage() {
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = () => setMobileOpen(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [isDarkMode, setIsDarkMode] = useState(false);

  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [loaded, setLoaded] = useState(false);
  const [currentUsername, setCurrentUsername] = useState<string | null>(null);

  // ---------- INITIAL LOAD (browser only) ----------
  useEffect(() => {
    if (typeof window === "undefined") return;

    // 1) Theme
    const currentTheme = document.documentElement.getAttribute("data-theme");
    setIsDarkMode(currentTheme === "dark");

    // 2) Current logged-in user
    const raw = window.localStorage.getItem("clubhub_current_user");
    if (!raw) {
      // No user logged in -> send back to login (or home)
      navigate("/");
      return;
    }

    let username: string | null = null;
    try {
      const parsed = JSON.parse(raw);
      username = parsed?.username ?? null;
    } catch {
      username = null;
    }

    if (!username) {
      navigate("/");
      return;
    }

    setCurrentUsername(username);

    // 3) Load that user's profile from localStorage
    const key = `clubhub_profile_${username}`;
    try {
      const storedProfile = window.localStorage.getItem(key);
      if (storedProfile) {
        const parsedProfile = JSON.parse(storedProfile);
        setProfile({
          ...DEFAULT_PROFILE,
          fullName: parsedProfile.fullName || username,
          email: parsedProfile.email || "",
          major: parsedProfile.major || "",
          year: parsedProfile.year || "",
          bio: parsedProfile.bio || "",
          interests: parsedProfile.interests || "",
          avatarUrl:
            parsedProfile.avatarUrl || DEFAULT_PROFILE.avatarUrl,
        });
      } else {
        // First-time profile for this user -> sensible defaults
        setProfile({
          ...DEFAULT_PROFILE,
          fullName: username,
          email: "",
        });
      }
    } catch {
      // On error, just fallback to default with username
      setProfile({
        ...DEFAULT_PROFILE,
        fullName: username,
      });
    } finally {
      setLoaded(true);
    }
  }, [navigate]);

  // ---------- THEME TOGGLE ----------
  const handleToggleTheme = () => {
    setIsDarkMode((prev) => {
      const next = !prev;

      if (typeof document !== "undefined") {
        const html = document.documentElement;
        const newTheme = next ? "dark" : "light";
        html.setAttribute("data-theme", newTheme);
        try {
          localStorage.setItem("theme", newTheme);
        } catch {
          // ignore
        }
      }

      return next;
    });
  };

  // ---------- FORM HANDLERS ----------
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUsername || typeof window === "undefined") return;

    const key = `clubhub_profile_${currentUsername}`;
    try {
      window.localStorage.setItem(key, JSON.stringify(profile));
      alert("Profile saved!");
    } catch {
      alert("Could not save profile (storage error).");
    }
  };

  // ---------- RENDER ----------
  return (
    <>
      {/* HEADER */}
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
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </button>
        </div>

        <nav className="desktop-nav">
          <div className="dropdown">
            <Link
              to="/foryou"
              className={location.pathname.startsWith("/foryou") ? "active" : ""}
            >
              For You
            </Link>
            <div className="dropdown-menu">
              <Link to="/foryou" onClick={closeMobile}>
                Your Events
              </Link>
              <Link to="/foryou#recommendedevents" onClick={closeMobile}>
                Recommended Events
              </Link>
            </div>
          </div>

          <div className="dropdown">
            <Link
              to="/events"
              className={location.pathname.startsWith("/events") ? "active" : ""}
            >
              Events
            </Link>
            <div className="dropdown-menu">
              <Link to="/events" onClick={closeMobile}>
                Upcoming
              </Link>
              <Link to="/events#anticipating" onClick={closeMobile}>
                Anticipating
              </Link>
            </div>
          </div>

          <div className="dropdown">
            <Link
              to="/clubs"
              className={location.pathname.startsWith("/clubs") ? "active" : ""}
            >
              Clubs
            </Link>
            <div className="dropdown-menu">
              <Link to="/clubs" onClick={closeMobile}>
                Your Clubs
              </Link>
              <Link to="/clubs#recommendedclubs" onClick={closeMobile}>
                Recommended Clubs
              </Link>
            </div>
          </div>

          {/* Theme toggle */}
          <button
            onClick={handleToggleTheme}
            className="theme-toggle-btn"
            title="Toggle dark mode"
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
              {isDarkMode ? (
                <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" />
              ) : (
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
              )}
            </svg>
          </button>

          {/* Profile icon uses the current user's avatar */}
          <Link to="/profile" className="profile-icon" title="Profile">
            <img
              src={profile.avatarUrl}
              alt="Profile"
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "50%",
                objectFit: "cover",
                cursor: "pointer",
              }}
            />
          </Link>

          <button
            onClick={() => {
              if (typeof window !== "undefined") {
                window.localStorage.clear();
                window.location.href = "/";
              }
            }}
            className="logout"
          >
            Logout
          </button>
        </nav>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="mobile-menu-btn"
        >
          {mobileOpen ? "×" : "Menu"}
        </button>
      </header>

      {/* SEARCH OVERLAY */}
      {searchOpen && (
        <div className="search-overlay open">
          <button
            onClick={() => {
              setSearchOpen(false);
              setSearchQuery("");
            }}
            className="close-search"
          >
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
                  .filter(
                    (item) =>
                      item.name
                        .toLowerCase()
                        .includes(searchQuery.toLowerCase()) ||
                      item.club
                        ?.toLowerCase()
                        .includes(searchQuery.toLowerCase()) ||
                      item.category
                        ?.toLowerCase()
                        .includes(searchQuery.toLowerCase()) ||
                      item.description
                        ?.toLowerCase()
                        .includes(searchQuery.toLowerCase())
                  )
                  .slice(0, 10)
                  .map((result, i) => (
                    <div
                      key={i}
                      className="search-result-item"
                      onClick={() => setSearchOpen(false)}
                    >
                      <strong>{result.name}</strong>
                      <small>
                        {result.type === "event" ? "Event" : "Club"} •{" "}
                        {result.club || result.category}
                      </small>
                    </div>
                  ))}
              </>
            )}
          </div>
        </div>
      )}

      <nav className={`mobile-nav ${mobileOpen ? "open" : ""}`}>
        {/* mobile menu if needed */}
      </nav>

      {/* MAIN CONTENT */}
      <main
        style={{
          paddingTop: "120px",
          maxWidth: "900px",
          margin: "0 auto",
          paddingLeft: "1rem",
          paddingRight: "1rem",
          paddingBottom: "3rem",
        }}
      >
        <h1
          className="section-title"
          style={{ textAlign: "center", marginBottom: "2rem" }}
        >
          Edit Profile
        </h1>

        {!loaded ? (
          <p style={{ textAlign: "center" }}>Loading profile…</p>
        ) : (
          <div
            className="profile-card"
            style={{
              background: isDarkMode ? "#151515" : "#ffffff",
              borderRadius: "16px",
              boxShadow: "0 18px 45px rgba(0, 0, 0, 0.25)",
              padding: "2rem",
              display: "grid",
              gridTemplateColumns: "minmax(0, 1fr) minmax(0, 2fr)",
              gap: "2rem",
              alignItems: "center",
            }}
          >
            {/* LEFT: avatar + username */}
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  width: "120px",
                  height: "120px",
                  margin: "0 auto 1rem",
                  borderRadius: "50%",
                  overflow: "hidden",
                  border: "3px solid #e63946",
                }}
              >
                <img
                  src={profile.avatarUrl}
                  alt="Avatar"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </div>

              {currentUsername && (
                <p style={{ fontWeight: 600, marginBottom: "0.25rem" }}>
                  @{currentUsername}
                </p>
              )}

              <button
                type="button"
                style={{
                  padding: "0.5rem 1rem",
                  borderRadius: "999px",
                  border: "1px solid #e63946",
                  background: "transparent",
                  color: "#e63946",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
                onClick={() =>
                  alert("Later you can replace this with an actual image upload.")
                }
              >
                Change photo
              </button>

              <p
                style={{
                  marginTop: "1.25rem",
                  fontSize: "0.9rem",
                  opacity: 0.8,
                }}
              >
                This profile is visible to other students when you join clubs or
                RSVP to events.
              </p>
            </div>

            {/* RIGHT: form */}
            <form onSubmit={handleSubmit} style={{ width: "100%" }}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "1rem",
                  marginBottom: "1rem",
                }}
              >
                <div>
                  <label
                    htmlFor="fullName"
                    style={{
                      display: "block",
                      fontSize: "0.85rem",
                      marginBottom: "0.25rem",
                    }}
                  >
                    Full name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={profile.fullName}
                    onChange={handleChange}
                    style={{
                      width: "100%",
                      padding: "0.6rem 0.8rem",
                      borderRadius: "8px",
                      border: "1px solid #444",
                      background: "transparent",
                      color: "inherit",
                    }}
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    style={{
                      display: "block",
                      fontSize: "0.85rem",
                      marginBottom: "0.25rem",
                    }}
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={profile.email}
                    onChange={handleChange}
                    style={{
                      width: "100%",
                      padding: "0.6rem 0.8rem",
                      borderRadius: "8px",
                      border: "1px solid #444",
                      background: "transparent",
                      color: "inherit",
                    }}
                  />
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "1rem",
                  marginBottom: "1rem",
                }}
              >
                <div>
                  <label
                    htmlFor="major"
                    style={{
                      display: "block",
                      fontSize: "0.85rem",
                      marginBottom: "0.25rem",
                    }}
                  >
                    Major
                  </label>
                  <input
                    id="major"
                    name="major"
                    type="text"
                    value={profile.major}
                    onChange={handleChange}
                    style={{
                      width: "100%",
                      padding: "0.6rem 0.8rem",
                      borderRadius: "8px",
                      border: "1px solid #444",
                      background: "transparent",
                      color: "inherit",
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="year"
                    style={{
                      display: "block",
                      fontSize: "0.85rem",
                      marginBottom: "0.25rem",
                    }}
                  >
                    Year
                  </label>
                  <input
                    id="year"
                    name="year"
                    type="text"
                    value={profile.year}
                    onChange={handleChange}
                    style={{
                      width: "100%",
                      padding: "0.6rem 0.8rem",
                      borderRadius: "8px",
                      border: "1px solid #444",
                      background: "transparent",
                      color: "inherit",
                    }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: "1rem" }}>
                <label
                  htmlFor="bio"
                  style={{
                    display: "block",
                    fontSize: "0.85rem",
                    marginBottom: "0.25rem",
                  }}
                >
                  Bio
                </label>
                <textarea
                  id="bio"
                  name="bio"
                  value={profile.bio}
                  onChange={handleChange}
                  rows={3}
                  style={{
                    width: "100%",
                    padding: "0.6rem 0.8rem",
                    borderRadius: "8px",
                    border: "1px solid #444",
                    background: "transparent",
                    color: "inherit",
                    resize: "vertical",
                  }}
                />
              </div>

              <div style={{ marginBottom: "1.5rem" }}>
                <label
                  htmlFor="interests"
                  style={{
                    display: "block",
                    fontSize: "0.85rem",
                    marginBottom: "0.25rem",
                  }}
                >
                  Interests (comma-separated)
                </label>
                <input
                  id="interests"
                  name="interests"
                  type="text"
                  value={profile.interests}
                  onChange={handleChange}
                  placeholder="e.g. Robotics, Debate, Photography"
                  style={{
                    width: "100%",
                    padding: "0.6rem 0.8rem",
                    borderRadius: "8px",
                    border: "1px solid #444",
                    background: "transparent",
                    color: "inherit",
                  }}
                />
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "0.75rem",
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    if (typeof window !== "undefined") window.history.back();
                  }}
                  style={{
                    padding: "0.6rem 1.3rem",
                    borderRadius: "999px",
                    border: "1px solid #666",
                    background: "transparent",
                    color: "inherit",
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  style={{
                    padding: "0.6rem 1.6rem",
                    borderRadius: "999px",
                    border: "none",
                    cursor: "pointer",
                    background:
                      "linear-gradient(135deg, #e63946, #b10024)",
                    color: "#fff",
                    fontWeight: 600,
                    letterSpacing: "0.03em",
                  }}
                >
                  Save changes
                </button>
              </div>
            </form>
          </div>
        )}
      </main>
    </>
  );
}
