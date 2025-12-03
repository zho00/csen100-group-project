import React from "react";
import Layout from "../routes/Layout";

export default function EventsPage() {
  return (
    <Layout title="Events">
      <section id="upcoming">
        <h2>Upcoming</h2>
        <div className="card">Upcoming event content…</div>
      </section>

      <section id="anticipating">
        <h2>Anticipating</h2>
        <div className="card">Anticipating event content…</div>
      </section>
    </Layout>
  );
}
