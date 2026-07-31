"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Skill = { id: string; label: string; color: string; value: string };

export default function SkillRow({ skill }: { skill: Skill }) {
  const [editing, setEditing] = useState(false);
  const [label, setLabel] = useState(skill.label);
  const [value, setValue] = useState(skill.value);
  const [color, setColor] = useState(skill.color);
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  const handleSave = async () => {
    setSaving(true);
    const res = await fetch(`/api/admin/skills/${skill.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ label, value, color }),
    });
    setSaving(false);
    if (res.ok) {
      setEditing(false);
      router.refresh();
    }
  };

  const handleDelete = async () => {
    if (!confirm(`Delete skill "${skill.label}"?`)) return;
    const res = await fetch(`/api/admin/skills/${skill.id}`, { method: "DELETE" });
    if (res.ok) router.refresh();
  };

  if (editing) {
    return (
      <div className="border border-cyan-500/30 rounded-xl p-4 space-y-2">
        <input value={label} onChange={(e) => setLabel(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none" />
        <input value={value} onChange={(e) => setValue(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none" />
        <select value={color} onChange={(e) => setColor(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none">
          <option value="cyan">Cyan</option>
          <option value="violet">Violet</option>
          <option value="green">Green</option>
          <option value="blue">Blue</option>
          <option value="amber">Amber</option>
        </select>
        <div className="flex gap-2">
          <button onClick={handleSave} disabled={saving} className="bg-green-600 hover:bg-green-700 px-4 py-1.5 rounded text-sm">Save</button>
          <button onClick={() => setEditing(false)} className="border border-neutral-700 px-4 py-1.5 rounded text-sm">Cancel</button>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-neutral-800 rounded-xl p-4 flex justify-between items-center">
      <div>
        <p className="font-medium">{skill.label}</p>
        <p className="text-xs text-neutral-500">{skill.value}</p>
      </div>
      <div className="flex gap-2">
        <button onClick={() => setEditing(true)} className="text-cyan-400 text-sm hover:text-cyan-300">Edit</button>
        <button onClick={handleDelete} className="text-red-400 text-sm hover:text-red-300">Delete</button>
      </div>
    </div>
  );
}