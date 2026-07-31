"use client";

import { useState } from "react";

type Message = { role: "user" | "assistant"; text: string };

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    if (input.trim().toLowerCase() === "chotu") {
      window.location.href = "/admin/login";
      return;
    }

    const userMessage = input;
    setMessages((prev) => [...prev, { role: "user", text: userMessage }]);
    setInput("");
    setLoading(true);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: userMessage }),
    });

    const data = await res.json();
    setLoading(false);

    if (res.ok) {
      setMessages((prev) => [...prev, { role: "assistant", text: data.reply }]);
    } else {
      setMessages((prev) => [...prev, { role: "assistant", text: "Something went wrong. Please try the contact form instead." }]);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {open && (
        <div className="mb-3 w-80 h-96 bg-neutral-900 border border-neutral-800 rounded-2xl flex flex-col overflow-hidden">
          <div className="p-4 border-b border-neutral-800">
            <p className="font-medium">Ask me anything</p>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.length === 0 && (
              <p className="text-neutral-500 text-sm">Ask about Mridul's projects, skills, or how to get in touch.</p>
            )}
            {messages.map((msg, i) => (
              <div key={i} className={msg.role === "user" ? "text-right" : "text-left"}>
                <span className={msg.role === "user" ? "inline-block bg-violet-600 rounded-lg px-3 py-2 text-sm" : "inline-block bg-white/5 rounded-lg px-3 py-2 text-sm"}>
                  {msg.text}
                </span>
              </div>
            ))}
            {loading && <p className="text-neutral-500 text-sm">Thinking...</p>}
          </div>
          <div className="p-3 border-t border-neutral-800 flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Type a question"
              className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none"
            />
            <button onClick={sendMessage} className="bg-violet-600 hover:bg-violet-700 px-3 py-2 rounded-lg text-sm">Send</button>
          </div>
        </div>
      )}
      <button onClick={() => setOpen(!open)} className="bg-violet-600 hover:bg-violet-700 w-14 h-14 rounded-full flex items-center justify-center shadow-lg">
        💬
      </button>
    </div>
  );
}