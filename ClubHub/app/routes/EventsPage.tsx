// EventsPage.tsx
import { Link, useLocation } from "react-router";

export default function EventsPage() {
  const upcomingEvents = [
    {
      name: "Robotics Workshop",
      club: "Robotics Club",
      date: "March 12, 2025",
      description: "Learn how to build and program your first robot!",
      img: "/placeholder1.jpg",
    },
    // ... others
  ];

  const anticipatingEvents = [
    // ... 
  ];
  
  const location = useLocation();

  const renderEventCard = (e) => (
    <div className="card" key={e.name}>
      <div className="card-text">
        <h3 className="card-title">{e.name}</h3>
        <p className="card-subtitle">{e.club} - {e.date}</p>
        <p>{e.description}</p>
        <a href="/clubs" className="button">Join Club</a>
      </div>
      <img src={e.img} alt={e.name} className="card-img" />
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
      <section id="upcoming" className="section">
        <h2 className="section-title">Upcoming</h2>
        {upcomingEvents.map(renderEventCard)}
      </section>
      <section id="anticipating" className="section">
        <h2 className="section-title">Anticipating</h2>
        {anticipatingEvents.map(renderEventCard)}
      </section>
    </>
  );
}