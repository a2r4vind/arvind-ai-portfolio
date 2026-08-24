import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        obsidian: {
          950: "#030307",
          900: "#05050A", // Base dark obsidian theme
          800: "#0A0A14", // Surface elevation 1
          700: "#121222", // Surface elevation 2
          600: "#1A1A2E", // Border & subtle element
          500: "#27273F",
          border: "rgba(255, 255, 255, 0.08)",
        },
        cyan: {
          cyber: "#00F0FF", // Neon Cyber Cyan highlight
          shimmer: "#38F9D7",
          glow: "rgba(0, 240, 255, 0.15)",
        },
        violet: {
          quantum: "#7928CA", // Deep ultraviolet
          quantumLight: "#8B5CF6",
          quantumLilac: "#A855F7",
          quantumGlow: "rgba(121, 40, 202, 0.35)",
        },
      },
      boxShadow: {
        "glow-cyan": "0 0 25px -5px rgba(0, 240, 255, 0.45)",
        "glow-cyan-lg": "0 0 45px -5px rgba(0, 240, 255, 0.65)",
        "glow-quantum": "0 0 35px -5px rgba(121, 40, 202, 0.5)",
        "glow-quantum-lg": "0 0 55px -5px rgba(121, 40, 202, 0.7)",
        "glow-combined":
          "0 0 30px rgba(0, 240, 255, 0.3), 0 0 60px rgba(121, 40, 202, 0.4)",
        "glass-surface": "0 8px 32px 0 rgba(0, 0, 0, 0.5)",
        "inner-glow": "inset 0 1px 1px 0 rgba(255, 255, 255, 0.1)",
      },
      backgroundImage: {
        "quantum-gradient":
          "linear-gradient(135deg, #00F0FF 0%, #7928CA 50%, #FF0080 100%)",
        "cyber-radial":
          "radial-gradient(circle at 50% 50%, rgba(0, 240, 255, 0.15) 0%, transparent 70%)",
        "quantum-radial":
          "radial-gradient(circle at 50% 50%, rgba(121, 40, 202, 0.2) 0%, transparent 70%)",
        "obsidian-mesh":
          "radial-gradient(at 10% 20%, rgba(0, 240, 255, 0.08) 0px, transparent 50%), radial-gradient(at 90% 80%, rgba(121, 40, 202, 0.12) 0px, transparent 50%)",
      },
      animation: {
        "pulse-glow": "pulseGlow 4s ease-in-out infinite alternate",
        "float": "float 6s ease-in-out infinite",
        "shimmer": "shimmer 2.5s linear infinite",
      },
      keyframes: {
        pulseGlow: {
          "0%": {
            boxShadow: "0 0 20px -5px rgba(0, 240, 255, 0.3)",
            borderColor: "rgba(0, 240, 255, 0.4)",
          },
          "100%": {
            boxShadow: "0 0 45px 5px rgba(121, 40, 202, 0.6)",
            borderColor: "rgba(121, 40, 202, 0.7)",
          },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
