import React from "react";
import Layout from "../routes/Layout";

export default function ForYouPage() {
  const yourClubs = [
    { name: "Robotics Club", meetup: "Fridays 4-6pm", img: "/placeholder1.jpg" },
    { name: "International Club", meetup: "Tuesdays 5-7pm", img: "/placeholder2.jpg" },
  ];

  const recommendedClubs = [
    { name: "Fine Arts Club", meetup: "Wednesdays 3-5pm", img: "/placeholder3.jpg" },
    { name: "Business Society", meetup: "Mondays 4-6pm", img: "/placeholder4.jpg" },
  ];

  const renderClubCard = (club: any, showJoin: boolean = true) => (
    <div className="card-custom" key={club.name}>
      <div className="card-text-area">
        <h3 className="card-title">{club.name}</h3>
        <span className="card-top-right">{club.meetup}</span>
        {showJoin && <span className="join-link">Interested in joining this club?</span>}
      </div>
      <div className="card-img-area">
        <img src={club.img} alt={club.name} />
      </div>
    </div>
  );

  return (
    <Layout title="For You">
      <section id="yourclubs">
        <h2 className="title is-4">Your Clubs</h2>
        {yourClubs.map((c) => renderClubCard(c, false))}
      </section>

      <section id="recommended" style={{ marginTop: "2rem" }}>
        <h2 className="title is-4">Recommended</h2>
        {recommendedClubs.map((c) => renderClubCard(c, true))}
      </section>
    </Layout>
  );
}
