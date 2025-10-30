// src/pages/Profile.js
import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import "../App.css";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [moods, setMoods] = useState([]);
  const [chats, setChats] = useState([]);
  const [displayName, setDisplayName] = useState("");
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    async function loadUser() {
      const { data } = await supabase.auth.getSession();
      const currentUser = data?.session?.user;
      setUser(currentUser);

      if (currentUser) {
        // Load recent moods
        const { data: moodsData } = await supabase
          .from("moods")
          .select("*")
          .eq("user_id", currentUser.id)
          .order("created_at", { ascending: false })
          .limit(5);

        // Load recent chats
        const { data: chatData } = await supabase
          .from("chat_messages")
          .select("*")
          .eq("conversation_id", currentUser.id)
          .order("created_at", { ascending: false })
          .limit(5);

        // Load user profile details (like display name)
        const { data: profileData } = await supabase
          .from("profiles")
          .select("display_name")
          .eq("id", currentUser.id)
          .single();

        setMoods(moodsData || []);
        setChats(chatData || []);
        setDisplayName(profileData?.display_name || "");
      }
    }

    loadUser();
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    window.location.href = "/login";
  }

  async function handleSaveSettings() {
    if (!user) return;
    await supabase
      .from("profiles")
      .upsert({ id: user.id, display_name: displayName });
    alert("Settings saved successfully ✅");
  }

  async function handleDeleteAccount() {
    if (window.confirm("Are you sure you want to delete your account?")) {
      await supabase.from("moods").delete().eq("user_id", user.id);
      await supabase.from("chat_messages").delete().eq("conversation_id", user.id);
      await supabase.auth.signOut();
      alert("Account deleted successfully.");
      window.location.href = "/";
    }
  }

  function toggleTheme() {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.body.className = newTheme;
  }

  if (!user) return <p>Loading user details...</p>;

  return (
    <div className="page-wrap">
      <div className="card">
        {/* 👇 Personalized welcome message */}
        <h2>
          Welcome {displayName ? displayName : user.email.split("@")[0]} to the
          Mental Health Platform 💙
        </h2>

        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>User ID:</strong> {user.id}</p>
        <p><strong>Member since:</strong> {new Date(user.created_at).toLocaleDateString()}</p>
           
        </div>
      </div>
    
  );
}
