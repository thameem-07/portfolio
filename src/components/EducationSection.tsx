"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { GraduationCap } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export default function EducationSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { education } = PORTFOLIO_DATA;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "center center"],
  });

  const timelineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="education"
      ref={containerRef}
      className="py-20 md:py-28 px-6 md:px-12 max-w-7xl mx-auto w-full editorial-border-t"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Label */}
        <div className="lg:col-span-4">
          <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-[#8FE388] mb-2">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>06 // ACADEMIC FOUNDATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#F4F5F2] font-display">
            EDUCATION
          </h2>
        </div>

        {/* Minimal Timeline Reveal */}
        <div className="lg:col-span-8 lg:pl-8 relative">
          {/* Vertical Timeline Progression Line */}
          <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#242925] -z-0">
            <motion.div
              style={{ height: timelineHeight }}
              className="w-full bg-[#8FE388] origin-top"
            />
          </div>

          <div className="pl-6 md:pl-8 space-y-4">
            {/* Step 1: Year appears first */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="font-mono text-xs text-[#8FE388] px-2.5 py-0.5 border border-[#8FE388]/30 bg-[#243528]/50 inline-block"
            >
              {education.period}
            </motion.div>

            {/* Step 2: Title appears second */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.25 }}
            >
              <h3 className="text-2xl sm:text-3xl font-light text-[#F4F5F2] font-display">
                {education.degree}
              </h3>
              <div className="font-mono text-xs text-[#8C948F] mt-1">
                {education.institution}
              </div>
            </motion.div>

            {/* Step 3: Description appears third */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-sm text-[#8C948F] leading-relaxed max-w-2xl pt-2"
            >
              {education.description}
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
