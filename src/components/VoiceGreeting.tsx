"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/components/LanguageProvider";

export default function VoiceGreeting() {
  const { lang, t } = useLang();
  const [showPrompt, setShowPrompt] = useState(false);
  const [name, setName] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPrompt(true);
    }, 10000);
    return () => clearTimeout(timer);
  }, []);

  const speak = (text: string) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.pitch = 1;
    utterance.lang = lang === "hi" ? "hi-IN" : "en-US";

    const voices = window.speechSynthesis.getVoices();
    const matchingVoice = voices.find((v) => v.lang === utterance.lang);
    if (matchingVoice) utterance.voice = matchingVoice;

    window.speechSynthesis.speak(utterance);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const greetingText = name.trim()
      ? `${name.trim()}, ${t.greeting}`
      : t.greeting;
    speak(greetingText);
    setDone(true);
    setTimeout(() => setShowPrompt(false), 500);
  };

  const handleSkip = () => {
    speak(t.greeting);
    setDone(true);
    setTimeout(() => setShowPrompt(false), 500);
  };

  if (!showPrompt || done) return null;

  return (
    <div className="fixed bottom-6 right-24 z-50 bg-neutral-950 border border-green-500/30 rounded-xl p-4 w-72 shadow-2xl">
      <p className="text-green-400 text-xs font-mono mb-2">$ whoami</p>
      <p className="text-neutral-300 text-sm mb-3">{t.whatCallYou}</p>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="..."
          className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm outline-none"
          autoFocus
        />
        <button type="submit" className="bg-green-600 hover:bg-green-700 px-3 py-1.5 rounded-lg text-sm transition">
          {t.go}
        </button>
      </form>
      <button onClick={handleSkip} className="text-neutral-500 text-xs mt-2 hover:text-neutral-400">
        {t.skip}
      </button>
    </div>
  );
}