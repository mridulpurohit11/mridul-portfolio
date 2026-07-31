"use client";

import { motion } from "framer-motion";

function TerminalIcon({ color }: { color: string }) {
  return (
    <svg width="70" height="70" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.2">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M6 9l3 3-3 3" />
      <path d="M12 15h6" />
    </svg>
  );
}

function GitBranchIcon({ color }: { color: string }) {
  return (
    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.2">
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <circle cx="18" cy="9" r="2.5" />
      <path d="M6 8.5v7" />
      <path d="M6 15c0-4 3-4 8-6" />
    </svg>
  );
}

function DatabaseIcon({ color }: { color: string }) {
  return (
    <svg width="65" height="65" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.2">
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
      <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </svg>
  );
}

function BracketsIcon({ color }: { color: string }) {
  return (
    <svg width="70" height="70" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.2">
      <path d="M8 4L4 12l4 8" />
      <path d="M16 4l4 8-4 8" />
    </svg>
  );
}

function CloudIcon({ color }: { color: string }) {
  return (
    <svg width="70" height="70" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.2">
      <path d="M17.5 19a4.5 4.5 0 000-9 6 6 0 00-11.4 2A4 4 0 007 19h10.5z" />
    </svg>
  );
}

export default function AtomsBackground() {
  const atoms = [
    { top: "15%", left: "15%", color: "#4ade80", dotColor: "#5eead4" },
    { top: "45%", left: "70%", color: "#38bdf8", dotColor: "#818cf8" },
    { top: "75%", left: "20%", color: "#a78bfa", dotColor: "#f0abfc" },
  ];

  const icons = [
    { Comp: TerminalIcon, top: "8%", left: "80%", color: "#4ade80", duration: 22 },
    { Comp: GitBranchIcon, top: "35%", left: "8%", color: "#38bdf8", duration: 26 },
    { Comp: DatabaseIcon, top: "60%", left: "85%", color: "#a78bfa", duration: 30 },
    { Comp: BracketsIcon, top: "88%", left: "60%", color: "#5eead4", duration: 20 },
    { Comp: CloudIcon, top: "25%", left: "45%", color: "#f0abfc", duration: 28 },
  ];

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {atoms.map((atom, i) => (
        <motion.div
          key={`atom-${i}`}
          className="absolute"
          style={{ top: atom.top, left: atom.left }}
          animate={{ rotate: 360 }}
          transition={{ duration: 18 + i * 6, repeat: Infinity, ease: "linear" }}
        >
          <svg width="240" height="240" viewBox="0 0 180 180" opacity="0.25">
            <ellipse cx="90" cy="90" rx="80" ry="32" stroke={atom.color} strokeWidth="1" fill="none" />
            <ellipse cx="90" cy="90" rx="80" ry="32" stroke={atom.color} strokeWidth="1" fill="none" transform="rotate(60 90 90)" />
            <ellipse cx="90" cy="90" rx="80" ry="32" stroke={atom.color} strokeWidth="1" fill="none" transform="rotate(120 90 90)" />
            <circle cx="90" cy="90" r="5" fill={atom.color} />
            <circle cx="170" cy="90" r="3" fill={atom.dotColor} />
            <circle cx="10" cy="90" r="3" fill={atom.dotColor} />
            <circle cx="130" cy="30" r="3" fill={atom.dotColor} />
          </svg>
        </motion.div>
      ))}

      {icons.map((icon, i) => {
        const Icon = icon.Comp;
        return (
          <motion.div
            key={`icon-${i}`}
            className="absolute opacity-[0.18] hidden md:block"
            style={{ top: icon.top, left: icon.left }}
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: icon.duration, repeat: Infinity, ease: "easeInOut" }}
          >
            <Icon color={icon.color} />
          </motion.div>
        );
      })}

      <motion.div
        className="absolute w-64 h-40 rounded-xl overflow-hidden opacity-[0.12] hidden md:block"
        style={{ top: "55%", left: "40%" }}
        animate={{ y: [0, -20, 0], rotate: [0, 3, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      >
        <img
          src="https://images.stockcake.com/public/e/2/b/e2bf00a4-3b3b-44b0-b43e-ba34777bf730_medium/neon-coding-matrix-stockcake.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
      </motion.div>
    </div>
  );
}