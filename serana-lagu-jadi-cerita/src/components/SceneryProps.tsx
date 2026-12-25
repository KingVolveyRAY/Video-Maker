import React from "react";
import { PALETTE, seeded } from "../utils/motion";

/**
 * Twinkling night sky with stars and subtle 4-point sparkles
 */
export const StarField: React.FC<{
  frame: number;
  fps: number;
  count?: number;
  maxY?: number;
  seedOffset?: number;
  tint?: string;
}> = ({ frame, fps, count = 46, maxY = 1100, seedOffset = 1, tint = "#FFF6DF" }) => {
  const t = frame / fps;
  return (
    <g>
      {Array.from({ length: count }).map((_, i) => {
        const s = i + seedOffset * 100;
        const x = seeded(s * 1.13) * 1040 + 20;
        const y = seeded(s * 2.41) * maxY + 30;
        const r = 2 + seeded(s * 3.7) * 4.5;
        const speed = 1.1 + seeded(s * 4.9) * 2.2;
        const phase = seeded(s * 5.3) * Math.PI * 2;
        const opacity = 0.25 + 0.72 * (0.5 + 0.5 * Math.sin(t * speed + phase));
        const isSparkle = i % 7 === 0;

        if (isSparkle) {
          const sr = r * 2.3;
          return (
            <path
              key={i}
              d={`M ${x} ${y - sr} Q ${x} ${y} ${x + sr} ${y} Q ${x} ${y} ${x} ${y + sr} Q ${x} ${y} ${x - sr} ${y} Q ${x} ${y} ${x} ${y - sr} Z`}
              fill={tint}
              opacity={opacity}
            />
          );
        }
        return <circle key={i} cx={x} cy={y} r={r} fill={tint} opacity={opacity} />;
      })}
    </g>
  );
};

/**
 * Soft drifting twilight clouds with clean layered cartoon silhouettes
 */
export const SoftClouds: React.FC<{
  frame: number;
  fps: number;
  color: string;
  highlightColor?: string;
  opacity?: number;
  yOffset?: number;
}> = ({ frame, fps, color, highlightColor = "#FFFFFF", opacity = 0.35, yOffset = 0 }) => {
  const drift = (frame / fps) * 8;
  const clouds = [
    { x: 140, y: 420 + yOffset, s: 1.15, speed: 0.7 },
    { x: 760, y: 510 + yOffset, s: 1.35, speed: -0.55 },
    { x: 430, y: 690 + yOffset, s: 0.95, speed: 0.45 },
    { x: 920, y: 340 + yOffset, s: 0.85, speed: -0.6 },
  ];

  return (
    <g opacity={opacity}>
      {clouds.map((c, idx) => {
        const cx = c.x + drift * c.speed;
        return (
          <g key={idx} transform={`translate(${cx}, ${c.y}) scale(${c.s})`}>
            <path
              d="M -120 20 Q -125 -15 -88 -20 Q -72 -58 -24 -52 Q 16 -72 56 -38 Q 98 -42 115 -8 Q 140 0 132 25 L -120 25 Z"
              fill={color}
            />
            <path
              d="M -90 12 Q -82 -14 -50 -16 Q -32 -40 8 -34 Q 36 -48 64 -20"
              fill="none"
              stroke={highlightColor}
              strokeWidth={4}
              strokeLinecap="round"
              opacity={0.25}
            />
          </g>
        );
      })}
    </g>
  );
};

/**
 * Iconic @lagujadicerita shimmering horizon water with animated moon/sun ripples
 */
export const ShimmeringSea: React.FC<{
  frame: number;
  fps: number;
  horizonY: number;
  topColor: string;
  bottomColor: string;
  shimmerColor: string;
  sunX?: number;
}> = ({ frame, fps, horizonY, topColor, bottomColor, shimmerColor, sunX = 540 }) => {
  const t = frame / fps;
  const seaH = 1920 - horizonY;
  const id = `seaGrad_${horizonY}`;

  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={topColor} />
          <stop offset="45%" stopColor={bottomColor} />
          <stop offset="100%" stopColor="#1B1330" />
        </linearGradient>
      </defs>

      {/* Main water body */}
      <rect x={0} y={horizonY} width={1080} height={seaH} fill={`url(#${id})`} />

      {/* Subtle horizon line glow */}
      <rect
        x={0}
        y={horizonY - 2}
        width={1080}
        height={6}
        fill={shimmerColor}
        opacity={0.4}
      />

      {/* Horizontal water wave ripples */}
      {Array.from({ length: 28 }).map((_, i) => {
        const depth = i / 27;
        const y = horizonY + 18 + Math.pow(depth, 1.45) * (seaH - 40);
        const w = 100 + depth * 280;
        const sway = Math.sin(t * (1.2 + (i % 4) * 0.35) + i * 1.4) * (16 + depth * 24);
        const x =
          (i % 3 === 0 ? sunX : seeded(i * 19.1) * 920 + 80) + sway - w / 2;
        const h = 4 + depth * 7;
        const isCenterGlow = i % 3 === 0;
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width={isCenterGlow ? w * (0.95 - depth * 0.35) : w * 0.65}
            height={h}
            rx={h / 2}
            fill={isCenterGlow ? shimmerColor : "#FFFFFF"}
            opacity={isCenterGlow ? 0.28 + (1 - depth) * 0.38 : 0.08 + (1 - depth) * 0.09}
          />
        );
      })}
    </g>
  );
};

/**
 * Diagonal moody twilight rain streaks
 */
export const RainLayer: React.FC<{
  frame: number;
  fps: number;
  count?: number;
  intensity?: number;
  color?: string;
}> = ({ frame, fps, count = 48, intensity = 1, color = "#B9E8FF" }) => {
  const t = frame / fps;
  return (
    <g opacity={0.48 * intensity}>
      {Array.from({ length: count }).map((_, i) => {
        const xBase = seeded(i * 7.13) * 1240 - 60;
        const speed = 780 + seeded(i * 13.7) * 520;
        const yRaw = (seeded(i * 3.19) * 2100 + t * speed) % 2100 - 100;
        const x = xBase - yRaw * 0.14;
        const len = 34 + seeded(i * 5.4) * 44;
        return (
          <line
            key={i}
            x1={x}
            y1={yRaw}
            x2={x - len * 0.14}
            y2={yRaw + len}
            stroke={color}
            strokeWidth={2.4 + seeded(i * 9.2) * 1.6}
            strokeLinecap="round"
            opacity={0.3 + seeded(i * 2.1) * 0.6}
          />
        );
      })}
    </g>
  );
};

/**
 * Floating glowing golden sky lanterns (iconic @lagujadicerita1 motif!)
 */
export const SkyLanterns: React.FC<{
  frame: number;
  fps: number;
  count?: number;
  riseBoost?: number;
  maxY?: number;
}> = ({ frame, fps, count = 26, riseBoost = 1, maxY = 935 }) => {
  const t = frame / fps;
  const span = maxY + 120;
  return (
    <g>
      {Array.from({ length: count }).map((_, i) => {
        const depth = seeded(i * 11.3); // 0 = far, 1 = close
        const scale = 0.34 + depth * 0.78;
        const xBase = 55 + seeded(i * 4.7) * 970;
        const yStart = maxY - seeded(i * 8.9) * span;
        const speed = (22 + depth * 38) * riseBoost;
        const y = ((yStart - t * speed) % span + span) % span - 110;
        const sway = Math.sin(t * (0.9 + depth * 0.6) + i * 2.1) * (14 + depth * 12);
        const rot = Math.sin(t * 1.1 + i) * 5;
        const flicker = 0.82 + 0.18 * Math.sin(t * 7 + i * 3.3);
        const edgeFade = Math.min(
          1,
          Math.max(0, (maxY - y) / 90),
          Math.max(0, (y + 80) / 140)
        );

        return (
          <g
            key={i}
            transform={`translate(${xBase + sway}, ${y}) rotate(${rot}) scale(${scale})`}
            opacity={(0.58 + depth * 0.42) * edgeFade}
          >
            {/* Outer warm radial glow */}
            <circle cx={0} cy={0} r={54} fill="#FFAF40" opacity={0.18 * flicker} />
            <circle cx={0} cy={4} r={34} fill="#FFE082" opacity={0.28 * flicker} />
            {/* Lantern body */}
            <path
              d="M -22 -28 Q 0 -38 22 -28 L 16 24 Q 0 30 -16 24 Z"
              fill="#FFB347"
              stroke={PALETTE.outline}
              strokeWidth={4}
              strokeLinejoin="round"
            />
            {/* Inner bright flame gradient look */}
            <ellipse cx={0} cy={6} rx={12} ry={16} fill="#FFF3B0" opacity={0.9 * flicker} />
            <ellipse cx={0} cy={14} rx={7} ry={8} fill="#FFFFFF" opacity={0.85 * flicker} />
            {/* Bottom rim */}
            <ellipse
              cx={0}
              cy={24}
              rx={15}
              ry={4}
              fill="#D47A24"
              stroke={PALETTE.outline}
              strokeWidth={3}
            />
          </g>
        );
      })}
    </g>
  );
};

/**
 * Cute bold-outlined origami Paper Boat with optional glowing mini-heart inside
 */
export const PaperBoat: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotation?: number;
  withHeart?: boolean;
}> = ({ x, y, scale = 1, rotation = 0, withHeart = true }) => {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`}>
      {/* Soft water reflection under boat */}
      <ellipse cx={0} cy={52} rx={115} ry={16} fill="#FFE6A3" opacity={0.25} />
      {/* Center sail triangle */}
      <path
        d="M -42 0 L 0 -72 L 42 0 Z"
        fill="#FFFBF5"
        stroke={PALETTE.outline}
        strokeWidth={6}
        strokeLinejoin="round"
      />
      {/* Shadow side of sail */}
      <path d="M 0 -72 L 42 0 L 0 0 Z" fill="#E8DFD5" opacity={0.7} />
      <path
        d="M -42 0 L 0 -72 L 42 0 Z"
        fill="none"
        stroke={PALETTE.outline}
        strokeWidth={6}
        strokeLinejoin="round"
      />
      {/* Left & right hull wings */}
      <path
        d="M -118 -8 L -42 0 L 42 0 L 118 -8 L 82 48 L -82 48 Z"
        fill="#F5EEE6"
        stroke={PALETTE.outline}
        strokeWidth={6.5}
        strokeLinejoin="round"
      />
      {/* Fold crease */}
      <path
        d="M -118 -8 L 0 28 L 118 -8"
        fill="none"
        stroke={PALETTE.outline}
        strokeWidth={4.5}
        strokeLinejoin="round"
        opacity={0.7}
      />
      <line
        x1={0}
        y1={28}
        x2={0}
        y2={48}
        stroke={PALETTE.outline}
        strokeWidth={4.5}
        opacity={0.65}
      />
      {/* Tiny drawn heart on hull */}
      {withHeart && (
        <path
          d="M 0 18 C 0 12 -10 10 -10 18 C -10 24 0 30 0 32 C 0 30 10 24 10 18 C 10 10 0 12 0 18 Z"
          fill="#F28599"
          stroke={PALETTE.outline}
          strokeWidth={2.5}
        />
      )}
    </g>
  );
};

/**
 * Floating stardust & memory petals
 */
export const StardustPetals: React.FC<{
  frame: number;
  fps: number;
  count?: number;
  colorA?: string;
  colorB?: string;
  direction?: "up" | "down";
}> = ({
  frame,
  fps,
  count = 30,
  colorA = "#FFD166",
  colorB = "#F7A8B8",
  direction = "up",
}) => {
  const t = frame / fps;
  return (
    <g>
      {Array.from({ length: count }).map((_, i) => {
        const s = i + 50;
        const xBase = seeded(s * 3.1) * 1040 + 20;
        const speed = 45 + seeded(s * 5.7) * 95;
        const rawY = seeded(s * 2.3) * 1850;
        const y =
          direction === "up"
            ? ((rawY - t * speed) % 1920 + 1920) % 1920
            : (rawY + t * speed) % 1920;
        const drift = Math.sin(t * 1.4 + i) * 32;
        const rot = t * (40 + (i % 5) * 20) + i * 37;
        const isPetal = i % 3 !== 0;
        const col = i % 2 === 0 ? colorA : colorB;
        const op = 0.4 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.5 + i));

        if (isPetal) {
          return (
            <ellipse
              key={i}
              cx={xBase + drift}
              cy={y}
              rx={7 + (i % 4) * 2}
              ry={4 + (i % 3) * 1.5}
              fill={col}
              opacity={op}
              transform={`rotate(${rot} ${xBase + drift} ${y})`}
            />
          );
        }
        return (
          <circle
            key={i}
            cx={xBase + drift}
            cy={y}
            r={3.5 + (i % 4) * 1.4}
            fill={col}
            opacity={op}
          />
        );
      })}
    </g>
  );
};

/**
 * Floating cute 4-point sparkles / tiny pink hearts
 */
export const FloatingHearts: React.FC<{
  frame: number;
  fps: number;
  originX: number;
  originY: number;
  count?: number;
  color?: string;
}> = ({ frame, fps, originX, originY, count = 4, color = "#FF8FA3" }) => {
  const t = frame / fps;
  return (
    <g>
      {Array.from({ length: count }).map((_, i) => {
        const cycle = ((t * 0.55 + i / count) % 1);
        const y = originY - cycle * 155;
        const x = originX + Math.sin(cycle * Math.PI * 2 + i * 1.7) * 28 + (i - 1.5) * 26;
        const sc = Math.sin(cycle * Math.PI) * (0.65 + (i % 2) * 0.3);
        const op = Math.sin(cycle * Math.PI);
        return (
          <g key={i} transform={`translate(${x}, ${y}) scale(${sc})`} opacity={op}>
            <path
              d="M 0 -4 C 0 -18 -22 -20 -22 -4 C -22 10 0 22 0 26 C 0 22 22 10 22 -4 C 22 -20 0 -18 0 -4 Z"
              fill={color}
              stroke={PALETTE.outline}
              strokeWidth={4.5}
              strokeLinejoin="round"
            />
          </g>
        );
      })}
    </g>
  );
};
