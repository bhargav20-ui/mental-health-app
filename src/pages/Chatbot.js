import React, { useEffect, useRef, useState } from "react";
import { supabase } from "../supabaseClient";
import "../App.css";

const CRISIS_KEYWORDS = [
  "suicide","kill myself","want to die","i want to die","end my life","i will kill me",
  "i don’t want to live","i dont want to live","i will die","i am done","life is useless",
  "i hate my life","self harm","cut myself","hurt myself","die","kill me","no reason to live",
  "better off dead","end it all","jump off"
];

function containsCrisis(text = "") {
  const lower = text.toLowerCase();
  return CRISIS_KEYWORDS.some(k => lower.includes(k));
}

export default function Chatbot({ user }) {
  const [messages, setMessages] = useState([
    { id: "bot-1", role: "bot", text: "👋 Hey! I’m here to listen — how are you feeling today?" }
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef();

  // 🟢 Load previous messages when user logs in
  useEffect(() => {
    if (user) loadPreviousMessages();
  }, [user]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const loadPreviousMessages = async () => {
    try {
      const { data, error } = await supabase
        .from("chat_messages")
        .select("*")
        .eq("conversation_id", user.id)
        .order("created_at", { ascending: true });

      if (error) throw error;

      if (data && data.length > 0) {
        const formatted = data.map(msg => ({
          id: msg.id,
          role: msg.role === "assistant" ? "bot" : "user",
          text: msg.content,
        }));
        setMessages([{ id: "bot-intro", role: "bot", text: "Welcome back! 💬 Here’s your previous conversation:" }, ...formatted]);
      }
    } catch (err) {
      console.error("Error loading chat history:", err);
    }
  };

  const handleSend = async (e) => {
    e?.preventDefault?.();
    const txt = input.trim();
    if (!txt) return;

    const userMsg = { id: Date.now(), role: "user", text: txt };
    setMessages(prev => [...prev, userMsg]);
    setInput("");

    // 🟠 Crisis detection
    if (containsCrisis(txt)) {
      alert("⚠️ It sounds like you may be in danger. Please reach out to emergency services or a helpline now. If you are in India, try AASRA: 91-9820466726 or Vandrevala: 1860 266 2345.");
      const crisisReply = "I’m really concerned. Please contact someone right now and consider calling a local helpline. You are not alone.";
      setMessages(prev => [...prev, { id: Date.now()+1, role: "bot", text: crisisReply }]);

      if (user) {
        await supabase.from("crisis_alerts")
          .insert([{ student_id: user.id, message: txt, status: "pending" }])
          .catch(() => {});
        await supabase.from("chat_messages")
          .insert([{ conversation_id: user.id, role: "user", content: txt }])
          .catch(() => {});
      }
      return;
    }

    // 🟢 Add "typing..." animation
    setMessages(prev => [...prev, { id: Date.now()+1, role: "bot", text: "Typing..." }]);

    // Generate reply
    const reply = generateFriendlyReply(txt);

    // Replace typing with actual reply after short delay
    setTimeout(() => {
      setMessages(prev =>
        prev.slice(0, -1).concat({ id: Date.now()+2, role: "bot", text: reply })
      );
    }, 900);

    // Save messages in Supabase (chat_messages)
    if (user) {
      await supabase.from("chat_messages").insert([
        { conversation_id: user.id, role: "user", content: txt },
        { conversation_id: user.id, role: "assistant", content: reply }
      ]).catch(() => {});
    }
  };

  // 💬 Friendly AI-style replies
  function generateFriendlyReply(msg) {
    const s = msg.toLowerCase().trim();

    // GREETINGS
    if (/\b(hi|hii|hello|hey|good morning|good evening)\b/.test(s))
      return "Hey there! 😊 How’s your day going so far?";

    // GRATITUDE
    if (s.includes("thank"))
      return "You're welcome! 💛 I'm glad I could be here for you.";

    // NEUTRAL/OKAY STATES
    if (/\b(i'?m|i am)?\s*(fine|ok|okay|good|alright)\b/.test(s))
      return "I’m glad to hear that 😊! It’s nice when things feel okay. How’s your week going?";

    // NEGATIVE STATES
    if (/\b(not fine|not ok|not okay|not good|feeling low|feeling bad)\b/.test(s))
      return "I’m really sorry you’re not feeling great 💔. Want to tell me what’s been on your mind?";

    // SADNESS
    if (s.includes("sad"))
      return "I'm really sorry you're feeling sad 😔. Want to talk about what’s been bothering you?";

    // LONELINESS
    if (s.includes("lonely"))
      return "Feeling lonely can be really hard 💔. Do you want to try some ways to feel more connected?";

    // ANXIETY/STRESS
    if (s.includes("anx") || s.includes("stress"))
      return "Stress can be tough — take a slow deep breath 🫶. Would you like a short breathing exercise?";

    // FEAR
    if (s.includes("scared") || s.includes("nervous"))
      return "That sounds tough 😟. Do you want to talk about what’s making you feel nervous?";

    // ANGER
    if (s.includes("angry") || s.includes("mad"))
      return "It’s okay to feel angry sometimes 😠. Want to tell me what happened?";

    // TIREDNESS
    if (s.includes("tired") || s.includes("exhausted") || s.includes("sleepy"))
      return "You seem drained 💤. Maybe some rest or self-care could help.";

    // BOREDOM
    if (s.includes("bored"))
      return "Boredom happens sometimes 😅. Want to try some ideas to lift your mood?";

    // DEPRESSION
    if (s.includes("depress") || s.includes("hopeless"))
      return "I’m really sorry you’re feeling that way 💙. You’re not alone — it’s okay to reach out for help.";

    // HELP REQUEST
    if (s.includes("help"))
      return "I'm right here 🤝. Tell me more — what’s feeling hardest right now?";

    // HAPPINESS
    if (s.includes("happy") || s.includes("great") || s.includes("awesome"))
      return "That’s wonderful! 🌈 I love hearing positive energy like that.";

    // DEFAULT
    return "I hear you. Tell me a bit more about that — I’m listening. 💬";
  }


  return (
    <div className="page-wrap">
      <div className="card">
        <h2>🧠 AI Support Companion</h2>
        <p className="muted">Friendly support — not a replacement for professional help.</p>

        <div className="chat-container">
          {messages.map((m) => (
            <div key={m.id} className={`message ${m.role === "user" ? "user-message" : "bot-message"}`}>
              <strong>{m.role === "user" ? "You: " : "Bot: "}</strong>{m.text}
            </div>
          ))}
          <div ref={endRef} />
        </div>

        <form className="chat-form" onSubmit={handleSend}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type to chat..."
          />
          <button type="submit" className="btn">Send</button>
        </form>
      </div>
    </div>
  );
}
