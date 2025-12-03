import React from "react";
import Layout from "../routes/Layout";

export default function EventsPage() {
  const upcomingEvents = [
    {
      name: "Robotics Workshop",
      club: "Robotics Club",
      date: "March 12, 2025",
      description: "Learn how to build and program your first robot!",
      img: "/placeholder1.jpg",
    },
    {
      name: "Cultural Night",
      club: "International Club",
      date: "March 20, 2025",
      description: "A night of performances, food, and cultural showcases.",
      img: "/placeholder2.jpg",
    },
    {
      name: "Career Networking",
      club: "Business Society",
      date: "April 2, 2025",
      description: "Meet alumni and professionals in various industries.",
      img: "/placeholder3.jpg",
    },
  ];

  const anticipatingEvents = [
    {
      name: "End of Year Gala",
      club: "Student Union",
      date: "June 5, 2025",
      description: "Formal gala event to celebrate the end of the year.",
      img: "/placeholder4.jpg",
    },
    {
      name: "Tech Expo 2025",
      club: "Tech Society",
      date: "July 10, 2025",
      description: "Showcase innovations, projects, and tech demos.",
      img: "/placeholder5.jpg",
    },
    {
      name: "Art Festival",
      club: "Fine Arts Club",
      date: "August 1, 2025",
      description: "A beautiful outdoor display of student artwork.",
      img: "/placeholder6.jpg",
    },
  ];

  const renderEventCard = (e: any) => (
    <div className="card-custom" key={e.name}>
      <div className="card-text-area">
        <span className="card-top-right">{e.date}</span>
        <h3 className="card-title">{e.name}</h3>
        <p className="card-subtitle">{e.club}</p>
        <p>{e.description}</p>
        <span className="join-link" onClick={() => window.location.href = "/clubs"}>
          Interested in joining this club?
        </span>
      </div>
      <div className="card-img-area">
        <img src={e.img} alt={e.name} />
      </div>
    </div>
  );

  return (
    <Layout title="Events">
      <section id="upcoming">
        <h2 className="title is-4">Upcoming</h2>
        {upcomingEvents.map(renderEventCard)}
      </section>

      <section id="anticipating" style={{ marginTop: "2rem" }}>
        <h2 className="title is-4">Anticipating</h2>
        {anticipatingEvents.map(renderEventCard)}
      </section>
    </Layout>
  );
}
