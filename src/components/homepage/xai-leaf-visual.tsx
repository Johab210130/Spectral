"use client";

import * as React from "react";

const NN_LAYERS = [
  { x: 128, label: "Input Layer", nodes: [78, 104, 130] },
  { x: 164, label: "Feature Extraction", nodes: [64, 88, 112, 136] },
  { x: 200, label: "Deep Learning", nodes: [64, 88, 112, 136] },
  { x: 236, label: "Interpretation", nodes: [70, 94, 118, 142] },
];

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(e0: number, e1: number, x: number): number {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
}

export function XaiLeafVisual() {
  const [t, setT] = React.useState(0.75);

  React.useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let rafId = 0;
    const tick = () => {
      setT((prev) => (prev + 0.0022) % 1);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const loopFade = t > 0.94 ? 1 - smoothstep(0.94, 1.0, t) : 1;

  // Stage 1: Input leaf appears on left (0.00 -> 0.18)
  const inputAppear = smoothstep(0.02, 0.18, t) * loopFade;

  // Stage 2: Neural network signal wave (0.24 -> 0.56)
  const nnActive = smoothstep(0.22, 0.3, t) * (1 - smoothstep(0.56, 0.66, t));
  const signalX = 128 + smoothstep(0.26, 0.56, t) * (236 - 128);

  // Stage 3 & 4: Processed leaf emerges on right (0.52 -> 0.64), Grad-CAM heatmap reveals (0.60 -> 0.82)
  const outAppear = smoothstep(0.5, 0.62, t) * loopFade;
  const heatmapReveal = smoothstep(0.6, 0.82, t) * loopFade;

  return (
    <svg
      viewBox="0 0 380 215"
      className="h-full w-full bg-[#060d1a]"
      role="img"
      aria-label="3D Explainable AI (Grad-CAM) Leaf Important Region Detection"
    >
      <defs>
        <clipPath id="xai-leaf-in-clip">
          <polygon points="0,12 72,0 72,88 0,100" />
        </clipPath>
        <clipPath id="xai-leaf-out-clip">
          <polygon points="0,12 72,0 72,88 0,100" />
        </clipPath>
        <radialGradient id="xai-stage-glow" cx="50%" cy="48%" r="58%">
          <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#060d1a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="gradcam-high" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ef4444" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#f97316" stopOpacity="0.55" />
          <stop offset="75%" stopColor="#eab308" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="gradcam-med" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f97316" stopOpacity="0.75" />
          <stop offset="55%" stopColor="#eab308" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Subtle 3D perspective floor grid */}
      <rect x="0" y="0" width="380" height="215" fill="url(#xai-stage-glow)" />
      <g stroke="#1e293b" strokeWidth="0.75" opacity="0.85">
        <line x1="10" y1="184" x2="370" y2="184" />
        <line x1="24" y1="170" x2="356" y2="170" />
        <line x1="48" y1="156" x2="332" y2="156" />
      </g>

      {/* STAGE 1: Realistic Input Leaf Image (Left) */}
      <g transform="translate(16, 44)" opacity={Math.round(inputAppear * 100) / 100}>
        <g clipPath="url(#xai-leaf-in-clip)">
          <image
            href="/images/leaf.png"
            x="0"
            y="0"
            width="72"
            height="100"
            preserveAspectRatio="xMidYMid slice"
          />
        </g>
        <polygon
          points="0,12 72,0 72,88 0,100"
          fill="none"
          stroke="#0284c7"
          strokeWidth="1.4"
        />
      </g>
      <text
        x="52"
        y="164"
        textAnchor="middle"
        className="fill-slate-200 font-mono text-[8.5px] font-bold"
      >
        Input Leaf Image
      </text>

      {/* STAGE 2: 3D Deep Learning Neural Network (Center) */}
      <g>
        {NN_LAYERS.slice(0, -1).map((layer, lIdx) => {
          const next = NN_LAYERS[lIdx + 1];
          return layer.nodes.flatMap((y1) =>
            next.nodes.map((y2) => (
              <line
                key={`${lIdx}-${y1}-${y2}`}
                x1={layer.x}
                y1={y1}
                x2={next.x}
                y2={y2}
                className="stroke-slate-700"
                strokeWidth="0.8"
                strokeOpacity={0.65 + nnActive * 0.35}
              />
            ))
          );
        })}

        {nnActive > 0.05 && (
          <circle
            cx={Math.round(signalX * 10) / 10}
            cy="102"
            r="16"
            fill="#06b6d4"
            fillOpacity={Math.round(nnActive * 0.28 * 100) / 100}
          />
        )}

        {NN_LAYERS.map((layer, idx) => (
          <g key={layer.label}>
            <rect
              x={layer.x - 8}
              y="46"
              width="16"
              height="104"
              rx="3"
              fill="#0ea5e9"
              fillOpacity={0.06 + nnActive * 0.09}
              stroke="#38bdf8"
              strokeOpacity={0.4 + nnActive * 0.45}
              strokeWidth="1"
            />
            {layer.nodes.map((ny) => {
              const dist = Math.abs(signalX - layer.x);
              const nodeGlow = nnActive > 0.05 && dist < 18 ? 1 : 0.45;
              return (
                <circle
                  key={`${idx}-${ny}`}
                  cx={layer.x}
                  cy={ny}
                  r="3.6"
                  fill={idx === 0 ? "#38bdf8" : idx === 3 ? "#ef4444" : "#06b6d4"}
                  fillOpacity={nodeGlow}
                />
              );
            })}
          </g>
        ))}

        <text x="128" y="34" textAnchor="middle" className="fill-sky-300 font-mono text-[7.5px] font-bold">
          Input Layer
        </text>
        <text x="164" y="164" textAnchor="middle" className="fill-sky-300 font-mono text-[7.5px] font-bold">
          Features
        </text>
        <text x="200" y="34" textAnchor="middle" className="fill-sky-300 font-mono text-[7.5px] font-bold">
          Deep Net
        </text>
        <text x="236" y="164" textAnchor="middle" className="fill-sky-300 font-mono text-[7.5px] font-bold">
          Interpret
        </text>
      </g>

      {/* STAGE 3 & 4: Explainable AI (Grad-CAM) Output (Right) */}
      <g transform="translate(284, 44)" opacity={Math.round(outAppear * 100) / 100}>
        <g clipPath="url(#xai-leaf-out-clip)">
          <image
            href="/images/leaf.png"
            x="0"
            y="0"
            width="72"
            height="100"
            preserveAspectRatio="xMidYMid slice"
          />
          {/* Localized Grad-CAM attribution regions over leaf veins & tissue */}
          <g opacity={Math.round(heatmapReveal * 100) / 100}>
            <ellipse cx="38" cy="40" rx="18" ry="22" fill="url(#gradcam-high)" />
            <ellipse cx="26" cy="64" rx="15" ry="16" fill="url(#gradcam-med)" />
            <ellipse cx="48" cy="62" rx="12" ry="14" fill="url(#gradcam-med)" />
          </g>
        </g>
        <polygon
          points="0,12 72,0 72,88 0,100"
          fill="none"
          stroke="#ef4444"
          strokeOpacity={0.4 + heatmapReveal * 0.5}
          strokeWidth="1.4"
        />
      </g>

      {/* Output Label & Compact Importance Legend */}
      <g opacity={Math.round(outAppear * 100) / 100}>
        <text
          x="320"
          y="164"
          textAnchor="middle"
          className="fill-slate-100 font-mono text-[8.5px] font-bold"
        >
          Grad-CAM XAI
        </text>
        <g transform="translate(274, 174)">
          <circle cx="4" cy="4" r="2.8" fill="#ef4444" />
          <text x="9" y="6.5" className="fill-slate-300 font-mono text-[6.5px] font-bold">
            High
          </text>
          <circle cx="34" cy="4" r="2.8" fill="#eab308" />
          <text x="39" y="6.5" className="fill-slate-300 font-mono text-[6.5px] font-bold">
            Med
          </text>
          <circle cx="62" cy="4" r="2.8" fill="#3b82f6" />
          <text x="67" y="6.5" className="fill-slate-300 font-mono text-[6.5px] font-bold">
            Low
          </text>
        </g>
      </g>
    </svg>
  );
}
