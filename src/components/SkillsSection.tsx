"use client";

import { motion } from "motion/react";
import { TerminalSquare } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export default function SkillsSection() {
  const { skills } = PORTFOLIO_DATA;

  return (
    <section
      id="skills"
      className="py-24 md:py-36 px-6 md:px-12 max-w-7xl mx-auto w-full editorial-border-t"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-[#8FE388] mb-2">
            <TerminalSquare className="w-3.5 h-3.5" />
            <span>05 // TECHNICAL REPERTOIRE</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-[#F4F5F2] font-display">
            SKILLS & TOOLING
          </h2>
        </div>
        <p className="max-w-md text-sm md:text-base text-[#8C948F] leading-relaxed">
          No generic badge walls or inflated proficiency bars. A transparent audit of
          the tools, languages, and systems actively applied across my projects.
        </p>
      </div>

      {/* Editorial Categories Grid with Staggered Scroll Reveals & Expanding Lines */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {skills.map((category, idx) => (
          <motion.div
            key={category.category}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="pt-6 group relative"
          >
            {/* Expanding thin accent line at top of category block */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: "easeOut" }}
              className="absolute top-0 left-0 right-0 h-[1.5px] bg-[#8FE388]/60 origin-left"
            />

            <div className="flex items-baseline justify-between mb-2 pt-2">
              <h3 className="text-xl md:text-2xl font-light tracking-tight text-[#F4F5F2] font-display">
                {category.category}
              </h3>
              <span className="font-mono text-xs text-[#8C948F]/60 group-hover:text-[#8FE388] transition-colors">
                0{idx + 1}
              </span>
            </div>

            <p className="text-xs text-[#8C948F] mb-6 font-mono leading-relaxed">
              {category.summary}
            </p>

            {/* Skills list items */}
            <div className="divide-y divide-[#242925]">
              {category.skills.map((item) => (
                <div
                  key={item.name}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 group/item hover:bg-[#0E110F] px-2 -mx-2 transition-colors"
                >
                  <span className="font-mono text-sm text-[#F4F5F2] font-medium group-hover/item:text-[#8FE388] transition-colors">
                    {item.name}
                  </span>
                  {item.note && (
                    <span className="text-xs text-[#8C948F] font-normal leading-normal">
                      {item.note}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
