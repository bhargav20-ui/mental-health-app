import React, { useState, useEffect, useRef } from "react";
import { supabase } from "../supabaseClient"; // Make sure supabaseClient.js is configured
import "./AIChatbot.css";

const AIChatbot = ({ userId }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [conversationId, setConversationId] = useState(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    initConversation();
  }, []);

  useEffect(() => {
    if (conversationId) {
      loadMessages();
      subscribeToMessages();
    }
  }, [conversationId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Initialize conversation for user
  const initConversation = async () => {
    const { data: existing } = await supabase
      .from("chat_conversations")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(1);

    if (existing && existing.length > 0) {
      setConversationId(existing[0].id);
    } else {
      const { data: newConv } = await supabase
        .from("chat_conversations")
        .insert({ user_id: userId, title: "Chat Session" })
        .select()
        .single();

      if (newConv) {
        setConversationId(newConv.id);
      }
    }
  };

  // Load messages for this conversation
  const loadMessages = async () => {
    if (!conversationId) return;

    const { data } = await supabase
      .from("chat_messages")
      .select("*")
      .eq("conversation_id", conversationId)
      .order("created_at", { ascending: true });

    if (data) setMessages(data);
  };

  // Real-time message subscription
  const subscribeToMessages = () => {
    if (!conversationId) return;

    const channel = supabase
      .channel(`chat:${conversationId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "chat_messages",
          filter: `conversation_id=eq.${conversationId}`,
        },
        (payload) => {
          setMessages((prev) => [...prev, payload.new]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  };

  // Scroll to bottom
  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  };

  // Send message
  const sendMessage = async () => {
    if (!input.trim() || !conversationId) return;

    const messageText = input.trim();
    setInput("");
    setLoading(true);

    const crisisKeywords = [
      "suicide",
      "kill myself",
      "want to die",
      "end it all",
      "self harm",
      "hurt myself",
      "no reason to live",
      "better off dead",
    ];

    const messageTextLower = messageText.toLowerCase();
    const isCrisis = crisisKeywords.some((keyword) =>
      messageTextLower.includes(keyword)
    );

    if (isCrisis) {
      await supabase.from("crisis_alerts").insert({
        student_id: userId,
        message: messageText,
        status: "pending",
      });
      alert("⚠️ Crisis message detected. A counselor has been notified.");
    }

    try {
      const { error } = await supabase.functions.invoke("chatbot", {
        body: {
          conversationId,
          message: messageText,
          userId,
        },
      });

      if (error) throw error;
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chatbot-card">
      <div className="chatbot-header">
        <h2>🤖 AI Support Companion</h2>
      </div>
      <div className="chatbot-content">
        <div className="chat-messages" ref={scrollRef}>
          {messages.length === 0 && (
            <div className="empty-chat">
              <h3>Hi! I'm here to support you 💬</h3>
              <p>Feel free to share what’s on your mind.</p>
            </div>
          )}

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`chat-row ${msg.role === "user" ? "user" : "bot"}`}
            >
              <div className="chat-bubble">{msg.content}</div>
            </div>
          ))}

          {loading && (
            <div className="chat-row bot">
              <div className="chat-bubble typing">Typing...</div>
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="chat-input-area"
        >
          <input
            type="text"
            value={input}
            placeholder="Type your message..."
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />
          <button type="submit" disabled={loading || !input.trim()}>
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default AIChatbot;
