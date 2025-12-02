import { useState } from "react";
import React from "react";
import "../routes/global.css";

type SectionTitleProps = {
  label: string;
};

function SectionTitle({ label }: SectionTitleProps) {
  return <h2 className="section-title">{label}</h2>;
}

type EventItem = {
  title: string;
  location: string;
  date_time: string;
  information: string[];
};

type EventCardProps = {
  item: EventItem;
};

function EventCard({ item }: EventCardProps) {
  return (
    <article className="Event-card">
      <header>
        <h3>{item.title}</h3>
        <span>{item.date_time}</span>
      </header>
      <p className="Event-place">{item.location}</p>
      <ul>
        {item.information.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </article>
  );
}

type InterestsProps = {
  items: string[];
};

function Interests({ items }: InterestsProps) {
  return (
    <ul className="interests">
      {items.map((interest) => (
        <li key={interest}>{interest}</li>
      ))}
    </ul>
  );
}

export default function ForYou() {
  const [isDark, setIsDark] = useState(false);

  const event: EventItem[] = [
    {
      title: "Computer Science Student",
      location: "AUB Mediterraneo",
      date_time: "2024 – Present",
      information: [
        "4.0 GPA : Two-time Dean's Honor list awardee",
        "Built 4+ front-end mini projects",
      ],
    },
    {
      title: "Computer Science Student",
      location: "AUB Mediterraneo",
      date_time: "2024 – Present",
      information: [
        "4.0 GPA : Two-time Dean's Honor list awardee",
        "Built 4+ front-end mini projects",
      ],
    },
  ];

  const interests = ["React", "HTML", "CSS", "Git", "GitHub", "Java", "JavaScript", "Python", "C++"];

  return (
    <main className={`resume-layout ${isDark ? "theme-dark" : ""}`}>
      <header className="resume-header">
        <div>
          <p className="eyebrow">Based in Pafos, Cyprus</p>
          <h1>Zeina Obeid</h1>
          <p className="tagline">Computer Science and Engineering Student</p>
        </div>
        <button className="theme-toggle" onClick={() => setIsDark(!isDark)}>
          {isDark ? "Switch to light" : "Switch to dark"}
        </button>
      </header>

      <section>
        <SectionTitle label="Summary" />
        <p>
          Interested in learning how the digital and physical world intersect
          by exploring different aspects of computer science and computer engineering.
        </p>
      </section>

      <section>
        <SectionTitle label="Events" />
        {event.map((item) => (
          <EventCard key={item.title} item={item} />
        ))}
      </section>

      <section>
        <SectionTitle label="Interests" />
        <Interests items={interests} />
      </section>

      <section className="contact-panel">
        <SectionTitle label="Contact" />
        <p>
          Email: <a href="mailto:zho00@aubmed.ac.cy">zho00@aubmed.ac.cy</a>
        </p>
        <p>
          LinkedIn: <a href="https://linkedin.com/in/zeina-obeid">linkedin.com/in/...</a>
        </p>
      </section>
    </main>
  );
}
