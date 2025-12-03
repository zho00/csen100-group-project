// ClubsPage.tsx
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

  const location = useLocation();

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
      <header className="fixed-header">
        <Link to="/foryou" className="logo">ClubHub</Link>
        <nav className="nav">
          <Link to="/foryou" className={location.pathname === "/foryou" ? "active" : ""}>For You</Link>
          <Link to="/events" className={location.pathname === "/events" ? "active" : ""}>Events</Link>
          <Link to="/clubs" className={location.pathname === "/clubs" ? "active" : ""}>Clubs</Link>
          <button onClick={() => { localStorage.clear(); window.location.href = "/"; }} className="logout">
            Logout
          </button>
        </nav>
      </header>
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