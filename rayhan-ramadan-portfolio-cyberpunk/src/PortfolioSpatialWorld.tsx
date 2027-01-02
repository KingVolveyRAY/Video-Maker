import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  ConnectedHardwareEcosystem,
  LuxuryCustomClosingBumper,
  LuxuryExhibitionCard,
  LuxuryTechLogoTile,
} from "./components/LuxuryTechModules";
import { FONTS } from "./fonts";
import { sampleLuxuryFft } from "./data/fftDataLuxury";
import { FPS } from "./Root";

const EASE_CINEMA = Easing.bezier(0.25, 0.9, 0.3, 1);
const EASE_FLIGHT = Easing.bezier(0.65, 0, 0.35, 1);

// 1:1 SHARED TIMESTAMPS with sfx_cues_spatial_36s.json (ZERO drift!)
const LIVE_URL = "rayhanramadan.my.id/id";
const URL_CHAR_TIMES = Array.from({ length: LIVE_URL.length }, (_, i) => Number((17.85 + i * 0.05).toFixed(2)));

// Orbiting authentic official SVG tech logos around the Opening Orbital Planet ("si bulet")
const ORBIT_LOGOS = [
  { logo: "typescript", label: "TypeScript", col: "#3178C6", phase: 0.0, rx: 348, ry: 168, yOff: -120 },
  { logo: "react", label: "React", col: "#22D3EE", phase: 0.78, rx: 356, ry: 176, yOff: -52 },
  { logo: "nextjs", label: "Next.js", col: "#F8FAFC", phase: 1.57, rx: 346, ry: 168, yOff: 26 },
  { logo: "nodejs", label: "Node.js", col: "#10B981", phase: 2.35, rx: 354, ry: 174, yOff: 92 },
  { logo: "kotlin", label: "Kotlin", col: "#A855F7", phase: 3.14, rx: 348, ry: 168, yOff: 118 },
  { logo: "python", label: "Python", col: "#F59E0B", phase: 3.92, rx: 356, ry: 174, yOff: 44 },
  { logo: "arduino", label: "Arduino", col: "#22D3EE", phase: 4.71, rx: 346, ry: 168, yOff: -38 },
  { logo: "espressif", label: "ESP32", col: "#E2B96F", phase: 5.5, rx: 354, ry: 174, yOff: -102 },
];

// Floating peripheral foreground depth particles (Depth Plane 3: 1.18 -> genuine 3D parallax!)
const DEPTH_FLECKS = [
  { x: 820, y: 1820, sz: 10, col: "#22D3EE", ph: 0.3 },
  { x: 1620, y: 2380, sz: 14, col: "#E2B96F", ph: 1.4 },
  { x: 1960, y: 1340, sz: 9, col: "#818CF8", ph: 2.1 },
  { x: 2920, y: 2240, sz: 12, col: "#22D3EE", ph: 3.0 },
  { x: 3380, y: 1480, sz: 10, col: "#E2B96F", ph: 3.9 },
  { x: 4050, y: 2420, sz: 14, col: "#818CF8", ph: 4.7 },
  { x: 2140, y: 3680, sz: 12, col: "#22D3EE", ph: 5.2 },
  { x: 2680, y: 3920, sz: 10, col: "#E2B96F", ph: 0.9 },
  { x: 2040, y: 420, sz: 11, col: "#22D3EE", ph: 1.8 },
  { x: 2820, y: 960, sz: 13, col: "#818CF8", ph: 2.6 },
  { x: 1880, y: 4460, sz: 11, col: "#22D3EE", ph: 3.4 },
  { x: 2940, y: 4720, sz: 12, col: "#E2B96F", ph: 4.2 },
];

interface SpatialCam {
  x: number; // World coordinate inside 4800 x 5400 continuous 3D universe (ZERO neighbor bleed!)
  y: number;
  scale: number;
  rotZ: number; // Subtle banking roll during curved camera flights
  pitchX: number; // Subtle 3D perspective pitch (deg)
  yawY: number; // Subtle 3D perspective yaw (deg)
}

/**
 * CONTINUOUS 3D FLOATING CAMERA PATH (4800 x 5400 Connected World — ZERO overlap across all 5 stations!)
 * Station 1 Center Atrium:        (2400, 2600) — y: 2020..3180
 * Station 2 Left Robotics/IoT:    (1040, 2240) — x: 585..1495, y: 1660..2820
 * Station 3 Right Software/Works: (3760, 2240) — x: 3305..4215, y: 1660..2820
 * Station 4 Upper Tech Mastery:   (2400,  620) — y: 40..1200 (820px neural canyon above Station 1!)
 * Station 5 Lower Honors Vault:   (2400, 4580) — y: 4000..5160 (820px neural canyon below Station 1!)
 *
 * Notice how every flight pulls back smoothly (0.68-0.78) with subtle 3D banking (rotZ, yawY)
 * so viewers physically see the glowing PCB light-bridges & neighboring floating stations pass by!
 * During holds, gentle slow cinema dolly (0.98 -> 1.01) keeps the frame alive with ZERO jedag-jedug!
 */
const CAM_KEYS: Array<{ t: number; cam: SpatialCam }> = [
  // Emerge from Orbital Planet Portal into Station 1 (Center Atrium)
  { t: 0.0,   cam: { x: 2400, y: 2600, scale: 1.24, rotZ: 0.0,  pitchX: 0.0,  yawY: 0.0 } },
  { t: 4.15,  cam: { x: 2400, y: 2600, scale: 1.22, rotZ: 0.0,  pitchX: 2.8,  yawY: 0.0 } },
  { t: 4.75,  cam: { x: 2400, y: 2600, scale: 0.96, rotZ: -0.6, pitchX: 1.1,  yawY: -1.4 } },
  { t: 8.70,  cam: { x: 2400, y: 2590, scale: 1.00, rotZ: 0.4,  pitchX: -0.6, yawY: 1.1 } },

  // Curved Flight LEFT-UP along PCB light-bridge -> Station 2 (Robotics & IoT Wing)
  { t: 9.12,  cam: { x: 1720, y: 2410, scale: 0.74, rotZ: -2.8, pitchX: 2.2,  yawY: 5.2 } },
  { t: 9.58,  cam: { x: 1040, y: 2240, scale: 0.98, rotZ: -0.8, pitchX: 1.0,  yawY: 1.5 } },
  { t: 12.10, cam: { x: 1040, y: 2225, scale: 1.01, rotZ: 0.3,  pitchX: -0.5, yawY: -0.8 } },
  { t: 14.10, cam: { x: 1040, y: 2255, scale: 0.99, rotZ: 0.5,  pitchX: 0.6,  yawY: -1.3 } },

  // Sweeping Flight RIGHT across the Center Atrium -> Station 3 (Software, Game & Mobile Wing)
  { t: 14.55, cam: { x: 2400, y: 2340, scale: 0.68, rotZ: 2.8,  pitchX: 2.4,  yawY: -5.8 } },
  { t: 15.05, cam: { x: 3760, y: 2240, scale: 0.98, rotZ: 0.7,  pitchX: 1.0,  yawY: -1.4 } },
  { t: 17.50, cam: { x: 3760, y: 2235, scale: 1.01, rotZ: -0.4, pitchX: -0.6, yawY: 1.0 } },
  { t: 19.30, cam: { x: 3760, y: 2255, scale: 1.00, rotZ: -0.3, pitchX: 0.4,  yawY: 1.3 } },

  // Exact 19.70s BASS DROP -> Smooth Luxury Crane-Up Orbit to Station 4 (16 Official Tech Logos Constellation!)
  { t: 19.72, cam: { x: 3080, y: 1430, scale: 0.72, rotZ: -2.4, pitchX: -2.2, yawY: 4.5 } },
  { t: 20.18, cam: { x: 2400, y: 620,  scale: 0.98, rotZ: -0.5, pitchX: -1.0, yawY: 1.2 } },
  { t: 24.90, cam: { x: 2400, y: 615,  scale: 1.01, rotZ: 0.4,  pitchX: 0.8,  yawY: -1.2 } },

  // Smooth Vertical Deep Dolly DOWN past Center Atrium -> Station 5 (International Medals & 7 Official Certs Vault)
  { t: 25.35, cam: { x: 2400, y: 2600, scale: 0.70, rotZ: 1.8,  pitchX: 3.0,  yawY: 0.0 } },
  { t: 25.88, cam: { x: 2400, y: 4580, scale: 0.98, rotZ: 0.4,  pitchX: 1.0,  yawY: -1.0 } },
  { t: 30.35, cam: { x: 2400, y: 4575, scale: 1.01, rotZ: -0.3, pitchX: -0.5, yawY: 0.8 } },

  // Smooth Outward Dolly into Obsidian Void -> Station 6 Custom Luxury Closing Bumper (30.80 - 36.50s)
  { t: 31.10, cam: { x: 2400, y: 4580, scale: 0.78, rotZ: 0.0,  pitchX: 0.0,  yawY: 0.0 } },
  { t: 36.50, cam: { x: 2400, y: 4580, scale: 0.78, rotZ: 0.0,  pitchX: 0.0,  yawY: 0.0 } },
];

function evalCam(sec: number): SpatialCam {
  if (sec <= CAM_KEYS[0].t) return CAM_KEYS[0].cam;
  for (let i = 0; i < CAM_KEYS.length - 1; i++) {
    const a = CAM_KEYS[i];
    const b = CAM_KEYS[i + 1];
    if (sec >= a.t && sec <= b.t) {
      const span = Math.max(0.001, b.t - a.t);
      const raw = (sec - a.t) / span;
      const t = span <= 0.65 ? EASE_FLIGHT(raw) : EASE_CINEMA(raw);
      return {
        x: a.cam.x + (b.cam.x - a.cam.x) * t,
        y: a.cam.y + (b.cam.y - a.cam.y) * t,
        scale: a.cam.scale + (b.cam.scale - a.cam.scale) * t,
        rotZ: a.cam.rotZ + (b.cam.rotZ - a.cam.rotZ) * t,
        pitchX: a.cam.pitchX + (b.cam.pitchX - a.cam.pitchX) * t,
        yawY: a.cam.yawY + (b.cam.yawY - a.cam.yawY) * t,
      };
    }
  }
  return CAM_KEYS[CAM_KEYS.length - 1].cam;
}

function evalPulse(sec: number, triggers: number[], dur = 0.36): number {
  let peak = 0;
  for (const t0 of triggers) {
    if (sec >= t0 && sec <= t0 + dur) {
      const p = (sec - t0) / dur;
      const val = p < 0.25 ? p / 0.25 : 1 - (p - 0.25) / 0.75;
      if (val > peak) peak = val;
    }
  }
  return peak;
}

/**
 * 36.50s 3D CONTINUOUS FLOATING WORLD — APPLE x CYBERPUNK EXHIBITION (1080x1920 @ 60 FPS)
 * - ONE real 3600x3400 connected 3D world with 4 parallax depth planes + glowing PCB neural bridges!
 * - Smooth damped 3D camera flights (dolly, bank, orbit, perspective tilt) — ZERO flat PPT slides, ZERO jedag-jedug!
 * - Every card, hardware board, logo tile, and medal gently levitates with independent 3D buoyancy!
 * - 100% BRAND-NEW 14-sound Luxury Sci-Fi Cinema SFX pack (ZERO recycled Konten Jahim SFX!)
 * - 21 authentic official SVG logos + Bespoke 5.70s Custom Luxury Closing Bumper
 */
export const PortfolioSpatialWorld: React.FC = () => {
  const frame = useCurrentFrame();
  const sec = frame / FPS;
  const { bass, mid } = sampleLuxuryFft(Math.min(2159, frame));

  const cam = evalCam(sec);
  const prevCam = evalCam(Math.max(0, sec - 1 / FPS));
  const vx = Math.abs(cam.x - prevCam.x) * FPS;
  const vy = Math.abs(cam.y - prevCam.y) * FPS;

  // Gentle optical velocity blur strictly during fast long-distance flights between stations (never on holds!)
  const blurX = sec >= 4.2 && sec < 30.8 ? Math.min(12, vx * 0.0042) : 0;
  const blurY = sec >= 4.2 && sec < 30.8 ? Math.min(8, vy * 0.0032) : 0;
  const useMotionBlur = blurX > 1.8 || blurY > 1.8;

  // Opening Orbital Planet handoff into 3D Floating World
  const introOp = interpolate(sec, [3.95, 4.35], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const introDiveScale =
    sec < 3.65
      ? interpolate(sec, [0.0, 0.55], [0.95, 1.0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_CINEMA })
      : interpolate(sec, [3.65, 4.35], [1.0, 3.25], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_FLIGHT });

  const worldOp = Math.min(
    interpolate(sec, [3.95, 4.32], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(sec, [30.65, 31.15], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
  );

  // Subtle top brand bar & bottom rail (strictly hidden during Orbital Opening & Closing Bumper!)
  const hudOp =
    sec < 4.4 || sec > 30.85
      ? 0
      : Math.min(
          interpolate(sec, [4.4, 4.78], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          interpolate(sec, [30.45, 30.85], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        );

  const stationIdx =
    sec < 9.1 ? 1 : sec < 14.5 ? 2 : sec < 19.7 ? 3 : sec < 25.3 ? 4 : 5;
  const stationLabels = [
    "",
    "01 // ATRIUM PROFILE",
    "02 // ROBOTICS & IoT",
    "03 // SELECTED WORKS",
    "04 // TECH MASTERY",
    "05 // HONORS & CERTS",
  ];

  // Station 3 dual-phase software deck + 1:1 crystalline URL typing
  const st3Phase = sec >= 16.4 ? 1 : 0;
  const st3Flip = interpolate(sec, [16.3, 16.75], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_CINEMA });
  const urlTyped = sec < 17.85 ? 0 : URL_CHAR_TIMES.filter((t) => sec >= t).length;
  const urlCaretOp = sec >= 17.55 && sec < 19.35 && Math.sin(sec * 20) > -0.25 ? 1 : 0;

  // Station 4 GitHub fill & gentle champagne-cyan bloom on 19.70s drop (zero harsh flash!)
  const ghFill = interpolate(sec, [20.6, 22.0], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_CINEMA });
  const dropBloom = evalPulse(sec, [19.7], 0.5) * 0.2;

  // Live glowing photon packets traveling along the PCB Neural Bridges connecting all 5 stations!
  const pBridge = (sec * 0.45) % 1;

  // 3D Depth-Layer Camera Transform around focal point (cam.x, cam.y) inside 1080x1920 viewport
  // World origin center = (2400, 2600) inside 4800 x 5400 universe!
  const depthTransform = (depth: number) => {
    const dx = (2400 - cam.x) * depth;
    const dy = (2600 - cam.y) * depth;
    const sc = 1 + (cam.scale - 1) * (0.68 + depth * 0.32);
    // Perspective tilt scaled by depth for genuine spatial parallax!
    const px = cam.pitchX * (0.6 + depth * 0.4);
    const py = cam.yawY * (0.6 + depth * 0.4);
    return `translate(540px, 960px) perspective(1500px) rotateX(${px.toFixed(2)}deg) rotateY(${py.toFixed(2)}deg) rotateZ(${cam.rotZ.toFixed(2)}deg) scale(${sc.toFixed(4)}) translate(${(dx - 2400).toFixed(1)}px, ${(dy - 2600).toFixed(1)}px)`;
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#05060A", overflow: "hidden", fontFamily: FONTS.sans }}>
      <Audio src={staticFile("portfolio-spatial-36s.mp3")} />

      <svg width={0} height={0} style={{ position: "absolute" }}>
        <defs>
          <filter id="spatial-flight-blur" x="-8%" y="-8%" width="116%" height="116%">
            <feGaussianBlur stdDeviation={`${blurX.toFixed(2)} ${blurY.toFixed(2)}`} />
          </filter>
        </defs>
      </svg>

      {/* ===================================================================== */}
      {/* OPENING (0.00 - 4.35s): SPINNING 3D ORBITAL DEV PLANET ("SI BULET")   */}
      {/* ===================================================================== */}
      {introOp > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: introOp,
            transform: `scale(${introDiveScale.toFixed(4)})`,
            zIndex: 30,
          }}
        >
          <Img
            src={staticFile("assets/luxury_cyber_bg.jpg")}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
          />
          <AbsoluteFill
            style={{
              background:
                "radial-gradient(circle at 50% 48%, rgba(99, 102, 241, 0.24) 0%, rgba(34, 211, 238, 0.08) 36%, rgba(5, 6, 10, 0.88) 78%)",
            }}
          />

          {/* Top Luxury Exhibition Pill (Inside IG Safe Zone y=276!) */}
          <div style={{ position: "absolute", top: 276, left: 72, right: 72, display: "flex", justifyContent: "center", zIndex: 35 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                padding: "10px 26px",
                borderRadius: 999,
                background: "rgba(12, 16, 30, 0.90)",
                border: "1.5px solid rgba(226, 185, 111, 0.65)",
                boxShadow: "0 14px 34px rgba(0, 0, 0, 0.65)",
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  background: "linear-gradient(135deg, #6366F1, #4338CA)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONTS.display,
                  fontSize: 19,
                  fontWeight: 700,
                  color: "#FFFFFF",
                }}
              >
                R<span style={{ color: "#22D3EE" }}>.</span>
              </div>
              <span style={{ fontFamily: FONTS.mono, fontSize: 17, fontWeight: 700, color: "#E2B96F", letterSpacing: 2.8 }}>
                PORTFOLIO EXHIBITION · 2026
              </span>
            </div>
          </div>

          {/* SPINNING 3D ORBITAL CORE + 8 ORBITING OFFICIAL TECH LOGOS */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 430,
              height: 820,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width={940} height={820} viewBox="0 0 940 820" style={{ position: "absolute", opacity: 0.48 }}>
              <ellipse cx={470} cy={410} rx={358} ry={176} fill="none" stroke="#E2B96F" strokeWidth={1.6} strokeDasharray="16 14" transform="rotate(-11 470 410)" />
              <ellipse cx={470} cy={410} rx={358} ry={176} fill="none" stroke="#22D3EE" strokeWidth={1.6} strokeDasharray="12 16" transform="rotate(13 470 410)" />
              <circle cx={470} cy={410} r={295} fill="none" stroke="rgba(99,102,241,0.5)" strokeWidth={2} strokeDasharray="34 20" transform={`rotate(${(sec * 20).toFixed(1)} 470 410)`} />
            </svg>

            {ORBIT_LOGOS.map((item, idx) => {
              const ang = item.phase + sec * 1.08;
              const z = Math.sin(ang);
              if (z >= 0) return null;
              const ox = Math.cos(ang) * item.rx;
              const oy = z * item.ry + item.yOff;
              const sc = 0.72 + (z + 1) * 0.14;
              return (
                <div
                  key={`b-${idx}`}
                  style={{
                    position: "absolute",
                    transform: `translate(${ox.toFixed(1)}px, ${oy.toFixed(1)}px) scale(${sc.toFixed(3)})`,
                    opacity: 0.58,
                    zIndex: 8,
                    padding: "8px 14px",
                    borderRadius: 14,
                    background: "rgba(10, 14, 26, 0.92)",
                    border: `1.5px solid ${item.col}77`,
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <Img src={staticFile(`assets/logos/${item.logo}.svg`)} style={{ width: 28, height: 28, objectFit: "contain" }} />
                  <span style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, color: "#CBD5E1" }}>{item.label}</span>
                </div>
              );
            })}

            <div
              style={{
                position: "relative",
                zIndex: 15,
                transform: `translate(${(Math.sin(sec * 1.7) * 14).toFixed(1)}px, ${(Math.cos(sec * 2.0) * 12).toFixed(1)}px) rotate(${(sec * 38).toFixed(2)}deg) scale(${(1.0 + mid * 0.05).toFixed(4)})`,
              }}
            >
              <Img
                src={staticFile("assets/orbital-core-holo.png")}
                style={{
                  width: 560,
                  height: 440,
                  objectFit: "contain",
                  filter: "brightness(1.16) contrast(1.06) drop-shadow(0 0 42px rgba(99, 102, 241, 0.58))",
                }}
              />
            </div>

            {ORBIT_LOGOS.map((item, idx) => {
              const ang = item.phase + sec * 1.08;
              const z = Math.sin(ang);
              if (z < 0) return null;
              const ox = Math.cos(ang) * item.rx;
              const oy = z * item.ry + item.yOff;
              const sc = 0.86 + z * 0.18;
              return (
                <div
                  key={`f-${idx}`}
                  style={{
                    position: "absolute",
                    transform: `translate(${ox.toFixed(1)}px, ${oy.toFixed(1)}px) scale(${sc.toFixed(3)})`,
                    opacity: 0.98,
                    zIndex: 25,
                    padding: "9px 15px",
                    borderRadius: 14,
                    background: "rgba(12, 17, 32, 0.96)",
                    border: `2px solid ${item.col}`,
                    boxShadow: `0 14px 30px rgba(0, 0, 0, 0.75), 0 0 18px ${item.col}33`,
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <Img src={staticFile(`assets/logos/${item.logo}.svg`)} style={{ width: 30, height: 30, objectFit: "contain" }} />
                  <span style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, color: "#F8FAFC" }}>{item.label}</span>
                </div>
              );
            })}
          </div>

          <div style={{ position: "absolute", left: 72, right: 72, bottom: 284, textAlign: "center", zIndex: 35 }}>
            <div style={{ fontFamily: FONTS.display, fontSize: 70, fontWeight: 700, color: "#F8FAFC", letterSpacing: -1.4, lineHeight: 0.98 }}>
              Muhammad
            </div>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 72,
                fontWeight: 700,
                letterSpacing: -1.4,
                lineHeight: 1.04,
                background: "linear-gradient(90deg, #E2B96F 0%, #F8FAFC 45%, #22D3EE 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Rayhan Ramadhan
            </div>
            <div style={{ marginTop: 14, fontFamily: FONTS.mono, fontSize: 20, fontWeight: 700, color: "#CBD5E1", letterSpacing: 2.4 }}>
              FULL STACK · IoT · ROBOTIKA
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ONE CONTINUOUS 3600 x 3400 3D FLOATING CAMERA WORLD (3.95 - 31.15s)   */}
      {/* ===================================================================== */}
      {worldOp > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: worldOp,
            filter: useMotionBlur ? "url(#spatial-flight-blur)" : undefined,
          }}
        >
          {/* DEPTH PLANE 0 (0.58): Vast Luxury Architectural Backdrop + Slow Celestial Telemetry Rings */}
          <AbsoluteFill style={{ transformOrigin: "0 0", transform: depthTransform(0.58) }}>
            <Img
              src={staticFile("assets/luxury_cyber_bg.jpg")}
              style={{ position: "absolute", left: -600, top: -600, width: 6000, height: 6600, objectFit: "cover" }}
            />
            <svg
              width={2200}
              height={2200}
              viewBox="0 0 2200 2200"
              style={{
                position: "absolute",
                left: 1300,
                top: 1500,
                opacity: 0.24 + bass * 0.06,
                transform: `rotate(${(sec * 6).toFixed(2)}deg)`,
              }}
            >
              <circle cx={1100} cy={1100} r={1000} fill="none" stroke="#E2B96F" strokeWidth={1.8} strokeDasharray="34 26" />
              <circle cx={1100} cy={1100} r={800} fill="none" stroke="#22D3EE" strokeWidth={2.0} strokeDasharray="46 28" />
              <circle cx={1100} cy={1100} r={600} fill="none" stroke="#6366F1" strokeWidth={1.8} strokeDasharray="18 22" />
            </svg>
          </AbsoluteFill>

          {/* DEPTH PLANE 1 (0.82): GLOWING NEURAL PCB LIGHT-BRIDGES CONNECTING ALL 5 STATIONS! */}
          <AbsoluteFill style={{ transformOrigin: "0 0", transform: depthTransform(0.82) }}>
            <svg width={4800} height={5400} viewBox="0 0 4800 5400" style={{ position: "absolute", left: 0, top: 0 }}>
              <defs>
                <linearGradient id="bridge-cyan" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#22D3EE" />
                  <stop offset="50%" stopColor="#6366F1" />
                  <stop offset="100%" stopColor="#E2B96F" />
                </linearGradient>
                <linearGradient id="bridge-vert" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#22D3EE" />
                  <stop offset="50%" stopColor="#6366F1" />
                  <stop offset="100%" stopColor="#E2B96F" />
                </linearGradient>
              </defs>
              {/* Main Curved Bridges: Center Atrium (2400,2600) <-> Left Robotics (1040,2240) <-> Right Software (3760,2240) <-> Top Tech (2400,620) <-> Bottom Honors (2400,4580) */}
              <path d="M 2400 2600 C 1920 2600, 1520 2240, 1040 2240" fill="none" stroke="url(#bridge-cyan)" strokeWidth={4.5} strokeDasharray="18 12" opacity={0.68} />
              <path d="M 2400 2600 C 2880 2600, 3280 2240, 3760 2240" fill="none" stroke="url(#bridge-cyan)" strokeWidth={4.5} strokeDasharray="18 12" opacity={0.68} />
              <path d="M 1040 2240 C 1720 1860, 3080 1860, 3760 2240" fill="none" stroke="#22D3EE" strokeWidth={2.8} strokeDasharray="12 14" opacity={0.38} />
              <path d="M 2400 2600 L 2400 620" fill="none" stroke="url(#bridge-vert)" strokeWidth={4} strokeDasharray="16 12" opacity={0.62} />
              <path d="M 2400 2600 L 2400 4580" fill="none" stroke="url(#bridge-vert)" strokeWidth={4} strokeDasharray="16 12" opacity={0.62} />
              <path d="M 3760 2240 C 3480 1320, 2960 620, 2400 620" fill="none" stroke="#E2B96F" strokeWidth={3.5} strokeDasharray="14 12" opacity={0.58} />
              <path d="M 1040 2240 C 1320 1320, 1840 620, 2400 620" fill="none" stroke="#22D3EE" strokeWidth={2.6} strokeDasharray="12 14" opacity={0.36} />

              {/* Animated Traveling Photons Along the Bridges */}
              <circle cx={2400 - pBridge * 1360} cy={2600 - pBridge * 360} r={9} fill="#22D3EE" />
              <circle cx={2400 + pBridge * 1360} cy={2600 - pBridge * 360} r={9} fill="#E2B96F" />
              <circle cx={2400} cy={2600 - pBridge * 1980} r={9} fill="#818CF8" />
              <circle cx={2400} cy={2600 + pBridge * 1980} r={9} fill="#22D3EE" />
              <circle cx={3760 - pBridge * 1360} cy={2240 - pBridge * 1620} r={8} fill="#E2B96F" />
            </svg>
          </AbsoluteFill>

          {/* ================================================================= */}
          {/* DEPTH PLANE 2 (1.00): ALL 5 LIVING FLOATING STATIONS IN ONE WORLD */}
          {/* ================================================================= */}
          <AbsoluteFill style={{ transformOrigin: "0 0", transform: depthTransform(1.0) }}>
            {/* --------------------------------------------------------------- */}
            {/* STATION 1: CENTER ATRIUM (2400, 2600) — PROFILE & METRICS       */}
            {/* --------------------------------------------------------------- */}
            <div
              style={{
                position: "absolute",
                left: 1945,
                top: 2020,
                width: 910,
                height: 1160,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              {/* Floating Title */}
              <div style={{ transform: `translateY(${(Math.sin(sec * 1.9) * 5).toFixed(1)}px)` }}>
                <div style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: 3, color: "#E2B96F", marginBottom: 8 }}>
                  // ENGINEERING PROFILE
                </div>
                <div style={{ fontFamily: FONTS.display, fontSize: 56, fontWeight: 700, color: "#F8FAFC", lineHeight: 1.05, letterSpacing: -1.2 }}>
                  Dari <span style={{ color: "#22D3EE" }}>sensor</span> ke{" "}
                  <span style={{ color: "#E2B96F" }}>antarmuka.</span>
                </div>
                <div style={{ marginTop: 8, fontSize: 19, color: "#94A3B8", lineHeight: 1.38 }}>
                  Membangun aplikasi web, mobile, game, hingga sistem IoT &amp; robotika dari perangkat fisik sampai pengalaman digital.
                </div>
              </div>

              {/* Levitating Portrait Monolith Card */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                  padding: "22px 24px",
                  borderRadius: 26,
                  background: "linear-gradient(145deg, rgba(16, 22, 38, 0.96) 0%, rgba(9, 12, 22, 0.98) 100%)",
                  border: "1.8px solid rgba(226, 185, 111, 0.58)",
                  boxShadow: "0 28px 60px rgba(0, 0, 0, 0.78), inset 0 1px 0 rgba(255,255,255,0.12)",
                  transform: `translateY(${(Math.sin(sec * 2.1 + 0.7) * 8).toFixed(1)}px) rotate(${(Math.sin(sec * 1.2) * 0.55).toFixed(2)}deg)`,
                }}
              >
                <div
                  style={{
                    position: "relative",
                    width: 262,
                    height: 300,
                    borderRadius: 20,
                    overflow: "hidden",
                    flexShrink: 0,
                    background:
                      "radial-gradient(circle at 50% 35%, rgba(99,102,241,0.34) 0%, rgba(34,211,238,0.12) 55%, rgba(6,7,11,0.98) 100%)",
                    border: "2px solid rgba(34, 211, 238, 0.72)",
                  }}
                >
                  <Img
                    src={staticFile("assets/rayhan_cyber.png")}
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 10%", transform: "scale(1.06)" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      left: 10,
                      bottom: 10,
                      padding: "4px 10px",
                      borderRadius: 6,
                      background: "rgba(6, 7, 11, 0.88)",
                      border: "1px solid #E2B96F",
                      fontFamily: FONTS.mono,
                      fontSize: 12,
                      fontWeight: 700,
                      color: "#E2B96F",
                    }}
                  >
                    JAKARTA · ID
                  </div>
                </div>

                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 11 }}>
                  <div style={{ fontFamily: FONTS.display, fontSize: 31, fontWeight: 700, color: "#F8FAFC", lineHeight: 1.1 }}>
                    Muhammad Rayhan Ramadhan
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 600, color: "#22D3EE" }}>Mahasiswa S1 Teknik Informatika</div>
                  <div
                    style={{
                      padding: "11px 14px",
                      borderRadius: 12,
                      background: "rgba(6, 8, 15, 0.8)",
                      border: "1px solid rgba(148, 163, 184, 0.25)",
                    }}
                  >
                    <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: "#E2B96F", letterSpacing: 1.6 }}>PENDIDIKAN</div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: "#F8FAFC", marginTop: 3 }}>
                      UIN Syarif Hidayatullah Jakarta
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 9, marginTop: 2 }}>
                    {["typescript", "react", "nextjs", "nodejs", "kotlin", "arduino", "espressif"].map((lg) => (
                      <div
                        key={lg}
                        style={{
                          width: 35,
                          height: 35,
                          borderRadius: 9,
                          background: "rgba(6, 8, 15, 0.9)",
                          border: "1px solid rgba(148,163,184,0.32)",
                          padding: 6,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Img src={staticFile(`assets/logos/${lg}.svg`)} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 3 Independently Floating Metric Monoliths */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
                {[
                  { at: 4.95, num: "12", label: "SELECTED WORKS", sub: "Web · IoT · Game · Mobile", col: "#22D3EE", ph: 0.2 },
                  { at: 5.25, num: "28", label: "PUBLIC REPOS", sub: "@KingVolveyRAY", col: "#E2B96F", ph: 1.4 },
                  { at: 5.55, num: "07", label: "CERTIFICATIONS", sub: "Red Hat · Cisco · Huawei", col: "#10B981", ph: 2.6 },
                ].map((m) => {
                  const sp = spring({
                    frame: Math.max(0, frame - Math.round(m.at * FPS)),
                    fps: FPS,
                    config: { damping: 20, stiffness: 180, mass: 0.85 },
                  });
                  const bob = Math.sin(sec * 2.3 + m.ph) * 6;
                  return (
                    <div
                      key={m.label}
                      style={{
                        padding: "18px 14px",
                        borderRadius: 20,
                        background: "rgba(14, 19, 34, 0.94)",
                        border: `1.6px solid ${m.col}66`,
                        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.65)",
                        textAlign: "center",
                        opacity: Math.min(1, sp * 1.4),
                        transform: `translateY(${(((1 - sp) * 24) + bob).toFixed(1)}px)`,
                      }}
                    >
                      <div style={{ fontFamily: FONTS.display, fontSize: 56, fontWeight: 700, color: m.col, lineHeight: 1 }}>{m.num}</div>
                      <div style={{ marginTop: 8, fontFamily: FONTS.mono, fontSize: 13.5, fontWeight: 700, color: "#F8FAFC", letterSpacing: 1 }}>
                        {m.label}
                      </div>
                      <div style={{ marginTop: 4, fontSize: 13, color: "#94A3B8" }}>{m.sub}</div>
                    </div>
                  );
                })}
              </div>

              {/* Floating Leadership Glass Cards */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                <div
                  style={{
                    padding: "14px 18px",
                    borderRadius: 16,
                    background: "rgba(14, 19, 34, 0.92)",
                    borderLeft: "4px solid #22D3EE",
                    borderTop: "1px solid rgba(148,163,184,0.2)",
                    borderRight: "1px solid rgba(148,163,184,0.2)",
                    borderBottom: "1px solid rgba(148,163,184,0.2)",
                    transform: `translateY(${(Math.sin(sec * 2.0 + 0.5) * 5).toFixed(1)}px)`,
                  }}
                >
                  <div style={{ fontFamily: FONTS.display, fontSize: 20, fontWeight: 700, color: "#F8FAFC" }}>Robotics Mentor</div>
                  <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: "#94A3B8", marginTop: 3 }}>Scitech Academy · 2025–Now</div>
                </div>
                <div
                  style={{
                    padding: "14px 18px",
                    borderRadius: 16,
                    background: "rgba(14, 19, 34, 0.92)",
                    borderLeft: "4px solid #E2B96F",
                    borderTop: "1px solid rgba(148,163,184,0.2)",
                    borderRight: "1px solid rgba(148,163,184,0.2)",
                    borderBottom: "1px solid rgba(148,163,184,0.2)",
                    transform: `translateY(${(Math.sin(sec * 2.0 + 2.0) * 5).toFixed(1)}px)`,
                  }}
                >
                  <div style={{ fontFamily: FONTS.display, fontSize: 20, fontWeight: 700, color: "#F8FAFC" }}>Head of Entrepreneurship</div>
                  <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: "#94A3B8", marginTop: 3 }}>HIMTI UIN Jakarta</div>
                </div>
              </div>
            </div>

            {/* --------------------------------------------------------------- */}
            {/* STATION 2: LEFT WING (1040, 2240) — ROBOTICS & IoT ECOSYSTEM    */}
            {/* --------------------------------------------------------------- */}
            <div
              style={{
                position: "absolute",
                left: 585,
                top: 1660,
                width: 910,
                height: 1160,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", transform: `translateY(${(Math.sin(sec * 1.8) * 5).toFixed(1)}px)` }}>
                <div>
                  <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 2.8, color: "#E2B96F" }}>
                    // BUILT BY RAYHAN · HARDWARE &amp; SYSTEMS
                  </div>
                  <div style={{ fontFamily: FONTS.display, fontSize: 50, fontWeight: 700, color: "#F8FAFC", lineHeight: 1.04 }}>
                    Sistem <span style={{ color: "#22D3EE" }}>IoT</span> &amp; <span style={{ color: "#E2B96F" }}>Robotika.</span>
                  </div>
                </div>
                <div
                  style={{
                    padding: "7px 15px",
                    borderRadius: 12,
                    background: "rgba(14, 19, 34, 0.92)",
                    border: "1.5px solid #22D3EE",
                    fontFamily: FONTS.mono,
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#22D3EE",
                  }}
                >
                  4 SYSTEMS LIVE
                </div>
              </div>

              {/* Floating Connected Robotics Rover + ESP32-CAM + MQTT + UI Bus */}
              <div style={{ transform: `translateY(${(Math.sin(sec * 2.1 + 0.4) * 7).toFixed(1)}px)` }}>
                <ConnectedHardwareEcosystem sec={sec} bass={bass} />
              </div>

              {/* 4 Buoyantly Floating Hardware/Robotics Showcase Cards */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[
                  { cat: "SISTEM IoT · ROBOT", title: "WoodGuard 2.0", desc: "Robot patroli tanaman, sensor & kontrol penyiraman.", img: "woodguard-2.webp", tags: ["Next.js", "ESP32", "ESP32-CAM"], acc: "#22D3EE", ph: 0.2, rot: -0.9 },
                  { cat: "SISTEM IoT · WASHOPS", title: "VegiWash v2.0", desc: "Monitoring kualitas air & siklus cuci sayur otomatis.", img: "vegiwash.webp", tags: ["Next.js", "Neon Postgres"], acc: "#10B981", ph: 1.5, rot: 0.9 },
                  { cat: "SISTEM IoT · SMART HOME", title: "PawSense", desc: "Dashboard pemberi pakan & air kucing berbasis MQTT.", img: "pawsense.webp", tags: ["Next.js", "ESP32", "MQTT"], acc: "#818CF8", ph: 2.8, rot: 0.7 },
                  { cat: "ROBOTIKA · LAB", title: "RoboLab", desc: "Sistem inventaris & peminjaman alat klub robotik Mandala.", img: "robolab.webp", tags: ["Node.js", "Express", "SQLite"], acc: "#E2B96F", ph: 4.1, rot: -0.7 },
                ].map((p) => (
                  <div
                    key={p.title}
                    style={{
                      transform: `translateY(${(Math.sin(sec * 2.2 + p.ph) * 7).toFixed(1)}px) rotate(${(p.rot + Math.sin(sec * 1.4 + p.ph) * 0.4).toFixed(2)}deg)`,
                    }}
                  >
                    <LuxuryExhibitionCard
                      compact
                      category={p.cat}
                      title={p.title}
                      desc={p.desc}
                      image={p.img}
                      tags={p.tags}
                      accent={p.acc}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* --------------------------------------------------------------- */}
            {/* STATION 3: RIGHT WING (3760, 2240) — SOFTWARE, GAME & INTERACTIVE */}
            {/* --------------------------------------------------------------- */}
            <div
              style={{
                position: "absolute",
                left: 3305,
                top: 1660,
                width: 910,
                height: 1160,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", transform: `translateY(${(Math.sin(sec * 1.8 + 1) * 5).toFixed(1)}px)` }}>
                <div>
                  <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 2.8, color: "#22D3EE" }}>
                    // SELECTED WORKS · WEB, GAME &amp; MOBILE
                  </div>
                  <div style={{ fontFamily: FONTS.display, fontSize: 50, fontWeight: 700, color: "#F8FAFC", lineHeight: 1.04 }}>
                    Karya <span style={{ color: "#E2B96F" }}>Digital</span> &amp; <span style={{ color: "#818CF8" }}>Interaktif.</span>
                  </div>
                </div>
                <div
                  style={{
                    padding: "7px 14px",
                    borderRadius: 10,
                    background: "rgba(99, 102, 241, 0.2)",
                    border: "1.5px solid #818CF8",
                    fontFamily: FONTS.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    color: "#E0E7FF",
                  }}
                >
                  {st3Phase === 0 ? "01 / 02" : "02 / 02"}
                </div>
              </div>

              {st3Phase === 0 ? (
                <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                  <div style={{ transform: `translateY(${(Math.sin(sec * 2.0) * 7).toFixed(1)}px) rotate(-0.7deg)` }}>
                    <LuxuryExhibitionCard
                      category="GAME · MULTIPLAYER ONLINE"
                      title="Juragan Nusantara 2.0"
                      desc="Game papan monopoli 2–6 pemain bernuansa Nusantara dengan mode online dan obrolan suara."
                      image="juragan-nusantara.webp"
                      tags={["JavaScript", "HTML5", "CSS3", "WebRTC"]}
                      accent="#E2B96F"
                    />
                  </div>
                  <div style={{ transform: `translateY(${(Math.sin(sec * 2.0 + 1.8) * 7).toFixed(1)}px) rotate(0.7deg)` }}>
                    <LuxuryExhibitionCard
                      category="ANIMASI & VIDEO · CODE STUDIO"
                      title="Video Maker Studio"
                      desc="Studio produksi konten animasi & video vertikal 9:16 berbasis kode dengan analisis FFT/BPM."
                      image="video-maker.webp"
                      tags={["Remotion 4", "React 19", "TypeScript", "Three.js"]}
                      accent="#818CF8"
                    />
                  </div>
                </div>
              ) : (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 16,
                    opacity: Math.min(1, st3Flip * 1.4),
                    transform: `translateY(${((1 - st3Flip) * 26).toFixed(1)}px)`,
                  }}
                >
                  {[
                    { cat: "GAME · 2D RPG", title: "Undak Embun", desc: "Simulasi kehidupan & bertani 2D bernuansa Nusantara.", img: "undak-embun.webp", tags: ["Next.js 16", "Phaser 4", "TS"], acc: "#10B981", ph: 0.3, rot: -0.8 },
                    { cat: "ANDROID · MOBILE", title: "SakuKu v3.0", desc: "Keuangan pribadi, target tabungan & jadwal kerja lokal.", img: "sakuku.webp", tags: ["Kotlin", "Compose", "Room"], acc: "#22D3EE", ph: 1.6, rot: 0.8 },
                    { cat: "WEB APP · POS", title: "Kelola UMKM", desc: "Dasbor operasional & kasir untuk usaha multi-outlet.", img: "kelola.webp", tags: ["React", "Vite", "SQLite"], acc: "#818CF8", ph: 2.9, rot: 0.6 },
                    { cat: "WEB DASHBOARD", title: "Kost Isnina", desc: "Pengelolaan hunian, okupansi kamar & laporan fasilitas.", img: "kost-isnina.webp", tags: ["React", "TS", "Express"], acc: "#E2B96F", ph: 4.2, rot: -0.6 },
                  ].map((p) => (
                    <div
                      key={p.title}
                      style={{
                        transform: `translateY(${(Math.sin(sec * 2.2 + p.ph) * 7).toFixed(1)}px) rotate(${(p.rot + Math.sin(sec * 1.4 + p.ph) * 0.4).toFixed(2)}deg)`,
                      }}
                    >
                      <LuxuryExhibitionCard
                        compact
                        category={p.cat}
                        title={p.title}
                        desc={p.desc}
                        image={p.img}
                        tags={p.tags}
                        accent={p.acc}
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* Floating Frosted-Glass Live URL Bar (1:1 Synced to Brand-New Crystalline Glass Key Taps!) */}
              <div
                style={{
                  width: "100%",
                  padding: "16px 24px",
                  borderRadius: 18,
                  background: "linear-gradient(135deg, rgba(14, 20, 36, 0.96) 0%, rgba(8, 11, 22, 0.98) 100%)",
                  border: `2px solid ${sec >= 19.04 ? "#E2B96F" : "rgba(34, 211, 238, 0.68)"}`,
                  boxShadow:
                    sec >= 19.04
                      ? "0 18px 40px rgba(0,0,0,0.72), 0 0 26px rgba(226,185,111,0.34)"
                      : "0 14px 32px rgba(0,0,0,0.68)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  transform: `translateY(${(Math.sin(sec * 2.1 + 1.2) * 5).toFixed(1)}px)`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontFamily: FONTS.mono, fontSize: 16, color: "#64748B" }}>https://</span>
                  <span style={{ fontFamily: FONTS.mono, fontSize: 23, fontWeight: 700, color: "#F8FAFC", whiteSpace: "pre" }}>
                    {sec < 17.55 ? "rayhanramadan.my.id/id" : LIVE_URL.slice(0, urlTyped)}
                    {urlCaretOp > 0 && <span style={{ color: "#22D3EE" }}>|</span>}
                  </span>
                </div>
                <span style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, color: "#E2B96F", letterSpacing: 1.4 }}>
                  12 PROYEK LIVE
                </span>
              </div>
            </div>

            {/* --------------------------------------------------------------- */}
            {/* STATION 4: UPPER HALL (2400, 620) — 16 FLOATING OFFICIAL LOGOS  */}
            {/* --------------------------------------------------------------- */}
            <div
              style={{
                position: "absolute",
                left: 1945,
                top: 40,
                width: 910,
                height: 1160,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div style={{ transform: `translateY(${(Math.sin(sec * 1.8) * 5).toFixed(1)}px)` }}>
                <div style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: 3, color: "#E2B96F", marginBottom: 6 }}>
                  // TECHNICAL MASTERY &amp; ECOSYSTEM
                </div>
                <div style={{ fontFamily: FONTS.display, fontSize: 52, fontWeight: 700, color: "#F8FAFC", lineHeight: 1.04 }}>
                  Bahasa, <span style={{ color: "#22D3EE" }}>Framework</span> &amp; <span style={{ color: "#E2B96F" }}>Hardware.</span>
                </div>
              </div>

              {/* 16 Authentic Official Brand SVG Logos Floating with Wave Buoyancy! */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 11 }}>
                {[
                  { logo: "typescript", label: "TypeScript", sub: "9 Repos", accent: "#38BDF8", at: 20.0, ph: 0.0 },
                  { logo: "javascript", label: "JavaScript", sub: "9 Repos", accent: "#F59E0B", at: 20.08, ph: 0.5 },
                  { logo: "kotlin", label: "Kotlin", sub: "Android", accent: "#A855F7", at: 20.16, ph: 1.0 },
                  { logo: "python", label: "Python", sub: "AI · Linux", accent: "#E2B96F", at: 20.24, ph: 1.5 },

                  { logo: "react", label: "React", sub: "UI Engine", accent: "#22D3EE", at: 20.32, ph: 0.7 },
                  { logo: "nextjs", label: "Next.js", sub: "Full Stack", accent: "#F8FAFC", at: 20.4, ph: 1.2 },
                  { logo: "tailwindcss", label: "Tailwind", sub: "Design UI", accent: "#38BDF8", at: 20.48, ph: 1.7 },
                  { logo: "threejs", label: "Three.js", sub: "3D Motion", accent: "#A5B4FC", at: 20.56, ph: 2.2 },

                  { logo: "nodejs", label: "Node.js", sub: "Runtime", accent: "#10B981", at: 20.64, ph: 1.4 },
                  { logo: "nestjs", label: "NestJS", sub: "API Arch", accent: "#F43F5E", at: 20.72, ph: 1.9 },
                  { logo: "postgresql", label: "PostgreSQL", sub: "Relational", accent: "#38BDF8", at: 20.8, ph: 2.4 },
                  { logo: "prisma", label: "Prisma", sub: "ORM", accent: "#CBD5E1", at: 20.88, ph: 2.9 },

                  { logo: "supabase", label: "Supabase", sub: "Cloud DB", accent: "#10B981", at: 20.96, ph: 2.1 },
                  { logo: "cplusplus", label: "C / C++", sub: "Embedded", accent: "#6366F1", at: 21.04, ph: 2.6 },
                  { logo: "arduino", label: "Arduino", sub: "Robotics", accent: "#22D3EE", at: 21.12, ph: 3.1 },
                  { logo: "espressif", label: "ESP32", sub: "IoT · MQTT", accent: "#E2B96F", at: 21.2, ph: 3.6 },
                ].map((item) => {
                  const sp = spring({
                    frame: Math.max(0, frame - Math.round(item.at * FPS)),
                    fps: FPS,
                    config: { damping: 20, stiffness: 200, mass: 0.8 },
                  });
                  const waveBob = Math.sin(sec * 2.5 + item.ph) * 6;
                  return (
                    <div key={item.logo} style={{ transform: `translateY(${waveBob.toFixed(1)}px)` }}>
                      <LuxuryTechLogoTile
                        logo={item.logo}
                        label={item.label}
                        sub={item.sub}
                        accent={item.accent}
                        enter={sp}
                      />
                    </div>
                  );
                })}
              </div>

              {/* Floating GitHub Telemetry Slab */}
              <div
                style={{
                  padding: "20px 24px",
                  borderRadius: 22,
                  background: "linear-gradient(145deg, rgba(14, 19, 34, 0.96) 0%, rgba(8, 10, 18, 0.98) 100%)",
                  border: "1.6px solid rgba(34, 211, 238, 0.5)",
                  transform: `translateY(${(Math.sin(sec * 2.0 + 1.0) * 6).toFixed(1)}px)`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <Img src={staticFile("assets/logos/github.svg")} style={{ width: 28, height: 28, objectFit: "contain" }} />
                    <div>
                      <div style={{ fontFamily: FONTS.display, fontSize: 26, fontWeight: 700, color: "#F8FAFC", lineHeight: 1 }}>
                        @KingVolveyRAY
                      </div>
                      <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: "#22D3EE", marginTop: 3 }}>
                        28 REPOSITORI PUBLIK · DOCKER · GIT · GSAP
                      </div>
                    </div>
                  </div>
                  <Img src={staticFile("assets/logos/docker.svg")} style={{ width: 32, height: 32, objectFit: "contain" }} />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 20px" }}>
                  {[
                    { lang: "TypeScript", count: "9 repo", pct: 100, col: "#38BDF8" },
                    { lang: "JavaScript", count: "9 repo", pct: 100, col: "#F59E0B" },
                    { lang: "Kotlin · Python", count: "4 repo", pct: 52, col: "#10B981" },
                    { lang: "C / C++ Embedded", count: "IoT", pct: 38, col: "#E2B96F" },
                  ].map((b) => (
                    <div key={b.lang}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONTS.mono, fontSize: 13, color: "#CBD5E1", marginBottom: 4 }}>
                        <span>{b.lang}</span>
                        <span style={{ color: b.col, fontWeight: 700 }}>{b.count}</span>
                      </div>
                      <div style={{ height: 8, borderRadius: 99, background: "rgba(30,41,59,0.9)", overflow: "hidden" }}>
                        <div style={{ width: `${(b.pct * ghFill).toFixed(1)}%`, height: "100%", borderRadius: 99, background: b.col }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* --------------------------------------------------------------- */}
            {/* STATION 5: LOWER VAULT (2400, 4580) — MEDALS & 7 OFFICIAL CERTS */}
            {/* --------------------------------------------------------------- */}
            <div
              style={{
                position: "absolute",
                left: 1945,
                top: 4000,
                width: 910,
                height: 1160,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 26,
              }}
            >
              <div style={{ transform: `translateY(${(Math.sin(sec * 1.8) * 5).toFixed(1)}px)` }}>
                <div style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: 3, color: "#E2B96F", marginBottom: 6 }}>
                  // INTERNATIONAL HONORS &amp; CREDENTIALS
                </div>
                <div style={{ fontFamily: FONTS.display, fontSize: 52, fontWeight: 700, color: "#F8FAFC", lineHeight: 1.04 }}>
                  Prestasi <span style={{ color: "#22D3EE" }}>Robotika</span> &amp; <span style={{ color: "#E2B96F" }}>Sertifikasi.</span>
                </div>
                <div style={{ marginTop: 8, fontSize: 18, color: "#94A3B8", lineHeight: 1.38 }}>
                  Diakui di ajang robotika internasional &amp; tersertifikasi resmi oleh Red Hat, Cisco, Huawei, dan Dicoding.
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
                {[
                  { at: 25.65, year: "2024", badge: "SILVER MEDAL", title: "AI Robot Challenge Korea (ARCK)", accent: "#22D3EE", ph: 0.2 },
                  { at: 26.05, year: "2024", badge: "BRONZE MEDAL", title: "International Youth Metaverse Robot Challenge (IYMRC)", accent: "#E2B96F", ph: 1.4 },
                  { at: 26.45, year: "2023", badge: "HARAPAN 1", title: "Kontes Robot Nusantara (KRON)", accent: "#818CF8", ph: 2.6 },
                ].map((m) => {
                  const sp = spring({
                    frame: Math.max(0, frame - Math.round(m.at * FPS)),
                    fps: FPS,
                    config: { damping: 20, stiffness: 185, mass: 0.85 },
                  });
                  const bob = Math.sin(sec * 2.1 + m.ph) * 5;
                  return (
                    <div
                      key={m.title}
                      style={{
                        padding: "18px 22px",
                        borderRadius: 20,
                        background: "linear-gradient(145deg, rgba(16, 22, 38, 0.96) 0%, rgba(9, 12, 22, 0.98) 100%)",
                        border: `1.8px solid ${m.accent}77`,
                        boxShadow: "0 18px 36px rgba(0, 0, 0, 0.65)",
                        display: "flex",
                        alignItems: "center",
                        gap: 18,
                        opacity: Math.min(1, sp * 1.4),
                        transform: `translate(${((1 - sp) * 28).toFixed(1)}px, ${bob.toFixed(1)}px)`,
                      }}
                    >
                      <div
                        style={{
                          minWidth: 156,
                          padding: "10px 12px",
                          borderRadius: 12,
                          background: `${m.accent}1A`,
                          border: `1.5px solid ${m.accent}`,
                          textAlign: "center",
                          fontFamily: FONTS.mono,
                          fontSize: 15,
                          fontWeight: 700,
                          color: m.accent,
                          letterSpacing: 1,
                        }}
                      >
                        {m.badge}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontFamily: FONTS.display, fontSize: 24, fontWeight: 700, color: "#F8FAFC", lineHeight: 1.15 }}>
                          {m.title}
                        </div>
                        <div style={{ fontFamily: FONTS.mono, fontSize: 14, color: "#94A3B8", marginTop: 4 }}>
                          TAHUN {m.year} · ROBOTICS &amp; AI COMPETITION
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  padding: "22px 24px",
                  borderRadius: 24,
                  background: "linear-gradient(145deg, rgba(14, 19, 34, 0.96) 0%, rgba(8, 10, 18, 0.98) 100%)",
                  border: "1.8px solid rgba(226, 185, 111, 0.55)",
                  transform: `translateY(${(Math.sin(sec * 2.0 + 1.5) * 6).toFixed(1)}px)`,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                  <span style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, color: "#E2B96F", letterSpacing: 2 }}>
                    7 OFFICIAL LICENSES &amp; CERTIFICATIONS
                  </span>
                  <span style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, color: "#10B981" }}>VERIFIED</span>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 13 }}>
                  {[
                    { logo: "redhat", vendor: "RED HAT", desc: "Python (AD141) · SysAdmin II (RH134)", col: "#EF4444" },
                    { logo: "cisco", vendor: "CISCO", desc: "CCNA: Introduction to Networks", col: "#38BDF8" },
                    { logo: "huawei", vendor: "HUAWEI", desc: "HCIA-AI V4.0 · Cloud · openEuler OS", col: "#F59E0B" },
                    { logo: null, vendor: "DICODING", desc: "Belajar Dasar AI (2025–2028)", col: "#10B981" },
                  ].map((c) => (
                    <div
                      key={c.vendor}
                      style={{
                        padding: "14px 16px",
                        borderRadius: 15,
                        background: "rgba(6, 8, 15, 0.88)",
                        borderLeft: `4px solid ${c.col}`,
                        borderTop: "1px solid rgba(148,163,184,0.2)",
                        borderRight: "1px solid rgba(148,163,184,0.2)",
                        borderBottom: "1px solid rgba(148,163,184,0.2)",
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                      }}
                    >
                      <div
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: 10,
                          background: "rgba(18, 23, 38, 0.9)",
                          border: `1px solid ${c.col}55`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          padding: 7,
                          flexShrink: 0,
                        }}
                      >
                        {c.logo ? (
                          <Img src={staticFile(`assets/logos/${c.logo}.svg`)} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                        ) : (
                          <span style={{ fontFamily: FONTS.display, fontSize: 20, fontWeight: 700, color: "#10B981" }}>D</span>
                        )}
                      </div>
                      <div>
                        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, color: c.col, letterSpacing: 1.6 }}>
                          {c.vendor}
                        </div>
                        <div style={{ fontSize: 15, fontWeight: 600, color: "#E2E8F0", marginTop: 3, lineHeight: 1.25 }}>
                          {c.desc}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AbsoluteFill>

          {/* DEPTH PLANE 3 (1.18): Subtle Floating Foreground Depth Bokeh Particles (True 3D Spatial Parallax!) */}
          <AbsoluteFill style={{ transformOrigin: "0 0", transform: depthTransform(1.18), pointerEvents: "none" }}>
            {DEPTH_FLECKS.map((f, idx) => (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  left: f.x,
                  top: f.y + Math.sin(sec * 1.6 + f.ph) * 28,
                  width: f.sz,
                  height: f.sz,
                  borderRadius: 99,
                  backgroundColor: f.col,
                  opacity: 0.34,
                  boxShadow: `0 0 ${f.sz * 2}px ${f.col}`,
                }}
              />
            ))}
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* Subtle Champagne-Cyan Bloom on 19.70s Drop (ZERO harsh flash or jedag-jedug!) */}
      {dropBloom > 0.01 && (
        <AbsoluteFill
          style={{
            background: "radial-gradient(circle at 50% 50%, rgba(226,185,111,0.5), rgba(34,211,238,0.22), transparent 72%)",
            opacity: dropBloom,
            pointerEvents: "none",
          }}
        />
      )}

      {/* ===================================================================== */}
      {/* SCREEN-SPACE LUXURY SAFE-ZONE HUD (HIDDEN IN OPENING & CLOSING BUMPER) */}
      {/* ===================================================================== */}
      {hudOp > 0.01 && (
        <>
          <div
            style={{
              position: "absolute",
              top: 268,
              left: 72,
              right: 72,
              opacity: hudOp,
              zIndex: 55,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "inline-flex", alignItems: "center", gap: 11 }}>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  background: "linear-gradient(135deg, #6366F1, #4338CA)",
                  border: "1.5px solid rgba(226, 185, 111, 0.55)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONTS.display,
                  fontSize: 21,
                  fontWeight: 700,
                  color: "#FFFFFF",
                }}
              >
                R<span style={{ color: "#22D3EE" }}>.</span>
              </div>
              <span style={{ fontFamily: FONTS.display, fontSize: 25, fontWeight: 700, color: "#F8FAFC" }}>
                rayhan<span style={{ color: "#22D3EE" }}>.</span>
              </span>
            </div>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "7px 16px",
                borderRadius: 999,
                background: "rgba(12, 16, 30, 0.90)",
                border: "1.5px solid rgba(226, 185, 111, 0.55)",
                fontFamily: FONTS.mono,
                fontSize: 14,
                fontWeight: 700,
                color: "#E2B96F",
                letterSpacing: 1.5,
              }}
            >
              <span style={{ width: 8, height: 8, borderRadius: 99, backgroundColor: "#10B981" }} />
              {stationLabels[stationIdx]}
            </div>
          </div>

          <div style={{ position: "absolute", bottom: 274, left: 72, right: 72, opacity: hudOp, zIndex: 55 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONTS.mono, fontSize: 13, color: "#94A3B8", marginBottom: 7, letterSpacing: 1.6 }}>
              <span>WWW.RAYHANRAMADAN.MY.ID/ID</span>
              <span style={{ color: "#E2B96F" }}>0{stationIdx} / 05</span>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: 4,
                    borderRadius: 99,
                    background:
                      i < stationIdx
                        ? "#6366F1"
                        : i === stationIdx
                          ? "linear-gradient(90deg, #E2B96F 0%, #22D3EE 100%)"
                          : "rgba(148, 163, 184, 0.2)",
                  }}
                />
              ))}
            </div>
          </div>
        </>
      )}

      {/* ===================================================================== */}
      {/* STATION 6 (30.80 - 36.50s): BESPOKE 5.70s CUSTOM LUXURY CLOSING BUMPER */}
      {/* ===================================================================== */}
      {sec >= 30.8 && (
        <LuxuryCustomClosingBumper
          localSec={sec - 30.8}
          localFrame={frame - Math.round(30.8 * FPS)}
          lockAtSec={1.75}
          totalSec={5.7}
        />
      )}
    </AbsoluteFill>
  );
};
