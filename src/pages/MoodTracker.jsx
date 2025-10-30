import React, { useState } from "react";

const MoodTracker = () => {
  const [mood, setMood] = useState("");
  const [history, setHistory] = useState([]);

  const handleMoodSubmit = () => {
    if (mood.trim() !== "") {
      setHistory([...history, { mood, date: new Date().toLocaleString() }]);
      setMood("");
    }
  };

  return (
    <div>
      <h1>Mood Tracker</h1>
      <p>Track your daily mood and reflect on your emotions.</p>

      <input
        type="text"
        placeholder="How are you feeling today?"
        value={mood}
        onChange={(e) => setMood(e.target.value)}
        style={{ padding: "8px", marginRight: "10px" }}
      />
      <button onClick={handleMoodSubmit}>Add</button>

      <ul>
        {history.map((entry, index) => (
          <li key={index}>
            <strong>{entry.date}:</strong> {entry.mood}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MoodTracker;
