import React from "react";
import { seeded, WINTER } from "../utils/motion";

/**
 * Gentle drifting winter snowflakes with depth parallax & soft glow
 */
export const SnowfallLayer: React.FC<{
  frame: number;
  fps: number;
  count?: number;
  speedMult?: number;
  opacity?: number;
  goldHint?: boolean;
}> = ({ frame, fps, count = 56, speedMult = 1, opacity = 0.88, goldHint = false }) => {
  const t = frame / fps;
  return (
    <g opacity={opacity}>
      {Array.from({ length: count }).map((_, i) => {
        const depth = seeded(i * 6.7);
        const xBase = seeded(i * 11.3) * 1080;
        const speed = (65 + depth * 125) * speedMult;
        const y = (seeded(i * 4.1) * 1960 + t * speed) % 1980 - 30;
        const drift = Math.sin(t * (1.2 + depth) + i * 1.9) * (18 + depth * 22);
        const r = 2.6 + depth * 6.4;
        const fill = goldHint && i % 4 === 0 ? "#FFF0B3" : "#FFFFFF";
        return (
          <circle
            key={i}
            cx={xBase + drift}
            cy={y}
            r={r}
            fill={fill}
            opacity={0.32 + depth * 0.62}
          />
        );
      })}
    </g>
  );
};

/**
 * Starry cold winter night sky with twinkling 4-point sparkles
 */
export const WinterStars: React.FC<{
  frame: number;
  fps: number;
  count?: number;
  maxY?: number;
  seedOffset?: number;
}> = ({ frame, fps, count = 45, maxY = 1050, seedOffset = 1 }) => {
  const t = frame / fps;
  return (
    <g>
      {Array.from({ length: count }).map((_, i) => {
        const s = i + seedOffset * 97;
        const x = seeded(s * 1.7) * 1040 + 20;
        const y = seeded(s * 2.9) * maxY + 35;
        const r = 2 + seeded(s * 4.3) * 4;
        const op = 0.28 + 0.7 * (0.5 + 0.5 * Math.sin(t * (1.4 + (i % 4) * 0.6) + i));
        if (i % 6 === 0) {
          const sr = r * 2.4;
          return (
            <path
              key={i}
              d={`M ${x} ${y - sr} Q ${x} ${y} ${x + sr} ${y} Q ${x} ${y} ${x} ${y + sr} Q ${x} ${y} ${x - sr} ${y} Q ${x} ${y} ${x} ${y - sr} Z`}
              fill="#FFF8DF"
              opacity={op}
            />
          );
        }
        return <circle key={i} cx={x} cy={y} r={r} fill="#EBF6FF" opacity={op} />;
      })}
    </g>
  );
};

/**
 * Cozy Illustrated Christmas Tree with glowing fairy lights, ornaments & golden star
 */
export const ChristmasTree: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  fps: number;
  lit?: boolean;
  moody?: boolean;
}> = ({ x, y, scale = 1, frame, fps, lit = true, moody = false }) => {
  const t = frame / fps;
  const leafFill = moody ? "#1F3B36" : "#2D6B52";
  const leafLight = moody ? "#2B4D46" : "#3E8768";

  const bulbs = [
    { bx: -45, by: -125, c: "#FFD166" },
    { bx: 20, by: -138, c: "#FF6B85" },
    { bx: 68, by: -115, c: "#FFD166" },
    { bx: -72, by: -215, c: "#FF6B85" },
    { bx: 0, by: -202, c: "#FFF2B2" },
    { bx: 58, by: -222, c: "#7CE6F7" },
    { bx: -38, by: -305, c: "#FFD166" },
    { bx: 32, by: -318, c: "#FF6B85" },
    { bx: -12, by: -382, c: "#FFF2B2" },
  ];

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Soft warm tree glow */}
      {lit && <circle cx={0} cy={-240} r={220} fill="#FFD27A" opacity={0.14} />}

      {/* Wooden trunk */}
      <rect
        x={-26}
        y={-62}
        width={52}
        height={68}
        rx={8}
        fill="#6B4436"
        stroke={WINTER.outline}
        strokeWidth={6}
      />

      {/* Bottom tier */}
      <path
        d="M -150 -62 Q -95 -148 0 -225 Q 95 -148 150 -62 Q 0 -46 -150 -62 Z"
        fill={leafFill}
        stroke={WINTER.outline}
        strokeWidth={6.5}
        strokeLinejoin="round"
      />
      {/* Middle tier */}
      <path
        d="M -122 -175 Q -75 -252 0 -328 Q 75 -252 122 -175 Q 0 -160 -122 -175 Z"
        fill={leafLight}
        stroke={WINTER.outline}
        strokeWidth={6.5}
        strokeLinejoin="round"
      />
      {/* Top tier */}
      <path
        d="M -88 -285 Q -46 -356 0 -430 Q 46 -356 88 -285 Q 0 -272 -88 -285 Z"
        fill={leafFill}
        stroke={WINTER.outline}
        strokeWidth={6.5}
        strokeLinejoin="round"
      />

      {/* Snow caps on boughs */}
      {!moody && (
        <g fill="#F4F9FF" opacity={0.85}>
          <path d="M -52 -345 Q 0 -370 52 -345 Q 25 -328 0 -336 Q -25 -328 -52 -345 Z" />
          <path d="M -88 -228 Q 0 -255 88 -228 Q 42 -210 0 -218 Q -42 -210 -88 -228 Z" />
        </g>
      )}

      {/* String garlands */}
      <path d="M -112 -118 Q 0 -86 112 -120" fill="none" stroke={WINTER.gold} strokeWidth={4} opacity={lit ? 0.72 : 0.25} />
      <path d="M -88 -218 Q 0 -188 88 -222" fill="none" stroke={WINTER.gold} strokeWidth={4} opacity={lit ? 0.72 : 0.25} />
      <path d="M -56 -312 Q 0 -290 56 -315" fill="none" stroke={WINTER.gold} strokeWidth={4} opacity={lit ? 0.72 : 0.25} />

      {/* Twinkling fairy bulbs */}
      {bulbs.map((b, i) => {
        const blink = lit ? 0.58 + 0.42 * Math.sin(t * 3.8 + i * 1.3) : 0.18;
        return (
          <g key={i} opacity={blink}>
            {lit && <circle cx={b.bx} cy={b.by} r={22} fill={b.c} opacity={0.28} />}
            <circle cx={b.bx} cy={b.by} r={9} fill={b.c} stroke={WINTER.outline} strokeWidth={3.5} />
          </g>
        );
      })}

      {/* Golden Tree Star */}
      <g transform="translate(0, -445)">
        {lit && <circle cx={0} cy={0} r={48} fill="#FFE599" opacity={0.34 + 0.14 * Math.sin(t * 4)} />}
        <path
          d="M 0 -32 L 9 -10 L 32 -8 L 14 7 L 20 30 L 0 17 L -20 30 L -14 7 L -32 -8 L -9 -10 Z"
          fill={lit ? WINTER.gold : "#8E7A56"}
          stroke={WINTER.outline}
          strokeWidth={5}
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
};

/**
 * Hanging Christmas Fairy String Lights across the top of rooms/streets
 */
export const FairyLightsGarland: React.FC<{
  y: number;
  frame: number;
  fps: number;
  flicker?: boolean;
}> = ({ y, frame, fps, flicker = false }) => {
  const t = frame / fps;
  const colors = ["#FFD166", "#FF6B85", "#7CE6F7", "#FFEAA7", "#6CE09B"];
  return (
    <g>
      <path
        d={`M -20 ${y} Q 270 ${y + 78} 540 ${y + 18} Q 810 ${y + 78} 1100 ${y}`}
        fill="none"
        stroke={WINTER.outline}
        strokeWidth={5.5}
      />
      {Array.from({ length: 11 }).map((_, i) => {
        const u = (i + 0.5) / 11;
        const x = u * 1080;
        const sag = Math.sin((u * 2) * Math.PI);
        const by = y + Math.abs(sag) * 44 + 8;
        const c = colors[i % colors.length];
        const pulse = flicker
          ? Math.sin(t * 22 + i * 3.1) > -0.25
            ? 0.9
            : 0.12
          : 0.65 + 0.35 * Math.sin(t * 3.2 + i * 1.1);
        return (
          <g key={i} opacity={pulse}>
            <circle cx={x} cy={by} r={24} fill={c} opacity={0.28} />
            <ellipse cx={x} cy={by} rx={8} ry={11} fill={c} stroke={WINTER.outline} strokeWidth={3.5} />
          </g>
        );
      })}
    </g>
  );
};

/**
 * Vintage Glowing Golden Train Ticket prop ("Just one ticket...")
 */
export const GoldenTicketProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotation?: number;
  glow?: number;
}> = ({ x, y, scale = 1, rotation = 0, glow = 0.6 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`}>
    <ellipse cx={0} cy={0} rx={138} ry={78} fill="#FFE394" opacity={0.34 * glow} />
    {/* Notched ticket silhouette */}
    <path
      d="M -105 -46 L 105 -46 L 105 -16 A 16 16 0 0 0 105 16 L 105 46 L -105 46 L -105 16 A 16 16 0 0 0 -105 -16 Z"
      fill="#FFD166"
      stroke={WINTER.outline}
      strokeWidth={6}
      strokeLinejoin="round"
    />
    {/* Inner decorative border */}
    <rect
      x={-84}
      y={-32}
      width={168}
      height={64}
      rx={6}
      fill="none"
      stroke="#A86522"
      strokeWidth={3.5}
      strokeDasharray="8 6"
    />
    {/* Ticket text */}
    <text
      x={0}
      y={-4}
      textAnchor="middle"
      fill={WINTER.outline}
      fontSize={22}
      fontWeight={800}
      fontFamily="Fredoka, sans-serif"
      letterSpacing={2}
    >
      ONE WAY
    </text>
    <text
      x={0}
      y={21}
      textAnchor="middle"
      fill="#8A4814"
      fontSize={16}
      fontWeight={800}
      fontFamily="Nunito, sans-serif"
      letterSpacing={3}
    >
      ★ TICKET ★
    </text>
  </g>
);
