import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Arvind | AI Engineer & Systems Architect",
  description:
    "Cutting-edge AI engineering, high-throughput distributed systems, neural interfaces, and full-stack generative AI architectures.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-obsidian-900 text-slate-100 antialiased min-h-screen selection:bg-cyan-500/20 selection:text-cyan-400`}
      >
        {children}
      </body>
    </html>
  );
}
