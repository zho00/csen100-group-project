import React from "react";
import Layout from "../routes/Layout";

export default function ClubsPage() {
  return (
    <Layout title="Clubs">
      <section id="yourclubs">
        <h2>Your Clubs</h2>
        <div className="card">Your clubs content…</div>
      </section>

      <section id="discover">
        <h2>Discover</h2>
        <div className="card">Discover clubs…</div>
      </section>
    </Layout>
  );
}
