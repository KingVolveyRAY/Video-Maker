import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  random,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { DROP_FRAME } from "../data/montageSchedule";

/**
 * Exact 1:1 Act 1 RGB Sub-Pixel LED Matrix ("Honeycomb / Square LED Grid")
 * Matches ref_1.2s, ref_2.4s, and ref_2.8s:
 * - Square pixel tiles divided into 3 tight glowing vertical R|G|B sub-pixel bars inside dark grid borders
 * - Curved 3D tilt with crisp focus on left/center and creamy out-of-focus bokeh dots along the right crescent
 * - Powered by the exact same video playing on the upper-left hero monitor (walls/hero_monitor_feed_60fps.mp4)
 * - Radial motion-zoom streaks whip the camera smoothly out of that monitor into the 3D corner room
 */
const RgbLedMatrixIntro: React.FC<{ frame: number }> = ({ frame }) => {
  const cols = 42;
  const rows = 24;

  const cells = useMemo(() => {
    const list: { x: number; y: number; threshold: number }[] = [];
    const cx = (cols - 1) / 2;
    const cy = (rows - 1) / 2;
    const maxDist = Math.hypot(cx, cy);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // Curved left-center dome keeping dark void + sparkling bokeh crescent visible on the right (ref_1.2s & ref_2.4s)
        const dx = (c - cx * 0.56) / maxDist;
        const dy = (r - cy) / maxDist;
        const dist = Math.hypot(dx * 0.96, dy * 1.04);
        const jitter = (random(`sq-led-${r}-${c}`) - 0.5) * 0.34;
        list.push({ x: c, y: r, threshold: Math.max(0.04, dist + jitter) });
      }
    }
    return list;
  }, []);

  // Organic radial zoom-blur speed streaks around the edges (matching ref_2.8s)
  const zoomStreaks = useMemo(() => {
    const list: { angle: number; width: number; innerR: number; opacity: number; warm: boolean }[] = [];
    for (let i = 0; i < 84; i++) {
      list.push({
        angle: (i / 84) * 360 + (random(`z-ang-${i}`) - 0.5) * 4.2,
        width: 1.5 + random(`z-w-${i}`) * 4.5,
        innerR: 250 + random(`z-r-${i}`) * 220,
        opacity: 0.16 + random(`z-o-${i}`) * 0.36,
        warm: random(`z-c-${i}`) > 0.38,
      });
    }
    return list;
  }, []);

  if (frame > 198) {
    return null;
  }

  // Starts tight around "2026" (f8-f40), blooms into curved sparkling right-edge bokeh dome (holds crescent through f144 like ref_1.2s & ref_2.4s!)
  const waveRadius = interpolate(frame, [8, 46, 144, 168], [0.04, 0.52, 0.88, 1.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  // Curved 3D screen tilt straightening smoothly as camera pulls away from glass
  const tiltY = interpolate(frame, [10, 152], [-26, -2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const tiltX = interpolate(frame, [10, 152], [7, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const tiltZ = interpolate(frame, [10, 152], [-4.5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Overscaled so edges never clip inside viewport
  const macroScale = interpolate(frame, [8, 130, 174], [2.1, 1.15, 1.02], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  // Square RGB phosphor unit size shrinks continuously from chunky macro tiles (ref_1.2s) to fine mesh (ref_2.4s)
  const patternScale = interpolate(frame, [8, 92, 156], [1.65, 0.72, 0.24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // LED overlay fades cleanly right as the camera whips out of the upper-left hero monitor (f144 -> f176)
  const grilleOpacity = interpolate(frame, [142, 176], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const blackBackdropOpacity = interpolate(frame, [138, 174], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  // Radial zoom-blur halo peaking right at 2.6s-2.9s (ref_2.8s)
  const streakOpacity = interpolate(frame, [140, 162, 178, 196], [0, 0.78, 0.48, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const streakScale = interpolate(frame, [140, 196], [1.45, 0.85], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const renderLedSurface = (blurPx: number) => (
    <div
      style={{
        position: "absolute",
        inset: 0,
        mask: "url(#sq-rgb-reveal-mask)",
        WebkitMask: "url(#sq-rgb-reveal-mask)",
        backgroundColor: "#020205",
        filter: blurPx > 0 ? `blur(${blurPx}px) brightness(1.22)` : undefined,
      }}
    >
      <OffthreadVideo
        src={staticFile("walls/hero_monitor_feed_60fps.mp4")}
        muted
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "saturate(1.85) contrast(1.25) brightness(1.22)",
        }}
      />

      {/* Warm golden-amber center bloom + subtle cool edge tint matching ref_1.2s & ref_2.4s */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 68% 66% at 46% 48%, rgba(255, 220, 145, 0.36) 0%, rgba(255, 130, 55, 0.22) 52%, rgba(45, 130, 255, 0.16) 86%, rgba(0,0,0,0.45) 100%)",
          mixBlendMode: "screen",
        }}
      />

      {/* Square RGB Sub-Pixel Grid: 36x36 square tiles with tight R|G|B vertical stripes & dark borders */}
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
            id={`sq-rgb-grille-${blurPx}`}
            width={36}
            height={36}
            patternUnits="userSpaceOnUse"
            patternTransform={`scale(${patternScale})`}
          >
            <rect width={36} height={36} fill="#020205" />
            <rect x={3} y={3} width={9.5} height={30} rx={2} fill="#ff2420" />
            <rect x={13.25} y={3} width={9.5} height={30} rx={2} fill="#18ff40" />
            <rect x={23.5} y={3} width={9.5} height={30} rx={2} fill="#2076ff" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#sq-rgb-grille-${blurPx})`} />
      </svg>

      {/* Soft optical halation glow */}
      <svg
        width="100%"
        height="100%"
        style={{
          position: "absolute",
          inset: 0,
          mixBlendMode: "screen",
          opacity: 0.34,
          filter: "blur(2.5px)",
        }}
      >
        <rect width="100%" height="100%" fill={`url(#sq-rgb-grille-${blurPx})`} />
      </svg>
    </div>
  );

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 30, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          backgroundColor: "#020205",
          opacity: blackBackdropOpacity,
        }}
      />

      {grilleOpacity > 0.005 && (
        <AbsoluteFill
          style={{
            perspective: "1150px",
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
                  id="sq-rgb-reveal-mask"
                  maskUnits="objectBoundingBox"
                  maskContentUnits="objectBoundingBox"
                >
                  <rect x={0} y={0} width={1} height={1} fill="black" />
                  {cells.map((cell, i) => {
                    const alpha = interpolate(
                      waveRadius,
                      [cell.threshold - 0.055, cell.threshold + 0.055],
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

            {/* Sharp focus left/center plane */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                WebkitMaskImage:
                  "linear-gradient(90deg, black 0%, black 58%, transparent 82%)",
                maskImage:
                  "linear-gradient(90deg, black 0%, black 58%, transparent 82%)",
              }}
            >
              {renderLedSurface(0)}
            </div>

            {/* Creamy out-of-focus right-side lens bokeh crescent (signature optical look of ref_1.2s & ref_2.4s!) */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                WebkitMaskImage:
                  "linear-gradient(90deg, transparent 50%, black 74%, black 100%)",
                maskImage:
                  "linear-gradient(90deg, transparent 50%, black 74%, black 100%)",
              }}
            >
              {renderLedSurface(8)}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* Radial motion zoom-blur halo pulling out of the hero monitor (ref_2.8s) */}
      {streakOpacity > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: streakOpacity,
            transform: `scale(${streakScale})`,
            mixBlendMode: "screen",
            filter: "blur(6px)",
          }}
        >
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <g transform="translate(960 540)">
              {zoomStreaks.map((ray, i) => {
                const rad = (ray.angle * Math.PI) / 180;
                return (
                  <line
                    key={i}
                    x1={Math.cos(rad) * ray.innerR}
                    y1={Math.sin(rad) * ray.innerR}
                    x2={Math.cos(rad) * 1220}
                    y2={Math.sin(rad) * 1220}
                    stroke={
                      ray.warm
                        ? "rgba(255, 212, 152, 0.62)"
                        : "rgba(135, 195, 255, 0.52)"
                    }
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

interface FloatingPanelSpec {
  readonly id: string;
  readonly src: string;
  readonly focal: string;
  readonly left: number;
  readonly top: number;
  readonly width: number;
  readonly height: number;
  readonly blur: number;
  readonly rotateY: number;
  readonly rotateZ: number;
  readonly enterDx: number;
  readonly enterDy: number;
  readonly parallaxX: number;
  readonly parallaxY: number;
}

/**
 * 7 floating out-of-focus foreground screens positioned around the perimeter of the lens,
 * matching the exact foreground depth-of-field framing of ref_5.5s & ref_10.0s.
 */
const FLOATING_FG_PANELS: readonly FloatingPanelSpec[] = [
  // Far-left tall foreground screen
  {
    id: "fg-left-tall",
    src: "photos/p31.jpg",
    focal: "50% 45%",
    left: -38,
    top: 10,
    width: 215,
    height: 620,
    blur: 5.5,
    rotateY: 22,
    rotateZ: -1.5,
    enterDx: -240,
    enterDy: -30,
    parallaxX: 34,
    parallaxY: -20,
  },
  // Lower-left tilted floating screen (matches bottom-left floating frame in ref_5.5s)
  {
    id: "fg-left-low",
    src: "photos/p41.jpg",
    focal: "50% 45%",
    left: 205,
    top: 785,
    width: 195,
    height: 255,
    blur: 3.5,
    rotateY: 16,
    rotateZ: 1.5,
    enterDx: -190,
    enterDy: 160,
    parallaxX: 26,
    parallaxY: 24,
  },
  // Far bottom-left edge bokeh screen
  {
    id: "fg-left-bot",
    src: "photos/p30.jpg",
    focal: "50% 50%",
    left: -30,
    top: 660,
    width: 210,
    height: 440,
    blur: 6.5,
    rotateY: 24,
    rotateZ: -1,
    enterDx: -240,
    enterDy: 140,
    parallaxX: 38,
    parallaxY: 26,
  },
  // Top-left overhanging blurred screen
  {
    id: "fg-top-left",
    src: "photos/p44.jpg",
    focal: "50% 50%",
    left: 410,
    top: -110,
    width: 380,
    height: 155,
    blur: 4.5,
    rotateY: 6,
    rotateZ: 0,
    enterDx: -40,
    enterDy: -180,
    parallaxX: 16,
    parallaxY: -22,
  },
  // Top-right overhanging blurred screen
  {
    id: "fg-top-right",
    src: "photos/p47.jpg",
    focal: "50% 40%",
    left: 1170,
    top: -105,
    width: 390,
    height: 155,
    blur: 4.5,
    rotateY: -14,
    rotateZ: 0,
    enterDx: 60,
    enterDy: -180,
    parallaxX: -18,
    parallaxY: -22,
  },
  // Far-right tall foreground screen (matches right-edge blurred poster in ref_5.5s)
  {
    id: "fg-right-tall",
    src: "photos/p55.jpg",
    focal: "50% 54%",
    left: 1732,
    top: -15,
    width: 228,
    height: 560,
    blur: 5.5,
    rotateY: -24,
    rotateZ: 1.5,
    enterDx: 260,
    enterDy: -40,
    parallaxX: -36,
    parallaxY: -22,
  },
  // Lower-right floating tilted screen (matches glowing lower-right floating monitor in ref_5.5s & ref_10.0s)
  {
    id: "fg-right-low",
    src: "photos/p54.jpg",
    focal: "50% 44%",
    left: 1485,
    top: 790,
    width: 205,
    height: 295,
    blur: 3.5,
    rotateY: -18,
    rotateZ: -1.5,
    enterDx: 210,
    enterDy: 170,
    parallaxX: -28,
    parallaxY: 22,
  },
  // Far bottom-right bokeh corner screen
  {
    id: "fg-right-bot",
    src: "photos/p05.jpg",
    focal: "50% 26%",
    left: 1736,
    top: 565,
    width: 224,
    height: 540,
    blur: 6.5,
    rotateY: -25,
    rotateZ: 1,
    enterDx: 260,
    enterDy: 150,
    parallaxX: -38,
    parallaxY: 28,
  },
];

/**
 * Exact 1:1 recreation of reference-2026-in-frames.mp4 Act 1 + Act 2 (0.00s - 13.52s, f0 - f811):
 * - Act 1: Square RGB sub-pixel LED mosaic with right-edge bokeh -> radial zoom whip-out directly
 *          from the upper-center-left hero monitor (x≈40%, y≈20%)
 * - Act 2: Asymmetric 3D V-corner dark-purple studio room (corner at x=60%) with 24+ LIVE PLAYING
 *          60fps user videos across both angled walls, borderless softly-integrated open center hero
 *          video (Video Utama), and 8 floating out-of-focus foreground screens gliding with 3D parallax.
 */
export const IntroAndMemoryRoom: React.FC = () => {
  const frame = useCurrentFrame();

  if (frame >= DROP_FRAME) {
    return null;
  }

  // Camera whip-out straight from the big upper-left hero monitor (transformOrigin around 43% 21%)
  // f146 -> f220: rapid smooth fly-out from the wall monitor into the full asymmetric 3D corner room
  // f220 -> f811: slow continuous pull-back & gentle drift matching ref_5.5s -> ref_10.0s
  const flyOutT = interpolate(frame, [144, 224], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const slowDriftScale = interpolate(frame, [224, DROP_FRAME], [1.07, 0.985], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  // Pre-drop subtle zoom punch right before the 13.52s orchestral boom
  const preDropPunch = interpolate(frame, [DROP_FRAME - 14, DROP_FRAME], [1, 1.04], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  const roomScale =
    interpolate(flyOutT, [0, 1], [3.35, 1.07], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    (frame > 224 ? slowDriftScale / 1.07 : 1) *
    preDropPunch;

  // Exact Hero Monitor center on Back-Left Wall is (641, 160) -> offset to viewport center (960, 540) is (+319, +380)
  // Using scale() BEFORE translate3d() keeps (641, 160) locked dead-center throughout the entire fly-out!
  const flyX = interpolate(flyOutT, [0, 1], [319, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flyY = interpolate(flyOutT, [0, 1], [380, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flyRotateZ = interpolate(flyOutT, [0, 0.65, 1], [-4.5, -1.2, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle ambient camera drift inside the 3D corner room (ref_5.5s -> ref_10.0s)
  const driftX = interpolate(frame, [220, DROP_FRAME], [10, -14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });
  const driftY = interpolate(frame, [220, DROP_FRAME], [8, -10], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  // Room walls light up out of dark shadow as camera swoops out of the monitor (ref_3.2s -> ref_5.5s)
  const roomLightReveal = interpolate(frame, [160, 232], [0.12, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Floating foreground screens sweep cleanly in from outside lens edges as camera clears the monitor
  const fgEnter = interpolate(frame, [180, 258], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const fgDrift = interpolate(frame, [220, DROP_FRAME], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Hero walking video subtly fades in cleanly as room pulls back
  const heroReveal = interpolate(frame, [172, 232], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0712", overflow: "hidden" }}>
      {/* Unified Camera Stage (scale BEFORE translate3d locks upper-left hero monitor dead-center on fly-out!) */}
      <AbsoluteFill
        style={{
          transform: `scale(${roomScale.toFixed(4)}) rotate(${flyRotateZ.toFixed(3)}deg) translate3d(${(flyX + driftX).toFixed(2)}px, ${(flyY + driftY).toFixed(2)}px, 0px)`,
          transformOrigin: "50% 50%",
        }}
      >
        {/* Asymmetric Matte Dark-Purple Architectural Corner Walls (exact studio lighting of ref_5.5s & ref_10.0s) */}
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(90deg, #1b132b 0%, #483366 34%, #5c427d 59.5%, #2b1d42 60.5%, #3a2957 80%, #150e24 100%)",
            opacity: roomLightReveal,
          }}
        />
        {/* Vertical V-corner architectural shadow crease at x = 60% (1152px) */}
        <div
          style={{
            position: "absolute",
            left: 1146,
            top: 0,
            width: 14,
            height: 1080,
            background:
              "linear-gradient(90deg, rgba(10,6,18,0) 0%, rgba(10,6,18,0.72) 48%, rgba(160,125,220,0.22) 60%, rgba(10,6,18,0) 100%)",
            opacity: roomLightReveal,
            pointerEvents: "none",
          }}
        />
        {/* Warm floor/desk shadow gradient grounding lower studio */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 520,
            background:
              "linear-gradient(180deg, rgba(12,8,20,0) 0%, rgba(10,7,18,0.78) 58%, rgba(6,4,12,0.96) 100%)",
            opacity: roomLightReveal,
            pointerEvents: "none",
          }}
        />

        {/* BACK-LEFT ANGLED 3D LIVE VIDEO WALL (11 simultaneous live 60fps videos, meets corner flush at x=1152) */}
        <div
          style={{
            position: "absolute",
            left: 68,
            top: 12,
            width: 1084,
            height: 505,
            perspective: "1450px",
            perspectiveOrigin: "1084px 528px",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              transformOrigin: "100% 50%",
              transform: "rotateY(14deg)",
              borderRadius: 4,
              overflow: "hidden",
              boxShadow:
                "0 26px 70px rgba(175, 130, 255, 0.36), 0 8px 28px rgba(0, 0, 0, 0.82)",
              filter: `brightness(${roomLightReveal.toFixed(3)})`,
            }}
          >
            <Sequence from={140} layout="none">
              <OffthreadVideo
                src={staticFile("walls/wall_back_left_60fps.mp4")}
                muted
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "fill",
                }}
              />
            </Sequence>
          </div>
        </div>

        {/* RIGHT ANGLED 3D LIVE VIDEO WALL (13 simultaneous live 60fps videos & photos, meets corner flush at x=1152) */}
        <div
          style={{
            position: "absolute",
            left: 1152,
            top: 6,
            width: 790,
            height: 755,
            perspective: "1450px",
            perspectiveOrigin: "-192px 534px",
            opacity: roomLightReveal,
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              transformOrigin: "0% 50%",
              transform: "rotateY(-36deg)",
              borderRadius: 4,
              overflow: "hidden",
              boxShadow:
                "0 26px 70px rgba(165, 120, 255, 0.34), 0 10px 32px rgba(0, 0, 0, 0.85)",
            }}
          >
            <Sequence from={140} layout="none">
              <OffthreadVideo
                src={staticFile("walls/wall_right_60fps.mp4")}
                muted
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "fill",
                }}
              />
            </Sequence>
          </div>
        </div>

        {/* LOWER-CENTER BORDERLESS OPEN HERO STAGE: User's Real Hero Video (clear of Right Wall monitors!) */}
        <div
          style={{
            position: "absolute",
            left: 330,
            top: 400,
            width: 870,
            height: 688,
            opacity: heroReveal,
            overflow: "hidden",
            WebkitMaskImage:
              "radial-gradient(ellipse 50% 56% at 50% 60%, black 52%, rgba(0,0,0,0.88) 70%, transparent 96%)",
            maskImage:
              "radial-gradient(ellipse 50% 56% at 50% 60%, black 52%, rgba(0,0,0,0.88) 70%, transparent 96%)",
          }}
        >
          <OffthreadVideo
            src={staticFile("hero-sitting-60fps.mp4")}
            muted
            startFrom={36}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 56%",
              filter: "contrast(1.12) saturate(1.06) brightness(0.92)",
            }}
          />
          {/* Subtle violet-indigo studio ambient wash so hero lighting harmonizes 100% with the corner walls */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(84, 56, 138, 0.28) 0%, rgba(25, 16, 44, 0.08) 38%, rgba(10, 7, 18, 0.45) 100%)",
              mixBlendMode: "soft-light",
              pointerEvents: "none",
            }}
          />
        </div>
      </AbsoluteFill>

      {/* 8 FLOATING OUT-OF-FOCUS FOREGROUND SCREENS (massive 3D depth-of-field parallax matching ref_5.5s & ref_10.0s!) */}
      {fgEnter > 0.01 && (
        <AbsoluteFill style={{ pointerEvents: "none", zIndex: 18, overflow: "hidden" }}>
          {FLOATING_FG_PANELS.map((panel) => {
            const tx = (1 - fgEnter) * panel.enterDx + (fgDrift - 0.5) * panel.parallaxX;
            const ty = (1 - fgEnter) * panel.enterDy + (fgDrift - 0.5) * panel.parallaxY;
            return (
              <div
                key={panel.id}
                style={{
                  position: "absolute",
                  left: panel.left,
                  top: panel.top,
                  width: panel.width,
                  height: panel.height,
                  perspective: "900px",
                  opacity: fgEnter * 0.94,
                  transform: `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0px)`,
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: 8,
                    overflow: "hidden",
                    border: "4px solid #161124",
                    backgroundColor: "#0e0b16",
                    transform: `rotateY(${panel.rotateY}deg) rotateZ(${panel.rotateZ}deg)`,
                    filter: `blur(${panel.blur}px) brightness(0.86) contrast(1.08)`,
                    boxShadow:
                      "0 14px 40px rgba(0, 0, 0, 0.85), 0 0 22px rgba(150, 110, 230, 0.22)",
                  }}
                >
                  <Img
                    src={staticFile(panel.src)}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: panel.focal,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </AbsoluteFill>
      )}

      {/* Cinema depth vignette unifying the studio room */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 84% 82% at 50% 50%, rgba(0,0,0,0) 48%, rgba(4,3,9,0.58) 100%)",
          opacity: roomLightReveal,
          pointerEvents: "none",
          zIndex: 22,
        }}
      />

      {/* Act 1 Square RGB LED Matrix + Right-Edge Bokeh + Radial Zoom Pull-Out */}
      <RgbLedMatrixIntro frame={frame} />
    </AbsoluteFill>
  );
};
