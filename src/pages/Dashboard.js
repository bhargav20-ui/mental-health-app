// src/pages/Dashboard.js
import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import "../App.css";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [displayName, setDisplayName] = useState("");

  useEffect(() => {
    async function fetchUser() {
      const { data } = await supabase.auth.getSession();
      const currentUser = data?.session?.user;
      setUser(currentUser);

      if (currentUser) {
        // Try to get display name from profiles table
        const { data: profileData } = await supabase
          .from("profiles")
          .select("display_name")
          .eq("id", currentUser.id)
          .single();

        setDisplayName(profileData?.display_name || "");
      }
    }

    fetchUser();
  }, []);

  if (!user) {
    return <p>Loading dashboard...</p>;
  }

  const nameToShow = displayName || user.email.split("@")[0];

  return (
    <div className="page-wrap">
      <div className="card">
        {/* 👇 Personalized welcome message */}
        <h2>
          Welcome {nameToShow} to the Mental Health Platform 💙
        </h2>

        {/* User Information */}
        <section>
          <h3>Your Information</h3>
          <p>Email: {user.email}</p>
          <p>Member since: {new Date(user.created_at).toLocaleDateString()}</p>
        </section>

        {/* Recent activity overview */}
        <section>
          <h3>Your Recent Activity</h3>
          <ul>
            <li>Track your daily moods 🧠</li>
            <li>Chat with your mental health assistant 💬</li>
            <li>Reflect on your weekly progress 📈</li>
          </ul>
        </section>

        

        {/* App Features */}
        <h3>🌟 Features:</h3>
        <ul>
          <li>🧠 Chat with our AI-based Mental Health Assistant</li>
          <li>📅 Track your mood and monitor progress over time</li>
          <li>📘 Access mental health resources and self-care guides</li>
        </ul>

        <p>
          Remember, taking care of your mind is just as important as taking care
          of your body. Let's begin your wellness journey together! 🌈
        </p>

        

        {/* Daily Tips Section */}
        <div style={{ marginTop: "20px" }}>
          <h3>🌱 Daily Tips:</h3>
          <ul>
            <li>Take deep breaths when feeling overwhelmed</li>
            <li>Stay hydrated and maintain a healthy sleep schedule</li>
            <li>Connect with loved ones regularly</li>
            <li>Practice mindfulness for 5 minutes daily</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
