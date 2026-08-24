"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, ChevronRight } from "lucide-react";

const experiences = [
  {
    role: "Lead AI Systems Architect",
    company: "Autonomous Intelligence Labs",
    period: "2024 — PRESENT",
    description: [
      "Directed end-to-end design and deployment of distributed multi-agent systems serving 10M+ daily tool invocations.",
      "Engineered vector retrieval architectures achieving sub-12ms p99 latency with hybrid dense-sparse quantization.",
      "Optimized model inference pipeline reducing GPU cluster compute expenses by 38%.",
    ],
    skills: ["Agentic Frameworks", "Next.js", "PyTorch", "Kubernetes", "Redis"],
  },
  {
    role: "Senior Full-Stack & Machine Learning Engineer",
    company: "Neural Matrix Technologies",
    period: "2022 — 2024",
    description: [
      "Architected reactive real-time telemetry dashboards and interactive 3D WebGL interfaces for neural network diagnostics.",
      "Designed event-driven gRPC microservices and automated CI/CD deployment pipelines.",
      "Implemented enterprise sandboxing for code-executing LLM agent workflows.",
    ],
    skills: ["TypeScript", "Python", "Three.js", "Docker", "gRPC"],
  },
  {
    role: "Software Engineer — Distributed Systems",
    company: "Apex Cloud Innovations",
    period: "2020 — 2022",
    description: [
      "Built resilient distributed queues and asynchronous messaging pipelines handling 100k+ events/sec.",
      "Contributed to core database sharding strategies and query performance optimizations.",
    ],
    skills: ["Go", "Kafka", "PostgreSQL", "Tailwind CSS"],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto w-full relative">
      <div className="flex flex-col mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A0A14] border border-white/[0.08] text-xs font-mono text-[#00F0FF] mb-3 w-fit">
          <Briefcase className="w-3.5 h-3.5" />
          <span>CAREER TRAJECTORY</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Experience & Proven Impact
        </h2>
      </div>

      <div className="relative border-l border-white/[0.08] ml-4 md:ml-32 space-y-12">
        {experiences.map((exp, idx) => (
          <motion.div
            key={exp.role}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="relative pl-8 md:pl-12"
          >
            {/* Timeline Quantum Indicator Node */}
            <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#05050A] border-2 border-[#7928CA] shadow-[0_0_12px_#7928CA]" />

            {/* Date Pill (Left on desktop) */}
            <div className="md:absolute md:-left-36 md:top-1 font-mono text-xs text-[#00F0FF] flex items-center gap-1.5 mb-2 md:mb-0">
              <Calendar className="w-3 h-3" />
              <span>{exp.period}</span>
            </div>

            {/* Experience Card */}
            <div className="rounded-2xl p-6 bg-[#0A0A14]/75 border border-white/[0.08] hover:border-white/[0.15] backdrop-blur-xl transition-all">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3">
                <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                <span className="text-xs font-mono text-slate-400">{exp.company}</span>
              </div>

              <ul className="space-y-2 mb-5">
                {exp.description.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs font-light text-slate-300 leading-relaxed">
                    <ChevronRight className="w-3.5 h-3.5 text-[#00F0FF] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.05]">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-[#05050A] text-slate-300 border border-white/[0.05]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
