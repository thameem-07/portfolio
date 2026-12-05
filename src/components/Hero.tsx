"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, Terminal, Sparkles } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { identity } = PORTFOLIO_DATA;

  // Scroll-driven layered parallax
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Layered parallax transforms
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const subtitleY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const metaY = useTransform(scrollYProgress, [0, 0.7], [0, -40]);
  const metaOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const ethosY = useTransform(scrollYProgress, [0, 1], [0, -35]);
  const containerScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const bgGridY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const bgGlowY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const bgGlowScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  return (
    <div ref={containerRef} className="relative w-full min-h-[95vh] overflow-hidden">
      {/* Background elements moving in the opposite direction for cinematic depth */}
      <motion.div
        style={{ y: bgGridY }}
        className="absolute inset-0 -z-10 bg-grid-subtle opacity-50 pointer-events-none"
        aria-hidden="true"
      />
      <motion.div
        style={{ y: bgGlowY, scale: bgGlowScale }}
        className="absolute top-12 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-[#8FE388]/[0.055] rounded-full blur-[140px] pointer-events-none -z-10"
        aria-hidden="true"
      />

      {/* Main Hero Container with subtle scale-down on scroll */}
      <motion.section
        id="hero"
        style={{ scale: containerScale }}
        className="relative max-w-7xl mx-auto px-6 md:px-12 pt-32 md:pt-40 pb-16 flex flex-col justify-between min-h-[95vh]"
      >
        {/* Top Metadata Header with fade & shift */}
        <motion.div
          style={{ y: metaY, opacity: metaOpacity }}
          className="editorial-border-b pb-6 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4 font-mono text-xs tracking-wider text-[#8C948F]"
        >
          <div>
            <div className="flex items-center gap-2 text-[#8FE388] font-bold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8FE388] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#8FE388]"></span>
              </span>
              <span>00 // IDENTITY & CORE DISPOSITION</span>
            </div>
            <p className="text-[#8C948F] text-xs uppercase tracking-widest mt-1">
              {identity.role} · {identity.timeline}
            </p>
          </div>

          <div className="text-left md:text-right">
            <span className="text-[#8C948F] block text-[10px] uppercase tracking-widest">
              PRIMARY POSITIONING
            </span>
            <span className="text-[#F4F5F2] font-sans font-medium text-xs md:text-sm mt-0.5 block">
              {identity.positioning}
            </span>
          </div>
        </motion.div>

        {/* Large Confident Hero Display Typography */}
        <div className="my-auto py-8 md:py-16 space-y-6">
          <motion.div style={{ y: titleY }} className="space-y-2">
            <span className="font-mono text-xs md:text-sm text-[#8FE388] tracking-widest block uppercase">
              ENGINEERING · SYSTEMS · EXPERIMENTS
            </span>
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-tight text-[#F4F5F2] font-display leading-[0.95]">
              MOHAMED
              <br />
              <span className="text-[#8FE388] hover:opacity-90 transition-opacity">
                THAMEEM
              </span>
            </h1>
          </motion.div>

          <motion.div
            style={{ y: subtitleY }}
            className="max-w-2xl text-base sm:text-lg md:text-xl text-[#8C948F] font-light leading-relaxed pt-2"
          >
            An Information Technology student building software from first principles.
            Tinkering with real-time systems, predictive telemetry, and interactive web architectures.
          </motion.div>
        </div>

        {/* Bottom Ethos Statement & Scroll Prompt */}
        <motion.div
          style={{ y: ethosY }}
          className="editorial-border-t pt-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end"
        >
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2 text-xs font-mono text-[#8FE388] mb-3">
              <Terminal className="w-3.5 h-3.5" />
              <span>ETHOS & DRIVING MOTIVATION</span>
            </div>
            <div className="space-y-1">
              {identity.ethos.map((line, idx) => (
                <p
                  key={idx}
                  className="text-base sm:text-lg md:text-xl font-light text-[#F4F5F2] tracking-tight"
                >
                  {line}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <a
              href="#sequence"
              className="group flex items-center gap-3 text-xs font-mono tracking-widest text-[#8C948F] hover:text-[#8FE388] transition-colors"
            >
              <span>SCROLL TO PROGRESS</span>
              <div className="w-8 h-8 rounded-full border border-[#242925] group-hover:border-[#8FE388] flex items-center justify-center transition-colors">
                <ArrowDown className="w-3.5 h-3.5 transition-transform group-hover:translate-y-0.5" />
              </div>
            </a>
          </div>
        </motion.div>
      </motion.section>
    </div>
  );
}
