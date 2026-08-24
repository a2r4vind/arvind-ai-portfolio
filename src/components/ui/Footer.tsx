import React from "react";
import { Cpu } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] py-12 px-4 sm:px-8 max-w-7xl mx-auto w-full font-mono text-xs text-slate-500">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#0A0A14] border border-white/[0.08] text-[#00F0FF]">
            <Cpu className="w-3.5 h-3.5" />
          </div>
          <span className="text-white font-semibold">ARVIND.AI</span>
          <span>•</span>
          <span>SYSTEM ARCHITECTURE v1.0</span>
        </div>

        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#00F0FF]" />
            Obsidian: #05050A
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#7928CA]" />
            Quantum: #7928CA
          </span>
        </div>

        <p>© 2026 Arvind. All rights reserved.</p>
      </div>
    </footer>
  );
}
