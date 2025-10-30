// src/pages/Settings.js
import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

const STORAGE_KEY = "mh_app_settings";

const defaultSettings = {
  darkMode: false,
  notifications: true,
  emailReminders: false,
  language: "en",
};

export default function Settings() {
  const [user, setUser] = useState(null);
  const [settings, setSettings] = useState(defaultSettings);
  const [savedMessage, setSavedMessage] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  // Load user info and preferences
  useEffect(() => {
    async function loadData() {
      const { data } = await supabase.auth.getSession();
      const currentUser = data?.session?.user;
      setUser(currentUser);
      setName(currentUser?.user_metadata?.name || "");

      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) setSettings((s) => ({ ...s, ...JSON.parse(raw) }));
      } catch {
        // ignore parse errors
      }
    }
    loadData();
  }, []);

  // Apply dark mode globally
  useEffect(() => {
    if (settings.darkMode) document.body.classList.add("mh-dark");
    else document.body.classList.remove("mh-dark");
  }, [settings.darkMode]);

  function updateSettings(partial) {
    setSettings((s) => ({ ...s, ...partial }));
  }

  function saveSettings() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    setSavedMessage("Settings saved ✅");
    setTimeout(() => setSavedMessage(""), 2000);
  }

  function resetSettings() {
    setSettings(defaultSettings);
    localStorage.removeItem(STORAGE_KEY);
    setSavedMessage("Settings reset ⚙️");
    setTimeout(() => setSavedMessage(""), 2000);
  }

  async function handleUpdateProfile() {
    const { error } = await supabase.auth.updateUser({ data: { name } });
    alert(error ? error.message : "Profile updated successfully ✅");
  }

  async function handleChangePassword() {
    const { error } = await supabase.auth.updateUser({ password });
    alert(error ? error.message : "Password updated successfully ✅");
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    window.location.href = "/login";
  }

  async function handleDeleteAccount() {
    if (window.confirm("Are you sure you want to delete your account? This cannot be undone.")) {
      const { error } = await supabase.auth.admin.deleteUser(user.id);
      alert(error ? error.message : "Account deleted successfully.");
      window.location.href = "/";
    }
  }

  function goBack() {
    if (window.history.length > 1) window.history.back();
    else window.location.href = "/";
  }

  if (!user) return <p>Loading...</p>;

  // Styles
  const s = {
    container: {
      maxWidth: 760,
      margin: "32px auto",
      padding: 24,
      borderRadius: 8,
      boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
      background: "var(--card-bg, #fff)",
      color: "var(--text-color, #111)",
      fontFamily: "Inter, Roboto, system-ui, sans-serif",
    },
    header: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 20,
    },
    title: { fontSize: 20, fontWeight: 600 },
    group: { marginBottom: 24 },
    row: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0" },
    label: { fontSize: 15 },
    button: {
      padding: "8px 14px",
      borderRadius: 6,
      border: "1px solid rgba(0,0,0,0.08)",
      background: "#f5f7fb",
      cursor: "pointer",
    },
    primary: {
      padding: "10px 16px",
      borderRadius: 6,
      border: "none",
      background: "#0066ff",
      color: "white",
      cursor: "pointer",
    },
    danger: {
      padding: "8px 12px",
      borderRadius: 6,
      border: "none",
      background: "#e53935",
      color: "white",
      cursor: "pointer",
    },
    smallNote: { fontSize: 13, color: "rgba(0,0,0,0.6)" },
    saved: { marginLeft: 12, color: "green", fontSize: 13 },
  };

  return (
    <div style={s.container}>
      {/* Header */}
      <div style={s.header}>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <button onClick={goBack} style={s.button}>
            ← Back
          </button>
          <div>
            <div style={s.title}>Settings ⚙️</div>
            <div style={s.smallNote}>Manage preferences & account settings</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={resetSettings} style={s.button}>
            Reset
          </button>
          <button onClick={saveSettings} style={s.primary}>
            Save
          </button>
        </div>
      </div>

    

      {/* Notifications */}
      <section style={s.group}>
        <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>Notifications</div>
        <div style={s.row}>
          <div>
            <div style={s.label}>App Notifications</div>
            <div style={s.smallNote}>Show mental health reminders and updates.</div>
          </div>
          <input
            type="checkbox"
            checked={settings.notifications}
            onChange={(e) => updateSettings({ notifications: e.target.checked })}
          />
        </div>
        <div style={s.row}>
          <div>
            <div style={s.label}>Email Reminders</div>
            <div style={s.smallNote}>Get motivational emails weekly.</div>
          </div>
          <input
            type="checkbox"
            checked={settings.emailReminders}
            onChange={(e) => updateSettings({ emailReminders: e.target.checked })}
          />
        </div>
      </section>

      
      

      {/* Account */}
      <section style={s.group}>
        <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>Account</div>

        <div style={s.row}>
          <div>
            <div style={s.label}>Display Name</div>
            <div style={s.smallNote}>Change how your name appears in the app.</div>
          </div>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            style={{ padding: "6px 8px", borderRadius: 6 }}
          />
          <button onClick={handleUpdateProfile} style={s.button}>
            Update
          </button>
        </div>

        <div style={s.row}>
          <div>
            <div style={s.label}>Password</div>
            <div style={s.smallNote}>Change your login password.</div>
          </div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="New password"
            style={{ padding: "6px 8px", borderRadius: 6 }}
          />
          <button onClick={handleChangePassword} style={s.button}>
            Change
          </button>
        </div>

        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
          <button onClick={handleLogout} style={s.button}>
            Logout
          </button>
          <button onClick={handleDeleteAccount} style={s.danger}>
            Delete Account
          </button>
        </div>
      </section>

      {savedMessage && <div style={s.saved}>{savedMessage}</div>}
    </div>
  );
}
