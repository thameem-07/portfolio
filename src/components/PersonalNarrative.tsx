"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { Compass, Sparkles } from "lucide-react";

interface RevealPhraseProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

function RevealPhrase({ children, delay = 0, className = "" }: RevealPhraseProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px -10% 0px" });

  return (
    <span ref={ref} className="inline-block overflow-hidden align-top">
      <motion.span
        initial={{ y: "110%", opacity: 0 }}
        animate={isInView ? { y: "0%", opacity: 1 } : { y: "110%", opacity: 0 }}
        transition={{
          duration: 0.7,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={`inline-block ${className}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function PersonalNarrative() {
  const { narrative } = PORTFOLIO_DATA.identity;

  return (
    <section
      id="about"
      className="py-24 md:py-36 px-6 md:px-12 max-w-7xl mx-auto w-full editorial-border-t"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Section Label & Editorial Meta */}
        <div className="lg:col-span-4 space-y-6">
          <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-[#8FE388]">
            <Compass className="w-3.5 h-3.5" />
            <span>01 // NARRATIVE & ORIGIN</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-light tracking-tight text-[#F4F5F2] font-display">
            A developer who learns by constructing.
          </h2>

          <div className="pt-6 space-y-4 editorial-border-t">
            {narrative.annotations.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.5, delay: 0.1 * i }}
                className="font-mono text-xs border-l border-[#242925] pl-3"
              >
                <span className="text-[#8FE388] block text-[10px] tracking-widest uppercase">
                  {item.label}
                </span>
                <span className="text-[#8C948F] mt-0.5 block leading-relaxed">
                  {item.value}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Narrative Prose Column with Line/Phrase Reveals */}
        <div className="lg:col-span-8 lg:pl-8">
          <div className="space-y-8 max-w-2xl">
            {/* Lead Headline Sentence with Staggered Phrase Masks */}
            <div className="text-xl sm:text-2xl md:text-3xl font-light text-[#F4F5F2] leading-snug tracking-tight">
              <RevealPhrase delay={0.05}>I&apos;m an Information Technology student&nbsp;</RevealPhrase>
              <RevealPhrase delay={0.15} className="text-[#8FE388]">
                who learns by building.
              </RevealPhrase>
            </div>

            {/* Paragraph 1 */}
            <div className="text-base md:text-lg text-[#8C948F] leading-relaxed space-y-2">
              <p>
                <RevealPhrase delay={0.1}>
                  I started with more curiosity than experience&nbsp;
                </RevealPhrase>
                <RevealPhrase delay={0.2}>
                  — tinkering with code, interfaces, automation,&nbsp;
                </RevealPhrase>
                <RevealPhrase delay={0.3}>
                  and small projects simply to understand how things work under the surface.
                </RevealPhrase>
              </p>
            </div>

            {/* Editorial Blockquote Callout */}
            <motion.blockquote
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6 }}
              className="pl-6 border-l-2 border-[#8FE388] my-8 py-2 text-[#F4F5F2] text-lg md:text-xl font-light italic bg-[#0E110F]/40"
            >
              &ldquo;That curiosity became a habit: identify a problem, build something around
              it, test it, break it, and improve it.&rdquo;
            </motion.blockquote>

            {/* Paragraph 2 */}
            <div className="text-base md:text-lg text-[#8C948F] leading-relaxed space-y-2">
              <p>
                <RevealPhrase delay={0.15}>
                  That curiosity quickly evolved into a discipline:&nbsp;
                </RevealPhrase>
                <RevealPhrase delay={0.25}>
                  identify an acute friction point, build an experimental system around it,&nbsp;
                </RevealPhrase>
                <RevealPhrase delay={0.35}>
                  test its limits until it breaks, and rebuild it into something genuinely useful.
                </RevealPhrase>
              </p>

              <p className="pt-4">
                <RevealPhrase delay={0.2}>
                  Today I focus on software development,&nbsp;
                </RevealPhrase>
                <RevealPhrase delay={0.3}>
                  interactive web systems, and platforms that solve practical, tangible problems.
                </RevealPhrase>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
