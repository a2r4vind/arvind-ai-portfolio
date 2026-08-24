"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Terminal, Zap, Activity, Database, Network } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function HeroSection() {
  return (
    <section id="overview" className="relative pt-32 pb-20 px-4 sm:px-8 max-w-7xl mx-auto w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col gap-6"
        >
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0A0A14] border border-[#00F0FF]/30 backdrop-blur-md w-fit shadow-[0_0_15px_rgba(0,240,255,0.15)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F0FF] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00F0FF]" />
            </span>
            <span className="text-xs font-mono text-slate-300">
              Active Focus: Large Action Models & Neural Infrastructure
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-white leading-[1.08]">
            Architecting <br />
            <span className="bg-gradient-to-r from-[#00F0FF] via-[#A855F7] to-[#7928CA] bg-clip-text text-transparent">
              Intelligent Systems
            </span>
            <br />
            at Scale.
          </h1>

          <p className="text-base sm:text-lg text-slate-400 max-w-xl font-light leading-relaxed">
            I specialize in building high-throughput AI pipelines, agentic workflows, distributed inference engines, and immersive human-computer interfaces designed with mathematical precision.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button
              variant="cyan-glow"
              size="lg"
              onClick={() => {
                const el = document.getElementById("projects");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <Zap className="w-4 h-4 text-[#05050A]" />
              Explore Engineered Work
            </Button>

            <Button
              variant="glass"
              size="lg"
              onClick={() => {
                const el = document.getElementById("contact");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <Terminal className="w-4 h-4 text-[#A855F7]" />
              Initiate Transmission
            </Button>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/[0.08] max-w-lg">
            <div>
              <div className="text-2xl sm:text-3xl font-bold font-mono text-white flex items-center">
                99.9<span className="text-[#00F0FF] text-lg">%</span>
              </div>
              <p className="text-xs font-mono text-slate-400">System Reliability</p>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold font-mono text-white flex items-center">
                &lt;15<span className="text-[#A855F7] text-lg">ms</span>
              </div>
              <p className="text-xs font-mono text-slate-400">Inference Latency</p>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold font-mono text-white flex items-center">
                10<span className="text-[#00F0FF] text-lg">+</span>
              </div>
              <p className="text-xs font-mono text-slate-400">AI Architectures</p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Holographic Glass Architecture Hub */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="lg:col-span-5 flex flex-col gap-4"
        >
          {/* Main Glass System Card */}
          <div className="relative rounded-3xl p-7 bg-[#0A0A14]/85 border border-white/[0.08] backdrop-blur-2xl shadow-[0_8px_32px_0_rgba(0,0,0,0.6)] overflow-hidden">
            {/* Background Ambient Glow */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#7928CA]/25 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#00F0FF]/15 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                  <Activity className="w-4 h-4 text-[#00F0FF]" />
                  <span>NEURAL CORE ARCHITECTURE</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  OPERATIONAL
                </span>
              </div>

              {/* Core Nodes Display */}
              <div className="space-y-2.5">
                <div className="p-3.5 rounded-xl bg-[#05050A]/90 border border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#00F0FF]/10 border border-[#00F0FF]/30 text-[#00F0FF]">
                      <Network className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-mono font-semibold text-white">Agentic Orchestration</div>
                      <div className="text-[11px] font-mono text-slate-400">Autonomous LLM Workflows</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-[#00F0FF]">Active</span>
                </div>

                <div className="p-3.5 rounded-xl bg-[#05050A]/90 border border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#7928CA]/20 border border-[#7928CA]/40 text-[#A855F7]">
                      <Database className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-mono font-semibold text-white">Vector & Neural Memory</div>
                      <div className="text-[11px] font-mono text-slate-400">High-dimension Embeddings</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-[#A855F7]">Synced</span>
                </div>

                <div className="p-3.5 rounded-xl bg-[#05050A]/90 border border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-mono font-semibold text-white">Multimodal Synthesis</div>
                      <div className="text-[11px] font-mono text-slate-400">Vision, Audio & 3D Spatial</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-emerald-400">Ready</span>
                </div>
              </div>

              {/* Design System Verification Box */}
              <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-slate-400 border-t border-white/[0.06]">
                <span>Theme: Obsidian #05050A</span>
                <span className="text-[#00F0FF]">Next.js 15.5</span>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
