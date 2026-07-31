"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Project = {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  status: string;
  liveUrl: string | null;
  githubUrl: string | null;
};

export default function ProjectRow({ project }: { project: Project }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(project.title);
  const [description, setDescription] = useState(project.description);
  const [techStack, setTechStack] = useState(project.techStack.join(", "));
  const [status, setStatus] = useState(project.status);
  const [liveUrl, setLiveUrl] = useState(project.liveUrl || "");
  const [githubUrl, setGithubUrl] = useState(project.githubUrl || "");
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  const handleSave = async () => {
    setSaving(true);
    const res = await fetch(`/api/admin/projects/${project.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, techStack, status, liveUrl, githubUrl }),
    });
    setSaving(false);
    if (res.ok) {
      setEditing(false);
      router.refresh();
    }
  };

  const handleDelete = async () => {
    if (!confirm(`Delete "${project.title}"? This cannot be undone.`)) return;
    const res = await fetch(`/api/admin/projects/${project.id}`, { method: "DELETE" });
    if (res.ok) router.refresh();
  };

  if (editing) {
    return (
      <div className="border border-cyan-500/30 rounded-xl p-4 space-y-2">
        <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none" />
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2} className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none" />
        <input value={techStack} onChange={(e) => setTechStack(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none" />
        <div className="grid grid-cols-2 gap-2">
          <input value={liveUrl} onChange={(e) => setLiveUrl(e.target.value)} placeholder="Live URL" className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none" />
          <input value={githubUrl} onChange={(e) => setGithubUrl(e.target.value)} placeholder="GitHub URL" className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none" />
        </div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none">
          <option value="in_progress">In Progress</option>
          <option value="live">Live</option>
          <option value="archived">Archived</option>
        </select>
        <div className="flex gap-2 pt-1">
          <button onClick={handleSave} disabled={saving} className="bg-cyan-600 hover:bg-cyan-700 px-4 py-1.5 rounded text-sm">
            {saving ? "Saving..." : "Save"}
          </button>
          <button onClick={() => setEditing(false)} className="border border-neutral-700 px-4 py-1.5 rounded text-sm">Cancel</button>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-neutral-800 rounded-xl p-4 flex justify-between items-center">
      <div>
        <p className="font-medium">{project.title}</p>
        <p className="text-xs text-neutral-500">{project.status}</p>
      </div>
      <div className="flex gap-2">
        <button onClick={() => setEditing(true)} className="text-cyan-400 text-sm hover:text-cyan-300">Edit</button>
        <button onClick={handleDelete} className="text-red-400 text-sm hover:text-red-300">Delete</button>
      </div>
    </div>
  );
}