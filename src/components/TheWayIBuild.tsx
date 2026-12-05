"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { GitBranch, HelpCircle, Flame, Wrench, Sparkles } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export default function TheWayIBuild() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { howIBuild } = PORTFOLIO_DATA;

  const stepIcons = [HelpCircle, Flame, Wrench, Sparkles];

  // Scroll tracking across the section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  // Dynamic connecting line growth (0 -> 100%)
  const horizontalLineWidth = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);
  const verticalLineHeight = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);

  return (
    <section
      id="how-i-build"
      ref={containerRef}
      className="py-24 md:py-36 px-6 md:px-12 max-w-7xl mx-auto w-full editorial-border-t"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-[#8FE388] mb-2">
            <GitBranch className="w-3.5 h-3.5" />
            <span>03 // PROCESS & MENTAL MODEL</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-[#F4F5F2] font-display">
            THE WAY I BUILD
          </h2>
        </div>
        <p className="max-w-md text-sm md:text-base text-[#8C948F] leading-relaxed">
          The natural cycle of turning raw curiosity into resilient, stress-tested software.
          The connecting thread grows as you scroll through the stages.
        </p>
      </div>

      {/* Connected Sequential Flow */}
      <div className="relative">
        {/* Desktop horizontal connecting line */}
        <div className="hidden lg:block absolute top-[52px] left-8 right-8 h-[2px] bg-[#242925] -z-0">
          <motion.div
            style={{ width: horizontalLineWidth }}
            className="h-full bg-[#8FE388] origin-left"
          />
        </div>

        {/* Mobile vertical connecting line */}
        <div className="lg:hidden absolute top-8 bottom-8 left-[39px] w-[2px] bg-[#242925] -z-0">
          <motion.div
            style={{ height: verticalLineHeight }}
            className="w-full bg-[#8FE388] origin-top"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          {howIBuild.map((step, idx) => {
            const Icon = stepIcons[idx] || HelpCircle;

            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.6, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col justify-between p-6 md:p-8 bg-[#0B0D0C] border border-[#242925] hover:border-[#8FE388]/60 transition-all duration-300 relative shadow-md"
              >
                <div>
                  {/* Step indicator header */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="w-10 h-10 rounded-full border border-[#242925] group-hover:border-[#8FE388] bg-[#0E110F] text-[#8FE388] font-mono text-xs font-bold flex items-center justify-center transition-colors">
                      {step.step}
                    </span>
                    <Icon className="w-4 h-4 text-[#8C948F] group-hover:text-[#8FE388] transition-colors" />
                  </div>

                  <h3 className="text-2xl font-light text-[#F4F5F2] tracking-tight mb-1 font-display">
                    {step.title}
                  </h3>

                  <div className="font-mono text-xs text-[#8FE388] mb-4 tracking-wide">
                    {step.tagline}
                  </div>

                  <p className="text-xs md:text-sm text-[#8C948F] leading-relaxed mb-6">
                    {step.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#242925] font-mono text-[11px] text-[#8C948F]/80 italic">
                  &ldquo;{step.reflection}&rdquo;
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
