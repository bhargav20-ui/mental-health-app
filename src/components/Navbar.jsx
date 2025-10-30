import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={{ background: "#333", padding: "12px", color: "white" }}>
      <Link to="/home" style={{ color: "white", marginRight: "15px" }}>Home</Link>
      <Link to="/dashboard" style={{ color: "white", marginRight: "15px" }}>Dashboard</Link>
      <Link to="/chatbot" style={{ color: "white", marginRight: "15px" }}>Chatbot</Link>
      <Link to="/moodtracker" style={{ color: "white", marginRight: "15px" }}>Mood Tracker</Link>
      <Link to="/resources" style={{ color: "white", marginRight: "15px" }}>Resources</Link>
      <button onClick={handleLogout} style={{ marginLeft: "15px" }}>Logout</button>
    </nav>
  );
};

export default Navbar;
