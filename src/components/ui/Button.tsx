import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "cyan-glow" | "quantum-glow" | "glass" | "ghost";
  size?: "sm" | "md" | "lg";
}

export function Button({
  className,
  variant = "cyan-glow",
  size = "md",
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-mono font-semibold transition-all duration-300 rounded-xl disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

  const sizeStyles = {
    sm: "px-3.5 py-2 text-xs gap-1.5",
    md: "px-5 py-3 text-sm gap-2",
    lg: "px-6 py-3.5 text-base gap-2.5",
  };

  const variantStyles = {
    "cyan-glow":
      "bg-[#00F0FF] text-[#05050A] hover:bg-[#38F9D7] shadow-[0_0_25px_rgba(0,240,255,0.45)] hover:shadow-[0_0_40px_rgba(0,240,255,0.7)]",
    "quantum-glow":
      "bg-[#7928CA] text-white hover:bg-[#8B5CF6] shadow-[0_0_25px_rgba(121,40,202,0.45)] hover:shadow-[0_0_45px_rgba(121,40,202,0.7)]",
    glass:
      "bg-[#0A0A14]/80 text-slate-200 border border-white/[0.08] hover:border-[#00F0FF]/40 hover:shadow-[0_0_25px_rgba(0,240,255,0.2)] backdrop-blur-xl",
    ghost:
      "bg-transparent text-slate-300 hover:text-white hover:bg-white/[0.05]",
  };

  return (
    <button
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
}
