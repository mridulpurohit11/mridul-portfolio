"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type ResearchPost = {
  id: string;
  title: string;
  content: string;
  tags: string[];
  publishedAt: Date | null;
  mediaUrl?: string | null;
  mediaType?: string | null;
};

export default function ResearchRow({ post }: { post: ResearchPost }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(post.title);
  const [content, setContent] = useState(post.content);
  const [tags, setTags] = useState(post.tags.join(", "));
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  const fileToBase64 = (f: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(f);
    });
  };

  const handleSave = async (publish: boolean) => {
    setSaving(true);

    let mediaUrl = post.mediaUrl || null;
    let mediaType = post.mediaType || null;
    if (file) {
      mediaUrl = await fileToBase64(file);
      mediaType = file.type.startsWith("video") ? "video" : "image";
    }

    const res = await fetch(`/api/admin/research/${post.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content, tags, publish, mediaUrl, mediaType }),
    });
    setSaving(false);
    if (res.ok) {
      setEditing(false);
      router.refresh();
    }
  };

  const handleDelete = async () => {
    if (!confirm(`Delete "${post.title}"? This cannot be undone.`)) return;
    const res = await fetch(`/api/admin/research/${post.id}`, { method: "DELETE" });
    if (res.ok) router.refresh();
  };

  if (editing) {
    return (
      <div className="border border-cyan-500/30 rounded-xl p-4 space-y-2">
        <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none" />
        <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={4} className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none" />
        <input value={tags} onChange={(e) => setTags(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none" />
        <input type="file" accept="image/*,video/*" onChange={(e) => setFile(e.target.files?.[0] || null)} className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none" />
        <div className="flex gap-2 pt-1">
          <button onClick={() => handleSave(true)} disabled={saving} className="bg-green-600 hover:bg-green-700 px-4 py-1.5 rounded text-sm">Publish</button>
          <button onClick={() => handleSave(false)} disabled={saving} className="border border-neutral-700 px-4 py-1.5 rounded text-sm">Save as draft</button>
          <button onClick={() => setEditing(false)} className="border border-neutral-700 px-4 py-1.5 rounded text-sm">Cancel</button>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-neutral-800 rounded-xl p-4 flex justify-between items-center">
      <div>
        <p className="font-medium">{post.title}</p>
        <p className="text-xs text-neutral-500">{post.publishedAt ? "Published" : "Draft"} {post.mediaUrl ? "· has media" : ""}</p>
      </div>
      <div className="flex gap-2">
        <button onClick={() => setEditing(true)} className="text-cyan-400 text-sm hover:text-cyan-300">Edit</button>
        <button onClick={handleDelete} className="text-red-400 text-sm hover:text-red-300">Delete</button>
      </div>
    </div>
  );
}