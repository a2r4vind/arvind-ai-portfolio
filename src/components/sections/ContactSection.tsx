"use client";

import React, { useState } from "react";
import { Mail, Send, Terminal, Code2, Globe, Share2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto w-full relative">
      <div className="rounded-3xl p-8 sm:p-12 bg-[#0A0A14]/85 border border-white/[0.08] backdrop-blur-2xl shadow-[0_8px_32px_0_rgba(0,0,0,0.6)] relative overflow-hidden">
        {/* Background Radial Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#00F0FF]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#7928CA]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#05050A] border border-white/[0.08] text-xs font-mono text-[#00F0FF] mb-4">
                <Terminal className="w-3.5 h-3.5" />
                <span>DIRECT TRANSMISSION CHANNEL</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
                Let&apos;s Build Something Revolutionary.
              </h2>
              <p className="text-slate-400 font-light mt-3 text-sm sm:text-base leading-relaxed">
                Whether you want to discuss architecting high-scale AI systems, distributed engineering, or innovative full-stack solutions, send a message.
              </p>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3 text-xs font-mono text-slate-300">
                <Mail className="w-4 h-4 text-[#00F0FF]" />
                <span>arvind@intelligence.ai</span>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2.5 rounded-xl bg-[#05050A] border border-white/[0.08] text-slate-400 hover:text-white hover:border-[#00F0FF]/40 transition-colors"
                >
                  <Code2 className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2.5 rounded-xl bg-[#05050A] border border-white/[0.08] text-slate-400 hover:text-white hover:border-[#00F0FF]/40 transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Web Network"
                  className="p-2.5 rounded-xl bg-[#05050A] border border-white/[0.08] text-slate-400 hover:text-white hover:border-[#00F0FF]/40 transition-colors"
                >
                  <Globe className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="h-full min-h-[300px] flex flex-col items-center justify-center p-8 rounded-2xl bg-[#05050A]/70 border border-emerald-500/30 text-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mb-4 animate-bounce" />
                <h3 className="text-xl font-bold text-white mb-2">Transmission Dispatched</h3>
                <p className="text-sm font-light text-slate-400 max-w-sm">
                  Your message has been securely sent. Expect a response shortly.
                </p>
                <Button
                  variant="glass"
                  size="sm"
                  className="mt-6"
                  onClick={() => setSubmitted(false)}
                >
                  Send Another Transmission
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5">
                      Your Name / Handle
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="e.g. Satoshi Nakamoto"
                      className="w-full px-4 py-3 rounded-xl bg-[#05050A]/80 border border-white/[0.08] focus:border-[#00F0FF] focus:outline-none text-white text-sm font-mono placeholder:text-slate-600 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5">
                      Communication Endpoint (Email)
                    </label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="satoshi@domain.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#05050A]/80 border border-white/[0.08] focus:border-[#00F0FF] focus:outline-none text-white text-sm font-mono placeholder:text-slate-600 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5">
                    Transmission Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Describe your architectural project, mission, or inquiry..."
                    className="w-full px-4 py-3 rounded-xl bg-[#05050A]/80 border border-white/[0.08] focus:border-[#00F0FF] focus:outline-none text-white text-sm font-mono placeholder:text-slate-600 transition-colors resize-none"
                  />
                </div>

                <Button variant="cyan-glow" size="lg" type="submit" className="w-full sm:w-auto">
                  <Send className="w-4 h-4 text-[#05050A]" />
                  Transmit Message
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
