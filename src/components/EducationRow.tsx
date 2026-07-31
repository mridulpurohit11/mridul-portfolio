"use client";

import { useRouter } from "next/navigation";

type Edu = { id: string; title: string; institution: string; type: string };

export default function EducationRow({ entry }: { entry: Edu }) {
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm(`Delete "${entry.title}"?`)) return;
    const res = await fetch(`/api/admin/education/${entry.id}`, { method: "DELETE" });
    if (res.ok) router.refresh();
  };

  return (
    <div className="border border-neutral-800 rounded-xl p-4 flex justify-between items-center">
      <div>
        <p className="font-medium">{entry.title}</p>
        <p className="text-xs text-neutral-500">{entry.institution} · {entry.type}</p>
      </div>
      <button onClick={handleDelete} className="text-red-400 text-sm hover:text-red-300">Delete</button>
    </div>
  );
}