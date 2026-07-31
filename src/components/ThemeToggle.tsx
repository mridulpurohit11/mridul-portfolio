"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="fixed bottom-6 left-20 z-50 bg-neutral-900/80 backdrop-blur border border-neutral-800 rounded-full w-11 h-11 flex items-center justify-center hover:border-violet-500/50 transition"
    >
      <span className="text-sm">{theme === "dark" ? "🌙" : "☀️"}</span>
    </button>
  );
}