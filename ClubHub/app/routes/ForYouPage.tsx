// ForYouPage.tsx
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

  const location = useLocation();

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