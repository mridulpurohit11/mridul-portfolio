"use client";

import { useRouter } from "next/navigation";

type Entry = { id: string; name: string; message: string; approved: boolean };

export default function GuestbookRow({ entry }: { entry: Entry }) {
  const router = useRouter();

  const handleApprove = async () => {
    const res = await fetch(`/api/admin/guestbook/${entry.id}`, { method: "PATCH" });
    if (res.ok) router.refresh();
  };

  const handleDelete = async () => {
    if (!confirm(`Delete message from "${entry.name}"?`)) return;
    const res = await fetch(`/api/admin/guestbook/${entry.id}`, { method: "DELETE" });
    if (res.ok) router.refresh();
  };

  return (
    <div className="border border-neutral-800 rounded-xl p-4 flex justify-between items-center">
      <div>
        <p className="font-medium">{entry.name}</p>
        <p className="text-sm text-neutral-400">{entry.message}</p>
        <p className="text-xs text-neutral-500 mt-1">{entry.approved ? "Approved" : "Pending"}</p>
      </div>
      <div className="flex gap-2">
        {!entry.approved && (
          <button onClick={handleApprove} className="text-green-400 text-sm hover:text-green-300">Approve</button>
        )}
        <button onClick={handleDelete} className="text-red-400 text-sm hover:text-red-300">Delete</button>
      </div>
    </div>
  );
}