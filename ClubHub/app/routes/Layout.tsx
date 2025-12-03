import React from "react";
import Sidebar from "./Sidebar";
import "./global.css";

interface LayoutProps {
  title?: string;
  children: React.ReactNode;
}

export default function Layout({ title, children }: LayoutProps) {
  return (
    <div className="page-container">
      <Sidebar />

      {/* Top Header */}
      <header className="header">
        <h1 className="title">{title}</h1>
      </header>

      {/* Main page content */}
      <main className="content">{children}</main>
    </div>
  );
}
