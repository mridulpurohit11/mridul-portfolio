"use client";

import { useState } from "react";

export default function InquiryForm() {
  const [clientName, setClientName] = useState("");
  const [contact, setContact] = useState("");
  const [projectType, setProjectType] = useState("");
  const [budgetRange, setBudgetRange] = useState("");
  const [timeline, setTimeline] = useState("");
  const [requirementText, setRequirementText] = useState("");
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    const res = await fetch("/api/inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clientName, contact, projectType, budgetRange, timeline, requirementText }),
    });

    if (res.ok) {
      setStatus("success");
      setClientName("");
      setContact("");
      setProjectType("");
      setBudgetRange("");
      setTimeline("");
      setRequirementText("");
    } else {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-8 text-center">
        <p className="text-green-400 font-medium">Thanks! Your request has been sent. I will get back to you soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-neutral-900/40 border border-neutral-800 rounded-2xl p-8 space-y-4 text-left">
      <div>
        <label className="text-sm text-neutral-400 block mb-1">Your name</label>
        <input value={clientName} onChange={(e) => setClientName(e.target.value)} required className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none focus:border-violet-500/50" />
      </div>
      <div>
        <label className="text-sm text-neutral-400 block mb-1">Email or phone</label>
        <input value={contact} onChange={(e) => setContact(e.target.value)} required className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none focus:border-violet-500/50" />
      </div>
      <div>
        <label className="text-sm text-neutral-400 block mb-1">Project type</label>
        <input value={projectType} onChange={(e) => setProjectType(e.target.value)} placeholder="e.g. Landing page, Full web app" required className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none focus:border-violet-500/50" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm text-neutral-400 block mb-1">Budget range</label>
          <input value={budgetRange} onChange={(e) => setBudgetRange(e.target.value)} placeholder="e.g. 10k-20k" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none focus:border-violet-500/50" />
        </div>
        <div>
          <label className="text-sm text-neutral-400 block mb-1">Timeline</label>
          <input value={timeline} onChange={(e) => setTimeline(e.target.value)} placeholder="e.g. 2 weeks" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none focus:border-violet-500/50" />
        </div>
      </div>
      <div>
        <label className="text-sm text-neutral-400 block mb-1">Tell me about your project</label>
        <textarea value={requirementText} onChange={(e) => setRequirementText(e.target.value)} required rows={4} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none focus:border-violet-500/50" />
      </div>
      <button type="submit" disabled={status === "loading"} className="w-full bg-violet-600 hover:bg-violet-700 py-3 rounded-lg transition">
        {status === "loading" ? "Sending..." : "Send request"}
      </button>
      {status === "error" && <p className="text-red-400 text-sm">Something went wrong. Please try again.</p>}
    </form>
  );
}