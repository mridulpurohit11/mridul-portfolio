"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddCertificateForm() {
  const [title, setTitle] = useState("");
  const [issuer, setIssuer] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    setSaving(true);

    const reader = new FileReader();
    reader.onload = async () => {
      const fileUrl = reader.result as string;
      const fileType = file.type === "application/pdf" ? "pdf" : "image";

      const res = await fetch("/api/admin/certificates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, issuer, fileUrl, fileType }),
      });

      setSaving(false);
      if (res.ok) {
        setTitle("");
        setIssuer("");
        setFile(null);
        router.refresh();
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <form onSubmit={handleSubmit} className="border border-neutral-800 rounded-xl p-6 space-y-3 mb-8">
      <h3 className="font-semibold mb-2">Add certificate</h3>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Certificate title" required className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none" />
      <input value={issuer} onChange={(e) => setIssuer(e.target.value)} placeholder="Issued by (optional)" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none" />
      <input type="file" accept="image/*,application/pdf" onChange={(e) => setFile(e.target.files?.[0] || null)} required className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none text-sm" />
      <button type="submit" disabled={saving || !file} className="bg-green-600 hover:bg-green-700 px-5 py-2 rounded-lg transition">
        {saving ? "Uploading..." : "Add certificate"}
      </button>
    </form>
  );
}