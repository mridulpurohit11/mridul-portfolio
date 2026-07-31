"use client";

import { useRouter } from "next/navigation";

type Cert = { id: string; title: string; issuer: string | null; fileType: string };

export default function CertificateRow({ cert }: { cert: Cert }) {
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm(`Delete "${cert.title}"?`)) return;
    const res = await fetch(`/api/admin/certificates/${cert.id}`, { method: "DELETE" });
    if (res.ok) router.refresh();
  };

  return (
    <div className="border border-neutral-800 rounded-xl p-4 flex justify-between items-center">
      <div>
        <p className="font-medium">{cert.title}</p>
        <p className="text-xs text-neutral-500">{cert.issuer || "No issuer"} · {cert.fileType}</p>
      </div>
      <button onClick={handleDelete} className="text-red-400 text-sm hover:text-red-300">Delete</button>
    </div>
  );
}