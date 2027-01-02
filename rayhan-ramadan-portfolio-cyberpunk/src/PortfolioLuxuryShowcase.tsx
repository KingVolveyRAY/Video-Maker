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

const EASE_LUXURY = Easing.bezier(0.22, 1, 0.36, 1);
const EASE_WHIP = Easing.bezier(0.72, 0, 0.28, 1);

// 1:1 SHARED TIMESTAMPS with sfx_cues_luxury_36s.json (ZERO drift!)
const LIVE_URL = "rayhanramadan.my.id/id";
const URL_CHAR_TIMES = Array.from({ length: LIVE_URL.length }, (_, i) => Number((17.85 + i * 0.05).toFixed(2)));
const SIGN_PULSE_TIMES = [9.65, 10.15, 10.65];

function evalPulse(sec: number, triggers: number[], dur = 0.26): number {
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

// 8 Official Tech Logos Orbiting Rayhan's Spinning Orbital Planet in Act 1!
const ORBIT_LOGOS = [
  { logo: "typescript", label: "TypeScript", col: "#3178C6", phase: 0.0, rx: 350, ry: 170, yOff: -125 },
  { logo: "react", label: "React", col: "#22D3EE", phase: 0.78, rx: 358, ry: 178, yOff: -55 },
  { logo: "nextjs", label: "Next.js", col: "#F8FAFC", phase: 1.57, rx: 348, ry: 170, yOff: 25 },
  { logo: "nodejs", label: "Node.js", col: "#10B981", phase: 2.35, rx: 355, ry: 176, yOff: 95 },
  { logo: "kotlin", label: "Kotlin", col: "#A855F7", phase: 3.14, rx: 350, ry: 170, yOff: 120 },
  { logo: "python", label: "Python", col: "#F59E0B", phase: 3.92, rx: 358, ry: 176, yOff: 45 },
  { logo: "arduino", label: "Arduino", col: "#22D3EE", phase: 4.71, rx: 348, ry: 170, yOff: -40 },
  { logo: "espressif", label: "ESP32", col: "#E2B96F", phase: 5.5, rx: 355, ry: 176, yOff: -105 },
];

// Camera pan position across the luxury 3-wing parallax gallery (ZERO jedag-jedug, smooth weighted glides!)
interface CamPos {
  bgX: number; // Parallax background pan offset
  blur: number;
}

function evalGalleryMotion(sec: number): CamPos {
  // Smooth continuous background pan as we travel: Center (Act 2) -> Left Wing (Act 3) -> Right Wing (Act 4) -> Center Grand Hall (Act 5)
  const bgX =
    sec < 8.6
      ? interpolate(sec, [4.2, 8.6], [0, -40], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : sec < 9.15
        ? interpolate(sec, [8.6, 9.15], [-40, 420], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_WHIP })
        : sec < 13.8
          ? interpolate(sec, [9.15, 13.8], [420, 470], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
          : sec < 14.35
            ? interpolate(sec, [13.8, 14.35], [470, -420], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_WHIP })
            : sec < 19.45
              ? interpolate(sec, [14.35, 19.45], [-420, -470], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
              : sec < 20.0
                ? interpolate(sec, [19.45, 20.0], [-470, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_WHIP })
                : interpolate(sec, [20.0, 30.5], [0, 60], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Brief subtle directional motion blur strictly during the 3 smooth wing whips!
  const b1 = evalPulse(sec, [8.8], 0.34) * 11;
  const b2 = evalPulse(sec, [14.0], 0.34) * 12;
  const b3 = evalPulse(sec, [19.7], 0.32) * 10;
  return { bgX, blur: Math.max(b1, b2, b3) };
}

/**
 * 36.00s LUXURY CYBERPUNK ENGINEERING EXHIBITION + CUSTOM CLOSING BUMPER (1080x1920 @ 60 FPS)
 * - ZERO "RAYHAN.DEV" (pure luxury "R. rayhan." / "SELECTED WORKS" / "BUILT BY RAYHAN" branding)
 * - ZERO offside text (100% locked inside IG Story/Reels Safe Zone x=72..1008, y=268..1646!)
 * - ZERO jedag-jedug camera bouncing (smooth weighted cinema glides & champagne-cyan ambient glow!)
 * - 21 authentic official SVG brand logos (Languages, Frameworks, DB, Hardware, Red Hat, Cisco, Huawei)
 * - Interconnected Robotics Rover + ESP32-CAM + Live MQTT Oscilloscope + API + UI diagram
 * - Bespoke 5.50s Custom Luxury Closing Bumper (30.50s - 36.00s)
 */
export const PortfolioLuxuryShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const sec = frame / FPS;
  const { bass, mid } = sampleLuxuryFft(frame);
  const { bgX, blur } = evalGalleryMotion(sec);

  // Act flags (clean smooth cross-dissolves + directional slides, ZERO jarring flash cuts!)
  const isAct1 = sec < 4.35;
  const isAct2 = sec >= 4.05 && sec < 9.05;
  const isAct3 = sec >= 8.75 && sec < 14.25;
  const isAct4 = sec >= 13.95 && sec < 19.9;
  const isAct5A = sec >= 19.65 && sec < 25.35;
  const isAct5B = sec >= 25.05 && sec < 30.8;
  const isAct6Bumper = sec >= 30.5;

  // Persistent luxury header & progress bar (strictly hidden during Orbital Opening & Custom Closing Bumper!)
  const hudOp =
    sec < 4.35 || sec > 30.55
      ? 0
      : Math.min(
          interpolate(sec, [4.35, 4.7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          interpolate(sec, [30.15, 30.55], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        );

  const actNum =
    sec < 8.8 ? 1 : sec < 14.0 ? 2 : sec < 19.7 ? 3 : sec < 25.1 ? 4 : 5;
  const actLabels = [
    "",
    "01 // PROFILE",
    "02 // IoT & ROBOTICS",
    "03 // SELECTED WORKS",
    "04 // TECH STACK",
    "05 // HONORS & CERTS",
  ];

  // Act 1 Opening Orbital Dive (0.00 -> 4.35s)
  const act1Op = interpolate(sec, [3.95, 4.35], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const act1Scale =
    sec < 3.65
      ? interpolate(sec, [0.0, 0.55], [0.95, 1.0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_LUXURY })
      : interpolate(sec, [3.65, 4.35], [1.0, 3.2], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_WHIP });

  // Act 2 Profile & Overview (4.05 -> 9.05s)
  const act2In = interpolate(sec, [4.05, 4.55], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_LUXURY });
  const act2Out = interpolate(sec, [8.65, 9.05], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_WHIP });
  const act2Op = Math.min(act2In, act2Out);

  // Act 3 IoT & Robotics Wing (8.75 -> 14.25s)
  const act3In = interpolate(sec, [8.75, 9.2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_LUXURY });
  const act3Out = interpolate(sec, [13.85, 14.25], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_WHIP });
  const act3Op = Math.min(act3In, act3Out);
  const iotSignGlow = evalPulse(sec, SIGN_PULSE_TIMES, 0.28);

  // Act 4 Software & Interactive Works (13.95 -> 19.90s)
  const act4In = interpolate(sec, [13.95, 14.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_LUXURY });
  const act4Out = interpolate(sec, [19.55, 19.9], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_WHIP });
  const act4Op = Math.min(act4In, act4Out);
  const act4DeckPhase = sec >= 16.0 ? 1 : 0;
  const act4DeckFlip = interpolate(sec, [15.9, 16.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_LUXURY });
  const urlTypedCount = sec < 17.85 ? 0 : URL_CHAR_TIMES.filter((t) => sec >= t).length;
  const urlCaretOp = sec >= 17.6 && sec < 19.35 && Math.sin(sec * 20) > -0.25 ? 1 : 0;

  // Act 5A Tech Stack Mastery Wall (19.65 -> 25.35s) — Smooth luxury bloom on 19.70s drop!
  const act5AIn = interpolate(sec, [19.65, 20.15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_LUXURY });
  const act5AOut = interpolate(sec, [24.95, 25.35], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_LUXURY });
  const act5AOp = Math.min(act5AIn, act5AOut);
  const ghFill = interpolate(sec, [21.0, 22.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_LUXURY });
  const dropBloom = evalPulse(sec, [19.7], 0.45) * 0.24;

  // Act 5B International Honors & 7 Certifications (25.05 -> 30.80s)
  const act5BIn = interpolate(sec, [25.05, 25.55], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_LUXURY });
  const act5BOut = interpolate(sec, [30.35, 30.8], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_LUXURY });
  const act5BOp = Math.min(act5BIn, act5BOut);

  return (
    <AbsoluteFill style={{ backgroundColor: "#06070B", overflow: "hidden", fontFamily: FONTS.sans }}>
      <Audio src={staticFile("portfolio-luxury-36s.mp3")} />

      <svg width={0} height={0} style={{ position: "absolute" }}>
        <defs>
          <filter id="luxury-whip-blur" x="-8%" y="-8%" width="116%" height="116%">
            <feGaussianBlur stdDeviation={`${blur.toFixed(2)} 0`} />
          </filter>
        </defs>
      </svg>

      {/* LAYER 0: CONTINUOUS 3D PARALLAX LUXURY CYBER-ARCHITECTURE BACKDROP */}
      {sec < 31.0 && (
        <AbsoluteFill style={{ filter: blur > 1.2 ? "url(#luxury-whip-blur)" : undefined }}>
          <Img
            src={staticFile("assets/luxury_cyber_bg.jpg")}
            style={{
              position: "absolute",
              left: -660,
              top: 0,
              width: 2400,
              height: 1920,
              objectFit: "cover",
              transform: `translateX(${bgX.toFixed(1)}px) scale(${(1.02 + Math.sin(sec * 0.45) * 0.012).toFixed(4)})`,
            }}
          />
          {/* Subtle luxury rotating telemetry rings in background depth (adds rich architectural depth!) */}
          <svg
            width={1060}
            height={1060}
            viewBox="0 0 1060 1060"
            style={{
              position: "absolute",
              left: 10,
              top: 430,
              opacity: 0.24 + bass * 0.08,
              transform: `translateX(${(bgX * 0.25).toFixed(1)}px) rotate(${(sec * 8).toFixed(2)}deg)`,
            }}
          >
            <circle cx={530} cy={530} r={490} fill="none" stroke="#E2B96F" strokeWidth={1.4} strokeDasharray="24 22" />
            <circle cx={530} cy={530} r={405} fill="none" stroke="#22D3EE" strokeWidth={1.6} strokeDasharray="36 24" />
            <circle cx={530} cy={530} r={320} fill="none" stroke="#6366F1" strokeWidth={1.4} strokeDasharray="14 20" />
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 1 (0.00 - 4.35s): SPINNING 3D ORBITAL DEV PLANET + 8 OFFICIAL LOGOS */}
      {/* ===================================================================== */}
      {isAct1 && (
        <AbsoluteFill
          style={{
            opacity: act1Op,
            transform: `scale(${act1Scale.toFixed(4)})`,
            zIndex: 25,
          }}
        >
          {/* Top Luxury Signature Pill (Inside IG Safe Zone y=276!) */}
          <div
            style={{
              position: "absolute",
              top: 276,
              left: 72,
              right: 72,
              display: "flex",
              justifyContent: "center",
              zIndex: 35,
            }}
          >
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

          {/* SPINNING ORBITAL PLANET ("SI BULET") + 8 OFFICIAL TECH LOGO SATELLITES! */}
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
            {/* Glowing Elliptical Orbit Guides */}
            <svg width={940} height={820} viewBox="0 0 940 820" style={{ position: "absolute", opacity: 0.48 }}>
              <ellipse cx={470} cy={410} rx={360} ry={178} fill="none" stroke="#E2B96F" strokeWidth={1.6} strokeDasharray="16 14" transform="rotate(-11 470 410)" />
              <ellipse cx={470} cy={410} rx={360} ry={178} fill="none" stroke="#22D3EE" strokeWidth={1.6} strokeDasharray="12 16" transform="rotate(13 470 410)" />
              <circle cx={470} cy={410} r={295} fill="none" stroke="rgba(99,102,241,0.5)" strokeWidth={2} strokeDasharray="34 20" transform={`rotate(${(sec * 20).toFixed(1)} 470 410)`} />
            </svg>

            {/* Back-Half Orbiting Official Logos */}
            {ORBIT_LOGOS.map((item, idx) => {
              const ang = item.phase + sec * 1.05;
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
                  <span style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, color: "#CBD5E1" }}>
                    {item.label}
                  </span>
                </div>
              );
            })}

            {/* THE SPINNING 3D ORBITAL CORE ("SI BULET") — Smooth 3D Rotation & Float! */}
            <div
              style={{
                position: "relative",
                zIndex: 15,
                transform: `translate(${(Math.sin(sec * 1.6) * 12).toFixed(1)}px, ${(Math.cos(sec * 1.9) * 10).toFixed(1)}px) rotate(${(sec * 36).toFixed(2)}deg) scale(${(1.0 + mid * 0.05).toFixed(4)})`,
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

            {/* Front-Half Orbiting Official Logos */}
            {ORBIT_LOGOS.map((item, idx) => {
              const ang = item.phase + sec * 1.05;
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
                  <span style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, color: "#F8FAFC" }}>
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Bottom Opening Identity (Strictly inside IG Safe Zone y <= 1640!) */}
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
            <div style={{ marginTop: 14, fontFamily: FONTS.mono, fontSize: 18, fontWeight: 700, color: "#94A3B8", letterSpacing: 2.2 }}>
              FULL STACK · IoT · ROBOTIKA
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 2 (4.05 - 9.05s): EXECUTIVE PROFILE & COMPLETE OVERVIEW           */}
      {/* ===================================================================== */}
      {isAct2 && (
        <AbsoluteFill
          style={{
            opacity: act2Op,
            transform: `translateX(${((1 - act2Out) * -140).toFixed(1)}px) scale(${(0.95 + act2In * 0.05).toFixed(4)})`,
            padding: "352px 72px 338px 72px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Editorial Title */}
          <div>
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

          {/* Luxury Portrait Card + Live Core Specs */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 24,
              padding: "22px 24px",
              borderRadius: 26,
              background: "linear-gradient(145deg, rgba(16, 22, 38, 0.96) 0%, rgba(9, 12, 22, 0.98) 100%)",
              border: "1.8px solid rgba(226, 185, 111, 0.55)",
              boxShadow: "0 24px 54px rgba(0, 0, 0, 0.75), inset 0 1px 0 rgba(255,255,255,0.1)",
            }}
          >
            <div
              style={{
                position: "relative",
                width: 265,
                height: 305,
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

            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ fontFamily: FONTS.display, fontSize: 32, fontWeight: 700, color: "#F8FAFC", lineHeight: 1.1 }}>
                Muhammad Rayhan Ramadhan
              </div>
              <div style={{ fontSize: 18, fontWeight: 600, color: "#22D3EE" }}>
                Mahasiswa S1 Teknik Informatika
              </div>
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
              {/* Quick Mini Core Stack Logos Row */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 2 }}>
                {["typescript", "react", "nextjs", "nodejs", "kotlin", "arduino", "espressif"].map((lg) => (
                  <div
                    key={lg}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 9,
                      background: "rgba(6, 8, 15, 0.9)",
                      border: "1px solid rgba(148,163,184,0.3)",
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

          {/* 3 Luxury Metric Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
            {[
              { at: 5.05, num: "12", label: "SELECTED WORKS", sub: "Web · IoT · Game · Mobile", col: "#22D3EE" },
              { at: 5.4, num: "28", label: "PUBLIC REPOS", sub: "@KingVolveyRAY", col: "#E2B96F" },
              { at: 5.75, num: "07", label: "CERTIFICATIONS", sub: "Red Hat · Cisco · Huawei", col: "#10B981" },
            ].map((m) => {
              const sp = spring({
                frame: Math.max(0, frame - Math.round(m.at * FPS)),
                fps: FPS,
                config: { damping: 20, stiffness: 180, mass: 0.85 },
              });
              return (
                <div
                  key={m.label}
                  style={{
                    padding: "18px 14px",
                    borderRadius: 20,
                    background: "rgba(14, 19, 34, 0.94)",
                    border: `1.6px solid ${m.col}66`,
                    textAlign: "center",
                    opacity: Math.min(1, sp * 1.4),
                    transform: `translateY(${((1 - sp) * 20).toFixed(1)}px)`,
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

          {/* Verified Leadership & Mentorship Strip */}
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
              }}
            >
              <div style={{ fontFamily: FONTS.display, fontSize: 20, fontWeight: 700, color: "#F8FAFC" }}>Head of Entrepreneurship</div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: "#94A3B8", marginTop: 3 }}>HIMTI UIN Jakarta</div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 3 (8.75 - 14.25s): HARDWARE-TO-SOFTWARE IoT & ROBOTICS EXHIBITION */}
      {/* ===================================================================== */}
      {isAct3 && (
        <AbsoluteFill
          style={{
            opacity: act3Op,
            transform: `translateX(${((1 - act3In) * 140 - (1 - act3Out) * 140).toFixed(1)}px)`,
            padding: "350px 72px 338px 72px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Illuminated Luxury Wing Banner (ZERO "RAYHAN.DEV"!) */}
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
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
                padding: "8px 16px",
                borderRadius: 12,
                background: iotSignGlow > 0.3 ? "rgba(34, 211, 238, 0.25)" : "rgba(14, 19, 34, 0.92)",
                border: `1.5px solid ${iotSignGlow > 0.3 ? "#FFFFFF" : "#22D3EE"}`,
                fontFamily: FONTS.mono,
                fontSize: 13,
                fontWeight: 700,
                color: "#22D3EE",
                boxShadow: iotSignGlow > 0.3 ? "0 0 22px rgba(34,211,238,0.55)" : undefined,
              }}
            >
              4 SYSTEMS LIVE
            </div>
          </div>

          {/* Interconnected Robotics Rover + ESP32-CAM + MQTT Oscilloscope + Web Dashboard Diagram */}
          <ConnectedHardwareEcosystem sec={sec} bass={bass} />

          {/* 4 Verified Real Hardware / IoT / Robotics Projects (2x2 Luxury Exhibition Grid!) */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <LuxuryExhibitionCard
              compact
              category="SISTEM IoT · ROBOT"
              title="WoodGuard 2.0"
              desc="Robot patroli tanaman, sensor & kontrol penyiraman."
              image="woodguard-2.webp"
              tags={["Next.js", "ESP32", "ESP32-CAM"]}
              accent="#22D3EE"
            />
            <LuxuryExhibitionCard
              compact
              category="SISTEM IoT · WASHOPS"
              title="VegiWash v2.0"
              desc="Monitoring kualitas air & siklus cuci sayur otomatis."
              image="vegiwash.webp"
              tags={["Next.js", "Neon Postgres"]}
              accent="#10B981"
            />
            <LuxuryExhibitionCard
              compact
              category="SISTEM IoT · SMART HOME"
              title="PawSense"
              desc="Dashboard pemberi pakan & air kucing berbasis MQTT."
              image="pawsense.webp"
              tags={["Next.js", "ESP32", "MQTT"]}
              accent="#818CF8"
            />
            <LuxuryExhibitionCard
              compact
              category="ROBOTIKA · LAB"
              title="RoboLab"
              desc="Sistem inventaris & peminjaman alat klub robotik Mandala."
              image="robolab.webp"
              tags={["Node.js", "Express", "SQLite"]}
              accent="#E2B96F"
            />
          </div>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 4 (13.95 - 19.90s): SOFTWARE, GAME, MOBILE & STUDIO + 1:1 URL BAR */}
      {/* ===================================================================== */}
      {isAct4 && (
        <AbsoluteFill
          style={{
            opacity: act4Op,
            transform: `translateX(${((1 - act4In) * 140 - (1 - act4Out) * 140).toFixed(1)}px)`,
            padding: "350px 72px 338px 72px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Header */}
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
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
              {act4DeckPhase === 0 ? "01 / 02" : "02 / 02"}
            </div>
          </div>

          {/* Phase 0 (13.95 - 16.00s): Juragan Nusantara 2.0 + Video Maker Studio */}
          {act4DeckPhase === 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <LuxuryExhibitionCard
                category="GAME · MULTIPLAYER ONLINE"
                title="Juragan Nusantara 2.0"
                desc="Game papan monopoli 2–6 pemain bernuansa Nusantara dengan mode online dan obrolan suara."
                image="juragan-nusantara.webp"
                tags={["JavaScript", "HTML5", "CSS3", "WebRTC"]}
                accent="#E2B96F"
              />
              <LuxuryExhibitionCard
                category="ANIMASI & VIDEO · CODE STUDIO"
                title="Video Maker Studio"
                desc="Studio produksi konten animasi & video vertikal 9:16 berbasis kode dengan analisis FFT/BPM."
                image="video-maker.webp"
                tags={["Remotion 4", "React 19", "TypeScript", "Three.js"]}
                accent="#818CF8"
              />
            </div>
          ) : (
            /* Phase 1 (16.00 - 19.90s): Undak Embun + SakuKu v3.0 + Kelola + Kost Isnina */
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
                opacity: Math.min(1, act4DeckFlip * 1.4),
                transform: `translateY(${((1 - act4DeckFlip) * 24).toFixed(1)}px)`,
              }}
            >
              <LuxuryExhibitionCard
                compact
                category="GAME · 2D RPG"
                title="Undak Embun"
                desc="Simulasi kehidupan & bertani 2D bernuansa Nusantara."
                image="undak-embun.webp"
                tags={["Next.js 16", "Phaser 4", "TS"]}
                accent="#10B981"
              />
              <LuxuryExhibitionCard
                compact
                category="ANDROID · MOBILE"
                title="SakuKu v3.0"
                desc="Keuangan pribadi, target tabungan & jadwal kerja lokal."
                image="sakuku.webp"
                tags={["Kotlin", "Compose", "Room"]}
                accent="#22D3EE"
              />
              <LuxuryExhibitionCard
                compact
                category="WEB APP · POS"
                title="Kelola UMKM"
                desc="Dasbor operasional & kasir untuk usaha multi-outlet."
                image="kelola.webp"
                tags={["React", "Vite", "SQLite"]}
                accent="#818CF8"
              />
              <LuxuryExhibitionCard
                compact
                category="WEB DASHBOARD"
                title="Kost Isnina"
                desc="Pengelolaan hunian, okupansi kamar & laporan fasilitas."
                image="kost-isnina.webp"
                tags={["React", "TS", "Express"]}
                accent="#E2B96F"
              />
            </div>
          )}

          {/* 100%-Centered Luxury Glass Live URL Bar (Types 1:1 during 17.85-18.90s vocal break — ZERO OFFSIDE!) */}
          <div
            style={{
              width: "100%",
              padding: "16px 24px",
              borderRadius: 18,
              background: "linear-gradient(135deg, rgba(14, 20, 36, 0.96) 0%, rgba(8, 11, 22, 0.98) 100%)",
              border: `2px solid ${sec >= 19.04 ? "#E2B96F" : "rgba(34, 211, 238, 0.65)"}`,
              boxShadow:
                sec >= 19.04
                  ? "0 14px 36px rgba(0,0,0,0.7), 0 0 24px rgba(226,185,111,0.3)"
                  : "0 12px 28px rgba(0,0,0,0.65)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontFamily: FONTS.mono, fontSize: 16, color: "#64748B" }}>https://</span>
              <span style={{ fontFamily: FONTS.mono, fontSize: 23, fontWeight: 700, color: "#F8FAFC", whiteSpace: "pre" }}>
                {sec < 17.55 ? "rayhanramadan.my.id/id" : LIVE_URL.slice(0, urlTypedCount)}
                {urlCaretOp > 0 && <span style={{ color: "#22D3EE" }}>|</span>}
              </span>
            </div>
            <span style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, color: "#E2B96F", letterSpacing: 1.4 }}>
              12 PROYEK LIVE
            </span>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 5A (19.65 - 25.35s): LUXURY DROP — 16 OFFICIAL TECH LOGOS WALL!   */}
      {/* ===================================================================== */}
      {isAct5A && (
        <AbsoluteFill
          style={{
            opacity: act5AOp,
            transform: `scale(${(0.96 + act5AIn * 0.04).toFixed(4)})`,
            padding: "350px 72px 338px 72px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Editorial Title */}
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: 3, color: "#E2B96F", marginBottom: 6 }}>
              // TECHNICAL MASTERY &amp; ECOSYSTEM
            </div>
            <div style={{ fontFamily: FONTS.display, fontSize: 52, fontWeight: 700, color: "#F8FAFC", lineHeight: 1.04 }}>
              Bahasa, <span style={{ color: "#22D3EE" }}>Framework</span> &amp; <span style={{ color: "#E2B96F" }}>Hardware.</span>
            </div>
          </div>

          {/* 4x4 Authentic Official Brand SVG Logo Grid (16 Verified Real Logos!) */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 11 }}>
            {[
              { logo: "typescript", label: "TypeScript", sub: "9 Repos", accent: "#38BDF8", at: 20.1 },
              { logo: "javascript", label: "JavaScript", sub: "9 Repos", accent: "#F59E0B", at: 20.18 },
              { logo: "kotlin", label: "Kotlin", sub: "Android", accent: "#A855F7", at: 20.26 },
              { logo: "python", label: "Python", sub: "AI · Linux", accent: "#E2B96F", at: 20.34 },

              { logo: "react", label: "React", sub: "UI Engine", accent: "#22D3EE", at: 20.42 },
              { logo: "nextjs", label: "Next.js", sub: "Full Stack", accent: "#F8FAFC", at: 20.5 },
              { logo: "tailwindcss", label: "Tailwind", sub: "Design UI", accent: "#38BDF8", at: 20.58 },
              { logo: "threejs", label: "Three.js", sub: "3D Motion", accent: "#A5B4FC", at: 20.66 },

              { logo: "nodejs", label: "Node.js", sub: "Runtime", accent: "#10B981", at: 20.74 },
              { logo: "nestjs", label: "NestJS", sub: "API Arch", accent: "#F43F5E", at: 20.82 },
              { logo: "postgresql", label: "PostgreSQL", sub: "Relational", accent: "#38BDF8", at: 20.9 },
              { logo: "prisma", label: "Prisma", sub: "ORM", accent: "#CBD5E1", at: 20.98 },

              { logo: "supabase", label: "Supabase", sub: "Cloud DB", accent: "#10B981", at: 21.06 },
              { logo: "cplusplus", label: "C / C++", sub: "Embedded", accent: "#6366F1", at: 21.14 },
              { logo: "arduino", label: "Arduino", sub: "Robotics", accent: "#22D3EE", at: 21.22 },
              { logo: "espressif", label: "ESP32", sub: "IoT · MQTT", accent: "#E2B96F", at: 21.3 },
            ].map((item) => {
              const sp = spring({
                frame: Math.max(0, frame - Math.round(item.at * FPS)),
                fps: FPS,
                config: { damping: 20, stiffness: 200, mass: 0.8 },
              });
              return (
                <LuxuryTechLogoTile
                  key={item.logo}
                  logo={item.logo}
                  label={item.label}
                  sub={item.sub}
                  accent={item.accent}
                  enter={sp}
                />
              );
            })}
          </div>

          {/* Live GitHub Telemetry + Docker/Git Strip */}
          <div
            style={{
              padding: "20px 24px",
              borderRadius: 22,
              background: "linear-gradient(145deg, rgba(14, 19, 34, 0.96) 0%, rgba(8, 10, 18, 0.98) 100%)",
              border: "1.6px solid rgba(34, 211, 238, 0.5)",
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
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Img src={staticFile("assets/logos/docker.svg")} style={{ width: 32, height: 32, objectFit: "contain" }} />
              </div>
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
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 5B (25.05 - 30.80s): INTERNATIONAL HONORS & 7 OFFICIAL CERTS      */}
      {/* ===================================================================== */}
      {isAct5B && (
        <AbsoluteFill
          style={{
            opacity: act5BOp,
            transform: `translateY(${((1 - act5BIn) * 24).toFixed(1)}px)`,
            padding: "352px 72px 344px 72px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 30,
          }}
        >
          <div>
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

          {/* 3 Verified International / National Robotics Medals */}
          <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
            {[
              { at: 25.4, year: "2024", badge: "SILVER MEDAL", title: "AI Robot Challenge Korea (ARCK)", accent: "#22D3EE" },
              { at: 25.8, year: "2024", badge: "BRONZE MEDAL", title: "International Youth Metaverse Robot Challenge (IYMRC)", accent: "#E2B96F" },
              { at: 26.2, year: "2023", badge: "HARAPAN 1", title: "Kontes Robot Nusantara (KRON)", accent: "#818CF8" },
            ].map((m) => {
              const sp = spring({
                frame: Math.max(0, frame - Math.round(m.at * FPS)),
                fps: FPS,
                config: { damping: 20, stiffness: 185, mass: 0.85 },
              });
              return (
                <div
                  key={m.title}
                  style={{
                    padding: "18px 22px",
                    borderRadius: 20,
                    background: "linear-gradient(145deg, rgba(16, 22, 38, 0.96) 0%, rgba(9, 12, 22, 0.98) 100%)",
                    border: `1.8px solid ${m.accent}77`,
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                    opacity: Math.min(1, sp * 1.4),
                    transform: `translateX(${((1 - sp) * 32).toFixed(1)}px)`,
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

          {/* 7 Official Industry Certifications with Authentic Vendor SVG Logos! */}
          <div
            style={{
              padding: "22px 24px",
              borderRadius: 24,
              background: "linear-gradient(145deg, rgba(14, 19, 34, 0.96) 0%, rgba(8, 10, 18, 0.98) 100%)",
              border: "1.8px solid rgba(226, 185, 111, 0.55)",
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
        </AbsoluteFill>
      )}

      {/* Subtle Golden-Cyan Luxury Ambient Light Bloom at 19.70s Drop (ZERO harsh flash!) */}
      {dropBloom > 0.01 && (
        <AbsoluteFill
          style={{
            background: "radial-gradient(circle at 50% 50%, rgba(226,185,111,0.55), rgba(34,211,238,0.25), transparent 72%)",
            opacity: dropBloom,
            pointerEvents: "none",
          }}
        />
      )}

      {/* ===================================================================== */}
      {/* PERSISTENT LUXURY SAFE-ZONE HEADER & PROGRESS RAIL (Acts 2 - 5 ONLY)  */}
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
              {actLabels[actNum]}
            </div>
          </div>

          {/* Subtle Bottom Luxury Progress Bar (Strictly inside IG Safe Zone y <= 1646!) */}
          <div style={{ position: "absolute", bottom: 274, left: 72, right: 72, opacity: hudOp, zIndex: 55 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONTS.mono, fontSize: 13, color: "#94A3B8", marginBottom: 7, letterSpacing: 1.6 }}>
              <span>WWW.RAYHANRAMADAN.MY.ID/ID</span>
              <span style={{ color: "#E2B96F" }}>0{actNum} / 05</span>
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
                      i < actNum
                        ? "#6366F1"
                        : i === actNum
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
      {/* ACT 6 (30.50 - 36.00s): BESPOKE CUSTOM LUXURY CLOSING BUMPER (5.50s)  */}
      {/* ===================================================================== */}
      {isAct6Bumper && (
        <LuxuryCustomClosingBumper
          localSec={sec - 30.5}
          localFrame={frame - Math.round(30.5 * FPS)}
        />
      )}
    </AbsoluteFill>
  );
};
