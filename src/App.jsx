import { useState, useRef, useEffect } from "react";
import axios from "axios";
import "./App.css";

export default function App() {
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hello, I am Aura! ✨ How can I help you today?",
    },
  ]);

  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  // API call
  async function sendMessage() {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setTyping(true);

    const question = input; // temp store
    setInput("");

    try {
      const response = await axios({
        url: "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyAFLjVDc7AWhPp7LOi_qwtJt9Y8cThQjdY",
        method: "POST",
        data: {
          contents: [
            {
              parts: [{ text: question }],
            },
          ],
        },
      });

      const answer =
        response.data.candidates?.[0]?.content?.parts?.[0]?.text ||
        "Hmm... I couldn't generate a reply.";

      setMessages((prev) => [...prev, { sender: "ai", text: answer }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "❌ Something went wrong." },
      ]);
    }

    setTyping(false);
  }

  // Send on Enter Key
  function handleKeyPress(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#161920] to-[#0e0f12] text-white flex flex-col items-center p-5">

      {/* Floating Header */}
      <div className="mt-6 mb-4 text-center text-4xl font-extrabold bg-gradient-to-r from-[#4cc9f0] to-[#b5179e] bg-clip-text text-transparent drop-shadow-lg">
        A U R A
      </div>

      {/* Chat Body */}
      <div className="w-full max-w-3xl mt-36 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6 flex flex-col gap-4 relative">
        
        {/* Floating glow orbs */}
        <div className="absolute -top-16 -left-10 w-60 h-60 bg-blue-500 opacity-10 blur-3xl rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-600 opacity-10 blur-3xl rounded-full"></div>

        {/* Messages container */}
        <div className="overflow-y-auto max-h-[70vh] pr-2 space-y-4 custom-scroll">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm shadow-md backdrop-blur-md 
                ${
                  msg.sender === "user"
                    ? "bg-gradient-to-r from-[#4cc9f0] to-[#b5179e] text-white"
                    : "bg-black/40 border border-white/10"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {/* Typing animation */}
          {typing && (
            <div className="flex items-center gap-2 text-gray-300">
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-150"></div>
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-300"></div>
            </div>
          )}

          <div ref={chatEndRef}></div>
        </div>

        {/* Input Area */}
        <div className="mt-3 flex gap-3">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Ask Aura anything..."
            rows="2"
            className="flex-1 p-3 bg-black/30 rounded-2xl border border-white/10 
            focus:ring-2 focus:ring-purple-500 outline-none resize-none custom-scroll"
          />

          <button
            onClick={sendMessage}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#4cc9f0] to-[#b5179e] font-semibold 
            shadow-xl hover:opacity-90 transition-all whitespace-nowrap"
          >
            Send
          </button>
        </div>

      </div>
    </div>
  );
}
