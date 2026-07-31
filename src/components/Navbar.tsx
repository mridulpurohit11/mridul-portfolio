"use client";

import { useState } from "react";
import Logo from "@/components/Logo";
import LanguageToggle from "@/components/LanguageToggle";
import { useLang } from "@/components/LanguageProvider";

export default function Navbar() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <nav className="relative flex items-center justify-between px-6 md:px-10 py-6">
      <div className="flex items-center gap-3">
        <Logo size={36} />
        <span className="font-mono text-sm tracking-wider hidden sm:inline">MRIDUL PUROHIT</span>
      </div>

      <div className="hidden md:flex gap-8 text-xs tracking-widest text-neutral-400 uppercase">
        <a href="/about" className="hover:text-green-400 transition">{t.navAbout}</a>
        <a href="/#projects" className="hover:text-green-400 transition">{t.navProjects}</a>
        <a href="/research" className="hover:text-green-400 transition">{t.navResearch}</a>
      </div>

      <div className="hidden md:flex items-center gap-3">
        <LanguageToggle />
        <a href="/#contact" className="border border-green-400/40 text-green-300 text-xs tracking-widest uppercase px-5 py-2 rounded-full hover:bg-green-500/10 transition">
          {t.navContact}
        </a>
      </div>

      <button onClick={() => setOpen(!open)} className="md:hidden text-green-400 text-xl">
        {open ? "✕" : "☰"}
      </button>

      {open && (
        <div className="absolute top-full left-0 right-0 bg-neutral-950 border-t border-b border-green-500/20 flex flex-col gap-4 px-6 py-6 md:hidden z-50">
          <a href="/about" onClick={() => setOpen(false)} className="text-neutral-300 text-sm uppercase tracking-widest">{t.navAbout}</a>
          <a href="/#projects" onClick={() => setOpen(false)} className="text-neutral-300 text-sm uppercase tracking-widest">{t.navProjects}</a>
          <a href="/research" onClick={() => setOpen(false)} className="text-neutral-300 text-sm uppercase tracking-widest">{t.navResearch}</a>
          <a href="/#contact" onClick={() => setOpen(false)} className="border border-green-400/40 text-green-300 text-xs uppercase tracking-widest px-4 py-2 rounded-full text-center">{t.navContact}</a>
          <LanguageToggle />
        </div>
      )}
    </nav>
  );
}