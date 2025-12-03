// ClubsPage.tsx
import React from "react";
import Layout from "./Layout";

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
    <Layout title="Clubs">
      <section id="yourclubs">
        <h2 className="section-title">Your Clubs</h2>
        {yourClubs.map(renderClubCard)}
      </section>
      <section id="recommendedclubs">
        <h2 className="section-title">Recommended Clubs</h2>
        {recommendedClubs.map(renderClubCard)}
      </section>
    </Layout>
  );
}