"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SpectralWaveDivider() {
  const svgRef = React.useRef<SVGSVGElement>(null);

  React.useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const paths = svg.querySelectorAll<SVGPathElement>(".spectral-draw");
      paths.forEach((path, idx) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.6,
          delay: idx * 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: svg,
            start: "top 90%",
            once: true,
          },
        });
      });
    }, svg);

    return () => ctx.revert();
  }, []);

  return (
    <div className="mx-auto max-w-7xl overflow-hidden px-4 py-2 sm:px-6 lg:px-8">
      <svg
        ref={svgRef}
        viewBox="0 0 1200 64"
        className="h-12 w-full"
        fill="none"
        aria-hidden="true"
      >
        <path
          className="spectral-draw stroke-sky-600/45 dark:stroke-sky-400/40"
          d="M 0 36 Q 150 8, 300 34 T 600 32 T 900 36 T 1200 28"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          className="spectral-draw stroke-slate-300 dark:stroke-slate-700"
          d="M 0 30 Q 150 54, 300 28 T 600 36 T 900 26 T 1200 38"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
