import React from "react";
import { clamp01, mix, PULANG, seeded } from "../utils/motion";

/**
 * Glowing Golden Compass pointing steadily toward Home ("terus mencari arah")
 */
export const GoldenCompassProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  globalSec: number;
  /** Target bearing in degrees (needle settles smoothly toward Home!) */
  needleDeg?: number;
  glow?: number;
}> = ({ x, y, scale = 1, globalSec, needleDeg = -32, glow = 1 }) => {
  const wobble = Math.sin(globalSec * 3.8) * 6;
  const g = clamp01(glow);
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <circle cx={0} cy={0} r={118} fill={PULANG.gold} opacity={0.2 * g} />
      <circle cx={0} cy={0} r={82} fill={PULANG.beaconCore} opacity={0.22 * g} />
      {/* Brass rim */}
      <circle cx={0} cy={0} r={70} fill="#C98A3E" stroke={PULANG.outline} strokeWidth={6} />
      <circle cx={0} cy={0} r={56} fill="#1B253A" stroke={PULANG.outline} strokeWidth={4.5} />
      {/* Cardinal ticks */}
      {[0, 90, 180, 270].map((deg) => (
        <line
          key={deg}
          x1={0}
          y1={-48}
          x2={0}
          y2={-36}
          stroke={PULANG.gold}
          strokeWidth={4}
          strokeLinecap="round"
          transform={`rotate(${deg})`}
        />
      ))}
      {/* Glowing Home Needle */}
      <g transform={`rotate(${needleDeg + wobble})`}>
        <polygon points="0,-42 10,0 0,8 -10,0" fill={PULANG.gold} stroke={PULANG.outline} strokeWidth={3} strokeLinejoin="round" />
        <polygon points="0,42 9,0 0,-6 -9,0" fill="#7CA8C4" stroke={PULANG.outline} strokeWidth={3} strokeLinejoin="round" />
        <circle cx={0} cy={0} r={7} fill="#FFF8DC" stroke={PULANG.outline} strokeWidth={3} />
      </g>
      {/* Top brass ring */}
      <circle cx={0} cy={-80} r={12} fill="none" stroke="#C98A3E" strokeWidth={6} />
    </g>
  );
};

/**
 * Radiant Open Doorway of Home ("Pintu ini 'kan s'lalu terbuka / Lihatlah terang")
 */
export const GlowingHomeDoorway: React.FC<{
  x: number;
  y: number;
  scale?: number;
  globalSec: number;
  /** 0 = cracked ajar, 1 = wide open pouring golden sunrise light */
  openness?: number;
}> = ({ x, y, scale = 1, globalSec, openness = 1 }) => {
  const o = clamp01(openness);
  const pulse = 1 + Math.sin(globalSec * 2.4) * 0.03;
  const doorSwing = mix(0.88, 0.28, o);

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Massive warm sunrise rays spilling out of the doorway */}
      <polygon
        points={`-95,-320 95,-320 ${460 * o + 120},240 ${-460 * o - 120},240`}
        fill={PULANG.gold}
        opacity={0.22 * o * pulse}
      />
      <circle cx={0} cy={-160} r={240 * pulse} fill={PULANG.gold} opacity={0.22 * o} />
      <circle cx={0} cy={-160} r={155 * pulse} fill={PULANG.beaconCore} opacity={0.34 * o} />

      {/* Outer timber door frame */}
      <rect x={-106} y={-338} width={212} height={344} rx={16} fill="#5C3B34" stroke={PULANG.outline} strokeWidth={7.5} />
      {/* Glowing golden interior threshold */}
      <rect x={-86} y={-318} width={172} height={320} rx={8} fill={PULANG.beaconCore} stroke={PULANG.outline} strokeWidth={5} />
      <rect x={-72} y={-304} width={144} height={296} rx={6} fill={PULANG.gold} opacity={0.52} />

      {/* Swinging Wooden Door Panel hinged on left */}
      <g transform={`translate(-86, -318) scale(${doorSwing}, 1)`}>
        <rect x={0} y={0} width={172} height={320} rx={6} fill="#7B4E42" stroke={PULANG.outline} strokeWidth={6} />
        <rect x={24} y={28} width={124} height={116} rx={8} fill="#663E35" stroke={PULANG.outline} strokeWidth={4} />
        <rect x={24} y={168} width={124} height={122} rx={8} fill="#663E35" stroke={PULANG.outline} strokeWidth={4} />
        <circle cx={146} cy={164} r={10} fill={PULANG.gold} stroke={PULANG.outline} strokeWidth={4} />
      </g>
    </g>
  );
};

/**
 * Cozy Glowing Home Cottage Silhouette perched on a hillside ("Tak ada tempat seindah rumah")
 */
export const CozyHomeCottage: React.FC<{
  x: number;
  y: number;
  scale?: number;
  globalSec: number;
}> = ({ x, y, scale = 1, globalSec }) => {
  const smokeWave = Math.sin(globalSec * 1.8) * 14;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Warm Hearth Aura */}
      <circle cx={0} cy={-95} r={220} fill={PULANG.gold} opacity={0.24} />
      {/* Chimney & cozy rising hearth smoke */}
      <path
        d={`M 92 -232 Q ${108 + smokeWave} -278 ${82 - smokeWave} -325 T 104 -390`}
        fill="none"
        stroke="#FFEED2"
        strokeWidth={14}
        strokeLinecap="round"
        opacity={0.35}
      />
      <rect x={72} y={-238} width={40} height={82} rx={5} fill="#6E443B" stroke={PULANG.outline} strokeWidth={6} />
      {/* Cottage main walls */}
      <rect x={-148} y={-165} width={296} height={170} rx={10} fill="#F2DEC4" stroke={PULANG.outline} strokeWidth={7} />
      {/* Warm pitched terracotta roof */}
      <path
        d="M -182 -152 L 0 -276 L 182 -152 Z"
        fill={PULANG.terracotta}
        stroke={PULANG.outline}
        strokeWidth={7.5}
        strokeLinejoin="round"
      />
      {/* Glowing warm arched doorway */}
      <path
        d="M -32 5 L -32 -78 A 32 32 0 0 1 32 -78 L 32 5 Z"
        fill="#FFF3BF"
        stroke={PULANG.outline}
        strokeWidth={5.5}
      />
      {/* Two glowing golden windows */}
      <rect x={-118} y={-112} width={58} height={58} rx={8} fill="#FFE394" stroke={PULANG.outline} strokeWidth={5} />
      <line x1={-89} y1={-112} x2={-89} y2={-54} stroke={PULANG.outline} strokeWidth={4} />
      <line x1={-118} y1={-83} x2={-60} y2={-83} stroke={PULANG.outline} strokeWidth={4} />

      <rect x={60} y={-112} width={58} height={58} rx={8} fill="#FFE394" stroke={PULANG.outline} strokeWidth={5} />
      <line x1={89} y1={-112} x2={89} y2={-54} stroke={PULANG.outline} strokeWidth={4} />
      <line x1={60} y1={-83} x2={118} y2={-83} stroke={PULANG.outline} strokeWidth={4} />
    </g>
  );
};

/**
 * Guiding Golden Voice Ribbons & Fireflies ("Indah suaranya / Dengarkan bisikannya")
 */
export const GuidingVoiceRibbons: React.FC<{
  globalSec: number;
  yCenter?: number;
  opacity?: number;
}> = ({ globalSec, yCenter = 860, opacity = 0.65 }) => {
  const wave1 = Math.sin(globalSec * 1.9) * 42;
  const wave2 = Math.cos(globalSec * 1.5) * 36;
  return (
    <g opacity={opacity} fill="none" strokeLinecap="round">
      <path
        d={`M -60 ${yCenter + wave1} Q 290 ${yCenter - 95 - wave2} 540 ${yCenter + wave2 * 0.6} T 1140 ${yCenter - 65 + wave1}`}
        stroke={PULANG.gold}
        strokeWidth={14}
        opacity={0.22}
      />
      <path
        d={`M -60 ${yCenter + wave1} Q 290 ${yCenter - 95 - wave2} 540 ${yCenter + wave2 * 0.6} T 1140 ${yCenter - 65 + wave1}`}
        stroke={PULANG.beaconCore}
        strokeWidth={4.5}
        opacity={0.85}
      />
      <path
        d={`M -60 ${yCenter + 55 - wave2} Q 340 ${yCenter + 120 + wave1} 620 ${yCenter + 30 - wave1} T 1140 ${yCenter + 70 + wave2}`}
        stroke={PULANG.amber}
        strokeWidth={5}
        opacity={0.55}
      />
    </g>
  );
};

export const PulangStars: React.FC<{
  globalSec: number;
  count?: number;
  maxY?: number;
  opacity?: number;
  seedOffset?: number;
}> = ({ globalSec, count = 48, maxY = 1080, opacity = 1, seedOffset = 1 }) => (
  <g opacity={opacity}>
    {Array.from({ length: count }).map((_, i) => {
      const s = i + seedOffset * 100;
      const x = seeded(s + 1) * 1060 + 10;
      const y = seeded(s + 2) * (maxY - 60) + 40;
      const r = 1.6 + seeded(s + 3) * 3.0;
      const twinkle = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(globalSec * (1.2 + seeded(s + 4) * 1.8) + s));
      return (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={r}
          fill={seeded(s + 5) > 0.55 ? PULANG.beaconCore : "#D7F0FA"}
          opacity={twinkle}
        />
      );
    })}
  </g>
);

export const GuidingFireflies: React.FC<{
  globalSec: number;
  count?: number;
  opacity?: number;
  speed?: number;
  color?: string;
}> = ({ globalSec, count = 34, opacity = 0.9, speed = 52, color = PULANG.gold }) => (
  <g opacity={opacity}>
    {Array.from({ length: count }).map((_, i) => {
      const s = i * 23;
      const baseX = seeded(s + 1) * 1060 + 10;
      const sp = speed * (0.55 + seeded(s + 2) * 0.9);
      const y = 1980 - ((globalSec * sp + seeded(s + 3) * 2040) % 2040);
      const x = baseX + Math.sin(globalSec * (0.8 + seeded(s + 4) * 0.8) + i) * 36;
      const r = 2.6 + seeded(s + 5) * 4.8;
      const pulse = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(globalSec * 2.6 + i));
      return (
        <g key={i} transform={`translate(${x}, ${y})`} opacity={pulse}>
          <circle cx={0} cy={0} r={r * 2.8} fill={color} opacity={0.22} />
          <circle cx={0} cy={0} r={r} fill={PULANG.beaconCore} />
        </g>
      );
    })}
  </g>
);

export const ForestRain: React.FC<{
  globalSec: number;
  count?: number;
  opacity?: number;
}> = ({ globalSec, count = 46, opacity = 0.42 }) => (
  <g opacity={opacity}>
    {Array.from({ length: count }).map((_, i) => {
      const s = i * 17;
      const startX = seeded(s + 1) * 1240 - 60;
      const speed = 640 + seeded(s + 2) * 320;
      const y = ((globalSec * speed + seeded(s + 3) * 2100) % 2100) - 80;
      const x = startX - y * 0.14;
      const len = 28 + seeded(s + 4) * 34;
      return (
        <line
          key={i}
          x1={x}
          y1={y}
          x2={x - len * 0.14}
          y2={y + len}
          stroke="#A8DCEB"
          strokeWidth={2}
          strokeLinecap="round"
          opacity={0.35 + seeded(s + 5) * 0.45}
        />
      );
    })}
  </g>
);
