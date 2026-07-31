"use client";

import Logo from "@/components/Logo";
import LanguageToggle from "@/components/LanguageToggle";
import { useLang } from "@/components/LanguageProvider";

export default function Navbar() {
  const { t } = useLang();

  return (
    <nav className="flex items-center justify-between px-6 md:px-10 py-6">
      <div className="flex items-center gap-3">
        <Logo size={36} />
        <span className="font-mono text-sm tracking-wider hidden sm:inline">MRIDUL PUROHIT</span>
      </div>
      <div className="hidden md:flex gap-8 text-xs tracking-widest text-neutral-400 uppercase">
        <a href="/about" className="hover:text-green-400 transition">{t.navAbout}</a>
        <a href="/#projects" className="hover:text-green-400 transition">{t.navProjects}</a>
        <a href="/research" className="hover:text-green-400 transition">{t.navResearch}</a>
      </div>
      <div className="flex items-center gap-3">
        <LanguageToggle />
        <a href="/#contact" className="border border-green-400/40 text-green-300 text-xs tracking-widest uppercase px-5 py-2 rounded-full hover:bg-green-500/10 transition">
          {t.navContact}
        </a>
      </div>
    </nav>
  );
}