"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Bike, Dumbbell, Compass, Wrench } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

interface ParallaxCardProps {
  item: { title: string; tagline: string; description: string };
  index: number;
  offsetY: [number, number];
}

function ParallaxCard({ item, index, offsetY }: ParallaxCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const itemIcons = [Bike, Dumbbell, Compass, Wrench];
  const Icon = itemIcons[index] || Compass;

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], offsetY);

  return (
    <div ref={cardRef}>
      <motion.div
        style={{ y }}
        className="p-6 md:p-8 bg-[#0B0D0C] border border-[#242925] hover:border-[#8FE388]/60 transition-colors flex flex-col justify-between group shadow-sm min-h-[300px]"
      >
        <div>
          <div className="flex items-center justify-between mb-8">
            <span className="font-mono text-xs text-[#8C948F] group-hover:text-[#8FE388] transition-colors">
              0{index + 1}
            </span>
            <Icon className="w-4 h-4 text-[#8C948F] group-hover:text-[#8FE388] transition-colors" />
          </div>

          <h3 className="text-xl font-light text-[#F4F5F2] tracking-tight mb-2 font-display">
            {item.title}
          </h3>

          <div className="font-mono text-xs text-[#8FE388] mb-4">
            {item.tagline}
          </div>

          <p className="text-xs md:text-sm text-[#8C948F] leading-relaxed">
            {item.description}
          </p>
        </div>

        <div className="pt-6 mt-6 border-t border-[#242925]/60 font-mono text-[10px] text-[#8C948F] uppercase tracking-widest">
          PERSONAL DISCIPLINE
        </div>
      </motion.div>
    </div>
  );
}

export default function BeyondCode() {
  const { beyondCode } = PORTFOLIO_DATA;
  const offsets: [number, number][] = [
    [25, -10],
    [45, -20],
    [20, -5],
    [40, -15],
  ];

  return (
    <section
      id="beyond-code"
      className="py-24 md:py-36 px-6 md:px-12 max-w-7xl mx-auto w-full editorial-border-t"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-[#8FE388] mb-2">
            <Compass className="w-3.5 h-3.5" />
            <span>08 // DIMENSIONS & PERSPECTIVES</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-[#F4F5F2] font-display">
            BEYOND CODE
          </h2>
        </div>
        <p className="max-w-md text-sm md:text-base text-[#8C948F] leading-relaxed">
          Software is how I build solutions, but curiosity doesn&apos;t turn off at the keyboard.
          A few pursuits that shape my patience, endurance, and perspective.
        </p>
      </div>

      {/* Grid of 4 Personal Pursuits with differential parallax offsets */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {beyondCode.map((item, idx) => (
          <ParallaxCard
            key={item.title}
            item={item}
            index={idx}
            offsetY={offsets[idx] || [20, -10]}
          />
        ))}
      </div>
    </section>
  );
}
