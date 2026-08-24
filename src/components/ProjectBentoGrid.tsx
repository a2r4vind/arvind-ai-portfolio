"use client";

import { motion } from "framer-motion";
import { Cpu, Network, Layers, GitBranch, ArrowUpRight } from "lucide-react";

const bentoItems = [
    {
        id: 1,
        title: "Distributed LLM Fine-Tuning Engine",
        subtitle: "Natural Language Processing Node",
        desc: "Optimized model parallelisms via DeepSpeed across multi-GPU setups. Reduced synchronization communication bottlenecks by 34%.",
        tech: ["PyTorch", "HuggingFace", "CUDA", "DeepSpeed"],
        metric: "95% Training Eff.",
        icon: Network,
        gridClass: "md:col-span-2 md:row-span-1"
    },
    {
        id: 2,
        title: "High-Throughput Feature Pipeline",
        subtitle: "Data MLOps Systems",
        desc: "Real-time streaming ingestion pipeline designed to process 10k+ data tokens per second without degradation spikes.",
        tech: ["Kafka", "Docker", "Redis", "FastAPI"],
        metric: "0.4ms Latency",
        icon: Cpu,
        gridClass: "md:col-span-1 md:row-span-2 flex flex-col justify-between"
    },
    {
        id: 3,
        title: "Automated Training Architecture",
        subtitle: "MLOps / Model Orchestration",
        desc: "Built CI/CD retraining controllers deploying automated endpoints directly onto localized container topologies.",
        tech: ["Kubernetes", "MLflow", "GitHub Actions"],
        metric: "Zero Downtime",
        icon: GitBranch,
        gridClass: "md:col-span-1 md:row-span-1"
    },
    {
        id: 4,
        title: "Quantum Contrastive Vision Node",
        subtitle: "Computer Vision Specialization",
        desc: "Deep visual token embedding architectures crafted to enforce feature matching across highly sparse asset pools.",
        tech: ["TensorFlow", "OpenCV", "NumPy"],
        metric: "98.2% Accuracy",
        icon: Layers,
        gridClass: "md:col-span-1 md:row-span-1"
    }
];

export default function ProjectBentoGrid() {
    return (
        <div className="w-full max-w-5xl mx-auto p-1">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[220px]">
                {bentoItems.map((item) => {
                    const Icon = item.icon;
                    return (
                        <motion.div
                            key={item.id}
                            whileHover={{ y: -4 }}
                            className={`${item.gridClass} glass-panel-interactive p-6 rounded-2xl flex flex-col justify-between group overflow-hidden relative`}
                        >
                            {/* Decorative Background Ambient Light Orb */}
                            <div className="absolute -right-12 -top-12 w-24 h-24 bg-cyan-cyber/5 rounded-full group-hover:bg-cyan-cyber/10 blur-xl transition-all duration-500" />

                            <div>
                                <div className="flex justify-between items-start mb-2">
                                    <div className="p-2 rounded-xl bg-obsidian-700/60 border border-white/5 text-cyan-cyber shadow-glow-cyan">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <span className="text-[10px] font-mono tracking-widest text-violet-quantumLilac uppercase bg-violet-quantum/20 border border-violet-quantum/30 px-2 py-0.5 rounded">
                                        {item.metric}
                                    </span>
                                </div>

                                <h3 className="text-sm font-bold text-white tracking-wide group-hover:text-cyan-cyber transition-colors duration-200">
                                    {item.title}
                                </h3>
                                <p className="text-[11px] font-mono text-slate-400 mt-0.5 mb-2">{item.subtitle}</p>
                                <p className="text-xs text-slate-300/90 font-sans line-clamp-3 leading-relaxed">{item.desc}</p>
                            </div>

                            <div className="flex justify-between items-center mt-3 pt-3 border-t border-white/5">
                                <div className="flex flex-wrap gap-1.5">
                                    {item.tech.slice(0, 3).map((t, idx) => (
                                        <span key={idx} className="text-[9px] font-mono bg-obsidian-950 text-slate-300 px-2 py-0.5 rounded border border-white/5">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-cyber transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
