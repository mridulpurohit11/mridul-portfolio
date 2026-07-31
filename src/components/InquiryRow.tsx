"use client";

import { useRouter } from "next/navigation";

type Inquiry = {
  id: string;
  clientName: string;
  contact: string;
  projectType: string;
  budgetRange: string;
  timeline: string;
  requirementText: string;
  status: string;
};

export default function InquiryRow({ inquiry }: { inquiry: Inquiry }) {
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm(`Delete inquiry from "${inquiry.clientName}"?`)) return;
    const res = await fetch(`/api/admin/inquiry/${inquiry.id}`, { method: "DELETE" });
    if (res.ok) router.refresh();
  };

  return (
    <div className="border border-neutral-800 rounded-xl p-5">
      <div className="flex justify-between mb-2">
        <p className="font-medium">{inquiry.clientName}</p>
        <div className="flex items-center gap-3">
          <span className="text-xs text-neutral-500">{inquiry.status}</span>
          <button onClick={handleDelete} className="text-red-400 text-xs hover:text-red-300">Delete</button>
        </div>
      </div>
      <p className="text-sm text-neutral-400 mb-1">Contact: {inquiry.contact}</p>
      <p className="text-sm text-neutral-400 mb-1">Project: {inquiry.projectType} | Budget: {inquiry.budgetRange} | Timeline: {inquiry.timeline}</p>
      <p className="text-sm text-neutral-300 mt-2">{inquiry.requirementText}</p>
    </div>
  );
}