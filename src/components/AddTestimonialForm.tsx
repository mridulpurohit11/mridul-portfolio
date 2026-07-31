"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddTestimonialForm() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const res = await fetch("/api/admin/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, role, message }),
    });

    setSaving(false);

    if (res.ok) {
      setName("");
      setRole("");
      setMessage("");
      router.refresh();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border border-neutral-800 rounded-xl p-6 space-y-3 mb-8">
      <h3 className="font-semibold mb-2">Add testimonial</h3>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Client or mentor name" required className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none" />
      <input value={role} onChange={(e) => setRole(e.target.value)} placeholder="Role, e.g. Mentor, Client" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none" />
      <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="What did they say?" required rows={3} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none" />
      <button type="submit" disabled={saving} className="bg-violet-600 hover:bg-violet-700 px-5 py-2 rounded-lg transition">
        {saving ? "Saving..." : "Add testimonial"}
      </button>
    </form>
  );
}