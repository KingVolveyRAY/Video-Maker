import React from "react";
import { ANGIN, seeded } from "../utils/motion";

/**
 * Iconic Spinning Dutch Windmill ("Negara Angin" hero landmark!)
 */
export const DutchWindmillProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  globalSec: number;
  spinSpeed?: number;
}> = ({ x, y, scale = 1, globalSec, spinSpeed = 32 }) => {
  const angle = (globalSec * spinSpeed) % 360;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Warm backlight aura */}
      <circle cx={0} cy={-260} r={220} fill={ANGIN.gold} opacity={0.14} />

      {/* Traditional tapered Dutch windmill tower */}
      <path
        d="M -112 0 L -74 -310 L 74 -310 L 112 0 Z"
        fill="#4A3E59"
        stroke={ANGIN.outline}
        strokeWidth={7.5}
        strokeLinejoin="round"
      />
      {/* Wooden gallery deck balcony */}
      <rect x={-124} y={-148} width={248} height={22} rx={6} fill="#6E524E" stroke={ANGIN.outline} strokeWidth={5.5} />
      {/* Domed thatched cap */}
      <path
        d="M -84 -304 C -84 -384 84 -384 84 -304 Z"
        fill="#322A44"
        stroke={ANGIN.outline}
        strokeWidth={7.5}
        strokeLinejoin="round"
      />
      {/* Glowing warm arched door & window */}
      <path d="M -28 0 L -28 -68 A 28 28 0 0 1 28 -68 L 28 0 Z" fill="#FFE6A3" stroke={ANGIN.outline} strokeWidth={5} />
      <rect x={-22} y={-240} width={44} height={52} rx={8} fill="#FFE6A3" stroke={ANGIN.outline} strokeWidth={5} />
      <line x1={0} y1={-240} x2={0} y2={-188} stroke={ANGIN.outline} strokeWidth={3.5} />
      <line x1={-22} y1={-214} x2={22} y2={-214} stroke={ANGIN.outline} strokeWidth={3.5} />

      {/* Continuously Rotating 4 Lattice Windmill Blades */}
      <g transform={`translate(0, -315) rotate(${angle})`}>
        {[0, 90, 180, 270].map((deg) => (
          <g key={deg} transform={`rotate(${deg})`}>
            {/* Main wooden spar */}
            <line x1={0} y1={0} x2={0} y2={-240} stroke={ANGIN.outline} strokeWidth={11} strokeLinecap="round" />
            <line x1={0} y1={0} x2={0} y2={-240} stroke="#D9B482" strokeWidth={5} strokeLinecap="round" />
            {/* Lattice sail panel */}
            <rect
              x={8}
              y={-232}
              width={48}
              height={165}
              rx={4}
              fill="rgba(255, 244, 224, 0.22)"
              stroke={ANGIN.outline}
              strokeWidth={4.5}
            />
            {[0, 1, 2, 3, 4].map((r) => (
              <line key={r} x1={8} y1={-202 + r * 32} x2={56} y2={-202 + r * 32} stroke={ANGIN.outline} strokeWidth={3} />
            ))}
          </g>
        ))}
        <circle cx={0} cy={0} r={18} fill={ANGIN.gold} stroke={ANGIN.outline} strokeWidth={5.5} />
      </g>
    </g>
  );
};

/**
 * Illustrated Commercial Airplane cruising smoothly above sunset clouds ("Mabur dhuwur, 11.000 km")
 */
export const AirplaneProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotation?: number;
  globalSec: number;
}> = ({ x, y, scale = 1, rotation = -8, globalSec }) => {
  const hoverY = Math.sin(globalSec * 2.2) * 8;
  return (
    <g transform={`translate(${x}, ${y + hoverY}) rotate(${rotation}) scale(${scale})`}>
      {/* Glowing golden contrail ribbons */}
      <path d="M -390 18 Q -240 12 -110 8" fill="none" stroke="#FFF4D4" strokeWidth={12} strokeLinecap="round" opacity={0.42} />
      <path d="M -350 32 Q -210 24 -95 16" fill="none" stroke="#BEE8FF" strokeWidth={6} strokeLinecap="round" opacity={0.35} />

      {/* Back wing */}
      <path d="M 10 -12 L -56 -72 L -20 -72 L 56 -12 Z" fill="#C4D6EB" stroke={ANGIN.outline} strokeWidth={5} strokeLinejoin="round" />
      {/* Tail fin */}
      <path d="M -112 -12 L -144 -72 L -110 -72 L -74 -16 Z" fill={ANGIN.tulipRed} stroke={ANGIN.outline} strokeWidth={5.5} strokeLinejoin="round" />
      {/* Fuselage */}
      <path
        d="M -126 0 C -126 -24 -76 -30 48 -30 C 118 -30 156 -8 156 4 C 156 18 118 24 48 24 L -102 22 C -122 20 -126 12 -126 0 Z"
        fill="#FFFBF5"
        stroke={ANGIN.outline}
        strokeWidth={6}
        strokeLinejoin="round"
      />
      {/* Cockpit & glowing passenger windows */}
      <path d="M 102 -18 Q 134 -16 142 -4 L 102 -4 Z" fill="#4B7BA6" stroke={ANGIN.outline} strokeWidth={4} />
      {[-55, -28, -1, 26, 53].map((wx) => (
        <circle key={wx} cx={wx} cy={-6} r={5.5} fill={ANGIN.gold} stroke={ANGIN.outline} strokeWidth={2.5} />
      ))}
      {/* Front wing */}
      <path d="M 18 8 L -52 68 L -14 68 L 68 8 Z" fill="#DCE8F5" stroke={ANGIN.outline} strokeWidth={5.5} strokeLinejoin="round" />
    </g>
  );
};

/**
 * Illustrated Dutch Tulip Flower ("kembang tulip ning taman")
 */
export const DutchTulipProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  color?: string;
  swayOffset?: number;
  globalSec: number;
}> = ({ x, y, scale = 1, color = ANGIN.tulipRed, swayOffset = 0, globalSec }) => {
  const sway = Math.sin(globalSec * 2.1 + swayOffset) * 6;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${sway}) scale(${scale})`}>
      <line x1={0} y1={0} x2={0} y2={-95} stroke={ANGIN.tulipLeaf} strokeWidth={8} strokeLinecap="round" />
      <path d="M 0 -22 Q -38 -48 -28 -82 Q -8 -58 0 -32 Z" fill={ANGIN.tulipLeaf} stroke={ANGIN.outline} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 0 -18 Q 36 -44 26 -76 Q 8 -54 0 -28 Z" fill={ANGIN.tulipLeaf} stroke={ANGIN.outline} strokeWidth={4} strokeLinejoin="round" />
      {/* Cupped tulip petals */}
      <path
        d="M 0 -86 C -32 -90 -38 -134 -18 -148 C -6 -136 0 -122 0 -122 C 0 -122 6 -136 18 -148 C 38 -134 32 -90 0 -86 Z"
        fill={color}
        stroke={ANGIN.outline}
        strokeWidth={5}
        strokeLinejoin="round"
      />
      <path
        d="M -14 -92 C -16 -118 -6 -144 0 -152 C 6 -144 16 -118 14 -92 Z"
        fill={ANGIN.tulipBright}
        opacity={0.75}
      />
    </g>
  );
};

/**
 * Continuous Blowing Dutch Winter Snow & Frosted Tulip Petals
 */
export const WinterWindParticles: React.FC<{
  globalSec: number;
  snowCount?: number;
  petalCount?: number;
  opacity?: number;
}> = ({ globalSec, snowCount = 46, petalCount = 16, opacity = 0.88 }) => (
  <g opacity={opacity}>
    {Array.from({ length: snowCount }).map((_, i) => {
      const s = i * 17;
      const speedX = 110 + seeded(s + 1) * 110;
      const speedY = 70 + seeded(s + 2) * 80;
      const x = ((globalSec * speedX + seeded(s + 3) * 1240) % 1240) - 80;
      const y = ((globalSec * speedY + seeded(s + 4) * 2040) % 2040) - 60;
      const r = 2.4 + seeded(s + 5) * 4.0;
      return <circle key={`s-${i}`} cx={x} cy={y} r={r} fill="#EAF7FF" opacity={0.45 + seeded(s + 6) * 0.45} />;
    })}

    {Array.from({ length: petalCount }).map((_, i) => {
      const s = i * 29;
      const speedX = 140 + seeded(s + 1) * 120;
      const speedY = 55 + seeded(s + 2) * 65;
      const x = ((globalSec * speedX + seeded(s + 3) * 1260) % 1260) - 90;
      const y = ((globalSec * speedY + seeded(s + 4) * 2040) % 2040) - 60;
      const rot = globalSec * (50 + seeded(s + 5) * 55) + i * 35;
      const sc = 0.55 + seeded(s + 6) * 0.65;
      return (
        <g key={`p-${i}`} transform={`translate(${x}, ${y}) rotate(${rot}) scale(${sc})`}>
          <path
            d="M 0 -16 C 14 -12 16 8 0 16 C -16 8 -14 -12 0 -16 Z"
            fill={i % 3 === 0 ? ANGIN.tulipGold : ANGIN.tulipRed}
            stroke={ANGIN.outline}
            strokeWidth={3}
          />
        </g>
      );
    })}
  </g>
);

export const FrostStars: React.FC<{
  globalSec: number;
  count?: number;
  maxY?: number;
  opacity?: number;
  seedOffset?: number;
}> = ({ globalSec, count = 46, maxY = 1020, opacity = 1, seedOffset = 1 }) => (
  <g opacity={opacity}>
    {Array.from({ length: count }).map((_, i) => {
      const s = i + seedOffset * 100;
      const x = seeded(s + 1) * 1060 + 10;
      const y = seeded(s + 2) * (maxY - 60) + 40;
      const r = 1.6 + seeded(s + 3) * 2.9;
      const twinkle = 0.28 + 0.72 * (0.5 + 0.5 * Math.sin(globalSec * (1.2 + seeded(s + 4) * 1.8) + s));
      return <circle key={i} cx={x} cy={y} r={r} fill={seeded(s + 5) > 0.6 ? "#FFF5CC" : "#D6F0FF"} opacity={twinkle} />;
    })}
  </g>
);
