// src/pages/Home.js
import React from "react";
import { Link } from "react-router-dom";
import "../App.css";

export default function Home({ isAuthenticated }) {
  return (
    <div className="page-wrap">
      <header className="hero card">
        <h1 className="hero-title">MindEase 🌿</h1>
        <p className="hero-sub">
          A calm digital companion for students — track moods, chat with AI support,
          and access self-care resources.
        </p>
        <div className="hero-actions">
          {isAuthenticated ? (
            <Link className="btn" to="/dashboard">Go to Dashboard</Link>
          ) : (
            <>
              <Link className="btn" to="/signup">Sign Up</Link>
              <Link className="btn ghost" to="/login">Log In</Link>
            </>
          )}
        </div>
      </header>

      <section className="card features">
        <h3>Key features</h3>
        <ul>
          <li>Daily reflection & mood history</li>
          <li>Friendly AI chatbot with safety checks</li>
          <li>Curated resources for students</li>
          <li>Peer forum & short self-assessments</li>
        </ul>
      </section>
    </div>
  );
}
