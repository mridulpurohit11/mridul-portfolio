"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setVisible(true);
      const target = e.target as HTMLElement;
      setIsPointer(!!target.closest("a, button"));
    };
    const hide = () => setVisible(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseleave", hide);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseleave", hide);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 z-[200] pointer-events-none hidden md:block rounded-full border border-violet-400 mix-blend-difference"
      animate={{
        x: position.x - (isPointer ? 20 : 8),
        y: position.y - (isPointer ? 20 : 8),
        width: isPointer ? 40 : 16,
        height: isPointer ? 40 : 16,
        opacity: visible ? 1 : 0,
      }}
      transition={{ type: "spring", stiffness: 500, damping: 30, mass: 0.3 }}
    />
  );
}