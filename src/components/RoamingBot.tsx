"use client";

import { useState } from "react";
import { useLang } from "@/components/LanguageProvider";

export default function RoamingBot() {
  const { lang, t } = useLang();
  const [index, setIndex] = useState(0);

  const handleClick = () => {
    window.speechSynthesis.cancel();
    const line = t.botLines[index % t.botLines.length];
    const utterance = new SpeechSynthesisUtterance(line);
    utterance.rate = 1;
    utterance.pitch = 1.3;
    utterance.lang = lang === "hi" ? "hi-IN" : "en-US";
    window.speechSynthesis.speak(utterance);
    setIndex((prev) => prev + 1);
  };

  return (
    <div className="fixed bottom-6 left-6 z-40">
      <div onClick={handleClick} className="cursor-pointer">
        <svg width="66" height="78" viewBox="0 0 44 52">
          <path d="M8 18 Q22 1 36 18 L34 26 Q22 12 10 26 Z" fill="#dc2626" stroke="#991b1b" strokeWidth="1" />
          <rect x="24" y="2" width="4" height="7" rx="2" fill="#dc2626" />
          <ellipse cx="22" cy="20" rx="14" ry="13" fill="#1f2937" stroke="#374151" strokeWidth="1.5" />
          <rect x="11" y="15" width="22" height="12" rx="6" fill="#0f172a" />
          <rect x="14" y="18" width="6" height="8" rx="2" fill="#5eead4" />
          <rect x="24" y="18" width="6" height="8" rx="2" fill="#5eead4" />

          <rect x="14" y="31" width="16" height="13" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
          <rect x="20" y="31" width="4" height="13" fill="#facc15" />
          <rect x="9" y="33" width="4" height="9" rx="2.5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
          <rect x="30" y="33" width="4" height="9" rx="2.5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />

          <rect x="14" y="43" width="6" height="9" rx="2" fill="#1e3a8a" />
          <rect x="24" y="43" width="6" height="9" rx="2" fill="#1e3a8a" />
        </svg>
      </div>
    </div>
  );
}