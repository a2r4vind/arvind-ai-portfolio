"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, Server, Code, Shield, Orbit } from "lucide-react";

const skillCategories = [
  {
    title: "AI & Machine Learning",
    icon: Cpu,
    color: "#00F0FF",
    skills: [
      "Large Language Models (LLMs)",
      "Agentic Tool Calling & MCP",
      "Vector RAG & Embeddings",
      "Fine-tuning & LoRA",
      "PyTorch & Transformers",
      "LangChain / LlamaIndex",
    ],
  },
  {
    title: "Full-Stack Architecture",
    icon: Code,
    color: "#A855F7",
    skills: [
      "Next.js 15 (App Router)",
      "React 19 & TypeScript",
      "Tailwind CSS / Glassmorphism",
      "GraphQL & REST APIs",
      "Node.js & Bun",
      "Spline 3D & WebGL",
    ],
  },
  {
    title: "Cloud & Distributed Systems",
    icon: Server,
    color: "#38F9D7",
    skills: [
      "Kubernetes & Docker",
      "Kafka & Event Streams",
      "PostgreSQL & Qdrant",
      "Redis & Distributed Caching",
      "gRPC & Microservices",
      "CI/CD & Infrastructure as Code",
    ],
  },
  {
    title: "Engineering Practices",
    icon: Shield,
    color: "#7928CA",
    skills: [
      "Ultra-Low Latency Inference",
      "Prompt Optimization & Eval",
      "Telemetry & Observability",
      "System Security & Sandboxing",
      "High Concurrency Tuning",
      "Mathematical Modelling",
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="tech-stack" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto w-full relative">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A0A14] border border-white/[0.08] text-xs font-mono text-[#A855F7] mb-3">
          <Orbit className="w-3.5 h-3.5" />
          <span>CAPABILITY MATRIX</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Technical Stack & Neural Domains
        </h2>
        <p className="text-slate-400 font-light mt-2 text-sm sm:text-base">
          A full-spectrum architectural toolchain engineered for enterprise reliability and cutting-edge intelligence.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {skillCategories.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="rounded-2xl p-6 bg-[#0A0A14]/75 border border-white/[0.08] hover:border-white/[0.2] backdrop-blur-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-5 border border-white/[0.08]"
                  style={{ backgroundColor: `${cat.color}15`, color: cat.color }}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-4">{cat.title}</h3>
                <ul className="space-y-2.5">
                  {cat.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-2 text-xs font-mono text-slate-300">
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: cat.color }}
                      />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
