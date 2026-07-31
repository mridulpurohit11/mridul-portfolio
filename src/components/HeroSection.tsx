"use client";

import { motion } from "framer-motion";
import ScrambleText from "@/components/ScrambleText";
import TypingText from "@/components/TypingText";
import Navbar from "@/components/Navbar";
import CoderIllustration from "@/components/CoderIllustration";
import { useLang } from "@/components/LanguageProvider";

export default function HeroSection({ projectCount }: { projectCount: number }) {
  const { t } = useLang();

  return (
    <section className="relative min-h-screen mx-3 md:mx-6 my-3 md:my-6 rounded-3xl border border-green-500/20 overflow-hidden bg-gradient-to-br from-neutral-950 via-black to-neutral-950">
      <Navbar />

      <div className="grid md:grid-cols-2 gap-10 px-6 md:px-16 pt-6 md:pt-10 pb-32 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-6 px-3 py-1 rounded-full border border-green-500/30 bg-green-500/5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
            <span className="text-green-400 text-xs font-mono tracking-widest">AVAILABLE FOR FREELANCE</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold leading-[1.05] mb-6"
          >
            <ScrambleText text="Mridul Krishna" />
            <br />
            <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
              <ScrambleText text="Purohit" />
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-neutral-300 text-lg mb-3 max-w-md font-mono min-h-[28px]"
          >
            <TypingText text={t.heroDesc} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-neutral-500 text-sm max-w-md leading-relaxed mb-8"
          >
            From database design to interface polish, I build feedback intelligence platforms, developer tools, and client work end to end.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex gap-4 mb-10"
          >
            <a href="#projects" className="bg-green-500/10 border border-green-400/40 text-green-300 hover:bg-green-500/20 px-6 py-3 rounded-lg transition text-sm font-mono">
              {t.viewProjects}
            </a>
            <a href="#contact" className="border border-neutral-700 hover:border-neutral-500 text-neutral-300 px-6 py-3 rounded-lg transition text-sm font-mono">
              {t.contactMe}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex gap-8 text-sm"
          >
            <div>
              <p className="text-2xl font-bold text-green-400">{projectCount}+</p>
              <p className="text-neutral-500 text-xs font-mono">Projects Shipped</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-cyan-400">100%</p>
              <p className="text-neutral-500 text-xs font-mono">End-to-End Builds</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-400">24h</p>
              <p className="text-neutral-500 text-xs font-mono">Response Time</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative max-w-sm mx-auto w-full pb-16"
        >
          <div className="absolute -inset-3 bg-gradient-to-br from-green-500/20 to-cyan-500/20 blur-2xl rounded-3xl"></div>
          <div className="relative aspect-square">
            <CoderIllustration />
          </div>
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute -top-4 -right-4 bg-neutral-900 border border-green-500/30 rounded-lg px-3 py-2 font-mono text-xs text-green-400"
          >
            build: passing ✓
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20, rotate: -25 }}
            animate={{ opacity: 1, y: 0, rotate: -25 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="hidden md:block absolute -bottom-14 -left-14 w-[65%] rounded-xl overflow-hidden border border-cyan-500/30 shadow-2xl"
          >
            <video autoPlay muted loop playsInline className="w-full h-36 object-cover">
              <source src="https://videos.pexels.com/video-files/853796/853796-hd_1920_1080_25fps.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-black/20"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20, rotate: 25 }}
            animate={{ opacity: 1, y: 0, rotate: 25 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="hidden md:block absolute -bottom-16 -right-12 w-[65%] rounded-xl overflow-hidden border border-green-500/30 shadow-2xl"
          >
            <video autoPlay muted loop playsInline className="w-full h-36 object-cover">
              <source src="https://videos.pexels.com/video-files/6330779/6330779-hd_1920_1080_30fps.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-black/20"></div>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-6 md:px-16 py-6 border-t border-white/5 text-xs text-neutral-500">
        <span className="tracking-widest uppercase font-mono">Explore</span>
        <div className="flex-1 mx-6 h-px bg-gradient-to-r from-green-400/40 via-white/10 to-transparent"></div>
        <a href="#projects" className="tracking-widest uppercase hover:text-green-400 transition font-mono">Scroll</a>
      </div>
    </section>
  );
}