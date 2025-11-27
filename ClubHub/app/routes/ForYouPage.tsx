import React from "react";
import Layout from "../routes/Layout";

export default function ForYouPage() {
  return (
    <Layout title="For You">
      <section id="yourclubs">
        <h2>Your Clubs</h2>
        <div className="card">Your club info…</div>
      </section>

      <section id="recommended">
        <h2>Recommended</h2>
        <div className="card">Recommended items…</div>
      </section>
    </Layout>
  );
}
