import React from "react";
import { KOTA, mix, seeded } from "../utils/motion";

/**
 * Cute Pastel Mint-Teal Vintage Vespa Scooter for the Sunset Guitar Solo Cruise!
 */
export const MintVespaProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  globalSec: number;
}> = ({ x, y, scale = 1, globalSec }) => {
  const wheelSpin = (globalSec * 420) % 360;
  const bounce = Math.sin(globalSec * 14) * 3;

  return (
    <g transform={`translate(${x}, ${y + bounce}) scale(${scale})`}>
      <ellipse cx={0} cy={14} rx={165} ry={18} fill="#181026" opacity={0.28} />

      {/* Rear & Front Wheels */}
      {[-96, 102].map((wx) => (
        <g key={wx} transform={`translate(${wx}, -26) rotate(${wheelSpin})`}>
          <circle cx={0} cy={0} r={34} fill="#2A2636" stroke={KOTA.outline} strokeWidth={6} />
          <circle cx={0} cy={0} r={18} fill="#FFF5E6" stroke={KOTA.outline} strokeWidth={4} />
          <line x1={-15} y1={0} x2={15} y2={0} stroke={KOTA.outline} strokeWidth={3.5} />
          <line x1={0} y1={-15} x2={0} y2={15} stroke={KOTA.outline} strokeWidth={3.5} />
        </g>
      ))}

      {/* Main Mint-Teal Scooter Body */}
      <path
        d="M -138 -32 C -144 -86 -82 -106 -26 -96 L 16 -46 L 68 -46 L 94 -128 L 122 -128 L 128 -44 C 148 -42 150 -22 128 -20 L -116 -20 C -134 -20 -138 -24 -138 -32 Z"
        fill={KOTA.mint}
        stroke={KOTA.outline}
        strokeWidth={6.5}
        strokeLinejoin="round"
      />
      {/* Vintage curved rear fender accent */}
      <path d="M -120 -58 Q -84 -80 -44 -58" fill="none" stroke={KOTA.mintDark} strokeWidth={7} strokeLinecap="round" />

      {/* Warm Tan Leather Seat */}
      <rect x={-114} y={-112} width={118} height={24} rx={12} fill="#A3684E" stroke={KOTA.outline} strokeWidth={5.5} />

      {/* Handlebar & Glowing Headlight Beam */}
      <polygon points="122,-130 460,-210 460,-20 122,-110" fill={KOTA.gold} opacity={0.22} />
      <circle cx={116} cy={-126} r={18} fill="#FFF6C4" stroke={KOTA.outline} strokeWidth={5} />
      <line x1={96} y1={-136} x2={72} y2={-144} stroke={KOTA.outline} strokeWidth={7} strokeLinecap="round" />
    </g>
  );
};

/**
 * Pastel Sunset City Skyline Silhouette with Glowing Warm Windows
 */
export const SunsetCitySkyline: React.FC<{
  yBase?: number;
  fill?: string;
  windowColor?: string;
}> = ({ yBase = 1230, fill = "#2A244A", windowColor = "#FFE196" }) => {
  const bldgs = [
    { x: -20, w: 120, h: 280 },
    { x: 110, w: 96, h: 210 },
    { x: 220, w: 135, h: 320 },
    { x: 370, w: 105, h: 235 },
    { x: 490, w: 150, h: 350 },
    { x: 655, w: 112, h: 260 },
    { x: 780, w: 145, h: 310 },
    { x: 940, w: 155, h: 270 },
  ];

  return (
    <g>
      {bldgs.map((b, idx) => (
        <g key={idx}>
          <rect x={b.x} y={yBase - b.h} width={b.w} height={b.h + 80} rx={8} fill={fill} />
          {/* Warm glowing apartment windows */}
          {Array.from({ length: 4 }).map((_, row) =>
            Array.from({ length: 2 }).map((__, col) => (
              <rect
                key={`${row}-${col}`}
                x={b.x + 22 + col * (b.w * 0.44)}
                y={yBase - b.h + 32 + row * 48}
                width={18}
                height={24}
                rx={3}
                fill={windowColor}
                opacity={(idx + row + col) % 3 === 0 ? 0.25 : 0.72}
              />
            ))
          )}
        </g>
      ))}
    </g>
  );
};

/**
 * Cozy Hanging Bistro Fairy Lights Garland
 */
export const FairyGarland: React.FC<{
  y: number;
  sag?: number;
  globalSec: number;
  count?: number;
}> = ({ y, sag = 64, globalSec, count = 11 }) => {
  const sway = Math.sin(globalSec * 1.4) * 7;
  return (
    <g>
      <path d={`M -40 ${y} Q 540 ${y + sag + sway} 1120 ${y}`} fill="none" stroke={KOTA.outline} strokeWidth={4.2} />
      {Array.from({ length: count }).map((_, i) => {
        const u = (i + 0.5) / count;
        const bx = mix(-40, 1120, u);
        const by = y + 4 * u * (1 - u) * (sag + sway);
        const glow = 0.65 + 0.35 * Math.sin(globalSec * 3.0 + i * 0.85);
        return (
          <g key={i} transform={`translate(${bx}, ${by + 9})`}>
            <circle cx={0} cy={0} r={24} fill={KOTA.gold} opacity={0.28 * glow} />
            <circle cx={0} cy={0} r={8} fill="#FFF7D6" stroke={KOTA.outline} strokeWidth={2.5} />
          </g>
        );
      })}
    </g>
  );
};

/**
 * Floating Warm Hearts & Golden Sparkles driven continuously by globalSec
 */
export const FloatingLoveSparkles: React.FC<{
  globalSec: number;
  count?: number;
  opacity?: number;
  speed?: number;
}> = ({ globalSec, count = 30, opacity = 0.88, speed = 46 }) => (
  <g opacity={opacity}>
    {Array.from({ length: count }).map((_, i) => {
      const s = i * 27;
      const baseX = seeded(s + 1) * 1040 + 20;
      const sp = speed * (0.55 + seeded(s + 2) * 0.85);
      const y = 1980 - ((globalSec * sp + seeded(s + 3) * 2040) % 2040);
      const x = baseX + Math.sin(globalSec * (0.7 + seeded(s + 4) * 0.7) + i) * 32;
      const pulse = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(globalSec * 2.4 + i));
      const isHeart = i % 5 === 0;
      const sc = 0.5 + seeded(s + 5) * 0.55;

      return (
        <g key={i} transform={`translate(${x}, ${y}) scale(${sc})`} opacity={pulse}>
          {isHeart ? (
            <path
              d="M 0 -5 C -4 -14 -16 -12 -16 -2 C -16 8 -6 15 0 20 C 6 15 16 8 16 -2 C 16 -12 4 -14 0 -5 Z"
              fill={KOTA.rose}
              stroke={KOTA.outline}
              strokeWidth={3}
            />
          ) : (
            <>
              <circle cx={0} cy={0} r={10} fill={KOTA.gold} opacity={0.24} />
              <circle cx={0} cy={0} r={4.2} fill="#FFF8DC" />
            </>
          )}
        </g>
      );
    })}
  </g>
);

export const SunsetStars: React.FC<{
  globalSec: number;
  count?: number;
  maxY?: number;
  opacity?: number;
  seedOffset?: number;
}> = ({ globalSec, count = 42, maxY = 880, opacity = 0.85, seedOffset = 1 }) => (
  <g opacity={opacity}>
    {Array.from({ length: count }).map((_, i) => {
      const s = i + seedOffset * 100;
      const x = seeded(s + 1) * 1060 + 10;
      const y = seeded(s + 2) * (maxY - 60) + 40;
      const r = 1.6 + seeded(s + 3) * 2.8;
      const twinkle = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(globalSec * (1.2 + seeded(s + 4) * 1.7) + s));
      return <circle key={i} cx={x} cy={y} r={r} fill="#FFF7DE" opacity={twinkle} />;
    })}
  </g>
);

export const PastelClouds: React.FC<{
  globalSec: number;
  color?: string;
  opacity?: number;
  yOffset?: number;
}> = ({ globalSec, color = "#F4B196", opacity = 0.42, yOffset = 0 }) => {
  const items = [
    { x0: 150, y: 460, s: 1.15, sp: 11 },
    { x0: 660, y: 540, s: 0.95, sp: 8.5 },
    { x0: 960, y: 420, s: 1.2, sp: 12.5 },
  ];
  return (
    <g opacity={opacity}>
      {items.map((c, idx) => {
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
