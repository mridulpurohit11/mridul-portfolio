"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddSkillForm() {
  const [label, setLabel] = useState("");
  const [value, setValue] = useState("");
  const [color, setColor] = useState("cyan");
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const res = await fetch("/api/admin/skills", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ label, value, color }),
    });
    setSaving(false);
    if (res.ok) {
      setLabel("");
      setValue("");
      router.refresh();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border border-neutral-800 rounded-xl p-6 space-y-3 mb-8">
      <h3 className="font-semibold mb-2">Add skill category</h3>
      <input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Category label (e.g. Frontend)" required className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none" />
      <input value={value} onChange={(e) => setValue(e.target.value)} placeholder="Skills, comma separated" required className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none" />
      <select value={color} onChange={(e) => setColor(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none">
        <option value="cyan">Cyan</option>
        <option value="violet">Violet</option>
        <option value="green">Green</option>
        <option value="blue">Blue</option>
        <option value="amber">Amber</option>
      </select>
      <button type="submit" disabled={saving} className="bg-green-600 hover:bg-green-700 px-5 py-2 rounded-lg transition">
        {saving ? "Saving..." : "Add skill"}
      </button>
    </form>
  );
}