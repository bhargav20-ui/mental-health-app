import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { isLoggedIn, logout } = useAuth();

  return (
    <nav style={{ background: "#333", padding: "10px" }}>
      <Link to="/" style={{ color: "#fff", marginRight: "15px" }}>Home</Link>
      <Link to="/dashboard" style={{ color: "#fff", marginRight: "15px" }}>Dashboard</Link>

      {isLoggedIn ? (
        <>
          <Link to="/resources" style={{ color: "#fff", marginRight: "15px" }}>Resources</Link>
          <Link to="/moodtracker" style={{ color: "#fff", marginRight: "15px" }}>MoodTracker</Link>
          <Link to="/chatbot" style={{ color: "#fff", marginRight: "15px" }}>Chatbot</Link>
          <button onClick={logout} style={{ marginLeft: "15px" }}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login" style={{ color: "#fff", marginRight: "15px" }}>Login</Link>
          <Link to="/signup" style={{ color: "#fff" }}>Signup</Link>
        </>
      )}
    </nav>
  );
};

export default Navbar;
