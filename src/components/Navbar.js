import React from "react";
import { NavLink, Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="nav">
      <Link to="/dashboard" className="brand">
        <span className="brand-mark" aria-hidden="true" />
        HabitTrack
      </Link>
      <nav className="nav-links" aria-label="Main">
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/habits/new">New habit</NavLink>
        <NavLink to="/login">Log in</NavLink>
      </nav>
    </header>
  );
}
