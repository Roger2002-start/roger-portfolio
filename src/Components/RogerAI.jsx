
import React, { useState } from "react";
import "./RogerAI.css";

function RogerAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! I'm Roger AI. How can I help you learn more about Roger?"
    }
  ]);

  const sendMessage = async (e) => {
    e.preventDefault();

    if (!message.trim() || loading) return;

    const userMessage = {
      role: "user",
      content: message.trim()
    };

    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: updatedMessages
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "AI could not respond.");
      }

      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content: data.reply
        }
      ]);
    } catch (error) {
      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content: "Sorry, I cannot connect right now. Please try again."
        }
      ]);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="roger-ai-container">
      {isOpen && (
        <div className="roger-ai-window">
          <div className="roger-ai-header">
            <div>
              <h3>Roger AI</h3>
              <span>Portfolio Assistant</span>
            </div>
            <button onClick={() => setIsOpen(false)}>×</button>
          </div>

          <div className="roger-ai-messages">
            {messages.map((item, index) => (
              <div
                key={index}
                className={`roger-message ${item.role}`}
              >
                {item.content}
              </div>
            ))}

            {loading && (
              <div className="roger-message assistant">
                Roger AI is typing...
              </div>
            )}
          </div>

          <form onSubmit={sendMessage} className="roger-ai-form">
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask me about Roger..."
            />
            <button type="submit" disabled={loading}>
              Send
            </button>
          </form>
        </div>
      )}

      <button
        className="roger-ai-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "×" : "🤖 Chat with Roger AI"}
      </button>
    </div>
  );
}

export default RogerAI;
