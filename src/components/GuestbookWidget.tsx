"use client";

import { useEffect, useState } from "react";

type Entry = { id: string; name: string; message: string };

export default function GuestbookWidget() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    fetch("/api/guestbook").then((res) => res.json()).then((data) => setEntries(data.entries || []));
  }, [status]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    const res = await fetch("/api/guestbook", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, message }),
    });
    setStatus(res.ok ? "success" : "error");
    if (res.ok) {
      setName("");
      setMessage("");
    }
  };

  return (
    <div className="border border-green-500/20 rounded-xl p-6 bg-black/40">
      <p className="font-mono text-sm text-green-400 mb-4">$ guestbook --recent</p>

      <div className="space-y-3 mb-6 max-h-60 overflow-y-auto">
        {entries.length === 0 && <p className="text-neutral-500 text-sm">No messages yet. Be the first.</p>}
        {entries.map((entry) => (
          <div key={entry.id} className="border-b border-white/5 pb-2">
            <p className="text-sm text-neutral-300">{entry.message}</p>
            <p className="text-xs text-green-400 mt-1">- {entry.name}</p>
          </div>
        ))}
      </div>

      {status === "success" ? (
        <p className="text-green-400 text-sm">Thanks! Your message is pending approval.</p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-2">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none" />
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Leave a message" required rows={2} className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none" />
          <button type="submit" disabled={status === "loading"} className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg text-sm transition">
            {status === "loading" ? "Sending..." : "Sign guestbook"}
          </button>
        </form>
      )}
    </div>
  );
}