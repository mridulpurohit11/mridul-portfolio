"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const go = (path: string) => {
    setOpen(false);
    if (path.startsWith("#")) {
      window.location.href = "/" + path;
    } else {
      router.push(path);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 flex items-start justify-center pt-32" onClick={() => setOpen(false)}>
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-lg bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden">
        <Command>
          <Command.Input placeholder="Type a command or search..." className="w-full bg-transparent px-4 py-3 outline-none border-b border-neutral-800 text-white" />
          <Command.List className="p-2 max-h-80 overflow-y-auto">
            <Command.Empty className="text-neutral-500 text-sm px-3 py-2">No results found.</Command.Empty>
            <Command.Item onSelect={() => go("/")} className="px-3 py-2 rounded-lg text-sm cursor-pointer hover:bg-white/5">Go to Home</Command.Item>
            <Command.Item onSelect={() => go("#projects")} className="px-3 py-2 rounded-lg text-sm cursor-pointer hover:bg-white/5">View Projects</Command.Item>
            <Command.Item onSelect={() => go("#contact")} className="px-3 py-2 rounded-lg text-sm cursor-pointer hover:bg-white/5">Contact Me</Command.Item>
            <Command.Item onSelect={() => go("/research")} className="px-3 py-2 rounded-lg text-sm cursor-pointer hover:bg-white/5">Read Research Posts</Command.Item>
            <Command.Item onSelect={() => window.open("https://github.com/mridulpurohit11", "_blank")} className="px-3 py-2 rounded-lg text-sm cursor-pointer hover:bg-white/5">Open GitHub</Command.Item>
            <Command.Item onSelect={() => window.open("https://wa.me/919760679884", "_blank")} className="px-3 py-2 rounded-lg text-sm cursor-pointer hover:bg-white/5">Message on WhatsApp</Command.Item>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}