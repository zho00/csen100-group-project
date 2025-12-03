import React from "react";
import Sidebar from "./Sidebar";
import "C:/Users/msptw/Desktop/Projects/csen100-group-project/ClubHub/app/routes/global.css";


interface LayoutProps {
  title?: string;
  children: React.ReactNode;
}

export default function Layout({ title, children }: LayoutProps) {
  return (
    <div>
      <Sidebar />
      <header className="header">
        <h1 className="title">{title}</h1>
      </header>
      <main className="content">{children}</main>
    </div>
  );
}
