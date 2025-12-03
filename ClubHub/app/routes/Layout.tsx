// Layout.tsx
import React from "react";
import Header from "./Header"; // New
// import "global.css"; if needed

interface LayoutProps {
  title?: string;
  children: React.ReactNode;
}

export default function Layout({ title, children }: LayoutProps) {
  return (
    <div>
      <Header />
      <main className="section">
        {title && <h1 className="section-title">{title}</h1>}
        {children}
      </main>

      <main className="section">{children}</main>
      <footer className="footer">
        <ul className="footer-links">
          <li><Link to="/events" className="footer-link">Events</Link></li>
          <li><Link to="/foryou" className="footer-link">For You</Link></li>
          <li><Link to="/clubs" className="footer-link">Clubs</Link></li>
          <li><a href="#" className="footer-link">About</a></li>
          <li><a href="#" className="footer-link">Contact</a></li>
        </ul>
        <p className="footer-copyright">&copy; 2025 ClubHub. All rights reserved.</p>
      </footer>
    </div>
  );
}

