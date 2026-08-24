"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Code2, Sparkles, Layers, Cpu, Database, Eye } from "lucide-react";
import { Project } from "@/types";

const projectsData: (Project & {
  category: string;
  stats: string;
  icon: React.ComponentType<{ className?: string }>;
})[] = [
  {
    id: "neuro-mesh-agent",
    title: "QuantumAgent AI Orchestrator",
    category: "AI Agents",
    description:
      "Autonomous multi-agent execution framework with self-healing tool calling, subagent task delegation, and real-time streaming telemetry.",
    tags: ["Next.js 15", "TypeScript", "LangChain", "Gemini 2.5", "Redis"],
    stats: "Sub-100ms Orchestration",
    icon: Cpu,
    githubUrl: "https://github.com",
    demoUrl: "https://github.com",
    featured: true,
  },
  {
    id: "neural-vector-rag",
    title: "HyperVector Hybrid Retrieval Engine",
    category: "Neural Search",
    description:
      "Ultra-low latency vector semantic search pipeline combining dense embeddings with BM25 sparse reranking and custom quantization.",
    tags: ["Python", "Rust", "Qdrant", "FastAPI", "Docker"],
    stats: "1.2M Docs < 8ms Latency",
    icon: Database,
    githubUrl: "https://github.com",
    demoUrl: "https://github.com",
    featured: true,
  },
  {
    id: "spatial-spline-vision",
    title: "3D Neural Spatial Studio",
    category: "3D & Vision",
    description:
      "Interactive 3D visualization studio integrating Spline canvas shaders and real-time WebGL depth maps for spatial computing experiences.",
    tags: ["Three.js", "Spline", "Tailwind CSS", "React 19", "GLSL"],
    stats: "60 FPS WebGL Shaders",
    icon: Eye,
    githubUrl: "https://github.com",
    demoUrl: "https://github.com",
    featured: true,
  },
  {
    id: "distributed-agent-core",
    title: "Synapse Distributed Task Runner",
    category: "Distributed Systems",
    description:
      "Fault-tolerant worker cluster orchestration system with dynamic load balancing, task checkpointing, and WebSocket telemetry feeds.",
    tags: ["Go", "gRPC", "Kafka", "PostgreSQL", "Kubernetes"],
    stats: "50k req/s Throughput",
    icon: Layers,
    githubUrl: "https://github.com",
    demoUrl: "https://github.com",
    featured: false,
  },
];

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = ["All", "AI Agents", "Neural Search", "3D & Vision", "Distributed Systems"];

  const filteredProjects =
    selectedCategory === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto w-full relative">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A0A14] border border-white/[0.08] text-xs font-mono text-[#00F0FF] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>FEATURED PORTFOLIO ARTIFACTS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Systems & Applied AI Projects
          </h2>
          <p className="text-slate-400 font-light mt-2 max-w-xl text-sm sm:text-base">
            High-performance software architectures bridging cutting-edge machine learning with scalable cloud infrastructure.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 font-mono text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl transition-all ${
                selectedCategory === cat
                  ? "bg-[#00F0FF] text-[#05050A] font-semibold shadow-[0_0_15px_rgba(0,240,255,0.4)]"
                  : "bg-[#0A0A14] text-slate-400 hover:text-white border border-white/[0.06] hover:border-white/[0.15]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((project, idx) => {
          const Icon = project.icon;
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative rounded-2xl p-7 bg-[#0A0A14]/75 border border-white/[0.08] hover:border-[#00F0FF]/40 backdrop-blur-xl transition-all duration-300 hover:shadow-[0_0_35px_rgba(0,240,255,0.18),0_0_50px_rgba(121,40,202,0.15)] flex flex-col justify-between"
            >
              <div>
                {/* Top Badge & Metric */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-xl bg-[#05050A] border border-white/[0.08] text-[#00F0FF] group-hover:border-[#00F0FF]/40 transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-mono text-slate-400">{project.category}</span>
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-[#7928CA]/20 text-[#A855F7] border border-[#7928CA]/30">
                    {project.stats}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold text-white group-hover:text-[#00F0FF] transition-colors mb-2">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm font-light leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <div>
                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#05050A] text-slate-300 border border-white/[0.05]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center justify-between pt-4 border-t border-white/[0.06] font-mono text-xs">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    Source Code
                  </a>
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-[#00F0FF] hover:underline"
                  >
                    Live System
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
