import ScrollProgress from "@/components/ScrollProgress";
import Hero from "@/components/Hero";
import SignatureSequence from "@/components/SignatureSequence";
import SectionDivider from "@/components/SectionDivider";
import PersonalNarrative from "@/components/PersonalNarrative";
import WhatIBuild from "@/components/WhatIBuild";
import FeaturedProjectPin from "@/components/FeaturedProjectPin";
import TheWayIBuild from "@/components/TheWayIBuild";
import TopologyMap from "@/components/TopologyMap";
import SkillsSection from "@/components/SkillsSection";
import EducationSection from "@/components/EducationSection";
import WorkTimeline from "@/components/WorkTimeline";
import BeyondCode from "@/components/BeyondCode";
import ClosingStatement from "@/components/ClosingStatement";

export default function Home() {
  return (
    <div className="flex flex-col w-full relative">
      {/* 0. Minimal 1.5px Accent Scroll Progress Bar */}
      <ScrollProgress />

      {/* 1. Identity & Layered Parallax Hero */}
      <Hero />

      {/* 2. Signature Scroll-Driven Pinned Typography Sequence */}
      <SignatureSequence />

      {/* Visual Transition */}
      <SectionDivider number="01" tag="STORY" />

      {/* 3. Personal Narrative with Phrase Reveals */}
      <PersonalNarrative />

      {/* Visual Transition */}
      <SectionDivider number="02" tag="TAXONOMY" />

      {/* 4. What I Build with Layered Scroll & Card Parallax */}
      <WhatIBuild />

      {/* 5. Signature Pinned Case Study: VoltWise AI */}
      <FeaturedProjectPin />

      {/* Visual Transition */}
      <SectionDivider number="03" tag="PROCESS" />

      {/* 6. The Way I Build with Dynamic Growing Connector Lines */}
      <TheWayIBuild />

      {/* Visual Transition */}
      <SectionDivider number="04" tag="TOPOLOGY" />

      {/* 7. Areas I Keep Exploring (Topology Map Construction) */}
      <TopologyMap />

      {/* Visual Transition */}
      <SectionDivider number="05" tag="REPERTOIRE" />

      {/* 8. Skills Categorical Reveal with Expanding Rules */}
      <SkillsSection />

      {/* Visual Transition */}
      <SectionDivider number="06" tag="EDUCATION" />

      {/* 9. Education Timeline Progression */}
      <EducationSection />

      {/* Visual Transition */}
      <SectionDivider number="07" tag="ARCHIVE" />

      {/* 10. Selected Work Editorial Archive */}
      <WorkTimeline />

      {/* Visual Transition */}
      <SectionDivider number="08" tag="PERSPECTIVES" />

      {/* 11. Beyond Code with Differential Parallax Cards */}
      <BeyondCode />

      {/* 12. Final Statement with Scale Reveal & Culmination */}
      <ClosingStatement />
    </div>
  );
}
