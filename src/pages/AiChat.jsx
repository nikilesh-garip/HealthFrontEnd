import React, { useState } from "react";
import { Link } from "react-router-dom";
import client from "../api/client.js";

export default function AiChat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState("");
  const [isSending, setIsSending] = useState(false);

  const send = async () => {
    if (!message.trim()) {
      return;
    }
    setError("");
    setIsSending(true);
    const userMessage = { role: "user", content: message.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setMessage("");
    try {
      const response = await client.post("/ai/chatbot", { message: userMessage.content });
      const replyText = response?.data?.reply || "";
      if (replyText) {
        setMessages((prev) => [...prev, { role: "assistant", content: replyText }]);
      }
    } catch (err) {
      const responseData = err?.response?.data;
      const apiMessage = responseData?.message || responseData?.error;
      const rawMessage = typeof responseData === "string" ? responseData : "";
      const status = err?.response?.status;
      const fallback = status ? `AI service failed (status ${status}).` : "AI service failed.";
      setError(apiMessage || rawMessage || fallback);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="dashboard">
      <header>
        <h1>AI Assistant</h1>
        <p>Chat about symptoms and care routines.</p>
      </header>
      <section className="grid">
        <article className="panel">
          <h2>Conversation</h2>
          <div className="chat-window">
            {messages.length === 0 && (
              <p className="muted">Start the conversation with a question.</p>
            )}
            {messages.map((entry, index) => (
              <div
                key={`${entry.role}-${index}`}
                className={`chat-bubble ${entry.role}`}
              >
                <p>{entry.content}</p>
              </div>
            ))}
          </div>
          <div className="chat-input">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows="3"
              placeholder="Ask a health question..."
              disabled={isSending}
            />
            <button onClick={send} disabled={isSending}>
              {isSending ? "Sending..." : "Send"}
            </button>
          </div>
          {error && <p className="error">{error}</p>}
        </article>
      </section>
      <p className="footer-text">
        <Link to="/patient">Back to patient portal</Link>
      </p>
    </div>
  );
}
