"use client";

import { useState, useRef, useEffect } from "react";
import { Terminal, ShieldCheck } from "lucide-react";

interface TerminalConsoleProps {
    isOpen: boolean;
    onClose?: () => void;
}

export default function TerminalConsole({ isOpen, onClose }: TerminalConsoleProps) {
    const [input, setInput] = useState("");
    const [history, setHistory] = useState<string[]>([
        "ARVIND_CORE OS [Version 1.0.26]",
        "(c) 2026 Arvind Kumar Verma. All systems operational.",
        "Initializing connection to Global Capability Centers pipeline...",
        "Type 'help' to see the list of available developer commands.",
        ""
    ]);
    const terminalEndRef = useRef<HTMLDivElement>(null);

    // Auto-scrolls the terminal down as text overflows
    useEffect(() => {
        terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [history]);

    const handleCommandSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmedInput = input.trim().toLowerCase();
        if (!trimmedInput) return;

        let response: string[] = [];

        switch (trimmedInput) {
            case "help":
                response = [
                    "Available Command Matrix:",
                    "  about          - Displays Arvind's profile overview and goals",
                    "  skills         - Prints verified AI/ML framework proficiencies",
                    "  metrics        - Returns target metrics and compensation telemetry",
                    "  clear          - Flushes the terminal history console stream",
                ];
                break;
            case "about":
                response = [
                    "&gt; CORE IDENTITY MATRIX:",
                    "  Name: Arvind Kumar Verma",
                    "  Specialization: CSE - Artificial Intelligence & Machine Learning (June 2026)",
                    "  Target Role: AI Engineer / Systems Architecture Engineer",
                    "  Mission: Optimizing deep neural clusters and automated production MLOps paths."
                ];
                break;
            case "skills":
                response = [
                    "&gt; TECH MATRIX LOADED:",
                    "  - Deep Learning: PyTorch, TensorFlow, LLM Fine-Tuning, LoRA",
                    "  - MLOps Pipeline: Docker, Kubernetes, MLflow, AWS, Triton Inference Server",
                    "  - Core Systems: Python, C++, TypeScript, Next.js, Distributed Processing"
                ];
                break;
            case "metrics":
                response = [
                    "&gt; COMPENSATION AND LOGISTICS TELEMETRY:",
                    "  - Compensation Bracket // Standard Market Tier-1 Core Engineering",
                    "  - Segment Targets: Tier-1 GCC Tech Hubs (India)",
                    "  - Availability: Immediate Onboarding Verification Clear"
                ];
                break;
            case "clear":
                setHistory([]);
                setInput("");
                return;
            default:
                response = [`Command not found: '${trimmedInput}'. Type 'help' for options.`];
        }

        setHistory((prev) => [...prev, `\$ ${input}`, ...response, ""]);
        setInput("");
    };

    if (!isOpen) return null;

    return (
        <div className="w-full h-64 bg-black/80 rounded-xl border border-emerald-500/20 backdrop-blur-md overflow-hidden flex flex-col font-mono text-xs text-emerald-400 p-3 shadow-[0_0_30px_rgba(16,185,129,0.1)]">
            {/* Console Top Control Bar */}
            <div className="flex justify-between items-center pb-2 border-b border-emerald-500/10 mb-2">
                <div className="flex items-center space-x-2 text-white/60">
                    <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                    <span>arvind_kernel_node@gcc-terminal</span>
                </div>
                <div className="flex items-center space-x-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span className="text-[10px] text-emerald-500/80 tracking-widest font-bold">SECURE_SHELL</span>
                    {onClose && (
                        <button
                            type="button"
                            onClick={onClose}
                            className="ml-2 text-slate-500 hover:text-white transition-colors"
                            aria-label="Close terminal"
                        >
                            ✕
                        </button>
                    )}
                </div>
            </div>

            {/* Terminal History Output Monitor */}
            <div className="flex-1 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
                {history.map((line, idx) => (
                    <p key={idx} dangerouslySetInnerHTML={{ __html: line }} className="leading-relaxed whitespace-pre-wrap" />
                ))}
                <div ref={terminalEndRef} />
            </div>

            {/* Command Input Area */}
            <form onSubmit={handleCommandSubmit} className="flex items-center space-x-2 pt-2 border-t border-emerald-500/10 mt-1">
                <span className="text-emerald-500 font-bold">$</span>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="flex-1 bg-transparent outline-none border-none text-white font-mono caret-emerald-400"
                    placeholder="Enter execution flag command..."
                    autoFocus
                />
            </form>
        </div>
    );
}
