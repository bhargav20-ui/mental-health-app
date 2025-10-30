import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    const { error } = await supabase.auth.signUp({ email, password });

    if (error) alert(error.message);
    else {
      alert("Signup successful! Please check your email to verify your account.");
      navigate("/");
    }
  };

  return (
    <div style={container}>
      <h2>Create Account 🧠</h2>
      <form onSubmit={handleSignup} style={formStyle}>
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
        <button type="submit" style={btnStyle}>Sign Up</button>
      </form>
      <p>Already have an account? <Link to="/">Login</Link></p>
    </div>
  );
}

const container = { textAlign: "center", marginTop: "100px" };
const formStyle = { display: "inline-block", width: "300px" };
const inputStyle = { display: "block", width: "100%", margin: "10px 0", padding: "8px" };
const btnStyle = { width: "100%", padding: "10px", background: "#1976d2", color: "white", border: "none" };
