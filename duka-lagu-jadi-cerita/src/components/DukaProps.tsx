import React from "react";
import { clamp01, DUKA, mix, seeded } from "../utils/motion";

/**
 * Continuous Twinkling Starfield driven by globalSec — zero reset or pop across dissolves!
 */
export const ContinuousStars: React.FC<{
  globalSec: number;
  count?: number;
  maxY?: number;
  opacity?: number;
  seedOffset?: number;
}> = ({ globalSec, count = 48, maxY = 1150, opacity = 1, seedOffset = 10 }) => {
  return (
    <g opacity={opacity}>
      {Array.from({ length: count }).map((_, i) => {
        const s = i + seedOffset * 100;
        const x = seeded(s + 1) * 1060 + 10;
        const y = seeded(s + 2) * (maxY - 60) + 40;
        const r = 1.6 + seeded(s + 3) * 3.1;
        const phase = seeded(s + 4) * Math.PI * 2;
        const speed = 1.1 + seeded(s + 5) * 1.9;
        const twinkle = 0.28 + 0.72 * (0.5 + 0.5 * Math.sin(globalSec * speed + phase));
        const isGold = seeded(s + 6) > 0.62;
        const isSparkle = seeded(s + 7) > 0.84;

        return (
          <g key={i} transform={`translate(${x}, ${y})`} opacity={twinkle}>
            {isSparkle ? (
              <path
                d={`M 0 ${-r * 2.5} Q 0 0 ${r * 2.5} 0 Q 0 0 0 ${r * 2.5} Q 0 0 ${-r * 2.5} 0 Q 0 0 0 ${-r * 2.5} Z`}
                fill={isGold ? DUKA.gold : "#FFF8EE"}
              />
            ) : (
              <circle cx={0} cy={0} r={r} fill={isGold ? "#FFE6A8" : "#E5EEFF"} />
            )}
          </g>
        );
      })}
    </g>
  );
};

/**
 * Continuous Twilight Rain driven by globalSec — silky 60fps slanted drops with zero jumps
 */
export const ContinuousRain: React.FC<{
  globalSec: number;
  count?: number;
  opacity?: number;
  speedMult?: number;
}> = ({ globalSec, count = 56, opacity = 0.55, speedMult = 1 }) => {
  return (
    <g opacity={opacity}>
      {Array.from({ length: count }).map((_, i) => {
        const startX = seeded(i * 11 + 1) * 1240 - 60;
        const speed = (680 + seeded(i * 11 + 2) * 340) * speedMult;
        const phase = seeded(i * 11 + 3) * 2100;
        const len = 30 + seeded(i * 11 + 4) * 38;
        const y = ((globalSec * speed + phase) % 2100) - 90;
        const x = startX - y * 0.14;
        const strokeW = 1.8 + seeded(i * 11 + 5) * 1.8;

        return (
          <line
            key={i}
            x1={x}
            y1={y}
            x2={x - len * 0.14}
            y2={y + len}
            stroke={i % 3 === 0 ? "#BEE9FF" : "#97B8E8"}
            strokeWidth={strokeW}
            strokeLinecap="round"
            opacity={0.35 + seeded(i * 11 + 6) * 0.45}
          />
        );
      })}
    </g>
  );
};

/**
 * Continuous Drifting Feathers (for Broken Wings & Finale transformation!)
 */
export const DriftingFeathers: React.FC<{
  globalSec: number;
  count?: number;
  opacity?: number;
  goldenGlow?: number; // 0 = white-silver feathers, 1 = glowing kintsugi gold feathers
  direction?: "down" | "up";
}> = ({ globalSec, count = 22, opacity = 0.9, goldenGlow = 0, direction = "down" }) => {
  const g = clamp01(goldenGlow);
  return (
    <g opacity={opacity}>
      {Array.from({ length: count }).map((_, i) => {
        const baseX = seeded(i * 17 + 1) * 1020 + 30;
        const speedY = 65 + seeded(i * 17 + 2) * 75;
        const phaseY = seeded(i * 17 + 3) * 2100;
        const rawY = (globalSec * speedY + phaseY) % 2100;
        const y = direction === "down" ? rawY - 90 : 2010 - rawY;
        const swayAmp = 36 + seeded(i * 17 + 4) * 44;
        const swayFreq = 0.7 + seeded(i * 17 + 5) * 0.7;
        const x = baseX + Math.sin(globalSec * swayFreq + i * 1.9) * swayAmp;
        const rot = Math.sin(globalSec * swayFreq * 1.15 + i * 2.3) * 42 + (seeded(i * 17 + 6) - 0.5) * 60;
        const sc = 0.55 + seeded(i * 17 + 7) * 0.65;

        return (
          <g key={i} transform={`translate(${x}, ${y}) rotate(${rot}) scale(${sc})`}>
            {g > 0.15 && (
              <ellipse cx={0} cy={0} rx={28} ry={13} fill={DUKA.gold} opacity={g * 0.34} />
            )}
            <path
              d="M -26 2 C -14 -12 8 -14 28 -2 C 14 10 -8 12 -26 2 Z"
              fill={g > 0.5 ? "#FFF1BF" : DUKA.wingLight}
              stroke={DUKA.outline}
              strokeWidth={3.4}
              strokeLinejoin="round"
            />
            <path
              d="M -28 3 Q 0 -1 24 -2"
              fill="none"
              stroke={g > 0.5 ? DUKA.goldDeep : "#9BA1C4"}
              strokeWidth={2.2}
              strokeLinecap="round"
            />
          </g>
        );
      })}
    </g>
  );
};

/**
 * Continuous Floating Glowing Motes / Stardust / Fireflies
 */
export const FloatingStardust: React.FC<{
  globalSec: number;
  count?: number;
  color?: string;
  secondaryColor?: string;
  opacity?: number;
  riseSpeed?: number;
}> = ({
  globalSec,
  count = 32,
  color = DUKA.gold,
  secondaryColor = DUKA.crimsonGlow,
  opacity = 0.85,
  riseSpeed = 46,
}) => {
  return (
    <g opacity={opacity}>
      {Array.from({ length: count }).map((_, i) => {
        const baseX = seeded(i * 23 + 1) * 1060 + 10;
        const speed = riseSpeed * (0.55 + seeded(i * 23 + 2) * 0.9);
        const phase = seeded(i * 23 + 3) * 2040;
        const y = 1980 - ((globalSec * speed + phase) % 2040);
        const x = baseX + Math.sin(globalSec * (0.6 + seeded(i * 23 + 4) * 0.8) + i) * 28;
        const r = 2.6 + seeded(i * 23 + 5) * 4.8;
        const pulse = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(globalSec * 2.2 + i * 1.4));
        const fill = i % 3 === 0 ? secondaryColor : color;

        return (
          <g key={i} transform={`translate(${x}, ${y})`} opacity={pulse}>
            <circle cx={0} cy={0} r={r * 2.6} fill={fill} opacity={0.22} />
            <circle cx={0} cy={0} r={r} fill={fill} />
          </g>
        );
      })}
    </g>
  );
};

/**
 * Soft continuously drifting twilight clouds
 */
export const ContinuousClouds: React.FC<{
  globalSec: number;
  color?: string;
  opacity?: number;
  yOffset?: number;
}> = ({ globalSec, color = "#3A2C5E", opacity = 0.45, yOffset = 0 }) => {
  const clouds = [
    { x0: 140, y: 420, s: 1.15, sp: 11 },
    { x0: 660, y: 510, s: 0.95, sp: 8.5 },
    { x0: 950, y: 370, s: 1.25, sp: 13 },
    { x0: 360, y: 650, s: 0.85, sp: 7.5 },
  ];

  return (
    <g opacity={opacity}>
      {clouds.map((c, idx) => {
        const x = ((c.x0 + globalSec * c.sp) % 1460) - 190;
        return (
          <g key={idx} transform={`translate(${x}, ${c.y + yOffset}) scale(${c.s})`}>
            <path
              d="M -110 20 Q -120 -16 -80 -22 Q -62 -56 -14 -48 Q 22 -72 64 -44 Q 108 -42 114 -4 Q 134 14 106 30 L -96 30 Q -122 28 -110 20 Z"
              fill={color}
            />
          </g>
        );
      })}
    </g>
  );
};

/**
 * Luminous Crescent Moon with serene halo
 */
export const CrescentMoon: React.FC<{
  x: number;
  y: number;
  scale?: number;
  globalSec: number;
  glowOpacity?: number;
}> = ({ x, y, scale = 1, globalSec, glowOpacity = 0.22 }) => {
  const breathe = 1 + Math.sin(globalSec * 1.1) * 0.04;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <circle cx={0} cy={0} r={92 * breathe} fill="#FFEAB5" opacity={glowOpacity * 0.55} />
      <circle cx={0} cy={0} r={62 * breathe} fill="#FFF2C6" opacity={glowOpacity} />
      <path
        d="M 12 -46 A 48 48 0 1 0 48 30 A 37 37 0 1 1 12 -46 Z"
        fill="#FFF5D4"
        stroke={DUKA.outline}
        strokeWidth={5}
        strokeLinejoin="round"
      />
    </g>
  );
};

/**
 * Iconic Glass Heart Lantern — smoothly cracks or mends with kintsugi gold!
 */
export const GlassHeartProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  globalSec: number;
  crack?: number; // 0..1
  kintsugi?: number; // 0..1
  splitGap?: number; // 0..1 separates halves slightly
  glow?: number;
}> = ({
  x,
  y,
  scale = 1,
  globalSec,
  crack = 0,
  kintsugi = 0,
  splitGap = 0,
  glow = 0.85,
}) => {
  const pulse = 1 + Math.sin(globalSec * 3.1) * 0.03;
  const g = clamp01(kintsugi);
  const c = clamp01(crack);
  const gap = clamp01(splitGap) * 18;
  const tilt = clamp01(splitGap) * 8;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * pulse})`}>
      {/* Soft radial ambient glow */}
      <circle
        cx={0}
        cy={6}
        r={96}
        fill={g > 0.35 ? DUKA.gold : DUKA.crimson}
        opacity={0.22 * glow}
      />
      <circle
        cx={0}
        cy={6}
        r={62}
        fill={g > 0.35 ? "#FFE8A3" : DUKA.crimsonGlow}
        opacity={0.28 * glow}
      />

      {/* Left Heart Half */}
      <g transform={`translate(${-gap}, 0) rotate(${-tilt})`}>
        <path
          d="M 0 -22 C -14 -56 -72 -54 -72 -12 C -72 28 -26 56 0 74 L -6 46 L 8 22 L -10 -2 Z"
          fill={DUKA.crimson}
          stroke={DUKA.outline}
          strokeWidth={6}
          strokeLinejoin="round"
        />
        <path
          d="M -48 -24 Q -52 -4 -36 14"
          fill="none"
          stroke="#FFC2D2"
          strokeWidth={6}
          strokeLinecap="round"
          opacity={0.65}
        />
      </g>

      {/* Right Heart Half */}
      <g transform={`translate(${gap}, 0) rotate(${tilt})`}>
        <path
          d="M 0 -22 C 14 -56 72 -54 72 -12 C 72 28 26 56 0 74 L -6 46 L 8 22 L -10 -2 Z"
          fill="#DF4768"
          stroke={DUKA.outline}
          strokeWidth={6}
          strokeLinejoin="round"
        />
      </g>

      {/* Crack seam or glowing kintsugi gold seam */}
      {c > 0.02 && (
        <g opacity={c}>
          <path
            d="M 0 -22 L -10 -2 L 8 22 L -6 46 L 0 74"
            fill="none"
            stroke={g > 0.15 ? DUKA.gold : "#1B1128"}
            strokeWidth={mix(5.5, 9, g)}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {g > 0.15 && (
            <path
              d="M 0 -22 L -10 -2 L 8 22 L -6 46 L 0 74"
              fill="none"
              stroke="#FFF9DC"
              strokeWidth={3.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={g}
            />
          )}
        </g>
      )}
    </g>
  );
};

/**
 * Glowing Translucent Memory Polaroid Card showing cozy iconographic scenes of Arka & Nadia
 */
export const MemoryFrameCard: React.FC<{
  x: number;
  y: number;
  rotation: number;
  scale?: number;
  opacity?: number;
  variant: "umbrella" | "coffee" | "stars" | "laugh";
}> = ({ x, y, rotation, scale = 1, opacity = 1, variant }) => {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`} opacity={opacity}>
      {/* Warm outer aura */}
      <rect x={-96} y={-114} width={192} height={228} rx={18} fill={DUKA.gold} opacity={0.18} />
      {/* Cream polaroid card */}
      <rect
        x={-84}
        y={-102}
        width={168}
        height={204}
        rx={14}
        fill="#FFF8EC"
        stroke={DUKA.outline}
        strokeWidth={5.5}
      />
      {/* Warm illustrated inner viewport */}
      <rect
        x={-68}
        y={-86}
        width={136}
        height={132}
        rx={8}
        fill={variant === "stars" ? "#24224A" : variant === "umbrella" ? "#3B4A78" : "#F5CFA4"}
        stroke={DUKA.outline}
        strokeWidth={4}
      />

      {variant === "umbrella" && (
        <g transform="translate(0, -16)">
          <path d="M -42 -10 C -36 -48 36 -48 42 -10 Z" fill={DUKA.crimson} stroke={DUKA.outline} strokeWidth={4} />
          <line x1={0} y1={-10} x2={0} y2={38} stroke={DUKA.outline} strokeWidth={4} />
          <circle cx={-18} cy={22} r={14} fill={DUKA.skin} stroke={DUKA.outline} strokeWidth={3.5} />
          <circle cx={18} cy={24} r={13} fill={DUKA.skin} stroke={DUKA.outline} strokeWidth={3.5} />
          <path d="M -22 21 Q -18 27 -14 21" fill="none" stroke={DUKA.outline} strokeWidth={2.6} strokeLinecap="round" />
          <path d="M 14 23 Q 18 29 22 23" fill="none" stroke={DUKA.outline} strokeWidth={2.6} strokeLinecap="round" />
        </g>
      )}

      {variant === "coffee" && (
        <g transform="translate(0, -14)">
          {/* Two warm steaming mugs */}
          <rect x={-44} y={0} width={34} height={32} rx={7} fill="#FFFDF8" stroke={DUKA.outline} strokeWidth={4} />
          <rect x={10} y={0} width={34} height={32} rx={7} fill={DUKA.crimsonGlow} stroke={DUKA.outline} strokeWidth={4} />
          <path d="M -30 -8 Q -24 -22 -30 -32" fill="none" stroke="#FFF6EA" strokeWidth={3.8} strokeLinecap="round" />
          <path d="M 26 -8 Q 32 -22 26 -32" fill="none" stroke="#FFF6EA" strokeWidth={3.8} strokeLinecap="round" />
          <path d="M 0 -22 C -4 -30 -14 -28 -14 -20 C -14 -12 0 -4 0 -4 C 0 -4 14 -12 14 -20 C 14 -28 4 -30 0 -22 Z" fill={DUKA.crimson} />
        </g>
      )}

      {variant === "stars" && (
        <g transform="translate(0, -20)">
          <circle cx={-34} cy={-32} r={3.5} fill={DUKA.gold} />
          <circle cx={38} cy={-26} r={4} fill={DUKA.gold} />
          <polygon
            points="0,-44 4,-34 15,-34 6,-27 9,-16 0,-23 -9,-16 -6,-27 -15,-34 -4,-34"
            fill={DUKA.gold}
          />
          <circle cx={-16} cy={22} r={16} fill={DUKA.arkaHair} stroke={DUKA.outline} strokeWidth={3.5} />
          <circle cx={18} cy={24} r={15} fill={DUKA.nadiaHair} stroke={DUKA.outline} strokeWidth={3.5} />
        </g>
      )}

      {variant === "laugh" && (
        <g transform="translate(0, -18)">
          {/* Radiant golden sunset + two happy laughing silhouettes */}
          <circle cx={0} cy={-8} r={34} fill="#FFE599" opacity={0.8} />
          <circle cx={-20} cy={14} r={19} fill={DUKA.skin} stroke={DUKA.outline} strokeWidth={3.8} />
          <circle cx={20} cy={16} r={18} fill={DUKA.skin} stroke={DUKA.outline} strokeWidth={3.8} />
          <path d="M -29 12 Q -25 5 -21 12 M -17 12 Q -13 5 -9 12" fill="none" stroke={DUKA.outline} strokeWidth={3} strokeLinecap="round" />
          <path d="M 11 14 Q 15 7 19 14 M 23 14 Q 27 7 31 14" fill="none" stroke={DUKA.outline} strokeWidth={3} strokeLinecap="round" />
          <path d="M -25 22 Q -20 28 -15 22" fill="none" stroke={DUKA.outline} strokeWidth={3} strokeLinecap="round" />
          <path d="M 15 24 Q 20 30 25 24" fill="none" stroke={DUKA.outline} strokeWidth={3} strokeLinecap="round" />
        </g>
      )}

      {/* Subtle handwritten line at bottom of polaroid */}
      <line x1={-40} y1={72} x2={40} y2={72} stroke="#D5C1B0" strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};
