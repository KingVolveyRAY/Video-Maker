import React from "react";
import { interpolate } from "remotion";
import { FONTS } from "../fonts";
import { AG, AntigravityEmblem, clamp01, EASE, mix } from "./AntigravityEmblem";

interface SceneProps {
  globalSec: number;
  bass: number;
  bands: number[];
}

/** Halftone cinema dot-matrix pattern layer */
const HalftoneOverlay: React.FC<{ mode: "light" | "dark" }> = ({ mode }) => (
  <>
    <defs>
      <pattern id={`ht-${mode}`} width={18} height={18} patternUnits="userSpaceOnUse">
        <circle
          cx={9}
          cy={9}
          r={1.6}
          fill={mode === "light" ? "#1E3A8A" : "#93C5FD"}
          opacity={mode === "light" ? 0.1 : 0.12}
        />
      </pattern>
    </defs>
    <rect width={1920} height={1080} fill={`url(#ht-${mode})`} />
  </>
);

/**
 * ACT 1 (0.00s - 5.30s): Porcelain Halftone Opening -> Emblem Unfold -> "Bye, 1.0" -> Dark Eclipse Wipe
 */
export const Scene01LightIntroEclipse: React.FC<SceneProps> = ({ globalSec }) => {
  const unfold = interpolate(globalSec, [0.15, 1.65], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const logoSpin = interpolate(globalSec, [0.0, 2.2], [-42, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const brandSlide = interpolate(globalSec, [1.75, 2.35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const brandOut = interpolate(globalSec, [2.85, 3.15], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const byeIn = interpolate(globalSec, [3.08, 3.5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const byeY = interpolate(globalSec, [3.08, 3.55], [26, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  // Sweeping dark eclipse right on the 5.0s drop!
  const eclipseR = interpolate(globalSec, [4.55, 5.28], [0, 2450], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.inOut,
  });

  const emblemX = mix(960, 620, brandSlide);

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <defs>
        <radialGradient id="s01-light-glow" cx="50%" cy="50%" r="52%">
          <stop offset="0%" stopColor="#DBEAFE" stopOpacity={0.9} />
          <stop offset="55%" stopColor="#EFF6FF" stopOpacity={0.45} />
          <stop offset="100%" stopColor={AG.lightBg} stopOpacity={1} />
        </radialGradient>
      </defs>

      <rect width={1920} height={1080} fill={AG.lightBg} />
      <rect width={1920} height={1080} fill="url(#s01-light-glow)" />
      <HalftoneOverlay mode="light" />

      {/* Phase 1A: Emblem Unfold & "Google Antigravity" */}
      <g opacity={brandOut.toFixed(3)}>
        <AntigravityEmblem
          x={emblemX}
          y={540}
          scale={mix(1.45, 0.92, brandSlide)}
          unfold={unfold}
          rotation={logoSpin}
          mode="light"
        />
        <text
          x={735}
          y={566}
          fill={AG.inkDark}
          fontFamily={FONTS.sans}
          fontSize={74}
          fontWeight={700}
          letterSpacing={-2}
          opacity={brandSlide.toFixed(3)}
        >
          Google Antigravity
        </text>
      </g>

      {/* Phase 1B: Editorial "Bye, 1.0" */}
      <g opacity={byeIn.toFixed(3)} transform={`translate(0, ${byeY.toFixed(1)})`}>
        <text
          x={930}
          y={585}
          textAnchor="end"
          fill="#2563EB"
          fontFamily={FONTS.serifItalic}
          fontSize={164}
          fontWeight={600}
        >
          Bye,
        </text>
        <text
          x={968}
          y={585}
          textAnchor="start"
          fill={AG.inkDark}
          fontFamily={FONTS.sans}
          fontSize={164}
          fontWeight={800}
          letterSpacing={-6}
        >
          1.0
        </text>
      </g>

      {/* Phase 1C: Dramatic Obsidian Eclipse Sweep on Beat Drop */}
      {eclipseR > 1 && (
        <g>
          <circle cx={-120} cy={540} r={(eclipseR + 48).toFixed(1)} fill="#38BDF8" opacity={0.35} />
          <circle cx={-120} cy={540} r={eclipseR.toFixed(1)} fill={AG.darkBg} />
        </g>
      )}
    </svg>
  );
};

// Crisp 7x9 typographic pixel masks for particle morph: "1.0" -> "2.0"
const DIGIT_1 = [
  "0011000",
  "0111000",
  "1111000",
  "0011000",
  "0011000",
  "0011000",
  "0011000",
  "0011000",
  "1111110",
];
const DIGIT_2 = [
  "0111110",
  "1110111",
  "1100011",
  "0000111",
  "0001110",
  "0011100",
  "0111000",
  "1111111",
  "1111111",
];
const DIGIT_0 = [
  "0111110",
  "1110111",
  "1100011",
  "1100011",
  "1100011",
  "1100011",
  "1100011",
  "1110111",
  "0111110",
];
const DOT = [
  "000",
  "000",
  "000",
  "000",
  "000",
  "000",
  "000",
  "111",
  "111",
];

interface Pt {
  x: number;
  y: number;
  seed: number;
}

function buildTextParticles(firstGlyph: string[], countTarget: number): Pt[] {
  const pts: Pt[] = [];
  const addGlyph = (mask: string[], ox: number, oy: number, cell: number, subPerCell: number) => {
    for (let r = 0; r < mask.length; r++) {
      for (let c = 0; c < mask[r].length; c++) {
        if (mask[r][c] === "1") {
          for (let s = 0; s < subPerCell; s++) {
            const h1 = Math.sin((r * 31 + c * 17 + s * 13) * 12.9898) * 43758.5453;
            const h2 = Math.sin((r * 19 + c * 41 + s * 29) * 78.233) * 43758.5453;
            const jx = (h1 - Math.floor(h1) - 0.5) * cell * 0.92;
            const jy = (h2 - Math.floor(h2) - 0.5) * cell * 0.92;
            pts.push({
              x: ox + c * cell + jx,
              y: oy + r * cell + jy,
              seed: Math.abs(h1 - Math.floor(h1)),
            });
          }
        }
      }
    }
  };
  const cell = 34;
  addGlyph(firstGlyph, 645, 300, cell, 4);
  addGlyph(DOT, 916, 300, cell, 4);
  addGlyph(DIGIT_0, 1038, 300, cell, 4);

  // Normalize exact length so 1.0 and 2.0 pair 1-to-1 cleanly
  const out: Pt[] = [];
  for (let i = 0; i < countTarget; i++) {
    out.push(pts[i % pts.length]);
  }
  return out;
}

const PTS_1_0 = buildTextParticles(DIGIT_1, 460);
const PTS_2_0 = buildTextParticles(DIGIT_2, 460);

/**
 * ACT 2 (5.30s - 9.60s): Procedural 460-Particle Vortex Morph ("1.0" -> "2.0" + "Halo, Antigravity 2.0")
 */
export const Scene02ParticleMorph: React.FC<SceneProps> = ({ globalSec, bass }) => {
  const localT = globalSec - 5.3;
  const appear = interpolate(localT, [0, 0.55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const morph = interpolate(localT, [1.25, 2.45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.inOut,
  });
  const haloIn = interpolate(localT, [2.35, 2.95], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const disperse = interpolate(localT, [3.75, 4.3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.inOut,
  });

  const swirlStrength = Math.sin(morph * Math.PI);

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <defs>
        <radialGradient id="s02-halo" cx="50%" cy="46%" r="58%">
          <stop offset="0%" stopColor="#2563EB" stopOpacity={0.28 + bass * 0.12} />
          <stop offset="45%" stopColor="#0EA5E9" stopOpacity={0.09} />
          <stop offset="100%" stopColor={AG.darkBg} stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect width={1920} height={1080} fill={AG.darkBg} />
      <rect width={1920} height={1080} fill="url(#s02-halo)" />
      <HalftoneOverlay mode="dark" />

      {/* 460 Shimmering Orbital Particles Morphing 1.0 -> 2.0 */}
      <g opacity={(appear * (1 - disperse)).toFixed(3)}>
        {PTS_1_0.map((p1, i) => {
          const p2 = PTS_2_0[i];
          const baseX = mix(p1.x, p2.x, morph);
          const baseY = mix(p1.y, p2.y, morph);
          const ang = p1.seed * Math.PI * 2 + globalSec * 2.2;
          const swirlX = Math.cos(ang) * swirlStrength * (72 + p1.seed * 110);
          const swirlY = Math.sin(ang) * swirlStrength * (52 + p1.seed * 84);
          const dispX = (baseX - 960) * disperse * 1.4;
          const dispY = (baseY - 460) * disperse * 1.4;
          const micro = Math.sin(globalSec * 5.2 + i * 0.7) * (2.2 + bass * 3.5);

          const x = baseX + swirlX + dispX + micro;
          const y = baseY + swirlY + dispY + Math.cos(globalSec * 4.4 + i) * 2;
          const r = 3.2 + (i % 4) * 1.25 + swirlStrength * 1.6 + bass * 1.1;
          const col = i % 5 === 0 ? "#F8FAFC" : i % 2 === 0 ? "#38BDF8" : "#3B82F6";

          return (
            <circle
              key={i}
              cx={x.toFixed(1)}
              cy={y.toFixed(1)}
              r={r.toFixed(2)}
              fill={col}
              opacity={(0.65 + 0.35 * Math.sin(globalSec * 6 + i)).toFixed(2)}
            />
          );
        })}
      </g>

      {/* Editorial Serif "Halo, Antigravity 2.0" */}
      <g
        opacity={(haloIn * (1 - disperse)).toFixed(3)}
        transform={`translate(0, ${mix(24, 0, haloIn).toFixed(1)})`}
      >
        <text
          x={960}
          y={758}
          textAnchor="middle"
          fill={AG.inkLight}
          fontFamily={FONTS.serif}
          fontSize={78}
          fontWeight={600}
          letterSpacing={-1}
        >
          Halo, <tspan fill="#38BDF8">Antigravity 2.0</tspan>
        </text>
      </g>
    </svg>
  );
};

/**
 * ACT 4 (13.80s - 16.60s): Rolling 1.000.000 Token Counter + Physics-Flying Code Cards
 */
export const Scene04TokenCounter: React.FC<SceneProps> = ({ globalSec, bass }) => {
  const localT = globalSec - 13.8;
  const charge = interpolate(localT, [0.1, 1.75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.snap,
  });
  const fadeOut = interpolate(localT, [2.45, 2.8], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const val = Math.round(charge * 1000000);
  const formatted = val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const barW = 1040;
  const fillW = barW * charge;
  const tipX = 440 + fillW;

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <defs>
        <radialGradient id="s04-glow" cx="50%" cy="48%" r="58%">
          <stop offset="0%" stopColor="#2563EB" stopOpacity={0.24 + bass * 0.1} />
          <stop offset="50%" stopColor="#0EA5E9" stopOpacity={0.07} />
          <stop offset="100%" stopColor={AG.darkBg} stopOpacity={0} />
        </radialGradient>
        <linearGradient id="s04-bar" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="65%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#7DD3FC" />
        </linearGradient>
      </defs>

      <rect width={1920} height={1080} fill={AG.darkBg} />
      <rect width={1920} height={1080} fill="url(#s04-glow)" />
      <HalftoneOverlay mode="dark" />

      <g opacity={fadeOut.toFixed(3)}>
        {/* Giant Rolling Tabular Counter */}
        <text
          x={960}
          y={485}
          textAnchor="middle"
          fill={AG.inkLight}
          fontFamily={FONTS.sans}
          fontSize={164}
          fontWeight={800}
          letterSpacing={-4}
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          {formatted}
        </text>
        <text
          x={960}
          y={576}
          textAnchor="middle"
          fill="#94A3B8"
          fontFamily={FONTS.serif}
          fontSize={58}
          fontWeight={600}
        >
          token sekali baca
        </text>

        {/* Charging Energy Bar */}
        <rect x={440} y={644} width={barW} height={28} rx={14} fill="rgba(148, 163, 184, 0.16)" />
        <rect x={440} y={644} width={Math.max(28, fillW).toFixed(1)} height={28} rx={14} fill="url(#s04-bar)" />
        <circle cx={tipX.toFixed(1)} cy={658} r={(24 + bass * 14).toFixed(1)} fill="#38BDF8" opacity={0.45} />

        {/* 24 Physics-Simulated Mini Document Cards Tumbling From the Charging Tip */}
        {Array.from({ length: 24 }).map((_, i) => {
          const spawnAt = 0.08 + (i / 24) * 1.55;
          const age = localT - spawnAt;
          if (age < 0 || age > 1.35) return null;
          const originX = 440 + barW * clamp01((spawnAt - 0.1) / 1.65);
          const vx = 45 + (i % 5) * 42;
          const vy = -65 - (i % 4) * 48;
          const px = originX + vx * age;
          const py = 668 + vy * age + 320 * age * age;
          const rot = (i % 2 === 0 ? 1 : -1) * (40 + i * 28) * age;
          const op = clamp01(1 - age / 1.35);
          return (
            <g
              key={i}
              transform={`translate(${px.toFixed(1)}, ${py.toFixed(1)}) rotate(${rot.toFixed(1)})`}
              opacity={op.toFixed(3)}
            >
              <rect x={-16} y={-20} width={32} height={40} rx={5} fill="#E2E8F0" stroke="#38BDF8" strokeWidth={2} />
              <line x1={-9} y1={-8} x2={9} y2={-8} stroke="#3B82F6" strokeWidth={3} />
              <line x1={-9} y1={2} x2={6} y2={2} stroke="#64748B" strokeWidth={2.5} />
              <line x1={-9} y1={10} x2={8} y2={10} stroke="#64748B" strokeWidth={2.5} />
            </g>
          );
        })}
      </g>
    </svg>
  );
};

interface Voxel {
  gx: number;
  gz: number;
  h: number;
  bright: boolean;
}

const VOXEL_PRISM: Voxel[] = (() => {
  const list: Voxel[] = [];
  // Build circular stepped obsidian base + 12 radiant Antigravity starburst arms!
  for (let gx = -6; gx <= 6; gx++) {
    for (let gz = -6; gz <= 6; gz++) {
      const dist = Math.hypot(gx, gz);
      if (dist > 6.1) continue;
      const angle = ((Math.atan2(gz, gx) * 180) / Math.PI + 360) % 360;
      const nearRay = Math.min(angle % 30, 30 - (angle % 30)) < 6.5 && dist > 1.1;
      const isCore = dist <= 1.35;
      list.push({
        gx,
        gz,
        h: isCore ? 2.4 : nearRay ? 1.85 : 0.65,
        bright: isCore || nearRay,
      });
    }
  }
  return list;
})();

/**
 * ACT 6 (19.30s - 21.80s): "Adegan 3D, dari kode."
 * Real 3D depth-sorted isometric voxel Antigravity Orbital Prism rotating & pulsing to FFT!
 */
export const Scene06Voxel3DFromCode: React.FC<SceneProps> = ({ globalSec, bass, bands }) => {
  const localT = globalSec - 19.3;
  const enter = interpolate(localT, [0, 0.45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const fadeOut = interpolate(localT, [2.25, 2.5], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const yaw = localT * 0.72 + 0.45;
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const scale = 37;
  const cx = 1365;
  const cy = 565;

  // Project and depth-sort all 3D voxels!
  const projected = VOXEL_PRISM.map((v, idx) => {
    const rx = v.gx * cosY - v.gz * sinY;
    const rz = v.gx * sinY + v.gz * cosY;
    const bandBoost = v.bright ? (bands[idx % 12] ?? 0.3) * 0.9 + bass * 0.8 : 0;
    const hPx = (v.h + bandBoost) * 32;
    const sx = cx + rx * scale;
    const sy = cy + rz * scale * 0.56;
    return { ...v, rx, rz, sx, sy, hPx };
  }).sort((a, b) => a.rz - b.rz);

  const codeChars = Math.floor(
    interpolate(localT, [0.1, 1.55], [0, 118], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const codeLines = [
    "const Orbit = antigravity(12);",
    "for (const ray of Orbit) {",
    "  prisma.tinggi = lagu.kick;",
    "}",
    "kamera.putar(lagu.detik);",
  ];

  let consumed = 0;

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <defs>
        <radialGradient id="s06-glow" cx="72%" cy="52%" r="54%">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.24 + bass * 0.12} />
          <stop offset="50%" stopColor="#0EA5E9" stopOpacity={0.08} />
          <stop offset="100%" stopColor={AG.darkBg} stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect width={1920} height={1080} fill={AG.darkBg} />
      <rect width={1920} height={1080} fill="url(#s06-glow)" />
      <HalftoneOverlay mode="dark" />

      <g opacity={(enter * fadeOut).toFixed(3)}>
        {/* Left: Editorial Headline + Live-Typing Code Card */}
        <g transform={`translate(${mix(-36, 0, enter).toFixed(1)}, 0)`}>
          <text x={156} y={348} fill={AG.inkLight} fontFamily={FONTS.serif} fontSize={86} fontWeight={700}>
            Adegan 3D,
          </text>
          <text x={156} y={442} fill="#38BDF8" fontFamily={FONTS.serif} fontSize={86} fontWeight={700}>
            dari kode.
          </text>

          <rect
            x={156}
            y={506}
            width={690}
            height={286}
            rx={22}
            fill="rgba(15, 23, 42, 0.9)"
            stroke="rgba(96, 165, 250, 0.34)"
            strokeWidth={2}
          />
          {codeLines.map((line, li) => {
            const take = Math.max(0, Math.min(line.length, codeChars - consumed));
            consumed += line.length;
            const shown = line.slice(0, take);
            return (
              <text
                key={li}
                x={194}
                y={568 + li * 48}
                fill={li === 2 || li === 4 ? "#38BDF8" : li === 0 ? "#93C5FD" : "#E2E8F0"}
                fontFamily={FONTS.mono}
                fontSize={28}
                fontWeight={600}
              >
                {shown}
              </text>
            );
          })}
        </g>

        {/* Right: Genuine Depth-Sorted 3D Isometric Voxel Antigravity Prism */}
        <g transform={`translate(0, ${mix(28, 0, enter).toFixed(1)})`}>
          {projected.map((v, i) => {
            const w = 18;
            const d = 10;
            const x = v.sx;
            const y = v.sy;
            const h = v.hPx;
            const topCol = v.bright ? "#7DD3FC" : "#273552";
            const leftCol = v.bright ? "#2563EB" : "#172036";
            const rightCol = v.bright ? "#1D4ED8" : "#0F1627";

            return (
              <g key={i}>
                {/* Left face */}
                <polygon
                  points={`${x - w},${y - h} ${x},${y + d - h} ${x},${y + d} ${x - w},${y}`}
                  fill={leftCol}
                  stroke="#070B14"
                  strokeWidth={0.9}
                />
                {/* Right face */}
                <polygon
                  points={`${x + w},${y - h} ${x},${y + d - h} ${x},${y + d} ${x + w},${y}`}
                  fill={rightCol}
                  stroke="#070B14"
                  strokeWidth={0.9}
                />
                {/* Top face */}
                <polygon
                  points={`${x},${y - d - h} ${x + w},${y - h} ${x},${y + d - h} ${x - w},${y - h}`}
                  fill={topCol}
                  stroke="#070B14"
                  strokeWidth={0.9}
                />
              </g>
            );
          })}
        </g>
      </g>
    </svg>
  );
};

/**
 * ACT 8 (24.40s - 28.28s): Spinning Emblem -> "Google Antigravity 2.0 / Bye, cara lama." -> Seamless Loop Flash
 */
export const Scene08EmblemFinale: React.FC<SceneProps> = ({ globalSec, bass }) => {
  const localT = globalSec - 24.4;
  const unfold = interpolate(localT, [0.05, 0.72], [0.1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const spin = interpolate(localT, [0, 1.0], [-75, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const slide = interpolate(localT, [0.9, 1.5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const subIn = interpolate(localT, [1.55, 2.05], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  // Exact match to reference cut at t=27.6s -> clean porcelain loop bloom!
  const loopBloom = interpolate(localT, [3.15, 3.85], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.inOut,
  });

  const emblemX = mix(960, 560, slide);

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <defs>
        <radialGradient id="s08-glow" cx="50%" cy="50%" r="58%">
          <stop offset="0%" stopColor="#2563EB" stopOpacity={0.24 + bass * 0.1} />
          <stop offset="50%" stopColor="#0EA5E9" stopOpacity={0.08} />
          <stop offset="100%" stopColor={AG.darkBg} stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect width={1920} height={1080} fill={AG.darkBg} />
      <rect width={1920} height={1080} fill="url(#s08-glow)" />
      <HalftoneOverlay mode="dark" />

      <AntigravityEmblem
        x={emblemX}
        y={505}
        scale={mix(1.55, 0.96, slide)}
        unfold={unfold}
        rotation={spin}
        mode="dark"
      />

      <g opacity={slide.toFixed(3)}>
        <text
          x={675}
          y={534}
          fill={AG.inkLight}
          fontFamily={FONTS.sans}
          fontSize={80}
          fontWeight={700}
          letterSpacing={-2}
        >
          Google Antigravity <tspan fill="#38BDF8">2.0</tspan>
        </text>
      </g>

      <g opacity={subIn.toFixed(3)} transform={`translate(0, ${mix(18, 0, subIn).toFixed(1)})`}>
        <text
          x={960}
          y={642}
          textAnchor="middle"
          fill="#7DD3FC"
          fontFamily={FONTS.serifItalic}
          fontSize={58}
          fontWeight={600}
        >
          Bye, cara lama.
        </text>
      </g>

      {/* Seamless Porcelain Loop Flash Back Into Frame 0 */}
      {loopBloom > 0.01 && (
        <rect width={1920} height={1080} fill={AG.lightBg} opacity={loopBloom.toFixed(3)} />
      )}
    </svg>
  );
};
