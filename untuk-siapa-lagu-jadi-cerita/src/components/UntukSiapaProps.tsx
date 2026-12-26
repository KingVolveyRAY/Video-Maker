import React from "react";
import { clamp01, mix, seeded, US_PALETTE } from "../utils/motion";

/**
 * Flickering Warm Glass Candle ("nyalamu" motif — runs across intro, verse, and devastating coda!)
 */
export const CandleFlameProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  globalSec: number;
  /** 0 = extinguished wisp of smoke, 1 = bright steady warm candle flame */
  flameStrength?: number;
  /** 0..1 gentle wind lean */
  windLean?: number;
}> = ({ x, y, scale = 1, globalSec, flameStrength = 1, windLean = 0 }) => {
  const f = clamp01(flameStrength);
  const flicker = 1 + Math.sin(globalSec * 9.5) * 0.05 + Math.cos(globalSec * 14.2) * 0.03;
  const leanDeg = Math.sin(globalSec * 4.2) * 4 + windLean * 18;
  const smokeRise = (globalSec * 28) % 85;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Warm Radial Candle Aura */}
      {f > 0.02 && (
        <g opacity={f}>
          <circle cx={0} cy={-78} r={145 * flicker} fill={US_PALETTE.flameGold} opacity={0.14} />
          <circle cx={0} cy={-78} r={82 * flicker} fill={US_PALETTE.flameGold} opacity={0.26} />
          <circle cx={0} cy={-78} r={42 * flicker} fill={US_PALETTE.flameCore} opacity={0.4} />
        </g>
      )}

      {/* Ceramic saucer */}
      <ellipse cx={0} cy={14} rx={52} ry={13} fill="#36314A" stroke={US_PALETTE.outline} strokeWidth={5} />

      {/* Cream wax pillar */}
      <rect
        x={-26}
        y={-52}
        width={52}
        height={66}
        rx={12}
        fill="#FFF5E6"
        stroke={US_PALETTE.outline}
        strokeWidth={5.2}
      />
      {/* Melted wax drip */}
      <path
        d="M -18 -46 Q -14 -24 -10 -24 Q -6 -24 -4 -44"
        fill="#F0DEC8"
        stroke={US_PALETTE.outline}
        strokeWidth={2.5}
        opacity={0.7}
      />
      {/* Wick */}
      <line x1={0} y1={-52} x2={0} y2={-64} stroke={US_PALETTE.outline} strokeWidth={4.5} strokeLinecap="round" />

      {/* Flame */}
      {f > 0.03 && (
        <g transform={`translate(0, -64) rotate(${leanDeg}) scale(${mix(0.25, 1, f) * flicker})`} opacity={f}>
          <path
            d="M 0 -54 C 18 -30 22 -8 0 4 C -22 -8 -18 -30 0 -54 Z"
            fill={US_PALETTE.flameOrange}
            stroke={US_PALETTE.outline}
            strokeWidth={4}
            strokeLinejoin="round"
          />
          <path d="M 0 -42 C 11 -24 13 -8 0 0 C -13 -8 -11 -24 0 -42 Z" fill={US_PALETTE.flameGold} />
          <path d="M 0 -26 C 5 -15 6 -6 0 -2 C -6 -6 -5 -15 0 -26 Z" fill={US_PALETTE.flameCore} />
        </g>
      )}

      {/* Soft rising golden-grey smoke wisp when flame dims / extinguishes */}
      {f < 0.55 && (
        <g opacity={(1 - f / 0.55) * 0.72}>
          <path
            d={`M 0 -66 Q ${14 * Math.sin(globalSec * 2)} ${-95 - smokeRise * 0.4} ${-10 * Math.cos(globalSec * 1.7)} ${-135 - smokeRise * 0.7} T 6 ${-185 - smokeRise * 0.5}`}
            fill="none"
            stroke="#D6DDF2"
            strokeWidth={5}
            strokeLinecap="round"
          />
        </g>
      )}
    </g>
  );
};

/**
 * Giant Blooming Crimson-Coral Rose ("kembali merekah seperti bunga")
 * Petals unfold smoothly from closed bud (0) to full radiant bloom (1)!
 */
export const BloomingRoseProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  globalSec: number;
  bloom?: number; // 0..1
}> = ({ x, y, scale = 1, globalSec, bloom = 1 }) => {
  const b = clamp01(bloom);
  const breathe = 1 + Math.sin(globalSec * 2.2) * 0.025;
  const outerSpread = mix(24, 92, b);
  const midSpread = mix(14, 58, b);

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * breathe})`}>
      {/* Warm scarlet-gold radiant backlight */}
      <circle cx={0} cy={0} r={220 * mix(0.45, 1, b)} fill={US_PALETTE.flameGold} opacity={0.18 * b} />
      <circle cx={0} cy={0} r={160 * mix(0.45, 1, b)} fill={US_PALETTE.roseBright} opacity={0.24 * b} />

      {/* Emerald leaves behind rose */}
      {[-125, -45, 45, 125].map((deg) => (
        <g key={deg} transform={`rotate(${deg}) translate(0, ${-mix(36, 122, b)})`}>
          <path
            d="M 0 -42 C 26 -18 24 18 0 38 C -24 18 -26 -18 0 -42 Z"
            fill={US_PALETTE.leaf}
            stroke={US_PALETTE.outline}
            strokeWidth={5.5}
            strokeLinejoin="round"
          />
          <line x1={0} y1={-28} x2={0} y2={26} stroke={US_PALETTE.outline} strokeWidth={3} opacity={0.45} />
        </g>
      ))}

      {/* Outer ring of 6 lush petals */}
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <g
          key={deg}
          transform={`rotate(${deg + Math.sin(globalSec * 1.4) * 2}) translate(0, ${-outerSpread})`}
        >
          <path
            d="M 0 -54 C 46 -46 56 10 0 42 C -56 10 -46 -46 0 -54 Z"
            fill={US_PALETTE.roseDeep}
            stroke={US_PALETTE.outline}
            strokeWidth={5.5}
            strokeLinejoin="round"
          />
        </g>
      ))}

      {/* Middle ring of 6 coral-crimson petals */}
      {[30, 90, 150, 210, 270, 330].map((deg) => (
        <g
          key={deg}
          transform={`rotate(${deg - Math.sin(globalSec * 1.6) * 2}) translate(0, ${-midSpread})`}
        >
          <path
            d="M 0 -46 C 38 -38 46 8 0 34 C -46 8 -38 -38 0 -46 Z"
            fill={US_PALETTE.rose}
            stroke={US_PALETTE.outline}
            strokeWidth={5.2}
            strokeLinejoin="round"
          />
        </g>
      ))}

      {/* Inner bright petals & golden heart center */}
      {[0, 90, 180, 270].map((deg) => (
        <g key={deg} transform={`rotate(${deg + 15}) translate(0, ${-mix(8, 28, b)})`}>
          <circle cx={0} cy={0} r={28} fill={US_PALETTE.roseBright} stroke={US_PALETTE.outline} strokeWidth={4.5} />
        </g>
      ))}
      <circle cx={0} cy={0} r={24} fill={US_PALETTE.flameGold} stroke={US_PALETTE.outline} strokeWidth={4.5} />
      <circle cx={-6} cy={-6} r={7} fill={US_PALETTE.flameCore} opacity={0.85} />
    </g>
  );
};

/**
 * Swirling Crimson Rose Petals driven continuously by globalSec (zero resets!)
 */
export const SwirlingPetals: React.FC<{
  globalSec: number;
  count?: number;
  opacity?: number;
  speedMult?: number;
  direction?: "up" | "wind";
}> = ({ globalSec, count = 28, opacity = 0.9, speedMult = 1, direction = "wind" }) => {
  return (
    <g opacity={opacity}>
      {Array.from({ length: count }).map((_, i) => {
        const s = i * 19;
        const speed = (120 + seeded(s + 1) * 140) * speedMult;
        const phaseX = seeded(s + 2) * 1300;
        const phaseY = seeded(s + 3) * 2100;
        const x =
          direction === "wind"
            ? ((globalSec * speed + phaseX) % 1320) - 120
            : seeded(s + 4) * 1040 + 20 + Math.sin(globalSec * 1.4 + i) * 42;
        const y =
          direction === "wind"
            ? ((phaseY - globalSec * speed * 0.42) % 2080 + 2080) % 2080 - 80
            : 2000 - ((globalSec * speed * 0.65 + phaseY) % 2080);
        const rot = globalSec * (45 + seeded(s + 5) * 55) * (i % 2 === 0 ? 1 : -1) + i * 30;
        const sc = 0.55 + seeded(s + 6) * 0.68;

        return (
          <g key={i} transform={`translate(${x}, ${y}) rotate(${rot}) scale(${sc})`}>
            <path
              d="M 0 -18 C 16 -14 18 8 0 18 C -18 8 -16 -14 0 -18 Z"
              fill={i % 3 === 0 ? US_PALETTE.roseBright : i % 3 === 1 ? US_PALETTE.rose : US_PALETTE.flameGold}
              stroke={US_PALETTE.outline}
              strokeWidth={3.2}
            />
          </g>
        );
      })}
    </g>
  );
};

/**
 * Glowing Miniature World / Planet ("Pernah kau beri semua / Pernah kau ambil dunia")
 */
export const GlowingWorldOrb: React.FC<{
  x: number;
  y: number;
  scale?: number;
  globalSec: number;
  glow?: number;
}> = ({ x, y, scale = 1, globalSec, glow = 1 }) => {
  const spin = Math.sin(globalSec * 0.9) * 12;
  const g = clamp01(glow);
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <circle cx={0} cy={0} r={168} fill={US_PALETTE.flameGold} opacity={0.18 * g} />
      <circle cx={0} cy={0} r={126} fill={US_PALETTE.roseBright} opacity={0.18 * g} />
      {/* Orbiting celestial ring */}
      <ellipse
        cx={0}
        cy={0}
        rx={158}
        ry={44}
        fill="none"
        stroke={US_PALETTE.flameGold}
        strokeWidth={4.5}
        strokeDasharray="12 10"
        transform={`rotate(${-14 + Math.sin(globalSec * 0.8) * 4})`}
        opacity={0.78}
      />
      {/* Warm translucent world sphere */}
      <circle cx={0} cy={0} r={96} fill="#364878" stroke={US_PALETTE.outline} strokeWidth={6} />
      {/* Soft warm glowing continents & home silhouettes inside orb */}
      <g opacity={0.9}>
        <path
          d={`M ${-66 + spin * 0.4} -22 Q ${-22 + spin * 0.4} -58 ${18 + spin * 0.4} -28 Q ${38 + spin * 0.4} 0 ${-8 + spin * 0.4} 26 Q ${-52 + spin * 0.4} 38 ${-66 + spin * 0.4} -22 Z`}
          fill="#6BA389"
          stroke={US_PALETTE.outline}
          strokeWidth={3.5}
        />
        <path
          d={`M ${22 + spin * 0.4} 10 Q ${58 + spin * 0.4} -12 ${74 + spin * 0.4} 28 Q ${44 + spin * 0.4} 66 ${16 + spin * 0.4} 42 Z`}
          fill="#7DB392"
          stroke={US_PALETTE.outline}
          strokeWidth={3.5}
        />
      </g>
      {/* Tiny warm glowing house & twin stars perched on top of the world */}
      <g transform="translate(0, -96)">
        <rect x={-16} y={-20} width={32} height={22} rx={3} fill="#FFF2D6" stroke={US_PALETTE.outline} strokeWidth={3.5} />
        <polygon points="-22,-20 0,-38 22,-20" fill={US_PALETTE.rose} stroke={US_PALETTE.outline} strokeWidth={3.5} strokeLinejoin="round" />
        <rect x={-5} y={-12} width={10} height={12} rx={2} fill={US_PALETTE.flameGold} />
      </g>
      {/* Specular crescent shine */}
      <path d="M -58 -48 A 74 74 0 0 1 20 -72" fill="none" stroke="#FFFBF0" strokeWidth={7} strokeLinecap="round" opacity={0.55} />
    </g>
  );
};

/**
 * Continuous Starfield & Warm Floating Embers driven by globalSec
 */
export const StarryBackdrop: React.FC<{
  globalSec: number;
  count?: number;
  maxY?: number;
  opacity?: number;
  seedOffset?: number;
}> = ({ globalSec, count = 48, maxY = 1100, opacity = 1, seedOffset = 1 }) => (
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
          fill={seeded(s + 5) > 0.6 ? US_PALETTE.flameCore : "#DCE9FF"}
          opacity={twinkle}
        />
      );
    })}
  </g>
);

export const ContinuousEmbers: React.FC<{
  globalSec: number;
  count?: number;
  color?: string;
  secondary?: string;
  opacity?: number;
  speed?: number;
}> = ({
  globalSec,
  count = 30,
  color = US_PALETTE.flameGold,
  secondary = US_PALETTE.roseBright,
  opacity = 0.8,
  speed = 48,
}) => (
  <g opacity={opacity}>
    {Array.from({ length: count }).map((_, i) => {
      const s = i * 29;
      const baseX = seeded(s + 1) * 1060 + 10;
      const sp = speed * (0.55 + seeded(s + 2) * 0.9);
      const y = 1980 - ((globalSec * sp + seeded(s + 3) * 2040) % 2040);
      const x = baseX + Math.sin(globalSec * (0.7 + seeded(s + 4) * 0.7) + i) * 30;
      const r = 2.4 + seeded(s + 5) * 4.5;
      const pulse = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(globalSec * 2.5 + i));
      const fill = i % 3 === 0 ? secondary : color;
      return (
        <g key={i} transform={`translate(${x}, ${y})`} opacity={pulse}>
          <circle cx={0} cy={0} r={r * 2.5} fill={fill} opacity={0.22} />
          <circle cx={0} cy={0} r={r} fill={fill} />
        </g>
      );
    })}
  </g>
);

export const SlateRain: React.FC<{
  globalSec: number;
  count?: number;
  opacity?: number;
}> = ({ globalSec, count = 48, opacity = 0.46 }) => (
  <g opacity={opacity}>
    {Array.from({ length: count }).map((_, i) => {
      const s = i * 13;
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
          stroke="#A7C4EB"
          strokeWidth={2}
          strokeLinecap="round"
          opacity={0.35 + seeded(s + 5) * 0.45}
        />
      );
    })}
  </g>
);
