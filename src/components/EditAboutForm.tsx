"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function EditAboutForm({ text1, text2 }: { text1: string; text2: string }) {
  const [aboutText1, setAboutText1] = useState(text1);
  const [aboutText2, setAboutText2] = useState(text2);
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  const handleSave = async () => {
    setSaving(true);
    const res = await fetch("/api/admin/site-config", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ aboutText1, aboutText2 }),
    });
    setSaving(false);
    if (res.ok) router.refresh();
  };

  return (
    <div className="border border-neutral-800 rounded-xl p-6 space-y-3 mb-8">
      <h3 className="font-semibold mb-2">Edit About Me text</h3>
      <textarea value={aboutText1} onChange={(e) => setAboutText1(e.target.value)} rows={4} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none text-sm" />
      <textarea value={aboutText2} onChange={(e) => setAboutText2(e.target.value)} rows={3} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none text-sm" />
      <button onClick={handleSave} disabled={saving} className="bg-green-600 hover:bg-green-700 px-5 py-2 rounded-lg transition">
        {saving ? "Saving..." : "Save About text"}
      </button>
    </div>
  );
}