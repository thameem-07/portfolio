"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

interface SectionDividerProps {
  number: string;
  tag?: string;
  className?: string;
}

export default function SectionDivider({ number, tag, className = "" }: SectionDividerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const lineWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const numberOpacity = useTransform(scrollYProgress, [0.2, 1], [0, 0.4]);
  const numberY = useTransform(scrollYProgress, [0.2, 1], [25, 0]);

  return (
    <div
      ref={ref}
      className={`relative w-full max-w-7xl mx-auto px-6 md:px-12 py-10 overflow-hidden select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between gap-4 font-mono text-xs text-[#8C948F]">
        {/* Animated growing line */}
        <div className="relative flex-1 h-[1px] bg-[#242925] overflow-hidden">
          <motion.div
            style={{ width: lineWidth }}
            className="absolute top-0 left-0 bottom-0 bg-[#8FE388]/60"
          />
        </div>

        {/* Section watermark / index */}
        <div className="flex items-center gap-3 shrink-0">
          {tag && (
            <span className="text-[10px] tracking-widest text-[#8C948F]/70 uppercase">
              {tag}
            </span>
          )}
          <motion.span
            style={{ opacity: numberOpacity, y: numberY }}
            className="font-display font-light text-3xl md:text-5xl text-[#8FE388] tracking-tighter"
          >
            {number}
          </motion.span>
        </div>
      </div>
    </div>
  );
}
