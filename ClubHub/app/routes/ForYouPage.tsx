// ForYouPage.tsx
import React from "react";
import Layout from "./Layout";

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
    <Layout title="For You">
      <section id="yourevents">
        <h2 className="section-title">Your Events</h2>
        {yourEvents.map(renderEventCard)}
      </section>
      <section id="recommendedevents">
        <h2 className="section-title">Recommended Events</h2>
        {recommendedEvents.map(renderEventCard)}
      </section>
    </Layout>
  );
}