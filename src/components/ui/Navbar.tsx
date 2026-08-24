"use client";

import React, { useState } from "react";
import { Cpu, Terminal, Menu, X } from "lucide-react";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrollProgress = useScrollProgress();

  const navLinks = [
    { label: "Overview", href: "#overview" },
    { label: "Systems & AI", href: "#systems" },
    { label: "Projects", href: "#projects" },
    { label: "Tech Stack", href: "#tech-stack" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Scroll Progress Glow Bar */}
      <div
        className="h-[2px] bg-gradient-to-r from-[#00F0FF] via-[#A855F7] to-[#7928CA] transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-4">
        <nav className="flex items-center justify-between px-5 py-3 rounded-2xl bg-[#0A0A14]/75 border border-white/[0.08] backdrop-blur-xl shadow-[0_8px_32px_0_rgba(0,0,0,0.5)]">
          {/* Logo & Brand */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-[#05050A] border border-[#00F0FF]/40 shadow-[0_0_15px_rgba(0,240,255,0.3)] group-hover:border-[#00F0FF] transition-all duration-300">
              <Cpu className="w-4 h-4 text-[#00F0FF]" />
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-xs font-bold tracking-wider text-white group-hover:text-[#00F0FF] transition-colors">
                ARVIND.AI
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                SYSTEM ARCHITECT
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6 font-mono text-xs text-slate-300">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative py-1 hover:text-[#00F0FF] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Action Terminal CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-semibold text-[#05050A] bg-[#00F0FF] hover:bg-[#38F9D7] transition-all shadow-[0_0_20px_rgba(0,240,255,0.4)]"
            >
              <Terminal className="w-3.5 h-3.5" />
              Connect
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.05]"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </nav>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 p-4 rounded-2xl bg-[#0A0A14]/95 border border-white/[0.08] backdrop-blur-2xl flex flex-col gap-3 font-mono text-xs">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-3 rounded-lg text-slate-300 hover:text-[#00F0FF] hover:bg-white/[0.04] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 text-center py-2.5 rounded-xl font-mono text-xs font-semibold text-[#05050A] bg-[#00F0FF]"
            >
              Initiate Contact
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
