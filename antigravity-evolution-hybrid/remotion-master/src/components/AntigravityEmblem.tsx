import React from "react";
import { Easing } from "remotion";

export const AG = {
  lightBg: "#F4F7FC",
  darkBg: "#070B14",
  surface: "#0F172A",
  inkDark: "#0F172A",
  inkLight: "#F8FAFC",
  muted: "#94A3B8",
  cobalt: "#3B82F6",
  cobaltDeep: "#1D4ED8",
  cyan: "#38BDF8",
  indigo: "#6366F1",
} as const;

export const EASE = {
  smooth: Easing.bezier(0.22, 1, 0.36, 1),
  inOut: Easing.bezier(0.45, 0, 0.55, 1),
  snap: Easing.bezier(0.16, 1, 0.3, 1),
} as const;

export function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

export function mix(a: number, b: number, t: number): number {
  return a + (b - a) * clamp01(t);
}

/**
 * Handcrafted Google Antigravity Orbital Prism Emblem (12 Sculpted Radiating Blades)
 */
export const AntigravityEmblem: React.FC<{
  x: number;
  y: number;
  scale?: number;
  unfold?: number;
  rotation?: number;
  mode?: "light" | "dark";
}> = ({ x, y, scale = 1, unfold = 1, rotation = 0, mode = "dark" }) => {
  const rays = 12;
  const primary = mode === "light" ? "#2563EB" : "#38BDF8";
  const secondary = mode === "light" ? "#3B82F6" : "#3B82F6";

  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${rotation.toFixed(2)}) scale(${scale.toFixed(3)})`}>
      {/* Ambient orbital halo */}
      <circle cx={0} cy={0} r={96 * clamp01(unfold)} fill={primary} opacity={mode === "light" ? 0.12 : 0.2} />
      {Array.from({ length: rays }).map((_, i) => {
        const threshold = i / rays;
        const rayProgress = clamp01((unfold - threshold * 0.72) / 0.28);
        if (rayProgress <= 0.01) return null;
        const deg = (i * 360) / rays;
        const len = mix(10, 68, rayProgress);
        const w = i % 2 === 0 ? 7.2 : 5.4;
        return (
          <g key={i} transform={`rotate(${deg})`} opacity={rayProgress.toFixed(3)}>
            <rect
              x={(-w / 2).toFixed(2)}
              y={(-14 - len).toFixed(2)}
              width={w.toFixed(2)}
              height={len.toFixed(2)}
              rx={(w / 2).toFixed(2)}
              fill={i % 2 === 0 ? primary : secondary}
            />
          </g>
        );
      })}
      {/* Precision Center Core */}
      <circle cx={0} cy={0} r={(10 * clamp01(unfold)).toFixed(2)} fill={mode === "light" ? "#1D4ED8" : "#F8FAFC"} />
    </g>
  );
};
