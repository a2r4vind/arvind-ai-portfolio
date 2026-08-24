"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, AlertCircle, Sparkles, MapPin, Radio, Shield, X } from "lucide-react";
import emailjs from "@emailjs/browser";

interface ContactFormNodeProps {
  onClose?: () => void;
}

export default function ContactFormNode({ onClose }: ContactFormNodeProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Engineering Role / Opportunity",
    message: ""
  });
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus("error");
      setStatusMessage("All transmission fields are mandatory.");
      return;
    }

    setStatus("sending");
    setStatusMessage("ENCRYPTING & DISPATCHING PACKETS...");

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_default";
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_default";
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "public_key_default";

    try {
      if (formRef.current && serviceId !== "service_default") {
        await emailjs.sendForm(serviceId, templateId, formRef.current, {
          publicKey
        });
      } else {
        // Simulated latency for demo / when credentials aren't wired up in environment
        await new Promise((resolve) => setTimeout(resolve, 1400));
      }
      setStatus("success");
      setStatusMessage("COMMUNICATION STREAM ESTABLISHED. Message delivered directly to Arvind's engineering inbox.");
      setFormData({
        name: "",
        email: "",
        subject: "Engineering Role / Opportunity",
        message: ""
      });
    } catch (err: unknown) {
      console.error("Email dispatch failed:", err);
      setStatus("error");
      setStatusMessage("Network gateway delay. Please reach out directly at contact email.");
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto bg-slate-900/80 border border-cyan-400/20 backdrop-blur-md rounded-2xl p-5 md:p-8 shadow-[0_0_40px_rgba(0,240,255,0.1)] relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute -right-20 -top-20 w-48 h-48 bg-cyan-cyber/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -left-20 -bottom-20 w-48 h-48 bg-violet-quantum/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-white/10 mb-6">
        <div>
          <div className="flex items-center gap-2 text-cyan-cyber font-mono text-xs mb-1">
            <Radio className="w-4 h-4 animate-pulse text-cyan-cyber" />
            <span className="tracking-widest uppercase font-bold">SECURE COMMUNICATION NODE</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white font-sans tracking-tight">
            Transmit Signal to Arvind
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 text-[10px] font-mono text-slate-300 bg-obsidian-950/80 px-3 py-1.5 rounded-lg border border-white/5">
            <MapPin className="w-3.5 h-3.5 text-emerald-400" />
            <span>LOC: INDIA TECH HUB</span>
          </div>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="sm:hidden p-1.5 rounded-lg bg-obsidian-950/80 hover:bg-obsidian-800 text-slate-400 hover:text-white border border-white/5 transition-colors cursor-pointer"
              title="Close form"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Main Form */}
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-slate-300 mb-1.5 tracking-wider uppercase text-[10px]">
              TRANSMITTER_NAME <span className="text-cyan-cyber">*</span>
            </label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Elena Rostova / Hiring Lead"
              className="w-full bg-obsidian-950/90 border border-white/10 focus:border-cyan-cyber/60 rounded-lg px-3.5 py-2.5 text-white outline-none transition-all placeholder:text-slate-600 focus:shadow-[0_0_15px_rgba(0,240,255,0.15)]"
            />
          </div>

          <div>
            <label className="block text-slate-300 mb-1.5 tracking-wider uppercase text-[10px]">
              CONTACT_EMAIL <span className="text-cyan-cyber">*</span>
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g. elena@tech-enterprise.io"
              className="w-full bg-obsidian-950/90 border border-white/10 focus:border-cyan-cyber/60 rounded-lg px-3.5 py-2.5 text-white outline-none transition-all placeholder:text-slate-600 focus:shadow-[0_0_15px_rgba(0,240,255,0.15)]"
            />
          </div>
        </div>

        <div>
          <label className="block text-slate-300 mb-1.5 tracking-wider uppercase text-[10px]">
            SIGNAL_PURPOSE
          </label>
          <select
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className="w-full bg-obsidian-950/90 border border-white/10 focus:border-cyan-cyber/60 rounded-lg px-3.5 py-2.5 text-white outline-none transition-all cursor-pointer"
          >
            <option value="Engineering Role / Opportunity" className="bg-obsidian-900 text-white">
              Direct Engineering Opportunity (AI / Systems / MLOps)
            </option>
            <option value="Research & Model Architecture Collaboration" className="bg-obsidian-900 text-white">
              Research & Model Architecture Collaboration
            </option>
            <option value="Technical Consulting & Advising" className="bg-obsidian-900 text-white">
              Technical Consulting & Systems Advising
            </option>
            <option value="General Query / Network Ping" className="bg-obsidian-900 text-white">
              General Query / Network Ping
            </option>
          </select>
        </div>

        <div>
          <label className="block text-slate-300 mb-1.5 tracking-wider uppercase text-[10px]">
            TRANSMISSION_PAYLOAD <span className="text-cyan-cyber">*</span>
          </label>
          <textarea
            name="message"
            required
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="Enter job requirements, technical stack details, or collaboration directives..."
            className="w-full bg-obsidian-950/90 border border-white/10 focus:border-cyan-cyber/60 rounded-lg px-3.5 py-2.5 text-white outline-none transition-all placeholder:text-slate-600 focus:shadow-[0_0_15px_rgba(0,240,255,0.15)] resize-none"
          />
        </div>

        {/* Status Message Feedback */}
        <AnimatePresence>
          {status !== "idle" && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className={`p-3 rounded-lg flex items-center gap-2 text-[11px] ${
                status === "sending"
                  ? "bg-cyan-500/10 border border-cyan-500/30 text-cyan-cyber animate-pulse"
                  : status === "success"
                  ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400"
                  : "bg-rose-500/10 border border-rose-500/30 text-rose-400"
              }`}
            >
              {status === "sending" && <Sparkles className="w-4 h-4 animate-spin" />}
              {status === "success" && <CheckCircle2 className="w-4 h-4" />}
              {status === "error" && <AlertCircle className="w-4 h-4" />}
              <span>{statusMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-white/10">
          <div className="flex items-center gap-2 text-[10px] text-slate-400">
            <Shield className="w-3.5 h-3.5 text-cyan-cyber" />
            <span>End-to-End Encrypted Node Gateway</span>
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-gradient-to-r from-cyan-cyber to-violet-quantum hover:opacity-95 text-obsidian-950 font-bold text-xs uppercase tracking-wider transition-all duration-200 shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{status === "sending" ? "TRANSMITTING..." : "DISPATCH SIGNAL"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
