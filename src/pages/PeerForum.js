// src/pages/PeerForum.js
import React, { useState } from "react";

const PeerForum = () => {
  const [posts, setPosts] = useState([]);
  const [input, setInput] = useState("");

  const handlePost = () => {
    if (!input.trim()) return;
    const newPost = {
      id: Date.now(),
      text: input,
      date: new Date().toLocaleString(),
    };
    setPosts([newPost, ...posts]);
    setInput("");
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>💬 Peer Forum</h2>
      <p>Share your thoughts, motivation, or experiences to support others 💖</p>

      <div style={styles.postBox}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type something encouraging..."
          style={styles.textarea}
        />
        <button onClick={handlePost} style={styles.button}>Post</button>
      </div>

      <div style={styles.feed}>
        {posts.length === 0 ? (
          <p>No posts yet. Be the first to share positivity 🌻</p>
        ) : (
          posts.map((p) => (
            <div key={p.id} style={styles.post}>
              <p>{p.text}</p>
              <span style={styles.date}>{p.date}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const styles = {
  container: { textAlign: "center", padding: "30px" },
  title: { color: "#0077b6", marginBottom: "10px" },
  postBox: { marginBottom: "20px" },
  textarea: {
    width: "80%",
    height: "80px",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    resize: "none",
  },
  button: {
    marginLeft: "10px",
    padding: "10px 15px",
    background: "#0077b6",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  feed: { marginTop: "20px" },
  post: {
    background: "#f1f1f1",
    margin: "10px auto",
    padding: "15px",
    borderRadius: "8px",
    width: "80%",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },
  date: { fontSize: "12px", color: "#666" },
};

export default PeerForum;
