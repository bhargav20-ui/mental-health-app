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
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    let receivedEvent = false;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!mounted) return;
      receivedEvent = true;
      setSession(nextSession);
      setAuthReady(true);
    });

    supabase.auth.getSession().then(({ data, error }) => {
      if (!mounted || receivedEvent) return;
      if (error) console.error("Unable to restore the Supabase session.");
      setSession(data?.session ?? null);
      setAuthReady(true);
    }).catch(() => {
      if (!mounted || receivedEvent) return;
      setSession(null);
      setAuthReady(true);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  async function handleLogout() {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    } catch {
      console.error("Sign out failed.");
      window.alert("Unable to sign out. Please try again.");
    }
  }

  return (
    <Router>
      {!authReady ? (
        <main className="page-wrap" aria-live="polite">
          <div className="card">
            <p className="muted">Restoring your session…</p>
          </div>
        </main>
      ) : session ? (
        <AuthenticatedApp
          user={session.user}
          onLogout={handleLogout}
        />
      ) : (
        <UnauthenticatedApp />
      )}
    </Router>
  );
}

function AuthenticatedApp({ user, onLogout }) {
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
        <div style={{ fontWeight: "bold", fontSize: "18px" }}>
          Mental Health Support Platform
        </div>
        <div>
          <Link to="/dashboard" style={navLinkStyle}>Dashboard</Link>
          <Link to="/chatbot" style={navLinkStyle}>Support Companion</Link>
          <Link to="/mood-tracker" style={navLinkStyle}>Mood Tracker</Link>
          <Link to="/resources" style={navLinkStyle}>Resources</Link>
          <Link to="/profile" style={navLinkStyle}>Profile</Link>
          <Link to="/settings" style={navLinkStyle}>Settings</Link>
          <button onClick={onLogout} style={logoutStyle}>Logout</button>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/chatbot" element={<Chatbot user={user} />} />
        <Route path="/mood-tracker" element={<MoodTracker user={user} />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </>
  );
}

function UnauthenticatedApp() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="*" element={<Navigate to="/" replace />} />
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
