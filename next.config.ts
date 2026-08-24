import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export', // Directs Next.js to compile down to raw static HTML/CSS asset sheets
  basePath: '/arvind-ai-portfolio', // Directs the browser to fetch assets from your exact repo subpath
  assetPrefix: '/arvind-ai-portfolio/', // Forces correct routing for styles, scripts, and media streams
  images: {
    unoptimized: true, // Standard override required for hosting on GitHub Pages
  },
};

export default nextConfig;
