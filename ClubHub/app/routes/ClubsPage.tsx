import React from "react";
import Layout from "../routes/Layout";

export default function ClubsPage() {
  const clubs = [
    {
      name: "Robotics Club",
      meetup: "Every Friday 4-6pm",
      events: ["Robotics Workshop", "Tech Expo 2025"],
      img: "/placeholder1.jpg",
    },
    {
      name: "International Club",
      meetup: "Tuesdays 5-7pm",
      events: ["Cultural Night", "Language Exchange"],
      img: "/placeholder2.jpg",
    },
    {
      name: "Fine Arts Club",
      meetup: "Wednesdays 3-5pm",
      events: ["Art Festival", "Photography Exhibit"],
      img: "/placeholder3.jpg",
    },
  ];

  return (
    <Layout title="Clubs">
      <section id="yourclubs">
        <h2 className="title is-4">Your Clubs</h2>
        {clubs.map((club) => (
          <div className="card-custom" key={club.name}>
            <div className="card-text-area">
              <h3 className="card-title">{club.name}</h3>
              <span className="card-top-right">{club.meetup}</span>
              <ul>
                {club.events.map((ev) => (
                  <li key={ev}>{ev}</li>
                ))}
              </ul>
              <span className="join-link">Interested in joining this club?</span>
            </div>
            <div className="card-img-area">
              <img src={club.img} alt={club.name} />
            </div>
          </div>
        ))}
      </section>

      <section id="discover" style={{ marginTop: "2rem" }}>
        <h2 className="title is-4">Discover</h2>
        {clubs.map((club) => (
          <div className="card-custom" key={club.name + "discover"}>
            <div className="card-text-area">
              <h3 className="card-title">{club.name}</h3>
              <span className="card-top-right">{club.meetup}</span>
              <ul>
                {club.events.map((ev) => (
                  <li key={ev}>{ev}</li>
                ))}
              </ul>
              <span className="join-link">Interested in joining this club?</span>
            </div>
            <div className="card-img-area">
              <img src={club.img} alt={club.name} />
            </div>
          </div>
        ))}
      </section>
    </Layout>
  );
}
