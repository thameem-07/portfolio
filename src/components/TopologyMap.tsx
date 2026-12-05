"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Network, Info } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export default function TopologyMap() {
  const { topology } = PORTFOLIO_DATA;
  const [selectedNode, setSelectedNode] = useState<string>("PRODUCT BUILDING");
  const [selectedInfo, setSelectedInfo] = useState<string>(
    topology.center.description
  );

  const handleSelectNode = (name: string, description: string) => {
    setSelectedNode(name);
    setSelectedInfo(description);
  };

  return (
    <section
      id="exploring"
      className="py-24 md:py-36 px-6 md:px-12 max-w-7xl mx-auto w-full editorial-border-t"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-[#8FE388] mb-2">
            <Network className="w-3.5 h-3.5" />
            <span>04 // SYSTEM TOPOLOGY</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-[#F4F5F2] font-display">
            AREAS I KEEP EXPLORING
          </h2>
        </div>
        <p className="max-w-md text-sm md:text-base text-[#8C948F] leading-relaxed">
          Knowledge is not an isolated checklist; it is an interconnected graph.
          Watch the topology construct itself as you arrive.
        </p>
      </div>

      {/* Main Interactive Map Container */}
      <div className="border border-[#242925] bg-[#0E110F]/70 p-6 md:p-12 relative overflow-hidden">
        {/* Subtle background radar circles */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
          <div className="w-[320px] h-[320px] md:w-[500px] md:h-[500px] rounded-full border border-[#8FE388]/30" />
          <div className="absolute w-[480px] h-[480px] md:w-[700px] md:h-[700px] rounded-full border border-[#242925]" />
        </div>

        {/* Desktop Interactive SVG Constellation with Construction Animation */}
        <div className="hidden md:block relative w-full h-[540px] select-none">
          <svg className="w-full h-full" viewBox="0 0 1000 540" fill="none">
            {/* Core Lines: Central (500, 270) -> Core Nodes */}
            {[
              { x2: 250, y2: 150 }, // SOFTWARE
              { x2: 750, y2: 150 }, // WEB
              { x2: 800, y2: 360 }, // AI
              { x2: 500, y2: 90 },  // AUTOMATION
              { x2: 200, y2: 380 }, // SYSTEMS
              { x2: 500, y2: 450 }, // SECURITY
            ].map((target, idx) => (
              <motion.line
                key={idx}
                x1="500"
                y1="270"
                x2={target.x2}
                y2={target.y2}
                stroke="#8FE388"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.6 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 + idx * 0.08, ease: "easeOut" }}
              />
            ))}

            {/* Peripheral connection lines */}
            {[
              { x1: 750, y1: 150, x2: 900, y2: 90 },
              { x1: 750, y1: 150, x2: 920, y2: 210 },
              { x1: 800, y1: 360, x2: 920, y2: 440 },
              { x1: 250, y1: 150, x2: 100, y2: 80 },
              { x1: 200, y1: 380, x2: 80, y2: 460 },
            ].map((line, idx) => (
              <motion.line
                key={`p-${idx}`}
                x1={line.x1}
                y1={line.y1}
                x2={line.x2}
                y2={line.y2}
                stroke="#242925"
                strokeWidth="1"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.8 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.7 + idx * 0.08 }}
              />
            ))}
          </svg>

          {/* Center Anchor: PRODUCT BUILDING (Appears First) */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => handleSelectNode(topology.center.name, topology.center.description)}
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer p-4 rounded-md transition-all ${
              selectedNode === topology.center.name
                ? "bg-[#243528] border-2 border-[#8FE388] shadow-lg shadow-[#8FE388]/15"
                : "bg-[#0B0D0C] border border-[#8FE388]/60 hover:border-[#8FE388]"
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8FE388] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#8FE388]"></span>
              </span>
              <span className="font-display font-semibold tracking-wider text-sm text-[#F4F5F2]">
                {topology.center.name}
              </span>
            </div>
            <span className="font-mono text-[10px] text-[#8FE388] block text-center mt-1">
              CENTRAL ANCHOR
            </span>
          </motion.div>

          {/* Connected Core Nodes (Appear Second) */}
          {/* SOFTWARE */}
          <motion.button
            type="button"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            onClick={() => handleSelectNode("SOFTWARE", "Data structures, algorithms, modularity, and clean architectural patterns.")}
            className={`absolute top-[130px] left-[200px] z-20 px-3 py-1.5 font-mono text-xs border transition-all ${
              selectedNode === "SOFTWARE"
                ? "bg-[#8FE388] text-[#0B0D0C] border-[#8FE388] font-bold"
                : "bg-[#0B0D0C] text-[#F4F5F2] border-[#242925] hover:border-[#8FE388]"
            }`}
          >
            SOFTWARE
          </motion.button>

          {/* WEB */}
          <motion.button
            type="button"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.45 }}
            onClick={() => handleSelectNode("WEB", "Next.js, modern React, browser internals, and accessible interactive interfaces.")}
            className={`absolute top-[130px] right-[210px] z-20 px-3 py-1.5 font-mono text-xs border transition-all ${
              selectedNode === "WEB"
                ? "bg-[#8FE388] text-[#0B0D0C] border-[#8FE388] font-bold"
                : "bg-[#0B0D0C] text-[#F4F5F2] border-[#242925] hover:border-[#8FE388]"
            }`}
          >
            WEB
          </motion.button>

          {/* AI */}
          <motion.button
            type="button"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            onClick={() => handleSelectNode("AI", "Predictive intelligence, telemetry analysis, agentic workflows, and local LLM pipelines.")}
            className={`absolute top-[340px] right-[160px] z-20 px-3 py-1.5 font-mono text-xs border transition-all ${
              selectedNode === "AI"
                ? "bg-[#8FE388] text-[#0B0D0C] border-[#8FE388] font-bold"
                : "bg-[#0B0D0C] text-[#F4F5F2] border-[#242925] hover:border-[#8FE388]"
            }`}
          >
            AI
          </motion.button>

          {/* AUTOMATION */}
          <motion.button
            type="button"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.55 }}
            onClick={() => handleSelectNode("AUTOMATION", "Eliminating repetitive human toil via custom scripting, cron jobs, and pipelines.")}
            className={`absolute top-[70px] left-1/2 -translate-x-1/2 z-20 px-3 py-1.5 font-mono text-xs border transition-all ${
              selectedNode === "AUTOMATION"
                ? "bg-[#8FE388] text-[#0B0D0C] border-[#8FE388] font-bold"
                : "bg-[#0B0D0C] text-[#F4F5F2] border-[#242925] hover:border-[#8FE388]"
            }`}
          >
            AUTOMATION
          </motion.button>

          {/* SYSTEMS */}
          <motion.button
            type="button"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
            onClick={() => handleSelectNode("SYSTEMS", "Infrastructure, database relations, network routing, and low-latency servers.")}
            className={`absolute top-[360px] left-[150px] z-20 px-3 py-1.5 font-mono text-xs border transition-all ${
              selectedNode === "SYSTEMS"
                ? "bg-[#8FE388] text-[#0B0D0C] border-[#8FE388] font-bold"
                : "bg-[#0B0D0C] text-[#F4F5F2] border-[#242925] hover:border-[#8FE388]"
            }`}
          >
            SYSTEMS
          </motion.button>

          {/* SECURITY */}
          <motion.button
            type="button"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.65 }}
            onClick={() => handleSelectNode("SECURITY", "Audit trails, authentication vectors, access policies, and tamper-resistant logging.")}
            className={`absolute bottom-[70px] left-1/2 -translate-x-1/2 z-20 px-3 py-1.5 font-mono text-xs border transition-all ${
              selectedNode === "SECURITY"
                ? "bg-[#8FE388] text-[#0B0D0C] border-[#8FE388] font-bold"
                : "bg-[#0B0D0C] text-[#F4F5F2] border-[#242925] hover:border-[#8FE388]"
            }`}
          >
            SECURITY
          </motion.button>

          {/* Peripheral Nodes (Appear Third) */}
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.8 }}
            onClick={() => handleSelectNode("UI / UX", "Typography hierarchy, generous whitespace, spatial rhythm, and responsive poise.")}
            className="absolute top-[70px] right-[70px] z-10 px-2.5 py-1 font-mono text-[11px] text-[#8C948F] hover:text-[#8FE388] border border-[#242925]/80 bg-[#0B0D0C]/80"
          >
            UI / UX
          </motion.button>

          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.85 }}
            onClick={() => handleSelectNode("CREATIVE CODING", "Micro-motion, vector animations, interactive graph topologies, and mathematical visualizers.")}
            className="absolute top-[190px] right-[40px] z-10 px-2.5 py-1 font-mono text-[11px] text-[#8C948F] hover:text-[#8FE388] border border-[#242925]/80 bg-[#0B0D0C]/80"
          >
            CREATIVE CODING
          </motion.button>

          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.9 }}
            onClick={() => handleSelectNode("DATA", "Telemetry ingestion, normalizations, statistical distributions, and Chart.js dashboards.")}
            className="absolute bottom-[80px] right-[40px] z-10 px-2.5 py-1 font-mono text-[11px] text-[#8C948F] hover:text-[#8FE388] border border-[#242925]/80 bg-[#0B0D0C]/80"
          >
            DATA
          </motion.button>

          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.95 }}
            onClick={() => handleSelectNode("OPEN SOURCE", "Leveraging open map layers like MapLibre and OSRM without corporate vendor lock-in.")}
            className="absolute top-[60px] left-[60px] z-10 px-2.5 py-1 font-mono text-[11px] text-[#8C948F] hover:text-[#8FE388] border border-[#242925]/80 bg-[#0B0D0C]/80"
          >
            OPEN SOURCE
          </motion.button>

          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 1.0 }}
            onClick={() => handleSelectNode("HARDWARE", "OBD-II vehicle telemetry, EV battery BMS signals, and real-world physical instrumentation.")}
            className="absolute bottom-[60px] left-[40px] z-10 px-2.5 py-1 font-mono text-[11px] text-[#8C948F] hover:text-[#8FE388] border border-[#242925]/80 bg-[#0B0D0C]/80"
          >
            HARDWARE
          </motion.button>
        </div>

        {/* Mobile Grid Fallback */}
        <div className="md:hidden space-y-4">
          <div className="p-4 bg-[#243528]/40 border border-[#8FE388]/40">
            <span className="font-mono text-[10px] text-[#8FE388] block uppercase">
              CENTRAL ANCHOR
            </span>
            <div className="font-display font-semibold text-lg text-[#F4F5F2]">
              {topology.center.name}
            </div>
            <p className="text-xs text-[#8C948F] mt-1">{topology.center.description}</p>
          </div>

          <div className="font-mono text-xs text-[#8FE388] pt-2">CORE CONNECTED NODES</div>
          <div className="grid grid-cols-2 gap-2">
            {topology.core.map((node) => (
              <button
                key={node.id}
                type="button"
                onClick={() => handleSelectNode(node.name, node.note)}
                className={`p-3 text-left font-mono text-xs border transition-colors ${
                  selectedNode === node.name
                    ? "bg-[#8FE388] text-[#0B0D0C] border-[#8FE388] font-bold"
                    : "bg-[#0B0D0C] text-[#F4F5F2] border-[#242925]"
                }`}
              >
                {node.name}
              </button>
            ))}
          </div>

          <div className="font-mono text-xs text-[#8FE388] pt-2">PERIPHERAL DOMAINS</div>
          <div className="flex flex-wrap gap-2">
            {topology.peripherals.map((per) => (
              <button
                key={per.name}
                type="button"
                onClick={() => handleSelectNode(per.name, per.detail)}
                className={`px-3 py-1.5 font-mono text-[11px] border transition-colors ${
                  selectedNode === per.name
                    ? "bg-[#8FE388] text-[#0B0D0C] border-[#8FE388] font-bold"
                    : "bg-[#0B0D0C] text-[#8C948F] border-[#242925]"
                }`}
              >
                {per.name}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Node Details Box */}
        <div className="mt-8 pt-6 border-t border-[#242925] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Info className="w-4 h-4 text-[#8FE388] mt-0.5 shrink-0" />
            <div>
              <span className="font-mono text-xs text-[#8FE388] uppercase tracking-wider block">
                INSPECTING NODE: {selectedNode}
              </span>
              <p className="text-sm text-[#F4F5F2] mt-0.5 max-w-2xl font-light">
                {selectedInfo}
              </p>
            </div>
          </div>

          <div className="text-right font-mono text-[11px] text-[#8C948F] shrink-0">
            CLICK ANY NODE TO INSPECT FOCUS
          </div>
        </div>
      </div>
    </section>
  );
}
