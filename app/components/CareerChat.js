"use client";

import { useMemo, useState } from "react";

const starterQuestions = [
  "What is Namrutha strongest engineering profile?",
  "Summarize her cloud and platform experience.",
  "What roles show leadership and ownership?",
  "Which projects are most relevant for healthcare?"
];

export default function CareerChat() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi, I am Namrutha's digital twin for career questions. Ask about her experience, strengths, projects, technical skills, or role fit."
    }
  ]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");

  const canSend = useMemo(() => input.trim().length > 1 && !isSending, [input, isSending]);

  async function sendMessage(messageText) {
    const text = messageText.trim();
    if (!text || isSending) {
      return;
    }

    const nextMessages = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setInput("");
    setError("");
    setIsSending(true);

    try {
      const response = await fetch("/api/career-chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ messages: nextMessages })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "The career chat is unavailable right now.");
      }

      setMessages((current) => [...current, { role: "assistant", content: data.reply }]);
    } catch (chatError) {
      setError(chatError.message);
      setMessages(messages);
    } finally {
      setIsSending(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    sendMessage(input);
  }

  return (
    <section id="digital-twin" className="section chatSection">
      <div className="chatIntro">
        <p className="eyebrow">Digital twin</p>
        <h2>Ask the AI version of my career story.</h2>
        <p>
          A focused OpenRouter-powered assistant that answers from my resume,
          LinkedIn profile, and the career facts on this site.
        </p>
      </div>

      <div className="chatShell">
        <div className="chatHeader">
          <div>
            <strong>Career Twin</strong>
            <span>OpenRouter · Free model routing</span>
          </div>
          <small>{isSending ? "Thinking" : "Ready"}</small>
        </div>

        <div className="quickPrompts" aria-label="Suggested questions">
          {starterQuestions.map((question) => (
            <button
              disabled={isSending}
              key={question}
              onClick={() => sendMessage(question)}
              type="button"
            >
              {question}
            </button>
          ))}
        </div>

        <div className="messageList" aria-live="polite">
          {messages.map((message, index) => (
            <div className={`message ${message.role}`} key={`${message.role}-${index}`}>
              <span>{message.role === "assistant" ? "Twin" : "You"}</span>
              <p>{message.content}</p>
            </div>
          ))}
          {isSending && (
            <div className="message assistant pending">
              <span>Twin</span>
              <p>Reading the career context...</p>
            </div>
          )}
        </div>

        {error && <p className="chatError">{error}</p>}

        <form className="chatForm" onSubmit={handleSubmit}>
          <input
            aria-label="Ask a question about Namrutha's career"
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask about experience, impact, skills, or role fit..."
            value={input}
          />
          <button disabled={!canSend} type="submit">
            Send
          </button>
        </form>
      </div>
    </section>
  );
}
