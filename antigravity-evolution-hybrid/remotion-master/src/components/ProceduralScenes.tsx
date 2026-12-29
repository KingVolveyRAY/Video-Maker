import React from "react";
import { interpolate } from "remotion";
import { FONTS } from "../fonts";
import {
  AG,
  AntigravityLogo,
  clamp01,
  EASE,
  ElementAtomicLogo,
  GeminiOfficialLogo,
  mix,
  PERIODIC_MODELS,
  RemotionOfficialLogo,
} from "./AntigravityEmblem";

interface SceneProps {
  globalSec: number;
  bass: number;
  bands: number[];
}

function seeded(i: number): number {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

/** Persistent weightless stardust spanning all 6 hybrid acts */
const STARDUST = Array.from({ length: 32 }, (_, i) => {
  const palette = [AG.blue, AG.emerald, AG.gold, AG.coral, "#E2E8F0"];
  return {
    x0: seeded(i * 3 + 1) * 1920,
    y0: seeded(i * 3 + 2) * 1080,
    speedY: 16 + seeded(i * 3 + 3) * 32,
    swayAmp: 12 + seeded(i * 5 + 4) * 24,
    swayFreq: 0.45 + seeded(i * 5 + 5) * 0.7,
    phase: seeded(i * 7 + 6) * Math.PI * 2,
    r: 1.6 + seeded(i * 7 + 7) * 3.0,
    color: palette[i % palette.length],
  };
});

export const GlobalFloatingStardust: React.FC<{ globalSec: number; bass: number }> = ({
  globalSec,
  bass,
}) => {
  const isLightMode = globalSec < 4.75 || globalSec > 27.75;
  const baseOp = isLightMode ? 0.16 : 0.26 + bass * 0.16;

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
            r={(p.r * (0.9 + bass * 0.25)).toFixed(2)}
            fill={isLightMode && p.color === "#E2E8F0" ? "#94A3B8" : p.color}
            opacity={(baseOp * pulse).toFixed(3)}
          />
        );
      })}
    </svg>
  );
};

const SubtleDotGrid: React.FC<{ mode: "light" | "dark" }> = ({ mode }) => (
  <>
    <defs>
      <pattern id={`grid-${mode}`} width={26} height={26} patternUnits="userSpaceOnUse">
        <circle
          cx={13}
          cy={13}
          r={1.3}
          fill={mode === "light" ? "#1E3A8A" : "#93C5FD"}
          opacity={mode === "light" ? 0.08 : 0.085}
        />
      </pattern>
    </defs>
    <rect width={1920} height={1080} fill={`url(#grid-${mode})`} />
  </>
);

/**
 * ACT 1 (0.00s - 5.25s):
 * Porcelain Gallery -> Official Google Antigravity + Gemini Lockup ->
 * "Dari Gemini 3.8 / Kini lahir dari Tabel Periodik." -> Obsidian Drop Wave (5.00s boom!)
 */
export const Scene01PorcelainLevitation: React.FC<SceneProps> = ({ globalSec, bass }) => {
  const logoReveal = interpolate(globalSec, [0.05, 0.92], [0.22, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const logoLift = interpolate(globalSec, [0.0, 1.2], [22, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const floatWave = Math.sin(globalSec * 2.7) * 7.5;
  const lockupSlide = interpolate(globalSec, [0.95, 1.55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const brandOut = interpolate(globalSec, [1.95, 2.38], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.inOut,
  });
  const brandExitY = interpolate(globalSec, [1.95, 2.38], [0, -34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.inOut,
  });

  const originIn = interpolate(globalSec, [2.1, 2.62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const originY = interpolate(globalSec, [2.1, 2.62], [36, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const underlineDraw = interpolate(globalSec, [2.58, 3.3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const originScale = interpolate(globalSec, [4.35, 5.02], [1.0, 0.92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.inOut,
  });

  const waveT = interpolate(globalSec, [4.42, 5.14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.inOut,
  });
  const waveR = mix(0, 2340, waveT);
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

      {brandOut > 0.01 && (
        <g opacity={brandOut.toFixed(3)} transform={`translate(0, ${brandExitY.toFixed(1)})`}>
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

      {originIn > 0.01 && (
        <g
          opacity={originIn.toFixed(3)}
          transform={`translate(960, ${(536 + originY).toFixed(1)}) scale(${originScale.toFixed(4)}) translate(-960, -536)`}
        >
          {/* Official 4-Color Google Gemini Sparkle above headline */}
          <GeminiOfficialLogo x={960} y={352} size={52} />

          <text
            x={960}
            y={422}
            textAnchor="middle"
            fill={AG.mutedDark}
            fontFamily={FONTS.mono}
            fontSize={27}
            fontWeight={700}
            letterSpacing={5}
          >
            EVOLUSI MODEL GEMINI
          </text>

          <text x={960} y={558} textAnchor="middle" fontSize={130} letterSpacing={-3}>
            <tspan fill={AG.inkDark} fontFamily={FONTS.serifItalic} fontWeight={600}>
              Dari Gemini{" "}
            </tspan>
            <tspan fill={AG.blue} fontFamily={FONTS.sans} fontWeight={800}>
              3.8
            </tspan>
          </text>

          <rect
            x={(960 - 260 * underlineDraw).toFixed(1)}
            y={592}
            width={(520 * underlineDraw).toFixed(1)}
            height={7}
            rx={3.5}
            fill="url(#s01-g4)"
          />

          <text
            x={960}
            y={668}
            textAnchor="middle"
            fill={AG.mutedDark}
            fontFamily={FONTS.sans}
            fontSize={36}
            fontWeight={500}
          >
            Kini berevolusi ke 5 unsur di Tabel Periodik.
          </text>
        </g>
      )}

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
 * AUTHENTIC 18-COLUMN IUPAC PERIODIC TABLE DATA (Real Symbols & Coordinates)
 * ==========================================================================*/
interface PtCell {
  z: number;
  sym: string;
  col: number; // 1..18
  row: number; // 1..7
}

const REAL_PERIODIC_CELLS: PtCell[] = [
  // Period 1
  { z: 1, sym: "H", col: 1, row: 1 },
  { z: 2, sym: "He", col: 18, row: 1 },
  // Period 2
  { z: 3, sym: "Li", col: 1, row: 2 }, { z: 4, sym: "Be", col: 2, row: 2 },
  { z: 5, sym: "B", col: 13, row: 2 }, { z: 6, sym: "C", col: 14, row: 2 },
  { z: 7, sym: "N", col: 15, row: 2 }, { z: 8, sym: "O", col: 16, row: 2 },
  { z: 9, sym: "F", col: 17, row: 2 }, { z: 10, sym: "Ne", col: 18, row: 2 },
  // Period 3
  { z: 11, sym: "Na", col: 1, row: 3 }, { z: 12, sym: "Mg", col: 2, row: 3 },
  { z: 13, sym: "Al", col: 13, row: 3 }, { z: 14, sym: "Si", col: 14, row: 3 },
  { z: 15, sym: "P", col: 15, row: 3 }, { z: 16, sym: "S", col: 16, row: 3 },
  { z: 17, sym: "Cl", col: 17, row: 3 }, { z: 18, sym: "Ar", col: 18, row: 3 },
  // Period 4
  ...["K","Ca","Sc","Ti","V","Cr","Mn","Fe","Co","Ni","Cu","Zn","Ga","Ge","As","Se","Br","Kr"].map((sym, i) => ({
    z: 19 + i, sym, col: i + 1, row: 4,
  })),
  // Period 5
  ...["Rb","Sr","Y","Zr","Nb","Mo","Tc","Ru","Rh","Pd","Ag","Cd","In","Sn","Sb","Te","I","Xe"].map((sym, i) => ({
    z: 37 + i, sym, col: i + 1, row: 5,
  })),
  // Period 6
  ...["Cs","Ba","La","Hf","Ta","W","Re","Os","Ir","Pt","Au","Hg","Tl","Pb","Bi","Po","At","Rn"].map((sym, i) => ({
    z: i < 3 ? 55 + i : 69 + i, sym, col: i + 1, row: 6,
  })),
  // Period 7
  ...["Fr","Ra","Ac","Rf","Db","Sg","Bh","Hs","Mt","Ds","Rg","Cn","Nh","Fl","Mc","Lv","Ts","Og"].map((sym, i) => ({
    z: i < 3 ? 87 + i : 101 + i, sym, col: i + 1, row: 7,
  })),
];

const MODEL_BY_Z = new Map(PERIODIC_MODELS.map((m) => [m.atomicNumber, m]));

// Periodic table grid layout centered cleanly in 1920x1080
const PT_CELL_W = 84;
const PT_CELL_H = 88;
const PT_GAP = 8;
const PT_STEP_X = PT_CELL_W + PT_GAP; // 92
const PT_STEP_Y = PT_CELL_H + PT_GAP; // 96
const PT_ORIGIN_X = 960 - (18 * PT_STEP_X - PT_GAP) / 2; // 136
const PT_ORIGIN_Y = 250;

function cellCenter(col: number, row: number): { x: number; y: number } {
  return {
    x: PT_ORIGIN_X + (col - 1) * PT_STEP_X + PT_CELL_W / 2,
    y: PT_ORIGIN_Y + (row - 1) * PT_STEP_Y + PT_CELL_H / 2,
  };
}

/**
 * ACT 2 (5.00s - 15.65s):
 * LIVING PERIODIC TABLE CAMERA JOURNEY — ONE-BY-ONE INTRODUCTION OF ALL 5 REAL ANTIGRAVITY MODELS!
 * Wide Overview (5.00-5.85s) ->
 *   1) Hydrogen (1 H, 5.85-7.65s) ->
 *   2) Argon (18 Ar, 7.65-9.45s) ->
 *   3) Carbon (6 C, 9.45-11.25s) ->
 *   4) Neon (10 Ne, 11.25-13.15s) ->
 *   5) Helium TERBARU! (2 He, 13.15-15.65s)
 */
export const Scene02PeriodicTableJourney: React.FC<SceneProps> = ({ globalSec, bass }) => {
  // Determine active model index (-1 during 5.00-5.85s establishing overview)
  const activeIdx = PERIODIC_MODELS.findIndex(
    (m) => globalSec >= m.startSec && globalSec < m.endSec,
  );
  const effectiveIdx = globalSec >= PERIODIC_MODELS[4].startSec ? 4 : activeIdx;
  const activeModel = effectiveIdx >= 0 ? PERIODIC_MODELS[effectiveIdx] : null;

  // Smooth After Effects camera keyframe interpolation across the Periodic Table!
  // Camera smoothly moves from wide overview [960, 565, scale 1.0] into EACH element's real (col, row) tile!
  const kfTimes = [5.0, 5.72, 6.25, 7.52, 8.05, 9.32, 9.85, 11.12, 11.65, 13.02, 13.55, 15.55];
  const pts = PERIODIC_MODELS.map((m) => cellCenter(m.col, m.row));
  const kfX = [960, 960, pts[0].x, pts[0].x, pts[1].x, pts[1].x, pts[2].x, pts[2].x, pts[3].x, pts[3].x, pts[4].x, pts[4].x];
  const kfY = [565, 565, pts[0].y, pts[0].y, pts[1].y, pts[1].y, pts[2].y, pts[2].y, pts[3].y, pts[3].y, pts[4].y, pts[4].y];
  const kfS = [0.92, 1.0, 1.88, 1.94, 1.88, 1.94, 1.88, 1.94, 1.92, 2.0, 1.96, 2.08];

  const camX = interpolate(globalSec, kfTimes, kfX, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const camY = interpolate(globalSec, kfTimes, kfY, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const camScale = interpolate(globalSec, kfTimes, kfS, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });

  // Subtle backdrop dimming when a model spotlight card opens so typography pops with 10/10 contrast
  const focusDim = interpolate(globalSec, [5.75, 6.18], [0, 0.72], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });

  const overviewOp = interpolate(globalSec, [5.04, 5.34, 5.72, 6.02], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const auraColor = activeModel ? activeModel.color : AG.blue;

  // Shockwaves on overview drop (5.00s), Neon (11.25s), and Helium TERBARU (13.18s)
  const shockHelium = interpolate(globalSec, [13.18, 14.05], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.snap,
  });
  // Brief 3-frame chromatic impact offset right on Helium drop!
  const chromaShift = interpolate(globalSec, [13.18, 13.34], [6.5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <defs>
        <radialGradient id="pt-bg-glow" cx="50%" cy="50%" r="58%">
          <stop offset="0%" stopColor={auraColor} stopOpacity={0.26 + bass * 0.14} />
          <stop offset="52%" stopColor={AG.blue} stopOpacity={0.07} />
          <stop offset="100%" stopColor={AG.darkBg} stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect width={1920} height={1080} fill={AG.darkBg} />
      <rect width={1920} height={1080} fill="url(#pt-bg-glow)" />
      <SubtleDotGrid mode="dark" />

      {/* LIVING 18-COLUMN PERIODIC TABLE WORLD (Pans & Zooms smoothly to each real element!) */}
      <g
        transform={`translate(960, 540) scale(${camScale.toFixed(4)}) translate(${(-camX).toFixed(1)}, ${(-camY).toFixed(1)})`}
      >
        {/* Group & Period Coordinate Laser Guides locked onto the active element */}
        {activeModel && (() => {
          const c = cellCenter(activeModel.col, activeModel.row);
          return (
            <g opacity={0.34}>
              <line x1={c.x} y1={PT_ORIGIN_Y - 35} x2={c.x} y2={PT_ORIGIN_Y + 7 * PT_STEP_Y} stroke={activeModel.color} strokeWidth={2.5} strokeDasharray="8 6" />
              <line x1={PT_ORIGIN_X - 35} y1={c.y} x2={PT_ORIGIN_X + 18 * PT_STEP_X} y2={c.y} stroke={activeModel.color} strokeWidth={2.5} strokeDasharray="8 6" />
            </g>
          );
        })()}

        {/* All 90 Real Periodic Table Cells */}
        {REAL_PERIODIC_CELLS.map((cell) => {
          const m = MODEL_BY_Z.get(cell.z);
          const x = PT_ORIGIN_X + (cell.col - 1) * PT_STEP_X;
          const y = PT_ORIGIN_Y + (cell.row - 1) * PT_STEP_Y;
          const isCurrent = activeModel?.atomicNumber === cell.z;
          const isAntigravity = Boolean(m);
          const alreadyVisited = m ? globalSec >= m.startSec : false;

          const fill = isCurrent
            ? `${m!.color}38`
            : isAntigravity
              ? alreadyVisited
                ? `${m!.color}22`
                : `${m!.color}16`
              : "rgba(15, 23, 42, 0.72)";
          const stroke = isCurrent
            ? m!.color
            : isAntigravity
              ? `${m!.color}BB`
              : "rgba(100, 116, 139, 0.25)";
          const sw = isCurrent ? 3.2 : isAntigravity ? 2.0 : 1.0;

          return (
            <g key={cell.z} opacity={isCurrent ? 1 : isAntigravity ? 0.94 : 0.62}>
              {isCurrent && (
                <rect
                  x={x - 6}
                  y={y - 6}
                  width={PT_CELL_W + 12}
                  height={PT_CELL_H + 12}
                  rx={16}
                  fill={m!.color}
                  opacity={0.22 + bass * 0.14}
                />
              )}
              <rect
                x={x}
                y={y}
                width={PT_CELL_W}
                height={PT_CELL_H}
                rx={11}
                fill={fill}
                stroke={stroke}
                strokeWidth={sw}
              />
              <text
                x={x + 9}
                y={y + 21}
                fill={isAntigravity ? m!.color : "#64748B"}
                fontFamily={FONTS.mono}
                fontSize={14}
                fontWeight={700}
              >
                {cell.z}
              </text>
              <text
                x={x + PT_CELL_W / 2}
                y={y + 56}
                textAnchor="middle"
                fill={isAntigravity ? "#F8FAFC" : "#94A3B8"}
                fontFamily={FONTS.sans}
                fontSize={isAntigravity ? 31 : 24}
                fontWeight={isAntigravity ? 800 : 600}
              >
                {cell.sym}
              </text>
              {isAntigravity && (
                <text
                  x={x + PT_CELL_W / 2}
                  y={y + 77}
                  textAnchor="middle"
                  fill={m!.color}
                  fontFamily={FONTS.mono}
                  fontSize={12}
                  fontWeight={700}
                >
                  {m!.id.toUpperCase()}
                </text>
              )}
            </g>
          );
        })}
      </g>

      {/* Establishing Wide-Shot Title (5.00s - 5.85s) */}
      {overviewOp > 0.01 && (
        <g opacity={overviewOp.toFixed(3)}>
          <text
            x={960}
            y={128}
            textAnchor="middle"
            fill="#F8FAFC"
            fontFamily={FONTS.serif}
            fontSize={64}
            fontWeight={700}
            letterSpacing={-1}
          >
            Tabel Periodik Model Antigravity
          </text>
          <text
            x={960}
            y={180}
            textAnchor="middle"
            fill="#94A3B8"
            fontFamily={FONTS.mono}
            fontSize={26}
            fontWeight={600}
            letterSpacing={3}
          >
            5 UNSUR KIMIA • KENALI SATU PER SATU
          </text>
        </g>
      )}

      {/* Smooth Cinematic Backdrop Vignette during One-by-One Model Spotlight */}
      {focusDim > 0.01 && (
        <rect width={1920} height={1080} fill="#050812" opacity={focusDim.toFixed(3)} />
      )}

      {/* Helium TERBARU Shockwave Ring */}
      {shockHelium > 0 && shockHelium < 1 && (
        <>
          <circle
            cx={960}
            cy={520}
            r={(110 + shockHelium * 900).toFixed(1)}
            fill="none"
            stroke={AG.gold}
            strokeWidth={(9 * (1 - shockHelium)).toFixed(2)}
            opacity={(0.8 * (1 - shockHelium)).toFixed(3)}
          />
          <circle
            cx={960}
            cy={520}
            r={(70 + shockHelium * 680).toFixed(1)}
            fill="none"
            stroke={AG.cyan}
            strokeWidth={(5 * (1 - shockHelium)).toFixed(2)}
            opacity={(0.65 * (1 - shockHelium)).toFixed(3)}
          />
        </>
      )}

      {/* ONE-BY-ONE DEDICATED MODEL SPOTLIGHT CARD (Each model gets its own focused moment!) */}
      {PERIODIC_MODELS.map((m, idx) => {
        const inP = interpolate(globalSec, [m.startSec - 0.05, m.startSec + 0.28], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE.smooth,
        });
        const outP =
          idx < PERIODIC_MODELS.length - 1
            ? interpolate(globalSec, [m.endSec - 0.18, m.endSec + 0.06], [1, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE.inOut,
              })
            : 1;
        const op = Math.min(inP, outP);
        if (op <= 0.01) return null;

        const cardScale = mix(0.9, 1.0, inP) * mix(1.05, 1.0, outP);
        const slideY = mix(34, 0, inP) + mix(-24, 0, outP);
        const isHe = m.id === "helium";

        return (
          <g
            key={m.id}
            opacity={op.toFixed(3)}
            transform={`translate(960, ${(500 + slideY).toFixed(1)}) scale(${cardScale.toFixed(4)}) translate(-960, -500)`}
          >
            {/* Main Frosted Obsidian Spotlight Stage */}
            <rect
              x={210}
              y={220}
              width={1500}
              height={560}
              rx={34}
              fill="rgba(10, 16, 32, 0.92)"
              stroke={m.color}
              strokeWidth={isHe ? 3.2 : 2.2}
            />

            {/* LEFT COLUMN: Iconic Giant Periodic Tile + Bespoke Atomic Electron-Shell Emblem */}
            <rect
              x={262}
              y={272}
              width={450}
              height={456}
              rx={26}
              fill="rgba(6, 10, 22, 0.92)"
              stroke={`${m.color}88`}
              strokeWidth={2}
            />
            {/* Top row of Periodic Tile: Atomic Number + Atomic Mass */}
            <text
              x={298}
              y={332}
              fill={m.color}
              fontFamily={FONTS.mono}
              fontSize={44}
              fontWeight={800}
            >
              {m.atomicNumber}
            </text>
            <text
              x={676}
              y={326}
              textAnchor="end"
              fill="#94A3B8"
              fontFamily={FONTS.mono}
              fontSize={24}
              fontWeight={600}
            >
              {m.mass}
            </text>

            {/* Bespoke Chemistry-Accurate Atomic Logo (Real Bohr Electron Shells!) */}
            <ElementAtomicLogo
              model={m}
              x={487}
              y={482}
              radius={108}
              globalSec={globalSec}
              bass={bass}
            />

            {/* Element Position Label inside Tile */}
            <text
              x={487}
              y={658}
              textAnchor="middle"
              fill="#F8FAFC"
              fontFamily={FONTS.sans}
              fontSize={34}
              fontWeight={800}
            >
              {m.name.replace("Gemini ", "")}
            </text>
            <text
              x={487}
              y={696}
              textAnchor="middle"
              fill={m.color}
              fontFamily={FONTS.mono}
              fontSize={20}
              fontWeight={700}
              letterSpacing={1.5}
            >
              {`PERIODE ${m.row} • GOLONGAN ${m.col}`}
            </text>

            {/* RIGHT COLUMN: Official Gemini Sparkle + Order Counter + Capabilities */}
            {/* Top step pill + badge */}
            <text
              x={768}
              y={326}
              fill="#94A3B8"
              fontFamily={FONTS.mono}
              fontSize={26}
              fontWeight={700}
              letterSpacing={3}
            >
              {`${m.order}  •  ${m.elementType}`}
            </text>

            {/* Plan / Status Badge (Highlighted Gold for NEWEST Helium!) */}
            <rect
              x={768}
              y={356}
              width={isHe ? 344 : 330}
              height={46}
              rx={23}
              fill={isHe ? "rgba(251, 188, 4, 0.22)" : "rgba(15, 23, 42, 0.9)"}
              stroke={m.color}
              strokeWidth={2}
            />
            <text
              x={768 + (isHe ? 172 : 165)}
              y={387}
              textAnchor="middle"
              fill={isHe ? "#FFE432" : m.color}
              fontFamily={FONTS.mono}
              fontSize={22}
              fontWeight={700}
              letterSpacing={2}
            >
              {m.badge}
            </text>

            {/* Official 4-Color Google Gemini Logo + Bold Model Title (with subtle 3f chromatic hit on Helium!) */}
            <GeminiOfficialLogo x={802} y={482} size={58} />
            {isHe && chromaShift > 0.2 && (
              <>
                <text
                  x={(850 - chromaShift).toFixed(1)}
                  y={510}
                  fill="#FC413D"
                  fontFamily={FONTS.sans}
                  fontSize={86}
                  fontWeight={800}
                  letterSpacing={-2.5}
                  opacity={0.45}
                >
                  {m.name}
                </text>
                <text
                  x={(850 + chromaShift).toFixed(1)}
                  y={510}
                  fill="#38BDF8"
                  fontFamily={FONTS.sans}
                  fontSize={86}
                  fontWeight={800}
                  letterSpacing={-2.5}
                  opacity={0.45}
                >
                  {m.name}
                </text>
              </>
            )}
            <text
              x={850}
              y={510}
              fill="#F8FAFC"
              fontFamily={FONTS.sans}
              fontSize={86}
              fontWeight={800}
              letterSpacing={-2.5}
            >
              {m.name}
            </text>

            {/* Verified Capability Copy */}
            <text
              x={768}
              y={590}
              fill="#E2E8F0"
              fontFamily={FONTS.sans}
              fontSize={34}
              fontWeight={500}
            >
              {m.desc}
            </text>

            {/* Thinking Levels + Electron Shell Readout */}
            <rect
              x={768}
              y={638}
              width={660}
              height={58}
              rx={16}
              fill="rgba(15, 23, 42, 0.9)"
              stroke="rgba(148, 163, 184, 0.24)"
              strokeWidth={1.5}
            />
            <text
              x={796}
              y={676}
              fill="#CBD5E1"
              fontFamily={FONTS.mono}
              fontSize={24}
              fontWeight={600}
            >
              {m.thinking}
            </text>
          </g>
        );
      })}

      {/* Bottom Progressive 5-Element Rail (Lights up ONE BY ONE as each model is introduced!) */}
      {focusDim > 0.1 && (
        <g transform="translate(0, 916)" opacity={clamp01(focusDim * 1.4).toFixed(3)}>
          <rect
            x={330}
            y={-36}
            width={1260}
            height={74}
            rx={37}
            fill="rgba(10, 16, 32, 0.92)"
            stroke="rgba(148, 163, 184, 0.24)"
            strokeWidth={1.6}
          />
          {PERIODIC_MODELS.map((m, idx) => {
            const x = 456 + idx * 252;
            const isCur = effectiveIdx === idx;
            const isDone = effectiveIdx > idx;
            return (
              <g key={m.id}>
                {isCur && (
                  <rect
                    x={x - 108}
                    y={-25}
                    width={220}
                    height={52}
                    rx={26}
                    fill={`${m.color}28`}
                    stroke={m.color}
                    strokeWidth={2}
                  />
                )}
                <circle
                  cx={x - 82}
                  cy={1}
                  r={isCur ? 8 : 6}
                  fill={isCur || isDone ? m.color : "#334155"}
                />
                <text
                  x={x - 64}
                  y={9}
                  fill={isCur ? "#FFFFFF" : isDone ? "#CBD5E1" : "#64748B"}
                  fontFamily={FONTS.mono}
                  fontSize={23}
                  fontWeight={isCur ? 800 : 600}
                >
                  {`${m.symbol} ${m.name.replace("Gemini ", "")}`}
                </text>
              </g>
            );
          })}
        </g>
      )}
    </svg>
  );
};

/* ============================================================================
 * ACT 4 (19.40s - 22.45s): REAL 3D ISOMETRIC VOXEL GOOGLE ANTIGRAVITY "A" ARCH
 * Includes Official Remotion Logo SVG in top badge!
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
  for (let gx = -5; gx <= 5; gx++) {
    for (let gz = -4; gz <= 4; gz++) {
      const t = (gz + 4) / 8;
      const centerX = 0.25 + Math.pow(t, 1.12) * 3.85;
      const thickness = mix(1.48, 1.18, t);
      const distLeg = Math.abs(Math.abs(gx) - centerX);
      const inApex = gz <= -2 && Math.abs(gx) <= 1.6;
      const inBridge = gz >= -1 && gz <= 0 && Math.abs(gx) <= 2.3;

      if (distLeg <= thickness || inApex || inBridge) {
        const crownBoost = Math.exp(-(gx * gx + (gz + 2.8) * (gz + 2.8)) / 9.5) * 2.2;
        const baseH = 0.95 + crownBoost + (inBridge ? 0.45 : 0);

        let topCol = "#60A5FA";
        let leftCol = "#3186FF";
        let rightCol = "#1D4ED8";
        if (gx <= -1 && gz <= 0) {
          topCol = "#4ADE80"; leftCol = "#00B95C"; rightCol = "#047857";
        } else if (gx <= 0 && gz <= -1) {
          topCol = "#FFE432"; leftCol = "#FBBC04"; rightCol = "#D97706";
        } else if (gx > 0 && gz <= 0) {
          topCol = "#FF6B68"; leftCol = "#FC413D"; rightCol = "#B91C1C";
        } else if (gx < 0 && gz > 0) {
          topCol = "#38BDF8"; leftCol = "#3186FF"; rightCol = "#1E40AF";
        } else {
          topCol = "#749BFF"; leftCol = "#3186FF"; rightCol = "#1D4ED8";
        }
        if (Math.abs(gx) <= 1 && gz <= -3) {
          topCol = "#FFE432"; leftCol = "#FBBC04"; rightCol = "#D97706";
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
  const local = Math.max(0, globalSec - 19.4);
  const intro = interpolate(local, [0.05, 0.65], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const yaw = -0.78 + local * 0.42;
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const floatOffset = Math.sin(globalSec * 2.8) * 14;

  const cx = 1355;
  const cy = 590 + floatOffset;
  const tileW = 40;
  const tileH = 21;
  const unitZ = 34;

  const projected = ARCH_VOXELS.map((v) => {
    const rx = v.gx * cosY - v.gz * sinY;
    const rz = v.gx * sinY + v.gz * cosY;
    const bandEnergy = bands[v.bandIdx] ?? 0.35;
    const wave = 0.28 * Math.sin(globalSec * 3.8 + v.gx * 0.65 + v.gz * 0.55);
    const h = (v.baseH + bandEnergy * 1.15 + wave) * intro;
    return { ...v, rx, rz, h, depth: rx + rz };
  }).sort((a, b) => a.depth - b.depth);

  const activeLine = Math.floor(local * 2.6) % 7;
  const codeLines = [
    { txt: "const models = ['H', 'Ar', 'C', 'Ne', 'He'];", col: "#7DD3FC" },
    { txt: "const voxels = buildAntigravityArch(207, {", col: "#E2E8F0" },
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

      <g opacity={intro.toFixed(3)} transform={`translate(0, ${mix(28, 0, intro).toFixed(1)})`}>
        <rect
          x={124}
          y={190}
          width={500}
          height={52}
          rx={26}
          fill="rgba(15,23,42,0.9)"
          stroke="rgba(11,132,243,0.55)"
          strokeWidth={1.8}
        />
        <RemotionOfficialLogo x={160} y={216} size={30} />
        <text
          x={192}
          y={224}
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
        <text x={244} y={517} fill="#CBD5E1" fontFamily={FONTS.mono} fontSize={22} fontWeight={600}>
          voxel-antigravity-arch.tsx
        </text>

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

      <ellipse cx={cx} cy={775} rx={(265 * intro).toFixed(1)} ry={(88 * intro).toFixed(1)} fill="#020617" opacity={0.62} />
      <ellipse cx={cx} cy={775} rx={(230 * intro).toFixed(1)} ry={(70 * intro).toFixed(1)} fill="none" stroke={AG.blue} strokeWidth={2} opacity={(0.38 + bass * 0.2).toFixed(3)} />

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
 * ACT 6 (24.80s - 28.28s):
 * Grand Periodic Finale — All 5 Custom Element Emblems spiral inward into
 * Official Google Antigravity Logo + 5-Element Periodic Badge Strip -> Seamless Porcelain Loop!
 */
export const Scene06PeriodicFinale: React.FC<SceneProps> = ({ globalSec, bass }) => {
  const spiralT = interpolate(globalSec, [24.82, 25.34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.inOut,
  });
  const bloomT = interpolate(globalSec, [25.28, 25.8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const shock = interpolate(globalSec, [25.3, 26.25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.snap,
  });
  const copyIn = interpolate(globalSec, [25.55, 26.08], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const loopOut = interpolate(globalSec, [27.55, 28.24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.inOut,
  });

  // Optically balanced 5-element periodic tile chips centered cleanly around x = 960
  const chipW = 212;
  const chipGap = 18;
  const totalRowW = 5 * chipW + 4 * chipGap; // 1132 -> x from 394 to 1526
  const rowStartX = 960 - totalRowW / 2;

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <defs>
        <radialGradient id="s06-aura" cx="50%" cy="40%" r="52%">
          <stop offset="0%" stopColor={AG.blue} stopOpacity={0.3 + bass * 0.14} />
          <stop offset="46%" stopColor={AG.gold} stopOpacity={0.11} />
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

      {/* 5 Elemental Orbs Spiraling Inward (24.82 - 25.34s) */}
      {spiralT < 0.98 && (
        <g opacity={(1 - bloomT * 0.85).toFixed(3)}>
          {PERIODIC_MODELS.map((m, i) => {
            const dist = mix(600, 0, spiralT);
            const ang = (i * Math.PI * 2) / 5 + spiralT * Math.PI * 1.4;
            const px = 960 + Math.cos(ang) * dist;
            const py = 365 + Math.sin(ang) * dist * 0.62;
            return (
              <ElementAtomicLogo
                key={m.id}
                model={m}
                x={px}
                y={py}
                radius={38}
                globalSec={globalSec}
                bass={bass}
              />
            );
          })}
        </g>
      )}

      {shock > 0 && shock < 1 && (
        <circle
          cx={960}
          cy={365}
          r={(90 + shock * 820).toFixed(1)}
          fill="none"
          stroke="url(#s06-ring)"
          strokeWidth={(9 * (1 - shock)).toFixed(2)}
          opacity={(0.78 * (1 - shock)).toFixed(3)}
        />
      )}

      {bloomT > 0.01 && (
        <g opacity={bloomT.toFixed(3)}>
          <AntigravityLogo
            x={960}
            y={346}
            size={mix(132, 212, bloomT)}
            reveal={1}
            floatY={Math.sin(globalSec * 2.8) * 10}
            glowOpacity={0.36 + bass * 0.16}
            mode="dark"
          />
        </g>
      )}

      {copyIn > 0.01 && (
        <g opacity={copyIn.toFixed(3)} transform={`translate(0, ${mix(26, 0, copyIn).toFixed(1)})`}>
          <text
            x={960}
            y={566}
            textAnchor="middle"
            fill="#F8FAFC"
            fontFamily={FONTS.sans}
            fontSize={84}
            fontWeight={800}
            letterSpacing={-2.5}
          >
            Google Antigravity
          </text>

          {/* Complete 5 Periodic-Table Element Model Cards Row */}
          {PERIODIC_MODELS.map((m, idx) => {
            const cx = rowStartX + idx * (chipW + chipGap);
            return (
              <g key={m.id}>
                <rect
                  x={cx}
                  y={612}
                  width={chipW}
                  height={92}
                  rx={18}
                  fill="rgba(15, 23, 42, 0.9)"
                  stroke={m.isNewest ? m.color : `${m.color}77`}
                  strokeWidth={m.isNewest ? 2.4 : 1.6}
                />
                {/* Mini Periodic Symbol Square */}
                <rect
                  x={cx + 14}
                  y={626}
                  width={60}
                  height={64}
                  rx={12}
                  fill={`${m.color}24`}
                  stroke={m.color}
                  strokeWidth={1.6}
                />
                <text
                  x={cx + 22}
                  y={642}
                  fill={m.color}
                  fontFamily={FONTS.mono}
                  fontSize={13}
                  fontWeight={700}
                >
                  {m.atomicNumber}
                </text>
                <text
                  x={cx + 44}
                  y={674}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontFamily={FONTS.sans}
                  fontSize={27}
                  fontWeight={800}
                >
                  {m.symbol}
                </text>
                <text
                  x={cx + 88}
                  y={656}
                  fill="#F8FAFC"
                  fontFamily={FONTS.sans}
                  fontSize={23}
                  fontWeight={700}
                >
                  {m.name.replace("Gemini ", "")}
                </text>
                <text
                  x={cx + 88}
                  y={682}
                  fill={m.isNewest ? "#FFE432" : "#94A3B8"}
                  fontFamily={FONTS.mono}
                  fontSize={15}
                  fontWeight={700}
                >
                  {m.isNewest ? "TERBARU" : `P${m.row} • G${m.col}`}
                </text>
              </g>
            );
          })}

          <text
            x={960}
            y={792}
            textAnchor="middle"
            fill="#CBD5E1"
            fontFamily={FONTS.serifItalic}
            fontSize={48}
            fontWeight={600}
          >
            Lima unsur. Satu kecerdasan tanpa batas.
          </text>
        </g>
      )}

      {loopOut > 0.01 && (
        <rect width={1920} height={1080} fill={AG.lightBg} opacity={loopOut.toFixed(3)} />
      )}
    </svg>
  );
};
