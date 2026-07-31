"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddResearchForm() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent, publish: boolean) => {
    e.preventDefault();
    setSaving(true);

    const res = await fetch("/api/admin/research", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content, tags, publish }),
    });

    setSaving(false);

    if (res.ok) {
      setTitle("");
      setContent("");
      setTags("");
      router.refresh();
    }
  };

  return (
    <form className="border border-neutral-800 rounded-xl p-6 space-y-3 mb-8">
      <h3 className="font-semibold mb-2">Write a research post</h3>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none" />
      <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Write your thoughts here" rows={6} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none" />
      <input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="Tags, comma separated" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none" />
      <div className="flex gap-3">
        <button onClick={(e) => handleSubmit(e, false)} disabled={saving} className="border border-neutral-700 hover:border-neutral-500 px-5 py-2 rounded-lg transition">
          Save draft
        </button>
        <button onClick={(e) => handleSubmit(e, true)} disabled={saving} className="bg-violet-600 hover:bg-violet-700 px-5 py-2 rounded-lg transition">
          {saving ? "Publishing..." : "Publish"}
        </button>
      </div>
    </form>
  );
}