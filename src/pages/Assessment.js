// src/pages/Assessment.js
import React, { useState } from "react";

const Assessment = () => {
  const questions = [
    { id: 1, text: "How often do you feel stressed lately?" },
    { id: 2, text: "Are you getting enough sleep every day?" },
    { id: 3, text: "Do you take breaks when you feel overwhelmed?" },
    { id: 4, text: "Have you been doing activities you enjoy?" },
    { id: 5, text: "Do you feel supported by friends or family?" },
  ];

  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (id, value) => {
    setAnswers({ ...answers, [id]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const getFeedback = () => {
    const score = Object.values(answers).reduce((a, b) => a + Number(b), 0);
    if (score >= 18) return "🌈 You seem to be managing well! Keep prioritizing your self-care.";
    if (score >= 12) return "💛 You’re doing okay, but remember to take some time for yourself.";
    return "💙 You might be feeling low. It’s okay — talk to someone or take a relaxing break.";
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🧠 Self-Reflection Assessment</h2>

      {!submitted ? (
        <form onSubmit={handleSubmit} style={styles.form}>
          {questions.map((q) => (
            <div key={q.id} style={styles.question}>
              <p>{q.text}</p>
              <div>
                {[1, 2, 3, 4, 5].map((num) => (
                  <label key={num} style={styles.option}>
                    <input
                      type="radio"
                      name={q.id}
                      value={num}
                      required
                      onChange={() => handleSelect(q.id, num)}
                    />
                    {num}
                  </label>
                ))}
              </div>
            </div>
          ))}
          <button type="submit" style={styles.button}>Submit</button>
        </form>
      ) : (
        <div style={styles.feedbackBox}>
          <h3>Your Wellness Feedback:</h3>
          <p>{getFeedback()}</p>
          <button onClick={() => setSubmitted(false)} style={styles.button}>Retake</button>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { textAlign: "center", padding: "30px", maxWidth: "700px", margin: "auto" },
  title: { color: "#0077b6", marginBottom: "20px" },
  form: { textAlign: "left", background: "#f9f9f9", padding: "20px", borderRadius: "10px" },
  question: { marginBottom: "15px" },
  option: { margin: "0 5px" },
  button: {
    background: "#0077b6",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "20px",
  },
  feedbackBox: {
    background: "#f9f9f9",
    padding: "20px",
    borderRadius: "10px",
  },
};

export default Assessment;
