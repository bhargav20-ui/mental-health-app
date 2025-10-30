// src/pages/MoodTracker.js
import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import "../App.css";
import { Link } from "react-router-dom";

const MOOD_OPTIONS = [
  { emoji: "😊", label: "Happy", value: 4 },
  { emoji: "😐", label: "Neutral", value: 3 },
  { emoji: "😢", label: "Sad", value: 2 },
  { emoji: "😠", label: "Angry", value: 1 },
];

export default function MoodTracker({ user: propUser }) {
  const [user, setUser] = useState(propUser || null);
  const [selected, setSelected] = useState(null);
  const [note, setNote] = useState("");
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Always ensure we have the user (from prop or session)
  useEffect(() => {
    async function getUser() {
      if (propUser) {
        setUser(propUser);
        setLoading(false);
        fetchHistory(propUser);
        return;
      }

      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session?.user) {
        setUser(session.user);
        fetchHistory(session.user);
      } else {
        setUser(null);
      }
      setLoading(false);
    }
    getUser();
  }, [propUser]);

  // ✅ Fetch moods for current user
  async function fetchHistory(u) {
    if (!u) return;
    const { data, error } = await supabase
      .from("moods")
      .select("*")
      .eq("user_id", u.id)
      .order("date", { ascending: false })
      .limit(14);

    if (error) console.error("Fetch error:", error.message);
    else setHistory(data || []);
  }

  // ✅ Handle save reflection
  async function handleSubmit(e) {
    e.preventDefault();

    // Ensure we have a logged-in user
    let currentUser = user;
    if (!currentUser) {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      currentUser = session?.user;
      if (currentUser) setUser(currentUser);
    }

    if (!currentUser) {
      alert("You must be logged in.");
      return;
    }

    if (!selected) {
      alert("Please choose a mood.");
      return;
    }

    // ✅ Prepare the data payload
    const payload = {
      user_id: currentUser.id,
      mood: selected.emoji,
      label: selected.label,
      value: selected.value,
      note,
      date: new Date().toISOString().split("T")[0],
    };

    console.log("Inserting payload:", payload);

    const { error } = await supabase.from("moods").insert([payload]);

    if (error) {
      console.error("Insert error:", error);
      alert("Failed to save mood: " + error.message);
    } else {
      setNote("");
      setSelected(null);
      fetchHistory(currentUser);
      alert("Mood saved. Thank you for checking in 🌿");
    }
  }

  // ✅ Chart data generation (last 7 days)
  const chartData = (() => {
    const last7 = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      last7.push({
        date: d.toLocaleDateString(undefined, { month: "short", day: "numeric" }),
        value: null,
      });
    }
    history.forEach((h) => {
      const day = new Date(h.date).toLocaleDateString(undefined, { month: "short", day: "numeric" });
      const idx = last7.findIndex((x) => x.date === day);
      if (idx >= 0) last7[idx].value = h.value;
    });
    return last7;
  })();

  if (loading) return <p style={{ textAlign: "center" }}>Loading your data...</p>;

  return (
    <div className="page-wrap">
      <div className="card">
        <h2>Daily Reflection</h2>
        <p className="muted">
          Choose an emoji that matches how you feel and write a short note (optional).
        </p>

        <form onSubmit={handleSubmit} className="mood-form">
          <div className="mood-row">
            {MOOD_OPTIONS.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => setSelected(opt)}
                className={`mood-btn ${selected?.label === opt.label ? "active" : ""}`}
              >
                <div className="emoji">{opt.emoji}</div>
                <div className="mood-label">{opt.label}</div>
              </button>
            ))}
          </div>

          <textarea
            placeholder="Write a one-line reflection (optional)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
          <div className="form-actions">
            <button type="submit" className="btn">Save Reflection</button>
            <Link to="/dashboard" className="btn ghost">Back</Link>
          </div>
        </form>
      </div>

      <div className="card">
        <h3>Your Mood Overview (last 7 days)</h3>
        <div className="chart-simple">
          {chartData.map((d, i) => (
            <div key={i} className="chart-bar-wrap">
              <div
                className="chart-bar"
                style={{
                  height: `${d.value ? (d.value / 4) * 100 : 6}%`,
                }}
                title={
                  d.value
                    ? `${d.value} - ${
                        d.value === 4
                          ? "Happy"
                          : d.value === 3
                          ? "Neutral"
                          : d.value === 2
                          ? "Sad"
                          : "Angry"
                      }`
                    : "No data"
                }
              />
              <div className="chart-label">{d.date.split(" ")[0]}</div>
            </div>
          ))}
        </div>

        <h4 style={{ marginTop: 16 }}>Recent entries</h4>
        {history.length === 0 ? (
          <p className="muted">No entries yet — start with a reflection above.</p>
        ) : (
          <ul className="mood-list">
            {history.map((h) => (
              <li key={h.id} className="mood-list-item">
                <span className="mood-emoji-large">{h.mood}</span>
                <div>
                  <div>
                    <strong>{h.label}</strong>{" "}
                    <span className="muted small">{h.date}</span>
                  </div>
                  {h.note && <div className="muted">“{h.note}”</div>}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
