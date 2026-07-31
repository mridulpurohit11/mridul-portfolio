"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddProjectForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [techStack, setTechStack] = useState("");
  const [status, setStatus] = useState("in_progress");
  const [liveUrl, setLiveUrl] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const res = await fetch("/api/admin/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, techStack, status, liveUrl, githubUrl }),
    });

    setSaving(false);

    if (res.ok) {
      setTitle("");
      setDescription("");
      setTechStack("");
      setLiveUrl("");
      setGithubUrl("");
      router.refresh();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border border-neutral-800 rounded-xl p-6 space-y-3 mb-8">
      <h3 className="font-semibold mb-2">Add new project</h3>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Project title" required className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none" />
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" required rows={3} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none" />
      <input value={techStack} onChange={(e) => setTechStack(e.target.value)} placeholder="Tech stack, comma separated (e.g. Next.js, Prisma)" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none" />
      <div className="grid grid-cols-2 gap-3">
        <input value={liveUrl} onChange={(e) => setLiveUrl(e.target.value)} placeholder="Live URL (optional)" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none" />
        <input value={githubUrl} onChange={(e) => setGithubUrl(e.target.value)} placeholder="GitHub URL (optional)" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none" />
      </div>
      <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none">
        <option value="in_progress">In Progress</option>
        <option value="live">Live</option>
        <option value="archived">Archived</option>
      </select>
      <button type="submit" disabled={saving} className="bg-violet-600 hover:bg-violet-700 px-6 py-2 rounded-lg transition">
        {saving ? "Saving..." : "Add project"}
      </button>
    </form>
  );
}