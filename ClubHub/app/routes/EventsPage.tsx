// EventsPage.tsx
import React from "react";
import Layout from "./Layout"; // Updated path if needed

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
    <Layout title="Events">
      <section id="upcoming" className="section">
        <h2 className="section-title">Upcoming</h2>
        {upcomingEvents.map(renderEventCard)}
      </section>
      <section id="anticipating" className="section">
        <h2 className="section-title">Anticipating</h2>
        {anticipatingEvents.map(renderEventCard)}
      </section>
    </Layout>
  );
}