"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";

export default function ScrollGraphic() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll();

  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0.15, 0.25, 0.25, 0.1]);

  return (
    <div ref={ref} className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <motion.svg
        style={{ y: y1, rotate, opacity }}
        className="absolute top-[15%] right-[8%] w-64 h-64 hidden md:block"
        viewBox="0 0 200 200"
      >
        <circle cx="100" cy="100" r="90" stroke="#22c55e" strokeWidth="1" fill="none" opacity="0.4" />
        <circle cx="100" cy="100" r="65" stroke="#22c55e" strokeWidth="1" fill="none" opacity="0.3" strokeDasharray="4 6" />
        <circle cx="100" cy="10" r="4" fill="#22c55e" />
        <circle cx="190" cy="100" r="3" fill="#22c55e" />
        <circle cx="100" cy="190" r="4" fill="#22c55e" />
        <circle cx="10" cy="100" r="3" fill="#22c55e" />
      </motion.svg>

      <motion.svg
        style={{ y: y2, opacity }}
        className="absolute top-[55%] left-[5%] w-48 h-48 hidden md:block"
        viewBox="0 0 200 200"
      >
        <rect x="40" y="40" width="120" height="120" rx="16" stroke="#22c55e" strokeWidth="1" fill="none" opacity="0.35" />
        <rect x="60" y="60" width="80" height="80" rx="10" stroke="#22c55e" strokeWidth="1" fill="none" opacity="0.25" />
        <circle cx="100" cy="100" r="6" fill="#22c55e" opacity="0.6" />
      </motion.svg>

      <motion.svg
        style={{ y: y1, opacity }}
        className="absolute top-[75%] right-[20%] w-40 h-40 hidden md:block"
        viewBox="0 0 200 200"
      >
        <circle cx="100" cy="100" r="80" stroke="#22c55e" strokeWidth="1" fill="none" opacity="0.35" />
        <circle cx="100" cy="100" r="55" stroke="#22c55e" strokeWidth="1" fill="none" opacity="0.25" strokeDasharray="3 5" />
        <circle cx="100" cy="20" r="4" fill="#22c55e" />
        <circle cx="30" cy="140" r="3" fill="#22c55e" />
        <circle cx="170" cy="140" r="4" fill="#22c55e" />
      </motion.svg>

      <motion.div style={{ y: y1 }} className="absolute bottom-[10%] right-[15%] w-3 h-3 rounded-full bg-green-500 hidden md:block" />
      <motion.div style={{ y: y2 }} className="absolute top-[40%] left-[20%] w-2 h-2 rounded-full bg-green-400 hidden md:block" />
    </div>
  );
}