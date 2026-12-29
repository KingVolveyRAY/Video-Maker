import React from "react";
import { interpolate } from "remotion";
import { FONTS } from "../fonts";
import { AG, AntigravityLogo, clamp01, EASE, mix, MODEL_TIERS } from "./AntigravityEmblem";

interface SceneProps {
  globalSec: number;
  bass: number;
  bands: number[];
}

/** Deterministic PRNG (zero unseeded Math.random for frame-identical parallel renders) */
function seeded(i: number): number {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

/**
 * PERSISTENT WEIGHTLESS STARDUST LAYER (Runs smoothly across ALL 6 acts!)
 * Gives HyperFrames UI clips and Remotion procedural scenes one shared living atmosphere.
 */
const STARDUST = Array.from({ length: 34 }, (_, i) => {
  const palette = [AG.blue, AG.emerald, AG.gold, AG.coral, "#E2E8F0"];
  return {
    x0: seeded(i * 3 + 1) * 1920,
    y0: seeded(i * 3 + 2) * 1080,
    speedY: 16 + seeded(i * 3 + 3) * 34,
    swayAmp: 12 + seeded(i * 5 + 4) * 26,
    swayFreq: 0.45 + seeded(i * 5 + 5) * 0.7,
    phase: seeded(i * 7 + 6) * Math.PI * 2,
    r: 1.6 + seeded(i * 7 + 7) * 3.1,
    color: palette[i % palette.length],
  };
});

export const GlobalFloatingStardust: React.FC<{ globalSec: number; bass: number }> = ({
  globalSec,
  bass,
}) => {
  const isLightMode = globalSec < 4.75 || globalSec > 27.75;
  const baseOp = isLightMode ? 0.16 : 0.28 + bass * 0.18;

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      {STARDUST.map((p, i) => {
        const yRaw = (p.y0 - globalSec * p.speedY) % 1140;
        const y = yRaw < -30 ? yRaw + 1140 : yRaw;
        const x = p.x0 + Math.sin(globalSec * p.swayFreq + p.phase) * p.swayAmp;
        const pulse = 0.6 + 0.4 * Math.sin(globalSec * 2.1 + p.phase);
        return (
          <circle
            key={i}
            cx={x.toFixed(1)}
            cy={y.toFixed(1)}
            r={(p.r * (0.9 + bass * 0.28)).toFixed(2)}
            fill={isLightMode && p.color === "#E2E8F0" ? "#94A3B8" : p.color}
            opacity={(baseOp * pulse).toFixed(3)}
          />
        );
      })}
    </svg>
  );
};

/** Subtle precision dot-matrix canvas overlay */
const SubtleDotGrid: React.FC<{ mode: "light" | "dark" }> = ({ mode }) => (
  <>
    <defs>
      <pattern id={`grid-${mode}`} width={26} height={26} patternUnits="userSpaceOnUse">
        <circle
          cx={13}
          cy={13}
          r={1.35}
          fill={mode === "light" ? "#1E3A8A" : "#93C5FD"}
          opacity={mode === "light" ? 0.08 : 0.09}
        />
      </pattern>
    </defs>
    <rect width={1920} height={1080} fill={`url(#grid-${mode})`} />
  </>
);

/**
 * ACT 1 (0.00s - 5.40s):
 * Porcelain Weightless Gallery -> Official Google Antigravity Logo Levitation ->
 * "Dari Gemini 3.8" -> Obsidian Anti-Gravity Horizon Wave rising on the 5.00s Drop Boom!
 */
export const Scene01PorcelainLevitation: React.FC<SceneProps> = ({ globalSec, bass }) => {
  // Phase 1A (0.00s - 2.15s): Official logo draw-on + levitation + slide left for brand lockup
  const logoReveal = interpolate(globalSec, [0.05, 0.95], [0.22, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const logoLift = interpolate(globalSec, [0.0, 1.3], [22, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const floatWave = Math.sin(globalSec * 2.7) * 7.5;

  const lockupSlide = interpolate(globalSec, [1.02, 1.62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const brandOut = interpolate(globalSec, [2.0, 2.42], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.inOut,
  });
  const brandExitY = interpolate(globalSec, [2.0, 2.42], [0, -34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.inOut,
  });

  // Phase 1B (2.15s - 4.75s): "Dari Gemini 3.8" synced to 2.05s whoosh
  const originIn = interpolate(globalSec, [2.14, 2.68], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const originY = interpolate(globalSec, [2.14, 2.68], [38, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const underlineDraw = interpolate(globalSec, [2.62, 3.35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const originScale = interpolate(globalSec, [4.28, 5.02], [1.0, 0.92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.inOut,
  });

  // Phase 1C (4.42s - 5.14s): Obsidian Anti-Gravity Horizon Wave rising into 5.00s bass boom!
  const waveT = interpolate(globalSec, [4.42, 5.14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.inOut,
  });
  const waveR = mix(0, 2320, waveT);
  const rimOp = interpolate(globalSec, [4.44, 4.94, 5.18], [0, 0.95, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const logoX = mix(960, 602, lockupSlide);
  const logoSize = mix(228, 138, lockupSlide);
  const shadowRx = mix(84, 52, lockupSlide) * (1 - floatWave * 0.012);

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <defs>
        <radialGradient id="s01-aura-blue" cx="32%" cy="30%" r="48%">
          <stop offset="0%" stopColor="#3186FF" stopOpacity={0.14} />
          <stop offset="60%" stopColor="#00B95C" stopOpacity={0.04} />
          <stop offset="100%" stopColor="#3186FF" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="s01-aura-warm" cx="72%" cy="74%" r="45%">
          <stop offset="0%" stopColor="#FBBC04" stopOpacity={0.12} />
          <stop offset="55%" stopColor="#FC413D" stopOpacity={0.05} />
          <stop offset="100%" stopColor="#FBBC04" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="s01-g4" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={AG.emerald} />
          <stop offset="36%" stopColor={AG.gold} />
          <stop offset="70%" stopColor={AG.coral} />
          <stop offset="100%" stopColor={AG.blue} />
        </linearGradient>
        <clipPath id="s01-title-clip">
          <rect x={682} y={440} width={860} height={190} />
        </clipPath>
      </defs>

      <rect width={1920} height={1080} fill={AG.lightBg} />
      <rect width={1920} height={1080} fill="url(#s01-aura-blue)" />
      <rect width={1920} height={1080} fill="url(#s01-aura-warm)" />
      <SubtleDotGrid mode="light" />

      {/* Phase 1A: Official Levitating Google Antigravity Logo + Wordmark */}
      {brandOut > 0.01 && (
        <g opacity={brandOut.toFixed(3)} transform={`translate(0, ${brandExitY.toFixed(1)})`}>
          {/* Soft levitation shadow underneath logo */}
          <ellipse
            cx={logoX.toFixed(1)}
            cy={(540 + logoSize * 0.56).toFixed(1)}
            rx={shadowRx.toFixed(1)}
            ry={(shadowRx * 0.16).toFixed(1)}
            fill="#0F172A"
            opacity={(0.12 * logoReveal).toFixed(3)}
          />
          <AntigravityLogo
            x={logoX}
            y={524 + logoLift}
            size={logoSize}
            reveal={logoReveal}
            floatY={floatWave}
            glowOpacity={0.28 + bass * 0.1}
            mode="light"
          />
          <g clipPath="url(#s01-title-clip)">
            <text
              x={mix(616, 708, lockupSlide).toFixed(1)}
              y={550}
              fill={AG.inkDark}
              fontFamily={FONTS.sans}
              fontSize={76}
              fontWeight={700}
              letterSpacing={-2.2}
              opacity={lockupSlide.toFixed(3)}
            >
              Google Antigravity
            </text>
          </g>
        </g>
      )}

      {/* Phase 1B: Editorial "Dari Gemini 3.8" */}
      {originIn > 0.01 && (
        <g
          opacity={originIn.toFixed(3)}
          transform={`translate(960, ${(536 + originY).toFixed(1)}) scale(${originScale.toFixed(4)}) translate(-960, -536)`}
        >
          <text
            x={960}
            y={416}
            textAnchor="middle"
            fill={AG.mutedDark}
            fontFamily={FONTS.mono}
            fontSize={28}
            fontWeight={700}
            letterSpacing={5}
          >
            AWAL PERJALANAN
          </text>

          <text x={960} y={558} textAnchor="middle" fontSize={132} letterSpacing={-3}>
            <tspan fill={AG.inkDark} fontFamily={FONTS.serifItalic} fontWeight={600}>
              Dari Gemini{" "}
            </tspan>
            <tspan fill={AG.blue} fontFamily={FONTS.sans} fontWeight={800}>
              3.8
            </tspan>
          </text>

          {/* Sculpted 4-color Google underline */}
          <rect
            x={(960 - 250 * underlineDraw).toFixed(1)}
            y={592}
            width={(500 * underlineDraw).toFixed(1)}
            height={7}
            rx={3.5}
            fill="url(#s01-g4)"
          />

          <text
            x={960}
            y={666}
            textAnchor="middle"
            fill={AG.mutedDark}
            fontFamily={FONTS.sans}
            fontSize={36}
            fontWeight={500}
          >
            Satu model tunggal, sebelum semuanya melompat.
          </text>
        </g>
      )}

      {/* Phase 1C: Obsidian Anti-Gravity Horizon Wave rising into the 5.00s Bass Drop */}
      {waveR > 2 && (
        <g>
          <circle
            cx={960}
            cy={1240}
            r={(waveR + 18).toFixed(1)}
            fill="none"
            stroke="url(#s01-g4)"
            strokeWidth={22}
            opacity={rimOp.toFixed(3)}
          />
          <circle cx={960} cy={1240} r={waveR.toFixed(1)} fill={AG.darkBg} />
        </g>
      )}
    </svg>
  );
};

/* ============================================================================
 * PARTICLE MORPH ENGINE (3.8 -> Elemental Vortex -> NEON)
 * High-precision geometric glyph point sampler (420 particles)
 * ==========================================================================*/
interface Pt {
  x: number;
  y: number;
}

function buildTextPoints(word: "3.8" | "NEON", count: number): Pt[] {
  const segs: [number, number, number, number][] = [];
  const addPoly = (pts: [number, number][], ox: number, oy: number, sx: number, sy: number) => {
    for (let i = 0; i < pts.length - 1; i++) {
      segs.push([
        ox + pts[i][0] * sx,
        oy + pts[i][1] * sy,
        ox + pts[i + 1][0] * sx,
        oy + pts[i + 1][1] * sy,
      ]);
    }
  };
  const addArc = (
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    a0: number,
    a1: number,
    steps: number,
  ) => {
    for (let i = 0; i < steps; i++) {
      const t0 = a0 + ((a1 - a0) * i) / steps;
      const t1 = a0 + ((a1 - a0) * (i + 1)) / steps;
      segs.push([
        cx + Math.cos(t0) * rx,
        cy + Math.sin(t0) * ry,
        cx + Math.cos(t1) * rx,
        cy + Math.sin(t1) * ry,
      ]);
    }
  };

  if (word === "3.8") {
    // Bold sculpted "3"
    addArc(760, 468, 78, 66, -Math.PI * 0.85, Math.PI * 0.52, 16);
    addArc(762, 608, 86, 74, -Math.PI * 0.48, Math.PI * 0.88, 18);
    // Dot "."
    addArc(942, 662, 20, 20, 0, Math.PI * 2, 10);
    // Bold sculpted "8"
    addArc(1135, 466, 72, 64, 0, Math.PI * 2, 18);
    addArc(1135, 606, 84, 76, 0, Math.PI * 2, 20);
  } else {
    // Bold dead-center "NEON" (spans x = 576..1344 -> exact center x = 960!)
    const yTop = 500;
    const yBot = 674;
    const h = yBot - yTop;
    // N (576..708)
    addPoly([[0, 1], [0, 0], [1, 1], [1, 0]], 576, yTop, 132, h);
    // E (784..902)
    addPoly([[1, 0], [0, 0], [0, 1], [1, 1]], 784, yTop, 118, h);
    addPoly([[0, 0.5], [0.86, 0.5]], 784, yTop, 118, h);
    // O (center 1060, rx=74 -> 986..1134)
    addArc(1060, (yTop + yBot) / 2, 74, 87, 0, Math.PI * 2, 28);
    // N (1212..1344)
    addPoly([[0, 1], [0, 0], [1, 1], [1, 0]], 1212, yTop, 132, h);
  }

  const lengths = segs.map(([x1, y1, x2, y2]) => Math.hypot(x2 - x1, y2 - y1));
  const total = lengths.reduce((a, b) => a + b, 0);
  const pts: Pt[] = [];
  for (let i = 0; i < count; i++) {
    let target = ((i + 0.5) / count) * total;
    let si = 0;
    while (si < lengths.length - 1 && target > lengths[si]) {
      target -= lengths[si];
      si++;
    }
    const [x1, y1, x2, y2] = segs[si];
    const t = lengths[si] > 0 ? target / lengths[si] : 0;
    // Tight volumetric scatter for crisp razor-legible particle typography
    const spread = 9.5;
    pts.push({
      x: x1 + (x2 - x1) * t + (seeded(i * 11 + 3) - 0.5) * spread,
      y: y1 + (y2 - y1) * t + (seeded(i * 13 + 7) - 0.5) * spread,
    });
  }
  return pts;
}

const P_COUNT = 520;
const PTS_38 = buildTextPoints("3.8", P_COUNT);
const PTS_NEON = buildTextPoints("NEON", P_COUNT);
const P_META = Array.from({ length: P_COUNT }, (_, i) => ({
  angle: seeded(i * 9 + 1) * Math.PI * 2,
  orbitR: 250 + seeded(i * 9 + 2) * 340,
  orbitSpeed: (seeded(i * 9 + 3) > 0.5 ? 1 : -1) * (0.9 + seeded(i * 9 + 4) * 1.4),
  r: 2.3 + seeded(i * 9 + 5) * 3.1,
  phase: seeded(i * 9 + 6) * Math.PI * 2,
}));

/**
 * ACT 2 (5.05s - 11.45s):
 * True Google Antigravity Model Evolution Cascade!
 * 3.8 (5.05-6.45s) -> Hydrogen (6.48s) -> Argon (7.28s) -> Carbon (8.08s) -> NEON Drop Boom (8.80s)!
 */
export const Scene02ModelEvolutionCascade: React.FC<SceneProps> = ({ globalSec, bass, bands }) => {
  // Active color shifts smoothly per model generation
  const activeTierIdx =
    globalSec >= 8.8
      ? 3
      : globalSec >= 8.05
        ? 2
        : globalSec >= 7.25
          ? 1
          : globalSec >= 6.45
            ? 0
            : -1;

  const currentColor =
    activeTierIdx === -1 ? "#38BDF8" : MODEL_TIERS[activeTierIdx].color;

  // Particle state progression:
  // 5.05-6.45: locked on "3.8"
  // 6.45-8.80: swirling living elemental nebula orbiting behind Hydrogen -> Argon -> Carbon
  // 8.80+: snaps cleanly into glowing "NEON" beneath Official Antigravity Logo!
  const disperse = interpolate(globalSec, [6.36, 6.72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const reformNeon = interpolate(globalSec, [8.74, 9.26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });

  // Top lineage progress rail (0 = 3.8, 1 = Hydrogen, 2 = Argon, 3 = Carbon, 4 = Neon)
  const railNodes = [
    { label: "3.8", color: "#94A3B8", t: 5.05 },
    { label: "Hydrogen", color: "#38BDF8", t: 6.45 },
    { label: "Argon", color: "#A78BFA", t: 7.25 },
    { label: "Carbon", color: "#34D399", t: 8.05 },
    { label: "Neon", color: "#3186FF", t: 8.8 },
  ];
  const railProgress = interpolate(
    globalSec,
    [5.2, 6.48, 7.28, 8.08, 8.82],
    [0, 0.25, 0.5, 0.75, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE.smooth },
  );

  // Drop shockwaves at 5.00s (3.8) and 8.80s (NEON!)
  const shock1 = interpolate(globalSec, [5.0, 5.75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.snap,
  });
  const shockNeon = interpolate(globalSec, [8.8, 9.65], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.snap,
  });

  // Hero Neon Reveal (8.80s+)
  const neonIn = interpolate(globalSec, [8.78, 9.24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const neonSubIn = interpolate(globalSec, [9.25, 9.7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });

  // Subtle camera momentum glide into Act 3 (10.95-11.45s)
  const exitZoom = interpolate(globalSec, [10.95, 11.45], [1.0, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.inOut,
  });

  const label38Op = interpolate(globalSec, [5.15, 5.5, 6.28, 6.52], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <defs>
        <radialGradient id="s02-nebula" cx="50%" cy="52%" r="54%">
          <stop offset="0%" stopColor={currentColor} stopOpacity={0.28 + bass * 0.14} />
          <stop offset="52%" stopColor={AG.blue} stopOpacity={0.08} />
          <stop offset="100%" stopColor={AG.darkBg} stopOpacity={0} />
        </radialGradient>
        <linearGradient id="s02-rail-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="35%" stopColor="#A78BFA" />
          <stop offset="68%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#FBBC04" />
        </linearGradient>
      </defs>

      <rect width={1920} height={1080} fill={AG.darkBg} />
      <rect width={1920} height={1080} fill="url(#s02-nebula)" />
      <SubtleDotGrid mode="dark" />

      <g transform={`translate(960, 540) scale(${exitZoom.toFixed(4)}) translate(-960, -540)`}>
        {/* Top Lineage Evolution Rail (3.8 -> Hydrogen -> Argon -> Carbon -> Neon) */}
        <g transform="translate(0, 94)">
          <line
            x1={420}
            y1={0}
            x2={1500}
            y2={0}
            stroke="rgba(148,163,184,0.22)"
            strokeWidth={4}
            strokeLinecap="round"
          />
          <line
            x1={420}
            y1={0}
            x2={(420 + 1080 * railProgress).toFixed(1)}
            y2={0}
            stroke="url(#s02-rail-grad)"
            strokeWidth={5}
            strokeLinecap="round"
          />
          {railNodes.map((n, idx) => {
            const x = 420 + idx * 270;
            const lit = globalSec >= n.t - 0.04;
            const isCurrent =
              (idx === 0 && activeTierIdx === -1) || idx === activeTierIdx + 1;
            const dotR = isCurrent ? 11 + bass * 2.5 : lit ? 8 : 6;
            return (
              <g key={n.label}>
                {isCurrent && (
                  <circle cx={x} cy={0} r={22 + bass * 6} fill={n.color} opacity={0.26} />
                )}
                <circle
                  cx={x}
                  cy={0}
                  r={dotR.toFixed(1)}
                  fill={lit ? n.color : "#1E293B"}
                  stroke={lit ? "#F8FAFC" : "#475569"}
                  strokeWidth={2.5}
                />
                <text
                  x={x}
                  y={42}
                  textAnchor="middle"
                  fill={isCurrent ? "#F8FAFC" : lit ? "#CBD5E1" : "#64748B"}
                  fontFamily={FONTS.mono}
                  fontSize={isCurrent ? 25 : 22}
                  fontWeight={isCurrent ? 700 : 600}
                >
                  {n.label}
                </text>
              </g>
            );
          })}
        </g>

        {/* Shockwaves on 5.00s Drop and 8.80s NEON Drop */}
        {shock1 > 0 && shock1 < 1 && (
          <circle
            cx={960}
            cy={545}
            r={(80 + shock1 * 720).toFixed(1)}
            fill="none"
            stroke="#38BDF8"
            strokeWidth={(6 * (1 - shock1)).toFixed(2)}
            opacity={(0.65 * (1 - shock1)).toFixed(3)}
          />
        )}
        {shockNeon > 0 && shockNeon < 1 && (
          <>
            <circle
              cx={960}
              cy={535}
              r={(100 + shockNeon * 880).toFixed(1)}
              fill="none"
              stroke={AG.blue}
              strokeWidth={(10 * (1 - shockNeon)).toFixed(2)}
              opacity={(0.8 * (1 - shockNeon)).toFixed(3)}
            />
            <circle
              cx={960}
              cy={535}
              r={(60 + shockNeon * 680).toFixed(1)}
              fill="none"
              stroke={AG.gold}
              strokeWidth={(6 * (1 - shockNeon)).toFixed(2)}
              opacity={(0.65 * (1 - shockNeon)).toFixed(3)}
            />
          </>
        )}

        {/* 420 Fluid Living Particles (3.8 -> Orbital Vortex -> NEON) */}
        <g>
          {P_META.map((m, i) => {
            const p0 = PTS_38[i];
            const p1 = PTS_NEON[i];
            const orbitWeight = disperse * (1 - reformNeon);

            const ang = m.angle + globalSec * m.orbitSpeed;
            const b = bands[i % bands.length] ?? 0.3;
            const ox = 960 + Math.cos(ang) * (m.orbitR * (1 + b * 0.16));
            const oy = 550 + Math.sin(ang) * (m.orbitR * 0.52 * (1 + b * 0.14));

            // Smooth interpolation: 3.8 -> Orbit -> NEON
            const xBase = mix(p0.x, ox, disperse);
            const yBase = mix(p0.y, oy, disperse);
            const x = mix(xBase, p1.x, reformNeon) + Math.sin(globalSec * 2.2 + m.phase) * (2.5 + orbitWeight * 8);
            const y = mix(yBase, p1.y, reformNeon) + Math.cos(globalSec * 1.9 + m.phase) * (2.5 + orbitWeight * 8);

            // Color transitions across Google Antigravity's vibrant palette when forming NEON
            const neonColors = [AG.blue, AG.emerald, AG.gold, AG.coral, "#F8FAFC"];
            const color =
              reformNeon > 0.35
                ? neonColors[i % neonColors.length]
                : orbitWeight > 0.2
                  ? currentColor
                  : i % 3 === 0
                    ? "#38BDF8"
                    : "#F8FAFC";

            const r = m.r * (0.9 + bass * 0.32 + reformNeon * 0.22);
            const op = orbitWeight > 0.45 ? 0.48 : 0.9;

            return (
              <circle
                key={i}
                cx={x.toFixed(1)}
                cy={y.toFixed(1)}
                r={r.toFixed(2)}
                fill={color}
                opacity={op.toFixed(3)}
              />
            );
          })}
        </g>

        {/* Phase 2A Caption under 3.8 */}
        {label38Op > 0.01 && (
          <g opacity={label38Op.toFixed(3)}>
            <text
              x={960}
              y={792}
              textAnchor="middle"
              fill="#CBD5E1"
              fontFamily={FONTS.mono}
              fontSize={30}
              fontWeight={700}
              letterSpacing={4}
            >
              GENERASI AWAL • GEMINI 3.8
            </text>
          </g>
        )}

        {/* Phase 2B: Rapid Smooth 3D-Depth Cascade for Hydrogen (6.45s), Argon (7.25s), Carbon (8.05s) */}
        {MODEL_TIERS.slice(0, 3).map((tier) => {
          const inP = interpolate(globalSec, [tier.startSec - 0.08, tier.startSec + 0.22], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE.smooth,
          });
          const outP = interpolate(globalSec, [tier.endSec - 0.14, tier.endSec + 0.1], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE.inOut,
          });
          const op = Math.min(inP, outP);
          if (op <= 0.01) return null;

          const zScale = mix(0.84, 1.0, inP) * mix(1.09, 1.0, outP);
          const yDrift = mix(36, 0, inP) + mix(-26, 0, outP);

          return (
            <g
              key={tier.id}
              opacity={op.toFixed(3)}
              transform={`translate(960, ${(550 + yDrift).toFixed(1)}) scale(${zScale.toFixed(4)}) translate(-960, -550)`}
            >
              {/* Luminous orbital ring framing each generation */}
              <ellipse
                cx={960}
                cy={550}
                rx={420}
                ry={185}
                fill="none"
                stroke={tier.color}
                strokeWidth={2.5}
                opacity={0.35}
                transform={`rotate(${((globalSec - tier.startSec) * 18).toFixed(2)} 960 550)`}
              />
              <rect
                x={735}
                y={402}
                width={450}
                height={52}
                rx={26}
                fill="rgba(15,23,42,0.88)"
                stroke={tier.color}
                strokeWidth={2}
              />
              <text
                x={960}
                y={437}
                textAnchor="middle"
                fill={tier.color}
                fontFamily={FONTS.mono}
                fontSize={26}
                fontWeight={700}
                letterSpacing={3}
              >
                {tier.tag}
              </text>

              <text
                x={960}
                y={600}
                textAnchor="middle"
                fill="#F8FAFC"
                fontFamily={FONTS.sans}
                fontSize={164}
                fontWeight={800}
                letterSpacing={-5}
              >
                {tier.name}
              </text>

              <text
                x={960}
                y={678}
                textAnchor="middle"
                fill="#CBD5E1"
                fontFamily={FONTS.sans}
                fontSize={36}
                fontWeight={500}
              >
                {tier.desc}
              </text>
            </g>
          );
        })}

        {/* Phase 2C: FLAGSHIP NEON CLIMAX (8.80s+) crowned by Official Levitating Antigravity Logo! */}
        {neonIn > 0.01 && (
          <g opacity={neonIn.toFixed(3)}>
            <AntigravityLogo
              x={960}
              y={326}
              size={mix(138, 182, neonIn)}
              reveal={1}
              floatY={Math.sin(globalSec * 3.1) * 9}
              glowOpacity={0.36 + bass * 0.16}
              mode="dark"
            />

            {/* Exact Luminous Vector Stroke Reinforcing the 520-Particle "NEON" (100% geometry-locked!) */}
            <g
              fill="none"
              stroke="url(#s02-rail-grad)"
              strokeWidth={18}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={(neonIn * 0.24).toFixed(3)}
            >
              <polyline points="576,674 576,500 708,674 708,500" />
              <polyline points="902,500 784,500 784,674 902,674" />
              <line x1={784} y1={587} x2={885} y2={587} />
              <ellipse cx={1060} cy={587} rx={74} ry={87} />
              <polyline points="1212,674 1212,500 1344,674 1344,500" />
            </g>

            <g
              opacity={neonSubIn.toFixed(3)}
              transform={`translate(0, ${mix(24, 0, neonSubIn).toFixed(1)})`}
            >
              <rect
                x={685}
                y={728}
                width={550}
                height={52}
                rx={26}
                fill="rgba(15,23,42,0.88)"
                stroke={AG.blue}
                strokeWidth={2}
              />
              <text
                x={960}
                y={763}
                textAnchor="middle"
                fill="#7DD3FC"
                fontFamily={FONTS.mono}
                fontSize={26}
                fontWeight={700}
                letterSpacing={3}
              >
                FLAGSHIP MULTI-AGEN
              </text>
              <text
                x={960}
                y={852}
                textAnchor="middle"
                fill="#F8FAFC"
                fontFamily={FONTS.serif}
                fontSize={52}
                fontWeight={700}
              >
                Satu agen. Empat lompatan generasi.
              </text>
            </g>
          </g>
        )}
      </g>
    </svg>
  );
};

/* ============================================================================
 * ACT 4 (15.30s - 19.93s): REAL 3D ISOMETRIC VOXEL GOOGLE ANTIGRAVITY "A" ARCH
 * Shaped strictly after the official floating-"A" silhouette with Google's 4 colors!
 * ==========================================================================*/
interface VoxelSpec {
  gx: number;
  gz: number;
  baseH: number;
  topCol: string;
  leftCol: string;
  rightCol: string;
  bandIdx: number;
}

function buildAntigravityArchVoxels(): VoxelSpec[] {
  const list: VoxelSpec[] = [];
  // 11x11 grid shaped into the iconic sculpted floating "A" arch (apex at gz=-4, two legs sweeping down to gz=+4.5)
  for (let gx = -5; gx <= 5; gx++) {
    for (let gz = -4; gz <= 4; gz++) {
      // Normalized arch progress t: 0 at apex (gz=-4), 1 at base legs (gz=+4)
      const t = (gz + 4) / 8;
      // Outer leg centerline curves outward smoothly like the official Antigravity A-arch
      const centerX = 0.25 + Math.pow(t, 1.12) * 3.85;
      const thickness = mix(1.48, 1.18, t);
      const distLeg = Math.abs(Math.abs(gx) - centerX);
      const inApex = gz <= -2 && Math.abs(gx) <= 1.6;
      // Bridge curve (inner arch dome around gz=0..1)
      const inBridge = gz >= -1 && gz <= 0 && Math.abs(gx) <= 2.3;

      if (distLeg <= thickness || inApex || inBridge) {
        // Sculpt height: tallest at crown apex, sleek taper down floating wings
        const crownBoost = Math.exp(-(gx * gx + (gz + 2.8) * (gz + 2.8)) / 9.5) * 2.2;
        const baseH = 0.95 + crownBoost + (inBridge ? 0.45 : 0);

        // Official Google Antigravity 4-color iridescent mapping across the A-arch:
        // Left wing = Emerald (#00B95C), Upper-Left Apex = Sun Gold (#FBBC04),
        // Upper-Right Shoulder = Coral Red (#FC413D), Lower Right & Legs = Electric Blue (#3186FF)
        let topCol = "#60A5FA";
        let leftCol = "#3186FF";
        let rightCol = "#1D4ED8";

        if (gx <= -1 && gz <= 0) {
          topCol = "#4ADE80";
          leftCol = "#00B95C";
          rightCol = "#047857";
        } else if (gx <= 0 && gz <= -1) {
          topCol = "#FFE432";
          leftCol = "#FBBC04";
          rightCol = "#D97706";
        } else if (gx > 0 && gz <= 0) {
          topCol = "#FF6B68";
          leftCol = "#FC413D";
          rightCol = "#B91C1C";
        } else if (gx < 0 && gz > 0) {
          topCol = "#38BDF8";
          leftCol = "#3186FF";
          rightCol = "#1E40AF";
        } else {
          topCol = "#749BFF";
          leftCol = "#3186FF";
          rightCol = "#1D4ED8";
        }

        // Apex tip golden highlight
        if (Math.abs(gx) <= 1 && gz <= -3) {
          topCol = "#FFE432";
          leftCol = "#FBBC04";
          rightCol = "#D97706";
        }

        list.push({
          gx,
          gz,
          baseH,
          topCol,
          leftCol,
          rightCol,
          bandIdx: Math.abs(gx * 3 + gz * 5) % 12,
        });
      }
    }
  }
  return list;
}

const ARCH_VOXELS = buildAntigravityArchVoxels();

export const Scene04VoxelAntigravity3D: React.FC<SceneProps> = ({ globalSec, bass, bands }) => {
  const local = Math.max(0, globalSec - 15.3);
  const intro = interpolate(local, [0.05, 0.72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  // Fluid continuous gentle orbit + levitation bob (heroic upright-angled Antigravity "A" showcase)
  const yaw = -0.78 + local * 0.34;
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const floatOffset = Math.sin(globalSec * 2.8) * 14;

  const cx = 1355;
  const cy = 590 + floatOffset;
  const tileW = 40;
  const tileH = 21;
  const unitZ = 34;

  // Depth-sort rotated voxels (painter's algorithm: farthest back first!)
  const projected = ARCH_VOXELS.map((v) => {
    const rx = v.gx * cosY - v.gz * sinY;
    const rz = v.gx * sinY + v.gz * cosY;
    const bandEnergy = bands[v.bandIdx] ?? 0.35;
    const wave = 0.28 * Math.sin(globalSec * 3.8 + v.gx * 0.65 + v.gz * 0.55);
    const h = (v.baseH + bandEnergy * 1.15 + wave) * intro;
    return { ...v, rx, rz, h, depth: rx + rz };
  }).sort((a, b) => a.depth - b.depth);

  // Live scanning highlight line on code panel
  const activeLine = Math.floor(local * 2.4) % 7;

  const codeLines = [
    { txt: "const arch = sampleAntigravityPath(207);", col: "#7DD3FC" },
    { txt: "const voxels = buildIsometricMesh(arch, {", col: "#E2E8F0" },
    { txt: "  palette: ['#00B95C', '#FBBC04', '#FC413D', '#3186FF'],", col: "#FDE047" },
    { txt: "  levitation: sin(sec * 2.8) * 14,", col: "#34D399" },
    { txt: "  audioPulse: sampleFft(frame).bass,", col: "#A78BFA" },
    { txt: "});", col: "#E2E8F0" },
    { txt: "renderFrame60fps(sortByDepth(voxels));", col: "#60A5FA" },
  ];

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <defs>
        <radialGradient id="s04-voxel-glow" cx="71%" cy="54%" r="44%">
          <stop offset="0%" stopColor={AG.blue} stopOpacity={0.28 + bass * 0.14} />
          <stop offset="48%" stopColor={AG.emerald} stopOpacity={0.09} />
          <stop offset="100%" stopColor={AG.darkBg} stopOpacity={0} />
        </radialGradient>
        <linearGradient id="s04-card-border" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={AG.blue} stopOpacity={0.65} />
          <stop offset="50%" stopColor={AG.emerald} stopOpacity={0.35} />
          <stop offset="100%" stopColor={AG.gold} stopOpacity={0.45} />
        </linearGradient>
      </defs>

      <rect width={1920} height={1080} fill={AG.darkBg} />
      <rect width={1920} height={1080} fill="url(#s04-voxel-glow)" />
      <SubtleDotGrid mode="dark" />

      {/* Left Column: Editorial Headline + Live Code Card */}
      <g opacity={intro.toFixed(3)} transform={`translate(0, ${mix(28, 0, intro).toFixed(1)})`}>
        <rect
          x={124}
          y={192}
          width={472}
          height={48}
          rx={24}
          fill="rgba(15,23,42,0.88)"
          stroke="rgba(49,134,255,0.48)"
          strokeWidth={1.8}
        />
        <text
          x={360}
          y={224}
          textAnchor="middle"
          fill="#7DD3FC"
          fontFamily={FONTS.mono}
          fontSize={23}
          fontWeight={700}
          letterSpacing={2}
        >
          REMOTION 60 FPS • 3D VOXEL
        </text>

        <text
          x={124}
          y={336}
          fill="#F8FAFC"
          fontFamily={FONTS.serif}
          fontSize={74}
          fontWeight={700}
          letterSpacing={-1.5}
        >
          Dari satu prompt,
        </text>
        <text
          x={124}
          y={422}
          fill="#60A5FA"
          fontFamily={FONTS.serifItalic}
          fontSize={76}
          fontWeight={700}
        >
          jadi dunia 3D.
        </text>

        {/* Sleek Live Code Window */}
        <rect
          x={124}
          y={482}
          width={784}
          height={372}
          rx={24}
          fill="rgba(12, 18, 34, 0.92)"
          stroke="url(#s04-card-border)"
          strokeWidth={2}
        />
        <rect x={124} y={482} width={784} height={54} rx={24} fill="rgba(22, 32, 58, 0.85)" />
        <circle cx={162} cy={509} r={7} fill={AG.coral} />
        <circle cx={186} cy={509} r={7} fill={AG.gold} />
        <circle cx={210} cy={509} r={7} fill={AG.emerald} />
        <text
          x={244}
          y={517}
          fill="#CBD5E1"
          fontFamily={FONTS.mono}
          fontSize={22}
          fontWeight={600}
        >
          voxel-antigravity-arch.tsx
        </text>

        {/* Active executing code highlight */}
        <rect
          x={140}
          y={558 + activeLine * 40}
          width={752}
          height={34}
          rx={8}
          fill="rgba(49, 134, 255, 0.16)"
        />

        {codeLines.map((ln, idx) => (
          <text
            key={idx}
            x={158}
            y={582 + idx * 40}
            fill={idx === activeLine ? "#F8FAFC" : ln.col}
            fontFamily={FONTS.mono}
            fontSize={19.5}
            fontWeight={idx === activeLine ? 700 : 500}
          >
            {ln.txt}
          </text>
        ))}
      </g>

      {/* Right Column: Levitation Ground Glow + True Depth-Sorted 3D Voxel Antigravity "A" Arch */}
      <ellipse
        cx={cx}
        cy={775}
        rx={(265 * intro).toFixed(1)}
        ry={(88 * intro).toFixed(1)}
        fill="#020617"
        opacity={0.62}
      />
      <ellipse
        cx={cx}
        cy={775}
        rx={(230 * intro).toFixed(1)}
        ry={(70 * intro).toFixed(1)}
        fill="none"
        stroke={AG.blue}
        strokeWidth={2}
        opacity={(0.38 + bass * 0.2).toFixed(3)}
      />

      <g>
        {projected.map((v, idx) => {
          const sx = cx + (v.rx - v.rz) * tileW;
          const sy = cy + (v.rx + v.rz) * tileH;
          const pxH = Math.max(8, v.h * unitZ);
          const halfW = tileW * 0.94;
          const halfH = tileH * 0.94;

          const topPts = `${sx.toFixed(1)},${(sy - pxH - halfH).toFixed(1)} ${(sx + halfW).toFixed(1)},${(sy - pxH).toFixed(1)} ${sx.toFixed(1)},${(sy - pxH + halfH).toFixed(1)} ${(sx - halfW).toFixed(1)},${(sy - pxH).toFixed(1)}`;
          const leftPts = `${(sx - halfW).toFixed(1)},${(sy - pxH).toFixed(1)} ${sx.toFixed(1)},${(sy - pxH + halfH).toFixed(1)} ${sx.toFixed(1)},${(sy + halfH).toFixed(1)} ${(sx - halfW).toFixed(1)},${sy.toFixed(1)}`;
          const rightPts = `${(sx + halfW).toFixed(1)},${(sy - pxH).toFixed(1)} ${sx.toFixed(1)},${(sy - pxH + halfH).toFixed(1)} ${sx.toFixed(1)},${(sy + halfH).toFixed(1)} ${(sx + halfW).toFixed(1)},${sy.toFixed(1)}`;

          return (
            <g key={idx}>
              <polygon points={leftPts} fill={v.leftCol} stroke="rgba(6,9,19,0.28)" strokeWidth={1} />
              <polygon points={rightPts} fill={v.rightCol} stroke="rgba(6,9,19,0.34)" strokeWidth={1} />
              <polygon points={topPts} fill={v.topCol} stroke="rgba(255,255,255,0.22)" strokeWidth={1} />
            </g>
          );
        })}
      </g>
    </svg>
  );
};

/**
 * ACT 6 (23.67s - 28.28s):
 * Weightless 4-Model Spiral Convergence -> Official Google Antigravity Finale ->
 * Full Lineage Strip (3.8 -> Hydrogen -> Argon -> Carbon -> Neon) -> Seamless Porcelain Loop!
 */
export const Scene06WeightlessFinale: React.FC<SceneProps> = ({ globalSec, bass }) => {
  // 4 Model ribbons spiral cleanly into center on 23.85s-24.55s riser!
  const spiralT = interpolate(globalSec, [23.75, 24.58], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.inOut,
  });
  const bloomT = interpolate(globalSec, [24.52, 25.08], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const shock = interpolate(globalSec, [24.54, 25.55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.snap,
  });
  const copyIn = interpolate(globalSec, [24.85, 25.42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });

  // Seamless Porcelain Loop Bloom (27.45s - 28.28s matching Frame 0!)
  const loopOut = interpolate(globalSec, [27.45, 28.24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.inOut,
  });

  const ribbons = [
    { color: "#38BDF8", startAngle: 0.4, label: "Hydrogen" },
    { color: "#A78BFA", startAngle: 1.95, label: "Argon" },
    { color: "#34D399", startAngle: 3.55, label: "Carbon" },
    { color: "#FBBC04", startAngle: 5.1, label: "Neon" },
  ];

  const lineageItems = [
    { name: "3.8",      color: "#94A3B8", dotX: 564, arrowX: 666 },
    { name: "Hydrogen", color: "#38BDF8", dotX: 705, arrowX: 882 },
    { name: "Argon",    color: "#A78BFA", dotX: 921, arrowX: 1053 },
    { name: "Carbon",   color: "#34D399", dotX: 1092, arrowX: 1239 },
    { name: "Neon",     color: "#3186FF", dotX: 1278, arrowX: 0 },
  ];

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <defs>
        <radialGradient id="s06-aura" cx="50%" cy="42%" r="52%">
          <stop offset="0%" stopColor={AG.blue} stopOpacity={0.3 + bass * 0.14} />
          <stop offset="46%" stopColor={AG.emerald} stopOpacity={0.11} />
          <stop offset="100%" stopColor={AG.darkBg} stopOpacity={0} />
        </radialGradient>
        <linearGradient id="s06-ring" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={AG.emerald} />
          <stop offset="35%" stopColor={AG.gold} />
          <stop offset="70%" stopColor={AG.coral} />
          <stop offset="100%" stopColor={AG.blue} />
        </linearGradient>
      </defs>

      <rect width={1920} height={1080} fill={AG.darkBg} />
      <rect width={1920} height={1080} fill="url(#s06-aura)" />
      <SubtleDotGrid mode="dark" />

      {/* 4 Spiraling Generation Energy Orbs converging into the Official Logo */}
      {spiralT < 0.98 && (
        <g opacity={(1 - bloomT * 0.85).toFixed(3)}>
          {ribbons.map((rb, i) => {
            const dist = mix(620, 0, spiralT);
            const ang = rb.startAngle + spiralT * Math.PI * 1.45;
            const px = 960 + Math.cos(ang) * dist;
            const py = 395 + Math.sin(ang) * dist * 0.65;
            return (
              <g key={i}>
                <circle cx={px.toFixed(1)} cy={py.toFixed(1)} r={24} fill={rb.color} opacity={0.25} />
                <circle cx={px.toFixed(1)} cy={py.toFixed(1)} r={10} fill={rb.color} />
              </g>
            );
          })}
        </g>
      )}

      {/* Finale Shockwave on 24.55s Harmonic Chord */}
      {shock > 0 && shock < 1 && (
        <circle
          cx={960}
          cy={395}
          r={(90 + shock * 820).toFixed(1)}
          fill="none"
          stroke="url(#s06-ring)"
          strokeWidth={(9 * (1 - shock)).toFixed(2)}
          opacity={(0.78 * (1 - shock)).toFixed(3)}
        />
      )}

      {/* Official Levitating Google Antigravity Logo */}
      {bloomT > 0.01 && (
        <g opacity={bloomT.toFixed(3)}>
          <AntigravityLogo
            x={960}
            y={378}
            size={mix(135, 224, bloomT)}
            reveal={1}
            floatY={Math.sin(globalSec * 2.8) * 10}
            glowOpacity={0.36 + bass * 0.16}
            mode="dark"
          />
        </g>
      )}

      {/* Finale Brand Wordmark + Complete Model Lineage Strip + Tagline */}
      {copyIn > 0.01 && (
        <g opacity={copyIn.toFixed(3)} transform={`translate(0, ${mix(26, 0, copyIn).toFixed(1)})`}>
          <text
            x={960}
            y={606}
            textAnchor="middle"
            fill="#F8FAFC"
            fontFamily={FONTS.sans}
            fontSize={86}
            fontWeight={800}
            letterSpacing={-2.5}
          >
            Google Antigravity
          </text>

          {/* Complete Verified Model Lineage Pill (optically spaced & centered around x=960) */}
          <rect
            x={514}
            y={646}
            width={892}
            height={66}
            rx={33}
            fill="rgba(15, 23, 42, 0.88)"
            stroke="rgba(148, 163, 184, 0.28)"
            strokeWidth={1.8}
          />
          {lineageItems.map((it, idx) => (
            <g key={it.name}>
              <circle cx={it.dotX} cy={679} r={6} fill={it.color} />
              <text
                x={it.dotX + 18}
                y={688}
                fill={idx === 4 ? "#FFFFFF" : "#E2E8F0"}
                fontFamily={FONTS.mono}
                fontSize={25}
                fontWeight={idx === 4 ? 700 : 600}
              >
                {it.name}
              </text>
              {it.arrowX > 0 && (
                <text
                  x={it.arrowX}
                  y={687}
                  textAnchor="middle"
                  fill="#64748B"
                  fontFamily={FONTS.sans}
                  fontSize={24}
                  fontWeight={700}
                >
                  →
                </text>
              )}
            </g>
          ))}

          <text
            x={960}
            y={792}
            textAnchor="middle"
            fill="#CBD5E1"
            fontFamily={FONTS.serifItalic}
            fontSize={48}
            fontWeight={600}
          >
            Melampaui batas cara lama.
          </text>
        </g>
      )}

      {/* Seamless Porcelain Loop Bloom returning identically to Frame 0 (#F7F9FC) */}
      {loopOut > 0.01 && (
        <rect width={1920} height={1080} fill={AG.lightBg} opacity={loopOut.toFixed(3)} />
      )}
    </svg>
  );
};
