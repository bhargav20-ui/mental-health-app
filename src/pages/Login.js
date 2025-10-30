import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "../supabaseClient";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert("Login failed: " + error.message);
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <div style={container}>
      <h2>Welcome Back 👋</h2>
      <form onSubmit={handleLogin} style={formStyle}>
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={inputStyle}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={inputStyle}
        />
        <button type="submit" style={btnStyle}>Login</button>
      </form>
      <p>Don’t have an account? <Link to="/signup">Sign Up</Link></p>
    </div>
  );
}

const container = { textAlign: "center", marginTop: "100px" };
const formStyle = { display: "inline-block", width: "300px" };
const inputStyle = { display: "block", width: "100%", margin: "10px 0", padding: "8px" };
const btnStyle = { width: "100%", padding: "10px", background: "#1976d2", color: "white", border: "none" };
