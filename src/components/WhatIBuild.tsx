"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Layers, Cpu, Beaker, CheckCircle2 } from "lucide-react";
import { PORTFOLIO_DATA, ProjectItem } from "@/data/portfolioData";

interface ProjectScrollRowProps {
  project: ProjectItem;
  index: number;
}

function ProjectScrollRow({ project, index }: ProjectScrollRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });

  // Layered parallax transformations
  const textY = useTransform(scrollYProgress, [0, 0.4, 0.9], [40, 0, -20]);
  const textOpacity = useTransform(scrollYProgress, [0.1, 0.35, 0.85, 1], [0.3, 1, 1, 0.4]);
  const visualScale = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0.95, 1, 0.96]);

  // Subtle internal parallax movement (moves slower than container, within bounds)
  const internalParallaxY = useTransform(scrollYProgress, [0, 1], [-25, 25]);

  return (
    <div
      ref={rowRef}
      className="py-16 md:py-24 border-b border-[#242925] last:border-b-0"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Editorial Information & Metadata */}
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[#8FE388] font-bold">
              0{index + 1} //
            </span>
            <span className="font-mono text-xs px-2.5 py-0.5 bg-[#243528]/80 text-[#8FE388] border border-[#8FE388]/30">
              {project.category}
            </span>
            <span className="font-mono text-xs text-[#8C948F]">{project.year}</span>
          </div>

          <h3 className="text-3xl sm:text-4xl md:text-5xl font-light text-[#F4F5F2] font-display tracking-tight">
            {project.name}
          </h3>

          <p className="text-base text-[#F4F5F2]/90 font-medium leading-snug">
            {project.tagline}
          </p>

          <p className="text-sm md:text-base text-[#8C948F] leading-relaxed">
            {project.description}
          </p>

          {/* Architectural Note */}
          <div className="p-4 bg-[#0E110F] border-l-2 border-[#8FE388] text-xs font-mono text-[#8C948F]">
            <span className="text-[#8FE388] block mb-1 uppercase tracking-wider">
              CORE MECHANIC
            </span>
            {project.editorialHighlight}
          </div>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-2 pt-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="font-mono text-xs px-2.5 py-1 text-[#8C948F] border border-[#242925] bg-[#0B0D0C]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="pt-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs text-[#8FE388] hover:underline underline-offset-4 group"
            >
              <span>VIEW SOURCE ARCHIVE</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Visual Telemetry Card with Internal Parallax */}
        <motion.div
          style={{ scale: visualScale }}
          className="lg:col-span-6 relative border border-[#242925] bg-[#0E110F] p-6 md:p-8 overflow-hidden group shadow-lg"
        >
          {/* Subtle top bar */}
          <div className="flex items-center justify-between border-b border-[#242925] pb-3 mb-6 font-mono text-[11px] text-[#8C948F]">
            <span className="text-[#8FE388]">SYSTEM TELEMETRY // 0{index + 1}</span>
            <span>{project.category}</span>
          </div>

          {/* Parallax internal content */}
          <motion.div style={{ y: internalParallaxY }} className="space-y-4 font-mono text-xs">
            <div className="p-4 bg-[#0B0D0C] border border-[#242925] space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-[#8FE388]">{project.name}</span>
                <span className="text-[#8C948F]">{project.year}</span>
              </div>
              <p className="text-[#F4F5F2] font-sans text-sm font-light">
                {project.tagline}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-[#0B0D0C] border border-[#242925]">
                <span className="text-[10px] text-[#8C948F] block">STATUS</span>
                <span className="text-xs text-[#8FE388] mt-1 block">ACTIVE ON GITHUB</span>
              </div>
              <div className="p-3 bg-[#0B0D0C] border border-[#242925]">
                <span className="text-[10px] text-[#8C948F] block">VERIFICATION</span>
                <span className="text-xs text-[#F4F5F2] mt-1 block">OPEN REPOSITORY</span>
              </div>
            </div>

            <div className="p-3 bg-[#0B0D0C] border border-[#242925] text-[#8C948F] text-[11px] flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#8FE388] shrink-0" />
              <span>Real codebase written, tested, and maintained.</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default function WhatIBuild() {
  const { categories, projects } = PORTFOLIO_DATA;

  const categoryIcons: Record<string, typeof Layers> = {
    PRODUCTS: Layers,
    SYSTEMS: Cpu,
    EXPERIMENTS: Beaker,
  };

  return (
    <section
      id="what-i-build"
      className="py-24 md:py-36 px-6 md:px-12 max-w-7xl mx-auto w-full editorial-border-t"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div>
          <div className="font-mono text-xs tracking-wider text-[#8FE388] mb-2">
            02 // TAXONOMY OF WORK
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-[#F4F5F2] font-display">
            WHAT I BUILD
          </h2>
        </div>
        <p className="max-w-md text-sm md:text-base text-[#8C948F] leading-relaxed">
          Categorized by systemic intent: solving immediate human problems,
          architecting resilient data pipelines, and exploring unchartered mechanics.
        </p>
      </div>

      {/* The Three Pillars / Categories */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
        {categories.map((cat, idx) => {
          const Icon = categoryIcons[cat.title] || Layers;
          return (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 md:p-8 bg-[#0B0D0C] border border-[#242925] hover:border-[#8FE388]/50 transition-colors group relative"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-mono text-xs text-[#8C948F] group-hover:text-[#8FE388] transition-colors">
                  {cat.count}
                </span>
                <Icon className="w-4 h-4 text-[#8C948F] group-hover:text-[#8FE388] transition-colors" />
              </div>

              <h3 className="text-2xl font-light text-[#F4F5F2] tracking-tight mb-3 font-display">
                {cat.title}
              </h3>
              <p className="text-sm text-[#8C948F] leading-relaxed">
                {cat.description}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Layered Scroll-Driven Projects Progression */}
      <div className="space-y-4">
        <div className="font-mono text-xs tracking-wider text-[#8C948F] uppercase border-b border-[#242925] pb-3">
          CHRONOLOGICAL INITIATIVES // SCROLL-DRIVEN
        </div>

        <div>
          {projects.map((project, idx) => (
            <ProjectScrollRow key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
