export interface ProjectItem {
  id: string;
  name: string;
  category: "PRODUCTS" | "SYSTEMS" | "EXPERIMENTS";
  year: string;
  tagline: string;
  description: string;
  editorialHighlight: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
}

export interface HowIBuildStep {
  step: string;
  title: string;
  tagline: string;
  description: string;
  reflection: string;
}

export interface SkillCategory {
  category: string;
  summary: string;
  skills: { name: string; note?: string }[];
}

export interface BeyondCodeItem {
  title: string;
  tagline: string;
  description: string;
}

export const PORTFOLIO_DATA = {
  identity: {
    name: "Mohamed Thameem",
    role: "B.Tech Information Technology Student",
    timeline: "2025 — Present",
    positioning: "Software Development · Product Building · Experimentation",
    ethos: [
      "I build to understand.",
      "I experiment to learn.",
      "I break things to see why.",
      "Then I build them better.",
    ],
    typographicSequence: [
      { text: "BUILDING", nuance: "01 // CONSTRUCTIVE SYNTHESIS" },
      { text: "BREAKING", nuance: "02 // STRESS-TESTING LOGIC" },
      { text: "LEARNING", nuance: "03 // EMPIRICAL FEEDBACK" },
      { text: "REBUILDING", nuance: "04 // ITERATIVE REFINEMENT" },
    ],
    narrative: {
      paragraphs: [
        "I'm an Information Technology student who learns by building.",
        "I started with more curiosity than experience — tinkering with code, interfaces, automation, and small projects simply to understand how things work under the surface.",
        "That curiosity quickly evolved into a discipline: identify an acute friction point, build an experimental system around it, test its limits until it breaks, and rebuild it into something genuinely useful.",
        "Today, I spend my time exploring software architecture, interactive web experiences, and systems designed to solve practical, real-world problems.",
      ],
      annotations: [
        { label: "METHODOLOGY", value: "Hands-on implementation over passive observation" },
        { label: "FOUNDATION", value: "Information Technology · Computing Core" },
        { label: "DISPOSITION", value: "Relentless curiosity & rapid iteration" },
      ],
    },
  },

  projects: [
    {
      id: "voltwise-ai",
      name: "VoltWise AI",
      category: "SYSTEMS",
      year: "2025",
      tagline: "Intelligent EV charging decisions powered by vehicle telemetry and predictive intelligence.",
      description:
        "An enterprise-grade EV charging intelligence platform that solves the nearest-station queue paradox. Combines battery degradation curves, real-time charger availability, and multi-stop OSRM navigation without proprietary Google Maps billing.",
      editorialHighlight:
        "Engineered with zero Google Maps dependency using MapLibre GL JS, Nominatim proxies, and custom OSRM routing.",
      technologies: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "MapLibre GL", "OSRM"],
      githubUrl: "https://github.com/VoltWise-AI/voltwise-AI",
      liveUrl: "https://github.com/VoltWise-AI/voltwise-AI",
      featured: true,
    },
    {
      id: "scholar-notify",
      name: "Scholar Notify",
      category: "PRODUCTS",
      year: "2025",
      tagline: "An early-warning and intervention platform to identify at-risk students and coordinate support.",
      description:
        "Built for Smart India Hackathon (SIH). An interactive diagnostic portal for educators that computes multi-vector dropout risk scores across academic, economic, health, and behavioral indicators with OCR record ingestion via Tesseract.js.",
      editorialHighlight:
        "Features smart welfare matching, a support plan simulator, and an emergency field dispatch escalation matrix.",
      technologies: ["JavaScript ES6+", "Tailwind CSS", "Chart.js", "SheetJS", "Tesseract.js", "Python"],
      githubUrl: "https://github.com/thameem-07/Scholar-Notify-v2.0",
      featured: true,
    },
    {
      id: "sih-security",
      name: "SIH Security Telemetry",
      category: "SYSTEMS",
      year: "2026",
      tagline: "Real-time institutional security monitoring and incident triage infrastructure.",
      description:
        "High-throughput event coordination platform designed for security audits and field escalation workflows, handling live status feeds and tamper-resistant logging.",
      editorialHighlight:
        "Built with strict type safety and event-driven dispatch pipelines for mission-critical audit trails.",
      technologies: ["TypeScript", "Node.js", "WebSockets", "Data Pipelines"],
      githubUrl: "https://github.com/thameem-07/sih26125-security-platform",
      featured: true,
    },
    {
      id: "peak-gym-tracker",
      name: "PEAK Gym Tracker",
      category: "EXPERIMENTS",
      year: "2025",
      tagline: "Progressive overload and training volume analytics without subscription clutter.",
      description:
        "A distraction-free web utility built to capture training cadence, track micro-periodization, and calculate volume trends directly in the client without friction.",
      editorialHighlight:
        "Born out of personal gym sessions to eliminate complex bloatware and focus on pure lifting data.",
      technologies: ["JavaScript", "Tailwind CSS", "LocalStorage", "Web APIs"],
      githubUrl: "https://github.com/thameem-07/PEAK-gym-tracker",
      featured: false,
    },
  ] as ProjectItem[],

  categories: [
    {
      title: "PRODUCTS",
      description: "Interfaces and applications built around real, felt problems.",
      count: "02",
    },
    {
      title: "SYSTEMS",
      description: "Projects involving automation, data pipelines, telemetry, and infrastructure.",
      count: "02",
    },
    {
      title: "EXPERIMENTS",
      description: "Small ideas, prototypes, and proofs-of-concept built to test unfamiliar techniques.",
      count: "02+",
    },
  ],

  howIBuild: [
    {
      step: "01",
      title: "CURIOSITY",
      tagline: "Start with a question.",
      description:
        "Every project begins with wanting to demystify something. Why do EV drivers queue unnecessarily at slow chargers? Why do school dropouts go undetected until it is too late? Curiosity defines the actual problem before writing a line of code.",
      reflection: "Find the friction point that shouldn't exist.",
    },
    {
      step: "02",
      title: "EXPERIMENT",
      tagline: "Build something quickly.",
      description:
        "Assemble a minimal, functional prototype to test hypotheses directly against reality. No premature abstractions or architecture astronautics — just rapid synthesis of mechanics, data flows, and interactive feedback.",
      reflection: "Code is a thinking tool, not just an end product.",
    },
    {
      step: "03",
      title: "BREAK",
      tagline: "Find what doesn't work.",
      description:
        "Subject the prototype to real edge cases, stress-test data payloads, inspect brittle UI states on mobile screens, and probe failure modes. Finding exactly how something breaks produces real engineering insight.",
      reflection: "Failure modes are the highest quality data.",
    },
    {
      step: "04",
      title: "REFINE",
      tagline: "Turn the experiment into something useful.",
      description:
        "Strip away the unnecessary baggage. Sharpen the typographic hierarchy, optimize database indexing, tighten state transitions, and harden the system into a resilient, dignified tool.",
      reflection: "Simplicity is earned through rigorous subtraction.",
    },
  ] as HowIBuildStep[],

  topology: {
    center: {
      name: "PRODUCT BUILDING",
      description: "The core anchor: turning human needs into resilient, elegant software.",
    },
    core: [
      {
        id: "software",
        name: "SOFTWARE",
        note: "Data structures, memory models, clean architectural patterns.",
        x: 22,
        y: 28,
      },
      {
        id: "web",
        name: "WEB",
        note: "Modern React/Next.js, browser mechanics, semantic markup.",
        x: 78,
        y: 26,
      },
      {
        id: "ai",
        name: "AI",
        note: "Predictive modeling, telemetry analysis, agentic development.",
        x: 82,
        y: 65,
      },
      {
        id: "automation",
        name: "AUTOMATION",
        note: "Scripting, task orchestration, eliminating redundant toil.",
        x: 50,
        y: 18,
      },
      {
        id: "systems",
        name: "SYSTEMS",
        note: "Infrastructure, relational schemas, network protocols.",
        x: 20,
        y: 68,
      },
      {
        id: "security",
        name: "SECURITY",
        note: "Audit trails, threat mitigation, safe data handling.",
        x: 50,
        y: 84,
      },
    ],
    peripherals: [
      { name: "UI / UX", parent: "web", detail: "Typography, whitespace, responsive compositions" },
      { name: "CREATIVE CODING", parent: "web", detail: "Micro-interactions, canvas & SVG motion" },
      { name: "DATA", parent: "ai", detail: "Telemetry ingestion, normalizations, Chart.js" },
      { name: "OPEN SOURCE", parent: "software", detail: "Community tools, MapLibre, OSRM" },
      { name: "HARDWARE", parent: "systems", detail: "OBD-II telemetry, EV chargers, physical inputs" },
    ],
  },

  skills: [
    {
      category: "LANGUAGES",
      summary: "Core programming languages studied and practiced through coursework and projects.",
      skills: [
        { name: "C", note: "Foundational memory management and systems programming" },
        { name: "C++", note: "Object-oriented modeling and algorithms" },
        { name: "Java", note: "Enterprise structures, OOP paradigms" },
        { name: "JavaScript", note: "Modern ES6+, async architectures, DOM APIs" },
        { name: "Python", note: "Data processing, automation scripts, server prototypes" },
      ],
    },
    {
      category: "WEB",
      summary: "Modern web standards, responsive design systems, and frontend frameworks.",
      skills: [
        { name: "HTML5", note: "Accessible, semantic structure" },
        { name: "CSS3", note: "Custom styling, layout engines, animations" },
        { name: "JavaScript", note: "Client state and API integrations" },
        { name: "React", note: "Declarative components and hooks" },
        { name: "Next.js", note: "App Router, SSR, API routes, Turbopack" },
        { name: "Tailwind CSS", note: "Design system tokens and responsive utility patterns" },
      ],
    },
    {
      category: "TOOLS & ENVIRONMENT",
      summary: "Daily engineering workflow and creative tooling.",
      skills: [
        { name: "Git", note: "Version control and branching workflows" },
        { name: "GitHub", note: "Collaboration, issues, CI actions" },
        { name: "Antigravity", note: "Agentic AI development, prompt workflows" },
        { name: "DaVinci Resolve", note: "Video pacing, audio grading, visual storytelling" },
      ],
    },
    {
      category: "CURRENTLY EXPLORING",
      summary: "Active domains of curiosity and ongoing experimentation.",
      skills: [
        { name: "AI-assisted development", note: "Integrating LLM tooling into software pipelines" },
        { name: "Interactive interfaces", note: "Micro-motion, spatial layouts, editorial web design" },
        { name: "Backend systems", note: "Distributed routing, Drizzle ORM, serverless databases" },
        { name: "Automation", note: "Headless workflows and telemetry monitoring" },
      ],
    },
  ] as SkillCategory[],

  education: {
    degree: "B.Tech — Information Technology",
    period: "2025 — Present",
    institution: "Undergraduate Studies in Engineering & Technology",
    description:
      "Core curriculum spanning algorithms, operating systems, database management systems, computer networks, and full-stack software development. Practicing engineering through projects, hackathons, and independent code exploration.",
  },

  beyondCode: [
    {
      title: "CYCLING",
      tagline: "Exploration without a rigid destination.",
      description:
        "I like cycling because it gives me time to explore without a pre-computed route deciding every turn. Long rides provide uninterrupted mental space to unravel difficult engineering concepts.",
    },
    {
      title: "FITNESS",
      tagline: "The discipline of progressive overload.",
      description:
        "Fitness taught me the value of small, compounding increments over long horizons. Whether pushing a deadlift target or debugging a multi-layered distributed app, consistent adherence to the process produces results.",
    },
    {
      title: "EXPLORING",
      tagline: "Unfamiliar territory is where learning happens.",
      description:
        "Whether wandering across a new part of town or dissecting an open-source library I've never touched before, I seek out the discomfort of unfamiliarity because that is where genuine growth begins.",
    },
    {
      title: "FIXING & BUILDING THINGS",
      tagline: "Understanding systems by dismantling them.",
      description:
        "I enjoy figuring out how things work — especially things that initially seem broken, confusing, or unnecessarily complicated. Taking something apart to discover the failure point is the fastest way to learn how to build it properly.",
    },
  ] as BeyondCodeItem[],

  closing: {
    statement: "I'M STILL FIGURING THINGS OUT. THAT'S KIND OF THE POINT.",
    invitation: "LET'S BUILD SOMETHING.",
    email: "muhammadhthameem123@gmail.com",
    github: "https://github.com/thameem-07",
    linkedin: "https://www.linkedin.com/in/mohamed-thameem-0b925b331",
  },
};
