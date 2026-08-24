"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Cpu, Layers, User, Activity, X, Mail } from "lucide-react";
import TerminalConsole from "@/components/TerminalConsole";
import ProjectBentoGrid from "@/components/ProjectBentoGrid";
import ContactFormNode from "@/components/ContactFormNode";

const AvatarCanvas = dynamic(() => import("@/components/3d/AvatarCanvas"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-cyan-cyber border-t-transparent rounded-full animate-spin" />
    </div>
  ),
});

export default function Home() {
  const [activeZone, setActiveZone] = useState("Hero");
  const [loading, setLoading] = useState(true);

  // Manage background asset streaming overhead safely
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="relative w-screen h-screen bg-obsidian-900 overflow-hidden select-none">
      {/* INITIALIZING DATA STREAM PRELOADER BLOCK */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-obsidian-950"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
              className="w-12 h-12 border-2 border-t-cyan-cyber border-r-transparent border-b-violet-quantum border-l-transparent rounded-full mb-4"
            />
            <p className="text-cyan-cyber font-mono tracking-[0.25em] animate-pulse text-xs">
              STREAMING INTERACTIVE 3D PLATFORM...
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CORE WEBGL INTERACTIVE CANVAS ENGINE CONTAINER */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-auto">
        <AvatarCanvas
          onLoad={() => {
            console.log("3D Interactive Avatar Canvas Initialized.");
            setLoading(false);
          }}
        />
      </div>

      {/* PREMIUM HUD INTERFACE MATRIX OVERLAY LAYER */}
      <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-4 md:p-8">
        {/* TOP STATUS DOCK BAR */}
        <header className="w-full flex justify-between items-center pointer-events-auto">
          <div className="flex items-center space-x-3 bg-slate-900/80 border border-cyan-400/20 backdrop-blur-md px-4 py-2 rounded-lg shadow-glow-cyan">
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-cyber animate-ping" />
            <span className="font-mono text-[10px] md:text-xs tracking-wider text-white">
              ARVIND VERMA // SYSTEMS ENG ARCHITECT
            </span>
          </div>
          <div className="bg-slate-900/80 border border-cyan-400/20 backdrop-blur-md px-4 py-2 rounded-lg text-[10px] md:text-xs font-mono text-violet-quantumLilac">
            LOC_NODE // <span className="text-emerald-400">INDIA TECH HUB</span>
          </div>
        </header>

        {/* CENTER VIEWING PANEL MODAL CONTEXT (PROJECTS / SKILLS / TERMINAL / CONTACT) */}
        <div className="flex-1 flex items-center justify-center pointer-events-none my-4 max-h-[calc(100vh-220px)] overflow-hidden">
          <AnimatePresence mode="wait">
            {(activeZone === "Projects" || activeZone === "Skills") && (
              <motion.div
                key="bento-grid-modal"
                initial={{ opacity: 0, scale: 0.96, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -15 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="pointer-events-auto w-full max-w-7xl max-h-full overflow-y-auto custom-scrollbar px-2 py-1"
              >
                <div className="flex items-center justify-between mb-3 px-2">
                  <div className="flex items-center gap-2 font-mono text-xs text-cyan-cyber">
                    <Layers className="w-4 h-4 animate-pulse" />
                    <span className="tracking-widest uppercase font-bold">
                      {activeZone === "Skills" ? "AI & SYSTEMS PIPELINE MATRIX" : "NEURAL NETWORK ARTIFACTS"}
                    </span>
                  </div>
                  <button
                    onClick={() => setActiveZone("Hero")}
                    className="p-1.5 rounded-lg bg-obsidian-800/80 hover:bg-obsidian-700 text-slate-400 hover:text-white border border-white/10 transition-colors cursor-pointer"
                    title="Return to Core Identity"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <ProjectBentoGrid />
              </motion.div>
            )}

            {activeZone === "Terminal" && (
              <motion.div
                key="terminal-modal"
                initial={{ opacity: 0, scale: 0.96, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -15 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="pointer-events-auto w-full max-w-2xl px-2"
              >
                <div className="flex items-center justify-between mb-2 px-1">
                  <div className="flex items-center gap-2 font-mono text-xs text-emerald-400">
                    <Terminal className="w-4 h-4 animate-pulse" />
                    <span className="tracking-widest uppercase font-bold">
                      INTERACTIVE KERNEL CONSOLE
                    </span>
                  </div>
                  <button
                    onClick={() => setActiveZone("Hero")}
                    className="p-1.5 rounded-lg bg-obsidian-800/80 hover:bg-obsidian-700 text-slate-400 hover:text-white border border-white/10 transition-colors cursor-pointer"
                    title="Close Terminal"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <TerminalConsole isOpen={true} onClose={() => setActiveZone("Hero")} />
              </motion.div>
            )}

            {activeZone === "Contact" && (
              <motion.div
                key="contact-modal"
                initial={{ opacity: 0, scale: 0.96, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -15 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="pointer-events-auto w-full max-w-4xl max-h-full overflow-y-auto custom-scrollbar px-2 py-1"
              >
                <div className="flex items-center justify-between mb-3 px-2">
                  <div className="flex items-center gap-2 font-mono text-xs text-cyan-cyber">
                    <Mail className="w-4 h-4 animate-pulse" />
                    <span className="tracking-widest uppercase font-bold">
                      DIRECT TRANSMISSION GATEWAY
                    </span>
                  </div>
                  <button
                    onClick={() => setActiveZone("Hero")}
                    className="p-1.5 rounded-lg bg-obsidian-800/80 hover:bg-obsidian-700 text-slate-400 hover:text-white border border-white/10 transition-colors cursor-pointer"
                    title="Return to Core Identity"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <ContactFormNode onClose={() => setActiveZone("Hero")} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* RIGHT METADATA NAVIGATION PANEL TERMINAL */}
        <nav className="absolute right-4 md:right-8 top-1/4 md:top-1/3 flex flex-col space-y-3 pointer-events-auto z-20">
          {[
            { id: "Hero", icon: User, label: "CORE IDENTITY" },
            { id: "Skills", icon: Cpu, label: "AI PIPELINES" },
            { id: "Projects", icon: Layers, label: "NEURAL NETWORK PROJ" },
            { id: "Terminal", icon: Terminal, label: "SYS MANAGEMENT" },
            { id: "Contact", icon: Mail, label: "COMMUNICATION NODE" },
          ].map((zone) => {
            const Icon = zone.icon;
            return (
              <button
                key={zone.id}
                onClick={() => setActiveZone(zone.id)}
                className={`flex items-center justify-end space-x-3 group px-3 py-2.5 rounded-lg transition-all duration-300 border backdrop-blur-sm cursor-pointer ${
                  activeZone === zone.id
                    ? "bg-cyan-cyber/10 border-cyan-cyber text-cyan-cyber shadow-glow-cyan"
                    : "bg-obsidian-800/40 border-transparent text-gray-500 hover:text-white hover:border-obsidian-600"
                }`}
              >
                <span className="text-[10px] font-mono tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                  {zone.label}
                </span>
                <Icon className="w-4 h-4" />
              </button>
            );
          })}
        </nav>

        {/* BOTTOM MATRIX TELEMETRY CONSOLE ANCHOR */}
        <footer className="w-full sm:w-96 md:w-[440px] pointer-events-auto bg-slate-900/80 border border-cyan-400/20 backdrop-blur-md p-5 rounded-xl shadow-glow-combined transition-all duration-500 z-20">
          <div className="flex items-center space-x-2 text-cyan-cyber font-mono text-[10px] mb-2">
            <Activity className="w-3.5 h-3.5 animate-pulse" />
            <span>TELEMETRY STAGE: {activeZone.toUpperCase()}</span>
          </div>

          <AnimatePresence mode="wait">
            {activeZone === "Hero" && (
              <motion.div
                key="hero"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-gradient-cyan-violet font-sans">
                  Arvind Kumar Verma
                </h1>
                <p className="text-sm text-slate-300 mt-1">
                  B.Tech CSE - Artificial Intelligence & Machine Learning (June 2026)
                </p>
                <p className="text-xs text-cyan-cyber font-mono mt-2 animate-pulse">
                  &gt; Interacting enabled: drag node fabric to explore workspace layout
                </p>
              </motion.div>
            )}

            {activeZone === "Skills" && (
              <motion.div
                key="skills"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-2"
              >
                <div className="text-xs md:text-sm flex justify-between font-mono text-slate-300">
                  <span>LLM Training & Tuning</span>
                  <span className="text-cyan-cyber">95%</span>
                </div>
                <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-cyan-cyber h-full w-[95%]" />
                </div>
                <div className="text-xs md:text-sm flex justify-between font-mono text-slate-300 pt-1">
                  <span>MLOps Infrastructure</span>
                  <span className="text-violet-quantumLilac">88%</span>
                </div>
                <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-violet-quantum h-full w-[88%]" />
                </div>
              </motion.div>
            )}

            {activeZone === "Projects" && (
              <motion.div
                key="projects"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <h3 className="text-sm md:text-base font-bold text-white tracking-wide uppercase">
                  Distributed Training Parallelism
                </h3>
                <p className="text-xs md:text-sm text-slate-400 mt-1">
                  Optimizing cluster nodes pipeline metrics to prevent bottleneck latency spikes.
                </p>
                <span className="inline-block mt-2 text-[9px] bg-violet-quantum/30 text-white font-mono px-2 py-0.5 rounded border border-violet-quantum/50">
                  LIVE SIMULATION INITIALIZED
                </span>
              </motion.div>
            )}

            {activeZone === "Terminal" && (
              <motion.div
                key="terminal"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-black/60 p-2.5 rounded-lg font-mono text-xs text-emerald-400 border border-emerald-500/10"
              >
                <p className="text-white/40">$ query user --gcc-eligibility</p>
                <p>&gt; Data Validation: SECURE</p>
                <p>&gt; System Status: OPEN FOR HIRING PIPELINE</p>
              </motion.div>
            )}

            {activeZone === "Contact" && (
              <motion.div
                key="contact"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <h3 className="text-sm md:text-base font-bold text-white tracking-wide uppercase">
                  Direct Pipeline Transmission
                </h3>
                <p className="text-xs md:text-sm text-slate-300 mt-1">
                  Ready to deploy AI and systems engineering solutions. Direct dispatch active.
                </p>
                <span className="inline-block mt-2 text-[9px] bg-emerald-500/20 text-emerald-400 font-mono px-2 py-0.5 rounded border border-emerald-500/30">
                  ONLINE & ACCEPTING SIGNALS
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </footer>
      </div>
    </main>
  );
}
