"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "ABOUT", href: "#about" },
  { label: "WHAT I BUILD", href: "#what-i-build" },
  { label: "CASE STUDY", href: "#featured-voltwise" },
  { label: "HOW I BUILD", href: "#how-i-build" },
  { label: "EXPLORING", href: "#exploring" },
  { label: "WORK", href: "#work" },
  { label: "BEYOND CODE", href: "#beyond-code" },
  { label: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Section spy
      const sections = [
        "hero",
        "about",
        "what-i-build",
        "featured-voltwise",
        "how-i-build",
        "exploring",
        "work",
        "beyond-code",
        "contact",
      ];
      const scrollPosition = window.scrollY + 220;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0B0D0C]/85 backdrop-blur-md border-b border-[#242925]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
        {/* Brand / Identity */}
        <a
          href="#hero"
          className="group flex items-center gap-3 text-sm font-medium tracking-wider text-[#F4F5F2] hover:text-[#8FE388] transition-colors"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8FE388] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#8FE388]"></span>
          </span>
          <span className="font-semibold tracking-tight uppercase text-sm md:text-base font-display">
            MOHAMED THAMEEM
          </span>
          <span className="hidden sm:inline-block font-mono text-[10px] text-[#8C948F] tracking-widest pl-2 border-l border-[#242925]">
            B.TECH IT
          </span>
        </a>

        {/* Desktop Navigation with Smooth layoutId Animated Indicator */}
        <nav className="hidden lg:flex items-center gap-1 font-mono text-xs tracking-wider">
          {NAV_ITEMS.map((item) => {
            const sectionId = item.href.replace("#", "");
            const isActive = activeSection === sectionId;

            return (
              <a
                key={item.label}
                href={item.href}
                className={`relative px-3.5 py-1.5 transition-colors duration-200 ${
                  isActive ? "text-[#8FE388]" : "text-[#8C948F] hover:text-[#F4F5F2]"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-[#8FE388]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://github.com/thameem-07"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-1.5 font-mono text-xs text-[#8C948F] hover:text-[#8FE388] transition-colors px-3 py-1.5 border border-[#242925] hover:border-[#8FE388]/40 rounded-sm"
          >
            <span>GITHUB</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-[#8C948F] hover:text-[#F4F5F2] focus:outline-none"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0B0D0C]/95 backdrop-blur-xl border-b border-[#242925] px-6 py-6 transition-all duration-300">
          <nav className="flex flex-col gap-3 font-mono text-xs tracking-wider">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-[#8C948F] hover:text-[#8FE388] border-b border-[#242925]/50 flex items-center justify-between"
              >
                <span>{item.label}</span>
                <span className="text-[#8FE388] opacity-50">→</span>
              </a>
            ))}
            <div className="pt-4 flex gap-4">
              <a
                href="https://github.com/thameem-07"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#8FE388] flex items-center gap-1 font-mono"
              >
                GITHUB <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="mailto:muhammadhthameem123@gmail.com"
                className="text-xs text-[#8C948F] hover:text-[#F4F5F2] flex items-center gap-1 font-mono"
              >
                EMAIL ME
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
