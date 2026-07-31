"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddEducationForm() {
  const [title, setTitle] = useState("");
  const [institution, setInstitution] = useState("");
  const [type, setType] = useState("education");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const res = await fetch("/api/admin/education", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, institution, type, startDate, endDate, description }),
    });
    setSaving(false);
    if (res.ok) {
      setTitle("");
      setInstitution("");
      setStartDate("");
      setEndDate("");
      setDescription("");
      router.refresh();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border border-neutral-800 rounded-xl p-6 space-y-3 mb-8">
      <h3 className="font-semibold mb-2">Add education / internship</h3>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title (e.g. B.Tech Computer Science)" required className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none" />
      <input value={institution} onChange={(e) => setInstitution(e.target.value)} placeholder="Institution / Company" required className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none" />
      <select value={type} onChange={(e) => setType(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none">
        <option value="education">Education</option>
        <option value="internship">Internship</option>
      </select>
      <div className="grid grid-cols-2 gap-3">
        <input value={startDate} onChange={(e) => setStartDate(e.target.value)} placeholder="Start (e.g. 2023)" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none" />
        <input value={endDate} onChange={(e) => setEndDate(e.target.value)} placeholder="End (e.g. 2027 or Present)" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none" />
      </div>
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description (optional)" rows={2} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none" />
      <button type="submit" disabled={saving} className="bg-green-600 hover:bg-green-700 px-5 py-2 rounded-lg transition">
        {saving ? "Saving..." : "Add entry"}
      </button>
    </form>
  );
}