"use client";

import { useRouter } from "next/navigation";

type Testimonial = {
  id: string;
  name: string;
  role: string | null;
  message: string;
  approved: boolean;
};

export default function TestimonialRow({ testimonial }: { testimonial: Testimonial }) {
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm(`Delete testimonial from "${testimonial.name}"?`)) return;
    const res = await fetch(`/api/admin/testimonials/${testimonial.id}`, { method: "DELETE" });
    if (res.ok) router.refresh();
  };

  return (
    <div className="border border-neutral-800 rounded-xl p-4 flex justify-between items-center">
      <div>
        <p className="font-medium">{testimonial.name}</p>
        <p className="text-xs text-neutral-500">{testimonial.role || "No role"}</p>
      </div>
      <button onClick={handleDelete} className="text-red-400 text-sm hover:text-red-300">Delete</button>
    </div>
  );
}