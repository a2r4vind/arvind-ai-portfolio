"use client";

import React, { useEffect, useRef } from "react";

interface SplineProps {
  scene: string;
  onLoad?: () => void;
  className?: string;
}

export default function Spline({ scene, onLoad, className }: SplineProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load Spline Web Component runtime script dynamically in client
    const scriptId = "spline-viewer-script";
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;

    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.type = "module";
      script.src = "https://unpkg.com/@splinetool/viewer@1.9.72/build/spline-viewer.js";
      document.head.appendChild(script);
    }

    const container = containerRef.current;
    if (!container) return;

    // Create spline-viewer custom element
    const viewer = document.createElement("spline-viewer");
    viewer.setAttribute("url", scene);
    viewer.style.width = "100%";
    viewer.style.height = "100%";
    viewer.style.display = "block";

    viewer.addEventListener("load", () => {
      onLoad?.();
    });

    container.appendChild(viewer);

    return () => {
      if (viewer.parentNode) {
        viewer.parentNode.removeChild(viewer);
      }
    };
  }, [scene, onLoad]);

  return (
    <div ref={containerRef} className={className || "w-full h-full relative"} />
  );
}
