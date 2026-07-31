"use client";

export default function GlitchHeading({ text, className }: { text: string; className?: string }) {
  return (
    <h2 className={`relative inline-block group cursor-default ${className || ""}`}>
      <span className="relative z-10">{text}</span>
      <span className="absolute top-0 left-0 text-red-500 opacity-0 group-hover:opacity-70 group-hover:-translate-x-[2px] transition-all duration-100" aria-hidden="true">{text}</span>
      <span className="absolute top-0 left-0 text-cyan-500 opacity-0 group-hover:opacity-70 group-hover:translate-x-[2px] transition-all duration-100" aria-hidden="true">{text}</span>
    </h2>
  );
}