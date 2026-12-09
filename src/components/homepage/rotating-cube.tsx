"use client";

import * as React from "react";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Pt2 {
  x: number;
  y: number;
}

// 8 corners of the outer wireframe bounding cube
const CUBE_VERTS: Vec3[] = [
  { x: -1, y: -1, z: -1 },
  { x: 1, y: -1, z: -1 },
  { x: 1, y: 1, z: -1 },
  { x: -1, y: 1, z: -1 },
  { x: -1, y: -1, z: 1 },
  { x: 1, y: -1, z: 1 },
  { x: 1, y: 1, z: 1 },
  { x: -1, y: 1, z: 1 },
];

const CUBE_EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 0], // back face
  [4, 5], [5, 6], [6, 7], [7, 4], // front face
  [0, 4], [1, 5], [2, 6], [3, 7], // connectors
];

const CUBE_FACES: [number, number, number, number][] = [
  [4, 5, 6, 7],
  [1, 0, 3, 2],
  [5, 1, 2, 6],
  [0, 4, 7, 3],
  [0, 1, 5, 4],
  [3, 7, 6, 2],
];

interface SpectralBandDef {
  id: string;
  label: string;
  y: number; // vertical position inside cube (-1 top to +1 bottom)
  xMin: number;
  xMax: number;
  zMin: number;
  zMax: number;
  stroke: string;
  palette: string[];
}

const BAND_PLANES: SpectralBandDef[] = [
  {
    id: "base",
    label: "BASE IMAGE",
    y: 0.88,
    xMin: -0.9,
    xMax: 0.9,
    zMin: -0.9,
    zMax: 0.9,
    stroke: "#34d399",
    palette: ["#15803d", "#22c55e", "#166534", "#4ade80"],
  },
  {
    id: "nir",
    label: "NIR BAND",
    y: 0.36,
    xMin: -0.84,
    xMax: 0.12,
    zMin: -0.1,
    zMax: 0.84,
    stroke: "#e879f9",
    palette: ["#a21caf", "#e879f9", "#c026d3", "#f0abfc"],
  },
  {
    id: "red-edge",
    label: "RED EDGE BAND",
    y: 0.08,
    xMin: -0.35,
    xMax: 0.65,
    zMin: -0.45,
    zMax: 0.55,
    stroke: "#22d3ee",
    palette: ["#0284c7", "#06b6d4", "#22d3ee", "#0ea5e9"],
  },
  {
    id: "thermal",
    label: "THERMAL BAND",
    y: -0.24,
    xMin: -0.05,
    xMax: 0.86,
    zMin: -0.82,
    zMax: 0.15,
    stroke: "#fb923c",
    palette: ["#ea580c", "#f97316", "#dc2626", "#fbbf24"],
  },
  {
    id: "swir",
    label: "SWIR BAND",
    y: -0.58,
    xMin: -0.62,
    xMax: 0.58,
    zMin: -0.62,
    zMax: 0.58,
    stroke: "#facc15",
    palette: ["#eab308", "#f59e0b", "#a855f7", "#fde047"],
  },
];

function rotate3D(v: Vec3, ax: number, ay: number): Vec3 {
  // Yaw (Y-axis) then Pitch (X-axis) for natural turntable feel
  const cosY = Math.cos(ay);
  const sinY = Math.sin(ay);
  const x1 = v.x * cosY + v.z * sinY;
  const z1 = -v.x * sinY + v.z * cosY;

  const cosX = Math.cos(ax);
  const sinX = Math.sin(ax);
  const y2 = v.y * cosX - z1 * sinX;
  const z2 = v.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

function projectPt(v: Vec3, cx = 230, cy = 240, scale = 104, dist = 5.2): Pt2 {
  const f = dist / (dist - v.z);
  return {
    x: Math.round((cx + v.x * scale * f) * 100) / 100,
    y: Math.round((cy + v.y * scale * f) * 100) / 100,
  };
}

function toPointsStr(pts: Pt2[]): string {
  return pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
}

function bilerpQuad(
  xMin: number,
  xMax: number,
  zMin: number,
  zMax: number,
  y: number,
  u0: number,
  u1: number,
  v0: number,
  v1: number
): Vec3[] {
  const x0 = xMin + (xMax - xMin) * u0;
  const x1 = xMin + (xMax - xMin) * u1;
  const z0 = zMin + (zMax - zMin) * v0;
  const z1 = zMin + (zMax - zMin) * v1;
  return [
    { x: x0, y, z: z0 },
    { x: x1, y, z: z0 },
    { x: x1, y, z: z1 },
    { x: x0, y, z: z1 },
  ];
}

export function RotatingCube() {
  const [state, setState] = React.useState({
    ax: -0.44,
    ay: 0.62,
    t: 0,
  });
  const hoveredRef = React.useRef(false);
  const pointerTarget = React.useRef({ ax: -0.44, speedY: 0.006 });

  React.useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let rafId = 0;
    const tick = () => {
      setState((prev) => ({
        ax: prev.ax + (pointerTarget.current.ax - prev.ax) * 0.06,
        ay: prev.ay + pointerTarget.current.speedY,
        t: prev.t + 0.032,
      }));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!hoveredRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerTarget.current = {
      ax: -0.44 + ny * 0.45,
      speedY: nx * 0.025,
    };
  };

  const { ax, ay, t } = state;

  // Transform cube vertices
  const tVerts = CUBE_VERTS.map((v) => rotate3D(v, ax, ay));
  const pVerts = tVerts.map((v) => projectPt(v));

  // Cube edges depth-sorted
  const edges = CUBE_EDGES.map(([a, b]) => ({
    a: pVerts[a],
    b: pVerts[b],
    avgZ: (tVerts[a].z + tVerts[b].z) / 2,
  })).sort((e1, e2) => e1.avgZ - e2.avgZ);

  // Cube faces subtle translucent glass
  const glassFaces = CUBE_FACES.map((indices) => {
    const avgZ = indices.reduce((s, i) => s + tVerts[i].z, 0) / 4;
    const pts = toPointsStr(indices.map((i) => pVerts[i]));
    return { avgZ, pts };
  }).sort((f1, f2) => f1.avgZ - f2.avgZ);

  // Drone 3D flight path hovering & flying gracefully on top of the cube
  const droneCenter: Vec3 = {
    x: 0.48 * Math.cos(t * 0.85),
    y: -1.16 + 0.06 * Math.sin(t * 2.1),
    z: 0.48 * Math.sin(t * 0.85),
  };

  // Drone local orientation gently banks into its flight path
  const bankX = 0.08 * Math.sin(t * 0.85);
  const bankZ = -0.08 * Math.cos(t * 0.85);

  const transformDronePt = (local: Vec3): Vec3 => {
    // Apply slight bank
    const bx = local.x * Math.cos(bankZ) - local.y * Math.sin(bankZ);
    const by1 = local.x * Math.sin(bankZ) + local.y * Math.cos(bankZ);
    const by = by1 * Math.cos(bankX) - local.z * Math.sin(bankX);
    const bz = by1 * Math.sin(bankX) + local.z * Math.cos(bankX);

    return rotate3D(
      {
        x: droneCenter.x + bx,
        y: droneCenter.y + by,
        z: droneCenter.z + bz,
      },
      ax,
      ay
    );
  };

  const tDroneCenter = transformDronePt({ x: 0, y: 0, z: 0 });
  const pDroneCenter = projectPt(tDroneCenter);

  // 4 quadcopter rotor positions
  const rotorOffsets: Vec3[] = [
    { x: -0.24, y: -0.02, z: -0.24 },
    { x: 0.24, y: -0.02, z: -0.24 },
    { x: 0.24, y: -0.02, z: 0.24 },
    { x: -0.24, y: -0.02, z: 0.24 },
  ];

  const rotors = rotorOffsets.map((off, idx) => {
    const tPos = transformDronePt(off);
    const pPos = projectPt(tPos);
    // Animated spinning propeller endpoints
    const spin = t * 14 + idx * 1.1;
    const b1 = projectPt(
      transformDronePt({
        x: off.x + 0.14 * Math.cos(spin),
        y: off.y - 0.02,
        z: off.z + 0.14 * Math.sin(spin),
      })
    );
    const b2 = projectPt(
      transformDronePt({
        x: off.x - 0.14 * Math.cos(spin),
        y: off.y - 0.02,
        z: off.z - 0.14 * Math.sin(spin),
      })
    );
    return { pPos, b1, b2, z: tPos.z };
  });

  // Drone hyperspectral scanning beam projected down onto the base crop field
  const scanTargetCorners: Vec3[] = [
    { x: droneCenter.x - 0.42, y: 0.88, z: droneCenter.z - 0.42 },
    { x: droneCenter.x + 0.42, y: 0.88, z: droneCenter.z - 0.42 },
    { x: droneCenter.x + 0.42, y: 0.88, z: droneCenter.z + 0.42 },
    { x: droneCenter.x - 0.42, y: 0.88, z: droneCenter.z + 0.42 },
  ].map((v) => ({
    x: Math.max(-0.88, Math.min(0.88, v.x)),
    y: v.y,
    z: Math.max(-0.88, Math.min(0.88, v.z)),
  }));

  const pScanTarget = scanTargetCorners.map((v) => projectPt(rotate3D(v, ax, ay)));
  const pDroneSensor = projectPt(transformDronePt({ x: 0, y: 0.07, z: 0 }));

  // Build depth-sorted spectral planes with mini heatmap / crop row tiles
  const spectralLayers = BAND_PLANES.map((band) => {
    const corners = [
      { x: band.xMin, y: band.y, z: band.zMin },
      { x: band.xMax, y: band.y, z: band.zMin },
      { x: band.xMax, y: band.y, z: band.zMax },
      { x: band.xMin, y: band.y, z: band.zMax },
    ].map((v) => rotate3D(v, ax, ay));

    const avgZ = corners.reduce((s, c) => s + c.z, 0) / 4;
    const pCorners = corners.map((c) => projectPt(c));

    // Sub-cells for authentic spectral/crop-row look
    const rows = band.id === "base" ? 6 : 4;
    const cols = band.id === "base" ? 6 : 4;
    const tiles: { pts: string; color: string; opacity: number }[] = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const u0 = c / cols;
        const u1 = (c + 1) / cols;
        const v0 = r / rows;
        const v1 = (r + 1) / rows;
        const quad = bilerpQuad(
          band.xMin,
          band.xMax,
          band.zMin,
          band.zMax,
          band.y,
          u0,
          u1,
          v0,
          v1
        ).map((pt) => projectPt(rotate3D(pt, ax, ay)));

        const color =
          band.id === "base"
            ? r % 2 === 0
              ? band.palette[1]
              : band.palette[2]
            : band.palette[(r * 3 + c * 5) % band.palette.length];

        tiles.push({
          pts: toPointsStr(quad),
          color,
          opacity: band.id === "base" ? (r % 2 === 0 ? 0.85 : 0.45) : 0.68,
        });
      }
    }

    // Label anchor on the front-most corner
    const labelPt = pCorners.reduce((best, cur) =>
      cur.y > best.y ? cur : best
    );

    return {
      ...band,
      avgZ,
      outlinePts: toPointsStr(pCorners),
      tiles,
      labelPt,
    };
  }).sort((a, b) => a.avgZ - b.avgZ);

  return (
    <div className="relative flex w-full items-center justify-center">
      <svg
        viewBox="0 0 460 460"
        className="h-auto w-full max-w-[340px] cursor-grab select-none active:cursor-grabbing sm:max-w-[400px] lg:max-w-[440px]"
        role="img"
        aria-label="3D Hyperspectral Imaging Cube with Flying Agricultural Drone"
        onMouseEnter={() => {
          hoveredRef.current = true;
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => {
          hoveredRef.current = false;
          pointerTarget.current = { ax: -0.44, speedY: 0.006 };
        }}
      >
        <defs>
          <filter id="neon-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="scan-beam" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        {/* Back wireframe edges */}
        {edges
          .filter((e) => e.avgZ <= 0)
          .map((e, i) => (
            <line
              key={`be-${i}`}
              x1={e.a.x}
              y1={e.a.y}
              x2={e.b.x}
              y2={e.b.y}
              stroke="#38bdf8"
              strokeOpacity="0.35"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          ))}

        {/* Back glass faces (very subtle, transparent background) */}
        {glassFaces
          .filter((f) => f.avgZ <= 0)
          .map((f, i) => (
            <polygon
              key={`bf-${i}`}
              points={f.pts}
              fill="#0ea5e9"
              fillOpacity="0.04"
            />
          ))}

        {/* Drone scanning beam cone projecting onto the base crop field */}
        {pScanTarget.map((corner, i) => {
          const next = pScanTarget[(i + 1) % 4];
          return (
            <polygon
              key={`beam-${i}`}
              points={`${pDroneSensor.x.toFixed(1)},${pDroneSensor.y.toFixed(1)} ${corner.x.toFixed(1)},${corner.y.toFixed(1)} ${next.x.toFixed(1)},${next.y.toFixed(1)}`}
              fill="url(#scan-beam)"
            />
          );
        })}
        <polygon
          points={toPointsStr(pScanTarget)}
          fill="#22d3ee"
          fillOpacity="0.18"
          stroke="#38bdf8"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />

        {/* Depth-sorted internal spectral band planes */}
        {spectralLayers.map((layer) => (
          <g key={layer.id}>
            {layer.tiles.map((tile, idx) => (
              <polygon
                key={idx}
                points={tile.pts}
                fill={tile.color}
                fillOpacity={tile.opacity}
              />
            ))}
            <polygon
              points={layer.outlinePts}
              fill="none"
              stroke={layer.stroke}
              strokeWidth="1.6"
              filter="url(#neon-glow)"
            />
            <text
              x={layer.labelPt.x}
              y={Math.round((layer.labelPt.y + 12) * 100) / 100}
              textAnchor="middle"
              className="fill-slate-700 text-[8.5px] font-bold tracking-wider dark:fill-slate-200"
            >
              {layer.label}
            </text>
          </g>
        ))}

        {/* Front glass faces */}
        {glassFaces
          .filter((f) => f.avgZ > 0)
          .map((f, i) => (
            <polygon
              key={`ff-${i}`}
              points={f.pts}
              fill="#38bdf8"
              fillOpacity="0.04"
            />
          ))}

        {/* Front wireframe edges */}
        {edges
          .filter((e) => e.avgZ > 0)
          .map((e, i) => (
            <line
              key={`fe-${i}`}
              x1={e.a.x}
              y1={e.a.y}
              x2={e.b.x}
              y2={e.b.y}
              stroke="#0284c7"
              strokeOpacity="0.85"
              strokeWidth="2"
              strokeLinecap="round"
              filter="url(#neon-glow)"
            />
          ))}

        {/* Flying Hyperspectral Drone on top of the cube */}
        <g>
          {/* Quadcopter arms */}
          {rotors.map((r, i) => (
            <line
              key={`arm-${i}`}
              x1={pDroneCenter.x}
              y1={pDroneCenter.y}
              x2={r.pPos.x}
              y2={r.pPos.y}
              stroke="#1e293b"
              strokeWidth="3"
              strokeLinecap="round"
            />
          ))}

          {/* Drone central fuselage & hyperspectral sensor */}
          <ellipse
            cx={pDroneCenter.x}
            cy={pDroneCenter.y}
            rx="14"
            ry="8"
            fill="#0f172a"
            stroke="#38bdf8"
            strokeWidth="1.6"
          />
          <circle
            cx={pDroneSensor.x}
            cy={pDroneSensor.y}
            r="4.2"
            fill="#22d3ee"
            filter="url(#neon-glow)"
          />

          {/* 4 Spinning Propellers & Rotor Hubs */}
          {rotors.map((r, i) => (
            <g key={`rotor-${i}`}>
              <ellipse
                cx={r.pPos.x}
                cy={r.pPos.y}
                rx="13"
                ry="5"
                fill="#38bdf8"
                fillOpacity="0.18"
                stroke="#38bdf8"
                strokeOpacity="0.6"
                strokeWidth="1"
              />
              <line
                x1={r.b1.x}
                y1={r.b1.y}
                x2={r.b2.x}
                y2={r.b2.y}
                stroke="#0ea5e9"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx={r.pPos.x} cy={r.pPos.y} r="2.8" fill="#0f172a" />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
