"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { RefreshCw, Code2, AlertTriangle, Lightbulb, Hammer } from "lucide-react";

export default function SignatureSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { typographicSequence } = PORTFOLIO_DATA.identity;

  // Track scroll through the 300vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // STEP 1: BUILDING (dominant at 0 -> 0.28)
  const opacity1 = useTransform(scrollYProgress, [0, 0.08, 0.22, 0.32], [0, 1, 1, 0.15]);
  const scale1 = useTransform(scrollYProgress, [0, 0.2, 0.32], [0.92, 1, 0.95]);
  const y1 = useTransform(scrollYProgress, [0, 0.25], [40, 0]);

  // STEP 2: BREAKING (dominant at 0.25 -> 0.52)
  const opacity2 = useTransform(scrollYProgress, [0.22, 0.32, 0.48, 0.58], [0, 1, 1, 0.15]);
  const x2 = useTransform(scrollYProgress, [0.22, 0.35], [-60, 0]);
  const scale2 = useTransform(scrollYProgress, [0.22, 0.35, 0.58], [0.9, 1, 0.96]);

  // STEP 3: LEARNING (dominant at 0.50 -> 0.76)
  const opacity3 = useTransform(scrollYProgress, [0.48, 0.58, 0.72, 0.82], [0, 1, 1, 0.15]);
  const y3 = useTransform(scrollYProgress, [0.48, 0.6], [50, 0]);
  const scale3 = useTransform(scrollYProgress, [0.48, 0.6, 0.82], [0.92, 1, 0.96]);

  // STEP 4: REBUILDING (dominant at 0.74 -> 1.0)
  const opacity4 = useTransform(scrollYProgress, [0.72, 0.84, 1], [0, 1, 1]);
  const scale4 = useTransform(scrollYProgress, [0.72, 0.88, 1], [0.9, 1.05, 1.05]);
  const y4 = useTransform(scrollYProgress, [0.72, 0.85], [40, 0]);

  // Dynamic progress line
  const progressLineWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div
      id="sequence"
      ref={containerRef}
      className="relative w-full h-[280vh] md:h-[320vh] bg-[#0B0D0C]"
    >
      {/* Sticky presentation viewport */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between px-6 md:px-12 py-12 max-w-7xl mx-auto overflow-hidden">
        {/* Header Indicator */}
        <div className="flex items-center justify-between border-b border-[#242925] pb-4 font-mono text-xs text-[#8C948F]">
          <div className="flex items-center gap-2 text-[#8FE388]">
            <RefreshCw className="w-3.5 h-3.5 animate-spin [animation-duration:8s]" />
            <span className="tracking-widest uppercase">SIGNATURE SEQUENCE</span>
          </div>
          <span className="hidden sm:inline-block tracking-wider">
            SCROLL CONTROLS PROGRESSION
          </span>
        </div>

        {/* Central Kinetic Stage */}
        <div className="relative my-auto w-full max-w-5xl mx-auto min-h-[300px] md:min-h-[420px] flex items-center justify-center">
          {/* Subtle background radar */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10 opacity-20">
            <div className="w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full border border-[#8FE388]/30" />
            <div className="w-[450px] h-[450px] md:w-[700px] md:h-[700px] rounded-full border border-[#242925]" />
          </div>

          {/* 1. BUILDING */}
          <motion.div
            style={{ opacity: opacity1, scale: scale1, y: y1 }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center select-none"
          >
            <div className="flex items-center gap-2 font-mono text-xs md:text-sm text-[#8C948F] mb-3">
              <Hammer className="w-4 h-4 text-[#8FE388]" />
              <span>01 // CONSTRUCTIVE SYNTHESIS</span>
            </div>
            <h2 className="text-6xl sm:text-8xl md:text-9xl font-light tracking-tight text-[#F4F5F2] font-display">
              BUILDING
            </h2>
            <p className="mt-4 font-mono text-xs md:text-sm text-[#8C948F] max-w-md">
              Start with empty files, curiosity, and the drive to bring ideas into existence.
            </p>
          </motion.div>

          {/* 2. BREAKING */}
          <motion.div
            style={{ opacity: opacity2, scale: scale2, x: x2 }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center select-none"
          >
            <div className="flex items-center gap-2 font-mono text-xs md:text-sm text-[#8C948F] mb-3">
              <AlertTriangle className="w-4 h-4 text-[#8FE388]" />
              <span>02 // STRESS-TESTING LOGIC</span>
            </div>
            <h2 className="text-6xl sm:text-8xl md:text-9xl font-light tracking-tight text-[#F4F5F2] font-display">
              BREAKING
            </h2>
            <p className="mt-4 font-mono text-xs md:text-sm text-[#8C948F] max-w-md">
              Feed unexpected data, expose edge cases, and push the architecture until it fails.
            </p>
          </motion.div>

          {/* 3. LEARNING */}
          <motion.div
            style={{ opacity: opacity3, scale: scale3, y: y3 }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center select-none"
          >
            <div className="flex items-center gap-2 font-mono text-xs md:text-sm text-[#8C948F] mb-3">
              <Lightbulb className="w-4 h-4 text-[#8FE388]" />
              <span>03 // EMPIRICAL FEEDBACK</span>
            </div>
            <h2 className="text-6xl sm:text-8xl md:text-9xl font-light tracking-tight text-[#F4F5F2] font-display">
              LEARNING
            </h2>
            <p className="mt-4 font-mono text-xs md:text-sm text-[#8C948F] max-w-md">
              Failure reveals how the system actually works, not how you hoped it would.
            </p>
          </motion.div>

          {/* 4. REBUILDING */}
          <motion.div
            style={{ opacity: opacity4, scale: scale4, y: y4 }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center select-none"
          >
            <div className="flex items-center gap-2 font-mono text-xs md:text-sm text-[#8FE388] mb-3">
              <Code2 className="w-4 h-4 text-[#8FE388]" />
              <span>04 // ITERATIVE REFINEMENT</span>
            </div>
            <h2 className="text-6xl sm:text-8xl md:text-9xl font-light tracking-tight text-[#8FE388] font-display drop-shadow-[0_0_35px_rgba(143,227,136,0.25)]">
              REBUILDING
            </h2>
            <p className="mt-4 font-mono text-xs md:text-sm text-[#F4F5F2] max-w-md">
              Strip away the excess. Harden the foundations. Build it simpler, faster, and resilient.
            </p>
          </motion.div>
        </div>

        {/* Bottom Progression Bar & Stage Indicators */}
        <div className="space-y-4">
          <div className="grid grid-cols-4 gap-2 font-mono text-[10px] md:text-xs">
            {typographicSequence.map((step, idx) => (
              <div
                key={step.text}
                className="py-1 border-t border-[#242925] flex justify-between text-[#8C948F]"
              >
                <span>0{idx + 1}</span>
                <span className="hidden sm:inline">{step.text}</span>
              </div>
            ))}
          </div>

          <div className="relative w-full h-[2px] bg-[#242925] overflow-hidden">
            <motion.div
              style={{ width: progressLineWidth }}
              className="absolute top-0 left-0 bottom-0 bg-[#8FE388]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
