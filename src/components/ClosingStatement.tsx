"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Copy, Check, Mail, ArrowUp } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LinkedinIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export default function ClosingStatement() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { closing } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  // Scale and position settle as user approaches
  const textScale = useTransform(scrollYProgress, [0.1, 1], [0.88, 1]);
  const textOpacity = useTransform(scrollYProgress, [0.1, 0.8], [0.2, 1]);
  const textY = useTransform(scrollYProgress, [0.1, 1], [50, 0]);
  const accentLineWidth = useTransform(scrollYProgress, [0.4, 0.95], ["0%", "100%"]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(closing.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section
      id="contact"
      ref={containerRef}
      className="py-28 md:py-44 px-6 md:px-12 max-w-7xl mx-auto w-full editorial-border-t"
    >
      <div className="space-y-16">
        {/* Section Label */}
        <div className="font-mono text-xs tracking-wider text-[#8FE388]">
          09 // CONCLUSION & DIALOGUE
        </div>

        {/* Large Statement Typography with Scroll-Driven Scale Reveal */}
        <motion.div
          style={{ scale: textScale, opacity: textOpacity, y: textY }}
          className="space-y-4 max-w-5xl origin-left"
        >
          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-tight text-[#F4F5F2] font-display leading-[1.05]">
            I&apos;M STILL FIGURING THINGS OUT.
            <br />
            <span className="text-[#8C948F]">THAT&apos;S KIND OF THE POINT.</span>
          </h2>
        </motion.div>

        {/* Dynamic Expanding Green Accent Line */}
        <div className="relative w-full h-[2px] bg-[#242925] overflow-hidden">
          <motion.div
            style={{ width: accentLineWidth }}
            className="h-full bg-[#8FE388]"
          />
        </div>

        {/* Invitation to build */}
        <div className="pt-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7 space-y-4">
            <span className="font-mono text-xs text-[#8FE388] tracking-widest uppercase">
              NEXT PHASE
            </span>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-[#F4F5F2] font-display">
              LET&apos;S BUILD SOMETHING.
            </h3>
            <p className="text-sm md:text-base text-[#8C948F] leading-relaxed max-w-xl">
              Whether you want to discuss system architectures, challenge an approach,
              collaborate on a student initiative, or simply exchange ideas on code.
            </p>
          </div>

          {/* Direct Working Links */}
          <div className="lg:col-span-5 space-y-4">
            {/* Email quick action card with copy interaction */}
            <div className="p-4 bg-[#0E110F] border border-[#242925] flex items-center justify-between gap-4">
              <div className="min-w-0">
                <span className="font-mono text-[10px] text-[#8C948F] block uppercase tracking-wider">
                  DIRECT EMAIL
                </span>
                <a
                  href={`mailto:${closing.email}`}
                  className="font-mono text-xs sm:text-sm text-[#F4F5F2] hover:text-[#8FE388] transition-colors truncate block"
                >
                  {closing.email}
                </a>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="shrink-0 p-2 border border-[#242925] hover:border-[#8FE388] text-[#8C948F] hover:text-[#8FE388] transition-colors"
                title="Copy email to clipboard"
                aria-label="Copy email address"
              >
                {copied ? <Check className="w-4 h-4 text-[#8FE388]" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Links list */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href={closing.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border border-[#242925] hover:border-[#8FE388]/60 bg-[#0B0D0C] flex items-center justify-between text-xs font-mono text-[#F4F5F2] hover:text-[#8FE388] transition-colors group"
              >
                <span className="flex items-center gap-2">
                  <GithubIcon className="w-3.5 h-3.5 text-[#8C948F] group-hover:text-[#8FE388]" />
                  GITHUB
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={closing.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border border-[#242925] hover:border-[#8FE388]/60 bg-[#0B0D0C] flex items-center justify-between text-xs font-mono text-[#F4F5F2] hover:text-[#8FE388] transition-colors group"
              >
                <span className="flex items-center gap-2">
                  <LinkedinIcon className="w-3.5 h-3.5 text-[#8C948F] group-hover:text-[#8FE388]" />
                  LINKEDIN
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={`mailto:${closing.email}`}
                className="p-3 border border-[#242925] hover:border-[#8FE388]/60 bg-[#0B0D0C] flex items-center justify-between text-xs font-mono text-[#F4F5F2] hover:text-[#8FE388] transition-colors group"
              >
                <span className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#8C948F] group-hover:text-[#8FE388]" />
                  SEND EMAIL
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#hero"
                className="p-3 border border-[#242925] hover:border-[#8FE388]/60 bg-[#0B0D0C] flex items-center justify-between text-xs font-mono text-[#F4F5F2] hover:text-[#8FE388] transition-colors group"
              >
                <span className="flex items-center gap-2">
                  <ArrowUp className="w-3.5 h-3.5 text-[#8C948F] group-hover:text-[#8FE388]" />
                  BACK TO TOP
                </span>
                <span className="text-[#8FE388] text-xs">↑</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
