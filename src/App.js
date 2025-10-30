import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from "react-router-dom";
import { supabase } from "./supabaseClient";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile"; 
import Chatbot from "./pages/Chatbot";
import Settings from "./pages/Settings";
import MoodTracker from "./pages/MoodTracker";
import Resources from "./pages/Resources";


function App() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    const currentSession = supabase.auth.getSession();
    currentSession.then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  return (
    <Router>
      {session ? (
        <AuthenticatedApp onLogout={() => supabase.auth.signOut()} />
      ) : (
        <UnauthenticatedApp />
      )}
    </Router>
  );
}

function AuthenticatedApp({ onLogout }) {
  return (
    <>
      <nav
        style={{
          backgroundColor: "#1976d2",
          color: "white",
          padding: "12px 25px",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontWeight: "bold", fontSize: "18px" }}>🧠 Mental Health Platform</div>
        <div>
          <Link to="/dashboard" style={navLinkStyle}>Dashboard</Link>
          <Link to="/chatbot" style={navLinkStyle}>Chatbot</Link>
          <Link to="/mood-tracker" style={navLinkStyle}>Mood Tracker</Link>
          <Link to="/resources" style={navLinkStyle}>Resources</Link>
          <Link to="/profile" style={navLinkStyle}>Profile</Link>
          <Link to="/settings" style={navLinkStyle}>Settings</Link>
          <button onClick={onLogout} style={logoutStyle}>Logout</button>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/chatbot" element={<Chatbot />} />
        <Route path="/mood-tracker" element={<MoodTracker />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </>
  );
}

function UnauthenticatedApp() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

const navLinkStyle = {
  color: "white",
  marginRight: "20px",
  textDecoration: "none",
};

const logoutStyle = {
  backgroundColor: "white",
  color: "#1976d2",
  border: "none",
  padding: "6px 12px",
  borderRadius: "5px",
  cursor: "pointer",
};

export default App;
