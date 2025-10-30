import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h2>Mental Health Platform</h2>
      </div>

      <div className="navbar-right">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/chatbot">Chatbot</Link>
        <Link to="/mood-tracker">Mood Tracker</Link>
        <Link to="/resources">Resources</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/settings">Settings</Link>
      </div>
    </nav>
  );
};

export default Navbar;
