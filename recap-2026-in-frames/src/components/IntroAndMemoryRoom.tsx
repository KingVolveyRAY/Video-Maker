import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  OffthreadVideo,
  interpolate,
  random,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { ALL_PHOTO_IDS, PHOTOS } from "../data/photos";
import { DROP_FRAME } from "../data/montageSchedule";

interface WallTileSpec {
  readonly id: string;
  readonly photoPool: readonly string[];
  readonly cycleFrames: number;
  readonly phaseOffset: number;
  readonly glowColor: string;
}

// 4 columns x 4 rows = 16 living illuminated frames on the left angled 3D wall
const LEFT_WALL_TILES: readonly WallTileSpec[] = [
  { id: "L00", photoPool: ["p02", "p13", "p19"], cycleFrames: 168, phaseOffset: 10, glowColor: "rgba(96, 165, 250, 0.36)" },
  { id: "L01", photoPool: ["p03", "p05", "p08"], cycleFrames: 192, phaseOffset: 54, glowColor: "rgba(251, 146, 60, 0.36)" },
  { id: "L02", photoPool: ["p11", "p15", "p01"], cycleFrames: 156, phaseOffset: 98, glowColor: "rgba(56, 189, 248, 0.38)" },
  { id: "L03", photoPool: ["p16", "p20", "p04"], cycleFrames: 174, phaseOffset: 24, glowColor: "rgba(192, 132, 252, 0.36)" },

  { id: "L04", photoPool: ["p04", "p06", "p12"], cycleFrames: 180, phaseOffset: 30, glowColor: "rgba(192, 132, 252, 0.36)" },
  { id: "L05", photoPool: ["p17", "p18", "p20"], cycleFrames: 162, phaseOffset: 76, glowColor: "rgba(251, 191, 36, 0.38)" },
  { id: "L06", photoPool: ["p08", "p09", "p10"], cycleFrames: 174, phaseOffset: 120, glowColor: "rgba(34, 211, 238, 0.42)" },
  { id: "L07", photoPool: ["p13", "p02", "p06"], cycleFrames: 166, phaseOffset: 42, glowColor: "rgba(244, 114, 182, 0.36)" },

  { id: "L08", photoPool: ["p16", "p14", "p02"], cycleFrames: 198, phaseOffset: 44, glowColor: "rgba(96, 165, 250, 0.36)" },
  { id: "L09", photoPool: ["p01", "p05", "p11"], cycleFrames: 150, phaseOffset: 88, glowColor: "rgba(244, 114, 182, 0.38)" },
  { id: "L10", photoPool: ["p13", "p19", "p15"], cycleFrames: 186, phaseOffset: 18, glowColor: "rgba(59, 130, 246, 0.36)" },
  { id: "L11", photoPool: ["p05", "p17", "p12"], cycleFrames: 172, phaseOffset: 108, glowColor: "rgba(251, 146, 60, 0.38)" },

  { id: "L12", photoPool: ["p07", "p20", "p03"], cycleFrames: 168, phaseOffset: 62, glowColor: "rgba(251, 146, 60, 0.35)" },
  { id: "L13", photoPool: ["p10", "p12", "p17"], cycleFrames: 178, phaseOffset: 105, glowColor: "rgba(45, 212, 191, 0.36)" },
  { id: "L14", photoPool: ["p18", "p06", "p14"], cycleFrames: 164, phaseOffset: 24, glowColor: "rgba(250, 204, 21, 0.36)" },
  { id: "L15", photoPool: ["p09", "p11", "p19"], cycleFrames: 184, phaseOffset: 70, glowColor: "rgba(56, 189, 248, 0.36)" },
];

// 4 columns x 4 rows = 16 living illuminated frames on the right angled 3D wall
const RIGHT_WALL_TILES: readonly WallTileSpec[] = [
  { id: "R00", photoPool: ["p15", "p16", "p08"], cycleFrames: 174, phaseOffset: 22, glowColor: "rgba(56, 189, 248, 0.38)" },
  { id: "R01", photoPool: ["p05", "p03", "p06"], cycleFrames: 186, phaseOffset: 68, glowColor: "rgba(99, 102, 241, 0.36)" },
  { id: "R02", photoPool: ["p20", "p01", "p13"], cycleFrames: 160, phaseOffset: 112, glowColor: "rgba(251, 146, 60, 0.38)" },
  { id: "R03", photoPool: ["p11", "p14", "p19"], cycleFrames: 170, phaseOffset: 38, glowColor: "rgba(45, 212, 191, 0.36)" },

  { id: "R04", photoPool: ["p12", "p11", "p09"], cycleFrames: 168, phaseOffset: 48, glowColor: "rgba(34, 211, 238, 0.40)" },
  { id: "R05", photoPool: ["p19", "p17", "p14"], cycleFrames: 192, phaseOffset: 90, glowColor: "rgba(245, 158, 11, 0.38)" },
  { id: "R06", photoPool: ["p04", "p07", "p05"], cycleFrames: 156, phaseOffset: 14, glowColor: "rgba(192, 132, 252, 0.36)" },
  { id: "R07", photoPool: ["p02", "p18", "p10"], cycleFrames: 182, phaseOffset: 80, glowColor: "rgba(244, 114, 182, 0.36)" },

  { id: "R08", photoPool: ["p18", "p02", "p10"], cycleFrames: 180, phaseOffset: 74, glowColor: "rgba(250, 204, 21, 0.36)" },
  { id: "R09", photoPool: ["p06", "p08", "p01"], cycleFrames: 162, phaseOffset: 34, glowColor: "rgba(244, 114, 182, 0.36)" },
  { id: "R10", photoPool: ["p14", "p20", "p16"], cycleFrames: 190, phaseOffset: 102, glowColor: "rgba(59, 130, 246, 0.38)" },
  { id: "R11", photoPool: ["p17", "p03", "p12"], cycleFrames: 166, phaseOffset: 16, glowColor: "rgba(251, 146, 60, 0.36)" },

  { id: "R12", photoPool: ["p09", "p13", "p04"], cycleFrames: 170, phaseOffset: 56, glowColor: "rgba(45, 212, 191, 0.36)" },
  { id: "R13", photoPool: ["p11", "p19", "p12"], cycleFrames: 154, phaseOffset: 12, glowColor: "rgba(251, 146, 60, 0.36)" },
  { id: "R14", photoPool: ["p03", "p15", "p18"], cycleFrames: 184, phaseOffset: 84, glowColor: "rgba(96, 165, 250, 0.36)" },
  { id: "R15", photoPool: ["p01", "p08", "p20"], cycleFrames: 176, phaseOffset: 44, glowColor: "rgba(167, 139, 250, 0.36)" },
];

const TOP_WALL_TILES: readonly { id: string; pool: readonly string[]; offset: number }[] = [
  { id: "T0", pool: ["p02", "p16"], offset: 15 },
  { id: "T1", pool: ["p13", "p14"], offset: 55 },
  { id: "T2", pool: ["p19", "p18"], offset: 95 },
  { id: "T3", pool: ["p15", "p20"], offset: 35 },
  { id: "T4", pool: ["p01", "p11"], offset: 75 },
  { id: "T5", pool: ["p08", "p12"], offset: 115 },
];

const FOREGROUND_LEFT_PHOTOS = ["p08", "p17", "p05", "p13"] as const;
const FOREGROUND_RIGHT_PHOTOS = ["p12", "p03", "p20", "p01"] as const;

const LivingWallTile: React.FC<{
  photoPool: readonly string[];
  cycleFrames: number;
  phaseOffset: number;
  glowColor: string;
  frame: number;
}> = ({ photoPool, cycleFrames, phaseOffset, glowColor, frame }) => {
  const shifted = frame + phaseOffset;
  const idxA = Math.floor(shifted / cycleFrames) % photoPool.length;
  const idxB = (idxA + 1) % photoPool.length;
  const local = shifted % cycleFrames;

  const crossfade = interpolate(local, [cycleFrames - 28, cycleFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const driftScale = interpolate(local, [0, cycleFrames], [1.02, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const photoA = PHOTOS[photoPool[idxA]] ?? PHOTOS[ALL_PHOTO_IDS[0]];
  const photoB = PHOTOS[photoPool[idxB]] ?? PHOTOS[ALL_PHOTO_IDS[1]];

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        boxSizing: "border-box",
        overflow: "hidden",
        borderRadius: 6,
        backgroundColor: "#0c0b12",
        border: "3px solid #161424",
        boxShadow: `0 6px 20px rgba(0, 0, 0, 0.72), 0 0 16px ${glowColor}, inset 0 0 0 1px rgba(255, 255, 255, 0.1)`,
      }}
    >
      <Img
        src={staticFile(photoA.src)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: photoA.focal,
          transform: `scale(${driftScale})`,
          filter: "contrast(1.08) saturate(1.14) brightness(0.95)",
        }}
      />
      {crossfade > 0.001 && (
        <Img
          src={staticFile(photoB.src)}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: photoB.focal,
            opacity: crossfade,
            transform: `scale(${1.02 + (1 - crossfade) * 0.04})`,
            filter: "contrast(1.08) saturate(1.14) brightness(0.95)",
          }}
        />
      )}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0) 40%, rgba(0,0,0,0.24) 100%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};

/**
 * Act 1 RGB Sub-Pixel LED Matrix ("Honeycomb / OLED Matrix") reveal overlay (f0 - f188):
 * - Starts pitch black around "ONE YEAR / COUNTLESS MEMORIES / 2026"
 * - Organic sparkling RGB pixel cluster expands cleanly outward from center (f10 -> f118)
 * - Huge R|G|B sub-pixel phosphor bars shrink into dense micro-pixels as camera pulls back
 * - Seamless edge-less fade + soft organic radial zoom blur directly into the 3D Memory Room
 */
const RgbLedMatrixLayer: React.FC<{ frame: number }> = ({ frame }) => {
  const cols = 42;
  const rows = 24;

  const cells = useMemo(() => {
    const list: { x: number; y: number; threshold: number }[] = [];
    const cx = (cols - 1) / 2;
    const cy = (rows - 1) / 2;
    const maxDist = Math.hypot(cx, cy);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // Slightly left-of-center focal dome with jagged sparkling right crescent matching reference
        const dx = (c - cx * 0.88) / maxDist;
        const dy = (r - cy) / maxDist;
        const dist = Math.hypot(dx * 0.98, dy * 1.08);
        const jitter = (random(`led-v2-${r}-${c}`) - 0.5) * 0.28;
        list.push({ x: c, y: r, threshold: Math.max(0.04, dist + jitter) });
      }
    }
    return list;
  }, []);

  // Deterministic organic radial speed-blur lines (varied lengths/angles, zero pinwheel regularity)
  const blurRays = useMemo(() => {
    const rays: { angle: number; width: number; innerR: number; opacity: number; warm: boolean }[] = [];
    for (let i = 0; i < 64; i++) {
      rays.push({
        angle: (i / 64) * 360 + (random(`ray-a-${i}`) - 0.5) * 4.5,
        width: 1.2 + random(`ray-w-${i}`) * 3.4,
        innerR: 260 + random(`ray-r-${i}`) * 240,
        opacity: 0.14 + random(`ray-o-${i}`) * 0.32,
        warm: random(`ray-c-${i}`) > 0.35,
      });
    }
    return rays;
  }, []);

  if (frame > 192) {
    return null;
  }

  // Starts tight around 2026 center at f10..f38, blooms smoothly into full sparkling LED dome by f115
  const waveRadius = interpolate(frame, [10, 42, 118], [0.02, 0.34, 1.48], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  // 3D curved/tilted screen straightening smoothly as camera whips backward
  const tiltY = interpolate(frame, [10, 148], [-22, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const tiltX = interpolate(frame, [10, 148], [5.5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const tiltZ = interpolate(frame, [10, 148], [-2.5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Overscaled container (>= 1.05x) so rectangular edges NEVER appear inside viewport
  const macroScale = interpolate(frame, [8, 116, 166], [2.15, 1.18, 1.04], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  // Smooth fade of LED screen overlay as real 3D room zooms into crisp focus
  const grilleOpacity = interpolate(frame, [120, 162], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Pure black intro backdrop lifts cleanly right as 3D room emerges
  const introBackdropOpacity = interpolate(frame, [118, 162], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  // Soft organic radial motion-streak burst during high-velocity pullback (f126 -> f186)
  const streakOpacity = interpolate(frame, [126, 148, 166, 188], [0, 0.62, 0.36, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const streakScale = interpolate(frame, [126, 188], [1.45, 0.88], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Sub-pixel phosphor cell size continuously shrinks as camera pulls back from 2mm macro
  const patternScale = interpolate(frame, [8, 112, 162], [1.45, 0.62, 0.28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 25, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          backgroundColor: "#030306",
          opacity: introBackdropOpacity,
        }}
      />

      {grilleOpacity > 0.005 && (
        <AbsoluteFill
          style={{
            perspective: "1200px",
            justifyContent: "center",
            alignItems: "center",
            opacity: grilleOpacity,
          }}
        >
          <div
            style={{
              position: "relative",
              width: 2240,
              height: 1260,
              transform: `rotateY(${tiltY}deg) rotateX(${tiltX}deg) rotateZ(${tiltZ}deg) scale(${macroScale})`,
              transformStyle: "preserve-3d",
              overflow: "hidden",
            }}
          >
            <svg
              width={2240}
              height={1260}
              viewBox={`0 0 ${cols} ${rows}`}
              preserveAspectRatio="none"
              style={{ position: "absolute", width: 0, height: 0 }}
            >
              <defs>
                <mask
                  id="rgb-pixel-reveal-mask"
                  maskUnits="objectBoundingBox"
                  maskContentUnits="objectBoundingBox"
                >
                  <rect x={0} y={0} width={1} height={1} fill="black" />
                  {cells.map((cell, i) => {
                    const alpha = interpolate(
                      waveRadius,
                      [cell.threshold - 0.05, cell.threshold + 0.05],
                      [0, 1],
                      { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                    );
                    if (alpha <= 0.01) {
                      return null;
                    }
                    return (
                      <rect
                        key={i}
                        x={cell.x / cols}
                        y={cell.y / rows}
                        width={1 / cols + 0.0012}
                        height={1 / rows + 0.0012}
                        fill={`rgba(255,255,255,${alpha.toFixed(3)})`}
                      />
                    );
                  })}
                </mask>
              </defs>
            </svg>

            <div
              style={{
                position: "absolute",
                inset: 0,
                mask: "url(#rgb-pixel-reveal-mask)",
                WebkitMask: "url(#rgb-pixel-reveal-mask)",
                backgroundColor: "#030306",
              }}
            >
              <OffthreadVideo
                src={staticFile("hero-sitting-60fps.mp4")}
                muted
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "50% 42%",
                  filter: "saturate(1.7) contrast(1.24) brightness(1.16)",
                }}
              />

              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "radial-gradient(ellipse 65% 65% at 48% 48%, rgba(255, 224, 155, 0.34) 0%, rgba(255, 110, 48, 0.22) 48%, rgba(30, 120, 255, 0.16) 85%, rgba(0,0,0,0.48) 100%)",
                  mixBlendMode: "screen",
                }}
              />

              <svg
                width="100%"
                height="100%"
                style={{
                  position: "absolute",
                  inset: 0,
                  mixBlendMode: "multiply",
                }}
              >
                <defs>
                  <pattern
                    id="rgb-subpixel-grille"
                    width={42}
                    height={42}
                    patternUnits="userSpaceOnUse"
                    patternTransform={`scale(${patternScale})`}
                  >
                    <rect width={42} height={42} fill="#020205" />
                    <rect x={3} y={4} width={9.5} height={34} rx={3} fill="#ff2424" />
                    <rect x={16.25} y={4} width={9.5} height={34} rx={3} fill="#1eff48" />
                    <rect x={29.5} y={4} width={9.5} height={34} rx={3} fill="#267cff" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#rgb-subpixel-grille)" />
              </svg>

              <svg
                width="100%"
                height="100%"
                style={{
                  position: "absolute",
                  inset: 0,
                  mixBlendMode: "screen",
                  opacity: 0.4,
                  filter: "blur(3px)",
                }}
              >
                <rect width="100%" height="100%" fill="url(#rgb-subpixel-grille)" />
              </svg>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* Organic irregular radial motion-streak blur during rapid camera pullback */}
      {streakOpacity > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: streakOpacity,
            transform: `scale(${streakScale})`,
            mixBlendMode: "screen",
            filter: "blur(5px)",
          }}
        >
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <defs>
              <radialGradient id="ray-warm" cx="50%" cy="50%" r="50%">
                <stop offset="30%" stopColor="rgba(255, 214, 150, 0)" />
                <stop offset="68%" stopColor="rgba(255, 200, 130, 0.7)" />
                <stop offset="100%" stopColor="rgba(255, 160, 90, 0)" />
              </radialGradient>
              <radialGradient id="ray-cool" cx="50%" cy="50%" r="50%">
                <stop offset="30%" stopColor="rgba(120, 190, 255, 0)" />
                <stop offset="68%" stopColor="rgba(130, 200, 255, 0.65)" />
                <stop offset="100%" stopColor="rgba(90, 140, 255, 0)" />
              </radialGradient>
            </defs>
            <g transform="translate(960 540)">
              {blurRays.map((ray, i) => {
                const rad = (ray.angle * Math.PI) / 180;
                const x1 = Math.cos(rad) * ray.innerR;
                const y1 = Math.sin(rad) * ray.innerR;
                const x2 = Math.cos(rad) * 1180;
                const y2 = Math.sin(rad) * 1180;
                return (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={ray.warm ? "rgba(255, 210, 150, 0.55)" : "rgba(135, 195, 255, 0.45)"}
                    strokeWidth={ray.width}
                    strokeLinecap="round"
                    opacity={ray.opacity}
                  />
                );
              })}
            </g>
          </svg>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/**
 * Continuous Act 1 + Act 2 (0.00s - 13.52s, f0 - f811):
 * Pulls seamlessly out from the RGB sub-pixel LED mosaic straight into a 3D wrap-around
 * studio memory gallery with flush angled 4x4 left & right perspective walls, bright 6-screen
 * upper header wall, foreground out-of-focus bokeh strips, and the user's real hero video centered.
 */
export const IntroAndMemoryRoom: React.FC = () => {
  const frame = useCurrentFrame();

  if (frame >= DROP_FRAME) {
    return null;
  }

  const pullbackZoom = interpolate(
    frame,
    [120, 208, DROP_FRAME],
    [2.78, 1.13, 0.99],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    },
  );

  const cameraRotateY = interpolate(frame, [195, 500, DROP_FRAME], [-2.0, 0.3, 1.7], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });
  const cameraY = interpolate(frame, [195, DROP_FRAME], [12, -8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  const wallsReveal = interpolate(frame, [144, 220], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const fgProgress = interpolate(frame, [175, 248], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const fgParallaxX = interpolate(frame, [200, DROP_FRAME], [24, -18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fgParallaxY = interpolate(frame, [200, DROP_FRAME], [-16, 20], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const preDropPunch = interpolate(frame, [DROP_FRAME - 14, DROP_FRAME], [1, 1.045], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  const roomScale = pullbackZoom * preDropPunch;

  return (
    <AbsoluteFill style={{ backgroundColor: "#06050c", overflow: "hidden" }}>
      {/* Ambient studio backdrop placed OUTSIDE preserve-3d stage so it NEVER clips 3D walls! */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 72% 66% at 50% 48%, rgba(92, 58, 146, 0.38) 0%, rgba(26, 20, 48, 0.62) 48%, #06050c 88%)",
          opacity: wallsReveal,
        }}
      />

      {/* Unified Camera Stage (clean 2D scale/pan wrapper; each 3D wall uses exact shared vanishing point at 960,540 to avoid Chromium nested preserve-3d culling) */}
      <AbsoluteFill
        style={{
          transform: `translate3d(${cameraRotateY * -14}px, ${cameraY}px, 0px) scale(${roomScale})`,
        }}
      >
        {/* UPPER GALLERY WALL (6 bright crisp horizontal screens spanning flush above hero) */}
        <div
          style={{
            position: "absolute",
            left: 626,
            top: -14,
            width: 668,
            height: 194,
            boxSizing: "border-box",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gridTemplateRows: "repeat(2, 1fr)",
            gap: 8,
            padding: 8,
            opacity: wallsReveal,
          }}
        >
          {TOP_WALL_TILES.map((t) => (
            <LivingWallTile
              key={t.id}
              photoPool={t.pool}
              cycleFrames={180}
              phaseOffset={t.offset}
              glowColor="rgba(167, 139, 250, 0.34)"
              frame={frame}
            />
          ))}
        </div>

        {/* LEFT ANGLED 3D PERSPECTIVE WALL (4x4 = 16 living frames, flush edge at x=628, vanishing point at x=960) */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: -20,
            width: 628,
            height: 1120,
            perspective: "1350px",
            perspectiveOrigin: "960px 560px",
            opacity: wallsReveal,
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              boxSizing: "border-box",
              transformOrigin: "100% 50%",
              transform: `rotateY(${(33 + cameraRotateY * 0.9).toFixed(3)}deg)`,
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gridTemplateRows: "repeat(4, 1fr)",
              gap: 9,
              padding: 9,
              backgroundColor: "rgba(9, 8, 16, 0.84)",
            }}
          >
            {LEFT_WALL_TILES.map((tile) => (
              <LivingWallTile
                key={tile.id}
                photoPool={tile.photoPool}
                cycleFrames={tile.cycleFrames}
                phaseOffset={tile.phaseOffset}
                glowColor={tile.glowColor}
                frame={frame}
              />
            ))}
          </div>
        </div>

        {/* RIGHT ANGLED 3D PERSPECTIVE WALL (4x4 = 16 living frames, flush edge at x=1292, vanishing point at x=960) */}
        <div
          style={{
            position: "absolute",
            left: 1292,
            top: -20,
            width: 628,
            height: 1120,
            perspective: "1350px",
            perspectiveOrigin: "-332px 560px",
            opacity: wallsReveal,
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              boxSizing: "border-box",
              transformOrigin: "0% 50%",
              transform: `rotateY(${(-33 + cameraRotateY * 0.9).toFixed(3)}deg)`,
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gridTemplateRows: "repeat(4, 1fr)",
              gap: 9,
              padding: 9,
              backgroundColor: "rgba(9, 8, 16, 0.84)",
            }}
          >
            {RIGHT_WALL_TILES.map((tile) => (
              <LivingWallTile
                key={tile.id}
                photoPool={tile.photoPool}
                cycleFrames={tile.cycleFrames}
                phaseOffset={tile.phaseOffset}
                glowColor={tile.glowColor}
                frame={frame}
              />
            ))}
          </div>
        </div>

        {/* CENTER HERO STAGE: User's Real Walk-Away Silhouette Video flush between 3D walls */}
        <div
          style={{
            position: "absolute",
            left: 626,
            top: 180,
            width: 668,
            height: 910,
            boxSizing: "border-box",
            overflow: "hidden",
            borderRadius: 8,
            backgroundColor: "#09080f",
            border: "3px solid rgba(255, 255, 255, 0.16)",
            boxShadow:
              "0 0 60px rgba(145, 115, 225, 0.32), 0 0 90px rgba(0, 0, 0, 0.88)",
          }}
        >
          <OffthreadVideo
            src={staticFile("hero-sitting-60fps.mp4")}
            muted
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 42%",
              filter: "contrast(1.08) saturate(1.12) brightness(0.98)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(90deg, rgba(8,7,14,0.48) 0%, rgba(8,7,14,0) 13%, rgba(8,7,14,0) 87%, rgba(8,7,14,0.48) 100%), linear-gradient(180deg, rgba(8,7,14,0.28) 0%, rgba(8,7,14,0) 14%, rgba(8,7,14,0) 82%, rgba(6,5,12,0.68) 100%)",
              pointerEvents: "none",
            }}
          />
        </div>
      </AbsoluteFill>

      {/* FOREGROUND DEPTH-OF-FIELD BLURRED PHOTO COLUMNS (exact parallax depth from ref_room_sheet.png) */}
      {fgProgress > 0.01 && (
        <>
          <div
            style={{
              position: "absolute",
              left: -34,
              top: -40,
              width: 170,
              height: 1160,
              display: "flex",
              flexDirection: "column",
              gap: 16,
              opacity: fgProgress * 0.92,
              transform: `translate3d(${(1 - fgProgress) * -140 + fgParallaxX}px, ${fgParallaxY}px, 0) scale(1.04)`,
              filter: "blur(5.5px) brightness(0.86) contrast(1.08)",
              pointerEvents: "none",
              zIndex: 15,
            }}
          >
            {FOREGROUND_LEFT_PHOTOS.map((pid) => (
              <div
                key={pid}
                style={{
                  flex: 1,
                  borderRadius: 8,
                  overflow: "hidden",
                  border: "3px solid #100e18",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.85)",
                }}
              >
                <Img
                  src={staticFile(PHOTOS[pid].src)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: PHOTOS[pid].verticalFocal,
                  }}
                />
              </div>
            ))}
          </div>

          <div
            style={{
              position: "absolute",
              right: -34,
              top: -40,
              width: 170,
              height: 1160,
              display: "flex",
              flexDirection: "column",
              gap: 16,
              opacity: fgProgress * 0.92,
              transform: `translate3d(${(1 - fgProgress) * 140 - fgParallaxX}px, ${-fgParallaxY * 0.8}px, 0) scale(1.04)`,
              filter: "blur(5.5px) brightness(0.86) contrast(1.08)",
              pointerEvents: "none",
              zIndex: 15,
            }}
          >
            {FOREGROUND_RIGHT_PHOTOS.map((pid) => (
              <div
                key={pid}
                style={{
                  flex: 1,
                  borderRadius: 8,
                  overflow: "hidden",
                  border: "3px solid #100e18",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.85)",
                }}
              >
                <Img
                  src={staticFile(PHOTOS[pid].src)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: PHOTOS[pid].verticalFocal,
                  }}
                />
              </div>
            ))}
          </div>
        </>
      )}

      {/* Cinema edge vignette uniting room depth */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 84% 82% at 50% 50%, rgba(0,0,0,0) 54%, rgba(4,3,8,0.54) 100%)",
          opacity: wallsReveal,
          pointerEvents: "none",
          zIndex: 18,
        }}
      />

      {/* Act 1 RGB Sub-Pixel LED Matrix Overlay & Organic Pull-Out */}
      <RgbLedMatrixLayer frame={frame} />
    </AbsoluteFill>
  );
};
