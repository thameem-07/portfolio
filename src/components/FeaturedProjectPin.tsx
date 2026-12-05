"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Zap, Shield, Navigation, BatteryCharging, Cpu, CheckCircle } from "lucide-react";

export default function FeaturedProjectPin() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Stage 1: Header & Title (0.0 -> 0.3)
  const titleOpacity = useTransform(scrollYProgress, [0, 0.15, 0.88, 1], [0, 1, 1, 0.2]);
  const titleY = useTransform(scrollYProgress, [0, 0.15], [40, 0]);

  // Stage 2: Visual Card Scale & Parallax (0.15 -> 0.5)
  const cardScale = useTransform(scrollYProgress, [0.1, 0.35], [0.92, 1]);
  const cardOpacity = useTransform(scrollYProgress, [0.08, 0.25, 0.88, 1], [0, 1, 1, 0.3]);
  const cardInternalY = useTransform(scrollYProgress, [0.2, 0.8], [-20, 20]);

  // Stage 3: Features Sequential Reveal (0.35 -> 0.8)
  const feat1Opacity = useTransform(scrollYProgress, [0.32, 0.42], [0, 1]);
  const feat1X = useTransform(scrollYProgress, [0.32, 0.42], [-20, 0]);

  const feat2Opacity = useTransform(scrollYProgress, [0.42, 0.52], [0, 1]);
  const feat2X = useTransform(scrollYProgress, [0.42, 0.52], [-20, 0]);

  const feat3Opacity = useTransform(scrollYProgress, [0.52, 0.62], [0, 1]);
  const feat3X = useTransform(scrollYProgress, [0.52, 0.62], [-20, 0]);

  const feat4Opacity = useTransform(scrollYProgress, [0.62, 0.72], [0, 1]);
  const feat4X = useTransform(scrollYProgress, [0.62, 0.72], [-20, 0]);

  // Stage 4: Tech Stack & Action Links (0.65 -> 0.95)
  const stackOpacity = useTransform(scrollYProgress, [0.68, 0.82], [0, 1]);
  const stackY = useTransform(scrollYProgress, [0.68, 0.82], [25, 0]);

  // Progress line
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div
      id="featured-voltwise"
      ref={containerRef}
      className="relative w-full h-[280vh] md:h-[320vh] bg-[#0B0D0C] border-t border-[#242925]"
    >
      {/* Sticky Presentation Viewport */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between px-6 md:px-12 py-10 md:py-14 max-w-7xl mx-auto overflow-hidden">
        {/* Pinned Top Bar */}
        <div className="flex items-center justify-between border-b border-[#242925] pb-3 font-mono text-xs text-[#8C948F]">
          <div className="flex items-center gap-2 text-[#8FE388]">
            <Zap className="w-3.5 h-3.5" />
            <span className="tracking-widest uppercase">FEATURED SYSTEM ARCHITECTURE</span>
          </div>
          <span className="font-mono text-[11px] text-[#8C948F]">
            PINNED CASE STUDY // VOLTWISE AI
          </span>
        </div>

        {/* Central Grid Content */}
        <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Project Narrative & Sequential Features */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div style={{ opacity: titleOpacity, y: titleY }} className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] px-2 py-0.5 border border-[#8FE388]/40 bg-[#243528]/80 text-[#8FE388]">
                  SYSTEMS & TELEMETRY
                </span>
                <span className="font-mono text-xs text-[#8C948F]">2025</span>
              </div>

              <h3 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-[#F4F5F2] font-display">
                VoltWise AI
              </h3>

              <p className="text-sm md:text-base text-[#8C948F] leading-relaxed max-w-lg">
                Intelligent EV charging decisions powered by vehicle battery telemetry,
                real-time queue predictions, and multi-stop route optimization.
              </p>
            </motion.div>

            {/* Sequential Feature Bullets driven by scroll */}
            <div className="space-y-3 pt-2">
              <motion.div
                style={{ opacity: feat1Opacity, x: feat1X }}
                className="flex items-start gap-3 p-3 border border-[#242925] bg-[#0E110F]/70 text-xs font-mono"
              >
                <Navigation className="w-4 h-4 text-[#8FE388] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[#F4F5F2] font-medium block">
                    Zero Google Maps Billing
                  </span>
                  <span className="text-[#8C948F]">
                    Powered entirely by MapLibre GL JS, Nominatim geocoding proxy, and custom OSRM routing.
                  </span>
                </div>
              </motion.div>

              <motion.div
                style={{ opacity: feat2Opacity, x: feat2X }}
                className="flex items-start gap-3 p-3 border border-[#242925] bg-[#0E110F]/70 text-xs font-mono"
              >
                <BatteryCharging className="w-4 h-4 text-[#8FE388] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[#F4F5F2] font-medium block">
                    Non-Linear Charging Physics
                  </span>
                  <span className="text-[#8C948F]">
                    Calculates battery consumption curves and degradation models rather than naive linear estimates.
                  </span>
                </div>
              </motion.div>

              <motion.div
                style={{ opacity: feat3Opacity, x: feat3X }}
                className="flex items-start gap-3 p-3 border border-[#242925] bg-[#0E110F]/70 text-xs font-mono"
              >
                <Cpu className="w-4 h-4 text-[#8FE388] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[#F4F5F2] font-medium block">
                    Queue & Congestion Modeler
                  </span>
                  <span className="text-[#8C948F]">
                    Eliminates the nearest-station queue paradox by routing drivers to optimal high-power hubs.
                  </span>
                </div>
              </motion.div>

              <motion.div
                style={{ opacity: feat4Opacity, x: feat4X }}
                className="flex items-start gap-3 p-3 border border-[#242925] bg-[#0E110F]/70 text-xs font-mono"
              >
                <Shield className="w-4 h-4 text-[#8FE388] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[#F4F5F2] font-medium block">
                    Multi-Protocol Ingestion
                  </span>
                  <span className="text-[#8C948F]">
                    Unified data normalization for OCPI, OCM, and OpenStreetMap data layers.
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Stage 4: Tech Stack and Link */}
            <motion.div style={{ opacity: stackOpacity, y: stackY }} className="pt-2 space-y-4">
              <div className="flex flex-wrap gap-2">
                {["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "MapLibre GL", "OSRM"].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs px-2.5 py-1 border border-[#242925] text-[#8C948F] bg-[#0B0D0C]"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>

              <div className="pt-1">
                <a
                  href="https://github.com/VoltWise-AI/voltwise-AI"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs text-[#0B0D0C] bg-[#8FE388] px-4 py-2 font-semibold hover:bg-[#8FE388]/90 transition-colors"
                >
                  <span>EXPLORE SYSTEM REPOSITORY</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Visual Telemetry Card with Parallax Depth */}
          <motion.div
            style={{ scale: cardScale, opacity: cardOpacity }}
            className="lg:col-span-6 relative border border-[#242925] bg-[#0E110F] p-6 md:p-8 overflow-hidden shadow-2xl"
          >
            {/* Top terminal chrome */}
            <div className="flex items-center justify-between border-b border-[#242925] pb-3 mb-6 font-mono text-[11px] text-[#8C948F]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#8FE388]/80 inline-block" />
                <span>telemetry_engine.ts</span>
              </div>
              <span className="text-[#8FE388]">CONNECTED · LIVE</span>
            </div>

            {/* Parallax moving internal telemetry snapshot */}
            <motion.div style={{ y: cardInternalY }} className="space-y-4 font-mono text-xs">
              <div className="p-3 bg-[#0B0D0C] border border-[#242925]">
                <span className="text-[#8FE388] block text-[10px]">VEHICLE STATE OF CHARGE</span>
                <div className="flex items-baseline justify-between mt-1">
                  <span className="text-2xl text-[#F4F5F2] font-display font-light">34%</span>
                  <span className="text-[11px] text-[#8C948F]">Target: 80% (+46 kW needed)</span>
                </div>
                <div className="w-full h-1 bg-[#242925] mt-2 overflow-hidden">
                  <div className="w-[34%] h-full bg-[#8FE388]" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-[#0B0D0C] border border-[#242925]">
                  <span className="text-[10px] text-[#8C948F] block">OPTIMAL HUB</span>
                  <span className="text-sm text-[#F4F5F2] font-semibold mt-1 block">
                    Electrify Station #4
                  </span>
                  <span className="text-[10px] text-[#8FE388]">3.2 km · 0 min wait</span>
                </div>
                <div className="p-3 bg-[#0B0D0C] border border-[#242925]">
                  <span className="text-[10px] text-[#8C948F] block">NEAREST (CONGESTED)</span>
                  <span className="text-sm text-[#F4F5F2] font-semibold mt-1 block">
                    City Center Hub
                  </span>
                  <span className="text-[10px] text-red-400">0.8 km · 45 min wait</span>
                </div>
              </div>

              <div className="p-3 bg-[#0B0D0C] border border-[#242925] text-[#8C948F] text-[11px]">
                <div className="flex items-center gap-1.5 text-[#8FE388] mb-1">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>DECISION REASONING ENGINE</span>
                </div>
                Rerouting saved 38 minutes overall travel time by factoring non-linear charging
                curves and queue lengths.
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Pinned Progress Line */}
        <div className="space-y-2">
          <div className="flex justify-between font-mono text-[10px] text-[#8C948F]">
            <span>PINNED CASE STUDY</span>
            <span>SCROLL TO ADVANCE</span>
          </div>
          <div className="w-full h-[2px] bg-[#242925] overflow-hidden">
            <motion.div style={{ width: progressWidth }} className="h-full bg-[#8FE388]" />
          </div>
        </div>
      </div>
    </div>
  );
}
