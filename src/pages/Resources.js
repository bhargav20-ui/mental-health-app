// src/pages/Resources.js
import React from "react";
import "../App.css";

const resources = [
  {
    title: "Managing Exam Stress",
    description: "Techniques to handle exam pressure and anxiety.",
    link: "https://www.youtube.com/watch?v=MIr3RsUWrdo",
  },
  {
    title: "10-min Guided Meditation",
    description: "A short meditation for relaxation and focus.",
    link: "https://www.youtube.com/watch?v=inpok4MKVLM",
  },
  {
    title: "Mental Health Basics",
    description: "WHO overview and self-care tips.",
    link: "https://www.who.int/news-room/fact-sheets/detail/mental-health-strengthening-our-response",
  },
];

export default function Resources() {
  return (
    <div className="page-wrap">
      <div className="card">
        <h2>Resources</h2>
        <p className="muted">Curated content to support your mental wellness.</p>
        <div className="resource-list">
          {resources.map((r,i) => (
            <div key={i} className="resource-card">
              <h4>{r.title}</h4>
              <p>{r.description}</p>
              <a href={r.link} target="_blank" rel="noreferrer" className="link">Open resource</a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
