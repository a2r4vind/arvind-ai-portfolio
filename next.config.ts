import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export', // Forces Next.js to compile down to raw HTML/CSS/JS files
  images: {
    unoptimized: true, // Required for static web server environments
  },
};

export default nextConfig;
