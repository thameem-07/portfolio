"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, FolderGit2, CheckCircle2 } from "lucide-react";
import { PORTFOLIO_DATA, ProjectItem } from "@/data/portfolioData";

export default function WorkTimeline() {
  const { projects } = PORTFOLIO_DATA;
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);

  return (
    <section
      id="work"
      className="py-24 md:py-36 px-6 md:px-12 max-w-7xl mx-auto w-full editorial-border-t"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-[#8FE388] mb-2">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>07 // PROJECT ARCHIVE & CHRONOLOGY</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-[#F4F5F2] font-display">
            SELECTED WORK
          </h2>
        </div>
        <p className="max-w-md text-sm md:text-base text-[#8C948F] leading-relaxed">
          An editorial timeline of active software initiatives. Each entry represents real code
          written, tested, and maintained on GitHub.
        </p>
      </div>

      {/* Editorial Timeline List */}
      <div className="border-t border-[#242925]">
        {projects.map((project, idx) => {
          const isHovered = hoveredProjectId === project.id;

          return (
            <div
              key={project.id}
              onMouseEnter={() => setHoveredProjectId(project.id)}
              onMouseLeave={() => setHoveredProjectId(null)}
              className="group relative border-b border-[#242925] py-10 md:py-14 transition-colors"
            >
              {/* Subtle accent highlight line on left */}
              <div
                className={`absolute left-0 top-0 bottom-0 w-[2px] bg-[#8FE388] transition-all duration-300 ${
                  isHovered ? "opacity-100 scale-y-100" : "opacity-0 scale-y-0"
                }`}
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline pl-4 md:pl-8">
                {/* Year & Index */}
                <div className="lg:col-span-2 flex lg:flex-col justify-between items-baseline font-mono text-xs text-[#8C948F]">
                  <span className="text-[#8FE388] font-bold">0{idx + 1} /</span>
                  <span>{project.year}</span>
                </div>

                {/* Project Name & One-line description */}
                <div className="lg:col-span-6 space-y-2">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-[#F4F5F2] group-hover:text-[#8FE388] transition-colors font-display"
                  >
                    <span>{project.name}</span>
                    <ArrowUpRight className="w-5 h-5 md:w-7 md:h-7 opacity-0 group-hover:opacity-100 transition-all duration-200 -translate-x-2 group-hover:translate-x-0" />
                  </a>

                  <p className="text-sm md:text-base text-[#8C948F] font-light leading-relaxed max-w-xl">
                    {project.tagline}
                  </p>

                  {/* Metadata reveal on hover/touch */}
                  <div
                    className={`transition-all duration-300 overflow-hidden ${
                      isHovered ? "max-h-24 opacity-100 pt-3" : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="font-mono text-xs text-[#8FE388] flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{project.editorialHighlight}</span>
                    </p>
                  </div>
                </div>

                {/* Technologies */}
                <div className="lg:col-span-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2 py-0.5 border border-[#242925] text-[#8C948F] bg-[#0E110F]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Link */}
                <div className="lg:col-span-1 lg:text-right">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-[#8FE388] hover:underline underline-offset-4 inline-flex items-center gap-1"
                  >
                    <span>VIEW</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
