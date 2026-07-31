"use client";

import { useLang } from "@/components/LanguageProvider";

export default function LanguageToggle() {
  const { lang, setLang } = useLang();

  return (
    <button
      onClick={() => setLang(lang === "en" ? "hi" : "en")}
      className="border border-neutral-700 hover:border-green-400/50 text-neutral-300 text-xs tracking-widest uppercase px-4 py-2 rounded-full transition font-mono"
    >
      {lang === "en" ? "HI" : "EN"}
    </button>
  );
}