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
  CyberCodeSignpost,
  CyberMicrochipProp,
  CyberRadarStarburst,
  HangingCyberMarquee,
  LiveEsp32TelemetryWidget,
  TiltedDevShowcasePoster,
  WorldProjectCard,
} from "./components/CyberDevProps";
import { FONTS } from "./fonts";
import { sampleFft } from "./data/fftData";
import { FPS } from "./Root";

const EASE_SNAP = Easing.bezier(0.22, 1, 0.36, 1);
const EASE_WHIP = Easing.bezier(0.76, 0, 0.24, 1);

// 1:1 SHARED TIMESTAMPS with sfx_cues_user_song_23s.json (ZERO drift!)
const LIVE_URL = "rayhanramadan.my.id/id";
const URL_CHAR_TIMES = Array.from({ length: LIVE_URL.length }, (_, i) => Number((11.95 + i * 0.05).toFixed(2)));
const SIGN_FLASH_TIMES_S1 = [9.75, 10.18, 10.6];
const SIGN_FLASH_TIMES_S2 = [20.25, 20.78];

interface CamState {
  x: number; // Virtual world coordinate (world is 2400 x 1920, center = 1200, 960)
  y: number;
  scale: number;
  rot: number;
}

/**
 * 23.40s KONTEN-JAHIM-CALIBRE 3D PARALLAX CYBERPUNK DEV UNIVERSE (1080x1920 @ 60 FPS)
 * - Opening (0.00 - 4.25s): Spinning 3D Orbital Core ("si bulet") rotating & moving like Rayhan's living Dev Planet,
 *   orbited by 6 satellite app-nodes -> dives straight THROUGH the core into his 3D Parallax Dev World!
 * - Beat 1 (4.25 - 6.95s): Wide Establishing View of the 2400x1920 3D Cyberpunk Dev World
 * - Beat 2 (6.95 - 9.35s): Whip Right -> Game & Code Studio Wing (Juragan Nusantara 2.0 + Video Maker Studio + Starburst !!!)
 * - Beat 3 (9.35 - 11.55s): Whip Left -> IoT & Robotics Wing (Flashing Neon Sign + WoodGuard 2.0 + VegiWash + ESP32 Telemetry)
 * - Beat 4 (11.55 - 13.90s): Whip Tight onto Holographic Code Signpost -> 1:1 Mechanical URL Typing "rayhanramadan.my.id/id"
 * - Beat 5 (13.90 - 17.55s): Whip Center Hero -> Rayhan Studio Cutout + Real Stats (12 Proyek · 28 Repo · 7 Certs · UIN Jakarta)
 * - Beat 6 (17.55 - 19.70s): Vocal Break "01 - 02 - 03" Hype Spotlights (Undak Embun/SakuKu -> 4 Bento Apps -> ARCK/IYMRC Medals + 7 Certs)
 * - Beat 7 (19.70 - 23.40s): EXACT -20.99 dB MASSIVE BASS DROP! Stage 2 Overdrive Grand All-Universe Finale + Live Portal Stamp!
 */
const CAM_KEYS: Array<{ t: number; cam: CamState }> = [
  { t: 0.0,   cam: { x: 1200, y: 960,  scale: 0.92, rot: 0.0 } },
  { t: 4.10,  cam: { x: 1200, y: 960,  scale: 1.75, rot: 0.0 } },
  // Beat 1: Emerge into Wide Establishing 3D Dev World!
  { t: 4.42,  cam: { x: 1200, y: 960,  scale: 0.80, rot: 0.0 } },
  { t: 6.88,  cam: { x: 1200, y: 950,  scale: 0.84, rot: 0.4 } },
  // Beat 2 (7.00s bass swell): Whip Right -> Game & Code Studio Wing + Starburst + 3x !!! + Poster (ZERO overlap!)
  { t: 7.18,  cam: { x: 1755, y: 965,  scale: 1.15, rot: 1.8 } },
  { t: 9.28,  cam: { x: 1770, y: 985,  scale: 1.20, rot: 2.2 } },
  // Beat 3: Whip Left -> IoT & Robotics Wing + 3x Flashing Hanging Neon Sign + ESP32 Oscilloscope (ZERO overlap!)
  { t: 9.58,  cam: { x: 645,  y: 865,  scale: 1.12, rot: -1.6 } },
  { t: 11.48, cam: { x: 660,  y: 890,  scale: 1.17, rot: -1.2 } },
  // Beat 4A: Whip Tight onto Holographic Code Signpost -> 100% centered inside IG Safe Zone BEFORE 11.95s typing!
  { t: 11.82, cam: { x: 780,  y: 1355, scale: 1.24, rot: -2.0 } },
  { t: 13.18, cam: { x: 795,  y: 1360, scale: 1.28, rot: -1.2 } },
  // Beat 4B: Brief frame showing BOTH arrows of signpost clearly inside Safe Zone
  { t: 13.45, cam: { x: 775,  y: 1315, scale: 1.16, rot: -0.4 } },
  { t: 13.86, cam: { x: 780,  y: 1310, scale: 1.18, rot: -0.2 } },
  // Beat 5: Whip Center Hero -> Rayhan Studio Cutout + Real Stats & Roles (100% unobstructed!)
  { t: 14.16, cam: { x: 1200, y: 965,  scale: 1.00, rot: 0.3 } },
  { t: 17.42, cam: { x: 1200, y: 955,  scale: 1.04, rot: -0.3 } },
  // Beat 6 (17.55 - 19.70s): Vocal Break "01 - 02 - 03" Hype Spotlights!
  { t: 17.65, cam: { x: 1200, y: 960,  scale: 1.00, rot: -0.8 } },
  { t: 18.22, cam: { x: 1200, y: 960,  scale: 1.04, rot: -0.4 } },
  { t: 18.36, cam: { x: 1200, y: 960,  scale: 1.00, rot: 0.8 } },
  { t: 18.88, cam: { x: 1200, y: 960,  scale: 1.04, rot: 0.4 } },
  { t: 19.02, cam: { x: 1200, y: 960,  scale: 1.00, rot: -0.9 } },
  { t: 19.62, cam: { x: 1200, y: 960,  scale: 1.08, rot: -1.3 } },
  // Beat 7 (19.70s MASSIVE BASS DROP!): Stage 2 All-Universe Overdrive Wide Finale!
  { t: 19.86, cam: { x: 1200, y: 955,  scale: 0.86, rot: 0.0 } },
  { t: 23.40, cam: { x: 1200, y: 945,  scale: 0.91, rot: 0.0 } },
];

function evalCam(sec: number): CamState {
  if (sec <= CAM_KEYS[0].t) return CAM_KEYS[0].cam;
  for (let i = 0; i < CAM_KEYS.length - 1; i++) {
    const a = CAM_KEYS[i];
    const b = CAM_KEYS[i + 1];
    if (sec >= a.t && sec <= b.t) {
      const span = Math.max(0.001, b.t - a.t);
      const raw = (sec - a.t) / span;
      const t = span <= 0.34 ? EASE_WHIP(raw) : EASE_SNAP(raw);
      return {
        x: a.cam.x + (b.cam.x - a.cam.x) * t,
        y: a.cam.y + (b.cam.y - a.cam.y) * t,
        scale: a.cam.scale + (b.cam.scale - a.cam.scale) * t,
        rot: a.cam.rot + (b.cam.rot - a.cam.rot) * t,
      };
    }
  }
  return CAM_KEYS[CAM_KEYS.length - 1].cam;
}

function evalPulse(sec: number, triggers: number[], dur = 0.22): number {
  let peak = 0;
  for (const t0 of triggers) {
    if (sec >= t0 && sec <= t0 + dur) {
      const p = (sec - t0) / dur;
      const val = p < 0.24 ? p / 0.24 : 1 - (p - 0.24) / 0.76;
      if (val > peak) peak = val;
    }
  }
  return peak;
}

function evalBangPop(sec: number, startSec: number, triggerSec: number): number {
  if (sec < startSec) return 0.9;
  if (sec < triggerSec) return 0;
  return interpolate(sec, [triggerSec, triggerSec + 0.08, triggerSec + 0.18], [0.05, 1.24, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_SNAP,
  });
}

// Orbiting satellite dev-nodes revolving around "si bulet" strictly inside IG Safe Zone!
const ORBIT_NODES = [
  { label: "IoT · ESP32", img: "woodguard-2.webp", col: "#22D3EE", phase: 0.0, rx: 328, ry: 170, yOff: -115 },
  { label: "GAME · WebRTC", img: "juragan-nusantara.webp", col: "#F59E0B", phase: 1.05, rx: 335, ry: 180, yOff: -35 },
  { label: "VIDEO · Remotion", img: "video-maker.webp", col: "#818CF8", phase: 2.1, rx: 325, ry: 170, yOff: 55 },
  { label: "MOBILE · Kotlin", img: "sakuku.webp", col: "#10B981", phase: 3.15, rx: 332, ry: 175, yOff: 115 },
  { label: "RPG · Phaser 4", img: "undak-embun.webp", col: "#38BDF8", phase: 4.2, rx: 328, ry: 170, yOff: 28 },
  { label: "ROBOTIKA · ARCK", img: "robolab.webp", col: "#F43F5E", phase: 5.25, rx: 335, ry: 180, yOff: -65 },
];

export const PortfolioDevUniverse: React.FC = () => {
  const frame = useCurrentFrame();
  const sec = frame / FPS;
  const { bass, mid } = sampleFft(frame);

  const cam = evalCam(sec);
  const prevCam = evalCam(Math.max(0, sec - 1 / FPS));
  const vx = Math.abs(cam.x - prevCam.x) * FPS;
  const vy = Math.abs(cam.y - prevCam.y) * FPS;
  const vs = Math.abs(cam.scale - prevCam.scale) * FPS;

  const isWorldActive = sec >= 3.92;
  const isCountdown = sec >= 17.55 && sec < 19.7;
  const countdownIdx = sec < 18.28 ? 1 : sec < 18.93 ? 2 : 3;
  const isStage2Drop = sec >= 19.7;

  // Directional SVG whip-pan blur ONLY during fast camera whips (consumer-hardware fast!)
  const blurX = isWorldActive && !isCountdown ? Math.min(20, vx * 0.006 + vs * 1.8) : 0;
  const blurY = isWorldActive && !isCountdown ? Math.min(8, vy * 0.0035 + vs * 1.2) : 0;
  const useWhipBlur = blurX > 2.2 || blurY > 2.2;

  // Seamless handoff from Spinning Orbital Planet Opening -> 3D Parallax World
  const worldOp = interpolate(sec, [3.95, 4.22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const introOp = interpolate(sec, [3.95, 4.24], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const introDiveScale =
    sec < 3.72
      ? interpolate(sec, [0.0, 0.5], [0.94, 1.0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_SNAP,
        })
      : interpolate(sec, [3.72, 4.24], [1.0, 3.65], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_WHIP,
        });

  // Top persistent minimal HUD bar (strictly hidden during Orbital Opening!)
  const hudOp = interpolate(sec, [4.32, 4.62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat-synced pulses & drop chromatic hit
  const signFlash = Math.max(
    evalPulse(sec, isStage2Drop ? SIGN_FLASH_TIMES_S2 : SIGN_FLASH_TIMES_S1, 0.24),
    bass * 0.16,
  );
  const signSway = Math.sin(sec * 2.9) * 1.4;
  const starburstSpin = sec * 28;
  const bangPops: [number, number, number] = [
    evalBangPop(sec, 6.95, 7.3),
    evalBangPop(sec, 6.95, 7.48),
    evalBangPop(sec, 6.95, 7.66),
  ];

  // Exact 1:1 URL Typing on Holographic Code Signpost (Beat 4)
  const isTypingWindow = sec >= 11.45 && sec < 13.15;
  const urlCharsVisible = isTypingWindow
    ? URL_CHAR_TIMES.filter((t) => sec >= t).length
    : LIVE_URL.length;
  const showCaret = sec >= 11.75 && sec < 13.35;
  const caretOp = Math.sin(sec * 22) > -0.25 ? 1 : 0.15;

  // Center Hero Dossier Badges Pop (Beat 5: 14.15 - 17.50s)
  const heroDossierOp =
    sec < 14.1 || sec > 17.55
      ? 0
      : Math.min(
          interpolate(sec, [14.1, 14.42], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          interpolate(sec, [17.32, 17.55], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        );

  // Stage 2 Drop Kick Punch & Chromatic Hit (19.70s+)
  const dropKickScale = isStage2Drop ? 1 + Math.max(0, bass - 0.35) * 0.065 : 1;
  const chromaSplit = Math.max(
    evalPulse(sec, [4.22], 0.2) * 6,
    evalPulse(sec, [19.7], 0.32) * 11,
  );
  const swapFlash = Math.max(
    evalPulse(sec, [4.18], 0.18) * 0.44,
    evalPulse(sec, [17.65, 18.3, 18.95], 0.14) * 0.32,
    evalPulse(sec, [19.7], 0.2) * 0.56,
  );

  // Smoothly tuck foreground 1.14 props away during Beat 5 Center Dossier (so Rayhan + 12/28/07 stats are 100% unobstructed!)
  const fgPropOp =
    isCountdown || isStage2Drop
      ? 0
      : interpolate(sec, [13.9, 14.16], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  // Grand Climax Stamp at Stage 2 Drop (19.82s - 23.40s)
  const stampIn = spring({
    frame: Math.max(0, frame - Math.round(19.82 * FPS)),
    fps: FPS,
    config: { damping: 15, stiffness: 210, mass: 0.8 },
  });

  // Transform virtual 2400x1920 world onto 1080x1920 viewport around camera focus (cam.x, cam.y)
  const layerTransform = (depth: number) => {
    const dx = (1200 - cam.x) * depth;
    const dy = (960 - cam.y) * depth;
    const sc = (1 + (cam.scale - 1) * (0.72 + depth * 0.28)) * dropKickScale;
    // Viewport center = (540, 960), world center = (1200, 960)
    return `translate(540px, 960px) rotate(${cam.rot.toFixed(2)}deg) scale(${sc.toFixed(4)}) translate(${(dx - 1200).toFixed(1)}px, ${(dy - 960).toFixed(1)}px)`;
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#08090D", overflow: "hidden", fontFamily: FONTS.sans }}>
      <Audio src={staticFile("portfolio-user-song-mix.mp3")} />

      <svg width={0} height={0} style={{ position: "absolute" }}>
        <defs>
          <filter id="cyber-whip-blur" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation={`${blurX.toFixed(2)} ${blurY.toFixed(2)}`} />
          </filter>
        </defs>
      </svg>

      {/* ===================================================================== */}
      {/* OPENING (0.00 - 4.24s): SPINNING 3D ORBITAL DEV UNIVERSE ("SI BULET") */}
      {/* ===================================================================== */}
      {introOp > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: introOp,
            transform: `scale(${introDiveScale.toFixed(4)})`,
            zIndex: 20,
          }}
        >
          {/* Deep Starfield / Cyber Obsidian Backdrop */}
          <Img
            src={staticFile("assets/dev_cyber_bg.jpg")}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "brightness(0.75)",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "radial-gradient(circle at 50% 48%, rgba(99, 102, 241, 0.28) 0%, rgba(34, 211, 238, 0.12) 34%, rgba(8, 9, 13, 0.88) 78%)",
            }}
          />

          {/* Top Identity Tag (Strictly inside IG Safe Zone y=276!) */}
          <div
            style={{
              position: "absolute",
              top: 276,
              left: 0,
              right: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
              zIndex: 30,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                padding: "10px 24px",
                borderRadius: 999,
                background: "rgba(15, 20, 36, 0.90)",
                border: "2px solid rgba(34, 211, 238, 0.72)",
                boxShadow: "0 12px 30px rgba(0, 0, 0, 0.65)",
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 9,
                  background: "linear-gradient(135deg, #6366F1, #4338CA)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONTS.display,
                  fontSize: 20,
                  fontWeight: 700,
                  color: "#FFFFFF",
                }}
              >
                R<span style={{ color: "#22D3EE" }}>.</span>
              </div>
              <span style={{ fontFamily: FONTS.mono, fontSize: 19, fontWeight: 700, color: "#22D3EE", letterSpacing: 2.6 }}>
                DEV UNIVERSE // INITIALIZING
              </span>
            </div>
          </div>

          {/* CENTER LIVING SPINNING ORBITAL PLANET + 6 ORBITING DEV SATELLITES! */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 440,
              height: 820,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Glowing Elliptical Orbit Paths */}
            <svg width={980} height={820} viewBox="0 0 980 820" style={{ position: "absolute", opacity: 0.55 }}>
              <ellipse
                cx={490}
                cy={410}
                rx={415}
                ry={185}
                fill="none"
                stroke="#6366F1"
                strokeWidth={2}
                strokeDasharray="16 14"
                transform="rotate(-12 490 410)"
              />
              <ellipse
                cx={490}
                cy={410}
                rx={415}
                ry={185}
                fill="none"
                stroke="#22D3EE"
                strokeWidth={2}
                strokeDasharray="12 18"
                transform="rotate(14 490 410)"
              />
              <circle
                cx={490}
                cy={410}
                r={310}
                fill="none"
                stroke="rgba(34,211,238,0.4)"
                strokeWidth={2.5}
                strokeDasharray="34 22"
                transform={`rotate(${(sec * 24).toFixed(1)} 490 410)`}
              />
            </svg>

            {/* Back-Half Orbiting Satellites (sin(angle) < 0 -> behind planet!) */}
            {ORBIT_NODES.map((n, i) => {
              const ang = n.phase + sec * 1.15;
              const z = Math.sin(ang);
              if (z >= 0) return null;
              const ox = Math.cos(ang) * n.rx;
              const oy = z * n.ry + n.yOff;
              const sc = 0.72 + (z + 1) * 0.14;
              return (
                <div
                  key={`back-${i}`}
                  style={{
                    position: "absolute",
                    transform: `translate(${ox.toFixed(1)}px, ${oy.toFixed(1)}px) scale(${sc.toFixed(3)})`,
                    opacity: 0.62,
                    zIndex: 8,
                    padding: "8px 12px",
                    borderRadius: 14,
                    background: "rgba(12, 16, 28, 0.92)",
                    border: `2px solid ${n.col}88`,
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <Img
                    src={staticFile(`assets/${n.img}`)}
                    style={{ width: 52, height: 34, borderRadius: 6, objectFit: "cover" }}
                  />
                  <span style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, color: n.col }}>
                    {n.label}
                  </span>
                </div>
              );
            })}

            {/* THE SPINNING ORBITAL CORE ("SI BULET") — Continuously Rotating & Orbiting in 3D! */}
            <div
              style={{
                position: "relative",
                zIndex: 15,
                transform: `translate(${(Math.sin(sec * 1.8) * 14).toFixed(1)}px, ${(Math.cos(sec * 2.1) * 12).toFixed(1)}px) rotate(${(sec * 42).toFixed(2)}deg) scale(${(1.0 + mid * 0.08 + Math.sin(sec * 2.6) * 0.03).toFixed(4)})`,
              }}
            >
              <Img
                src={staticFile("assets/orbital-core-holo.png")}
                style={{
                  width: 590,
                  height: 460,
                  objectFit: "contain",
                  filter: "brightness(1.16) contrast(1.08) drop-shadow(0 0 42px rgba(99, 102, 241, 0.65))",
                }}
              />
            </div>

            {/* Front-Half Orbiting Satellites (sin(angle) >= 0 -> sweeping IN FRONT of planet!) */}
            {ORBIT_NODES.map((n, i) => {
              const ang = n.phase + sec * 1.15;
              const z = Math.sin(ang);
              if (z < 0) return null;
              const ox = Math.cos(ang) * n.rx;
              const oy = z * n.ry + n.yOff;
              const sc = 0.86 + z * 0.22;
              return (
                <div
                  key={`front-${i}`}
                  style={{
                    position: "absolute",
                    transform: `translate(${ox.toFixed(1)}px, ${oy.toFixed(1)}px) scale(${sc.toFixed(3)})`,
                    opacity: 0.96,
                    zIndex: 25,
                    padding: "9px 14px",
                    borderRadius: 15,
                    background: "rgba(12, 18, 34, 0.96)",
                    border: `2.5px solid ${n.col}`,
                    boxShadow: `0 14px 32px rgba(0, 0, 0, 0.78), 0 0 18px ${n.col}44`,
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <Img
                    src={staticFile(`assets/${n.img}`)}
                    style={{ width: 58, height: 38, borderRadius: 7, objectFit: "cover" }}
                  />
                  <span style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, color: "#F8FAFC" }}>
                    {n.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Bottom Opening Name & Tagline (Strictly inside IG Safe Zone y <= 1640!) */}
          <div
            style={{
              position: "absolute",
              left: 64,
              right: 64,
              bottom: 282,
              textAlign: "center",
              zIndex: 30,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 72,
                fontWeight: 700,
                color: "#F8FAFC",
                letterSpacing: -1.4,
                lineHeight: 0.98,
              }}
            >
              Muhammad
            </div>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 74,
                fontWeight: 700,
                letterSpacing: -1.4,
                lineHeight: 1.02,
                background: "linear-gradient(90deg, #818CF8 0%, #6366F1 42%, #22D3EE 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Rayhan Ramadhan
            </div>
            <div style={{ marginTop: 14, fontFamily: FONTS.mono, fontSize: 19, color: "#BAE6FD", letterSpacing: 1.8 }}>
              DARI SENSOR KE ANTARMUKA · 12 PROYEK LIVE
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* MAIN 3D MULTI-DEPTH PARALLAX CYBERPUNK DEV WORLD (3.95 - 23.40s)      */}
      {/* ===================================================================== */}
      {worldOp > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: worldOp,
            filter: useWhipBlur ? "url(#cyber-whip-blur)" : undefined,
          }}
        >
          {/* DEPTH PLANE 0 (0.74): 2400x1920 Cyberpunk Server-City + Rotating Holographic Radar */}
          <AbsoluteFill style={{ transformOrigin: "0 0", transform: layerTransform(0.74) }}>
            <Img
              src={staticFile("assets/dev_cyber_bg.jpg")}
              style={{ position: "absolute", left: 0, top: 0, width: 2400, height: 1920, objectFit: "cover" }}
            />
            <svg
              width={1180}
              height={1180}
              viewBox="0 0 1180 1180"
              style={{
                position: "absolute",
                left: 610,
                top: 250,
                opacity: 0.34 + bass * 0.22,
                transform: `rotate(${(sec * 16).toFixed(2)}deg)`,
              }}
            >
              <circle cx={590} cy={590} r={520} fill="none" stroke="#22D3EE" strokeWidth={3} strokeDasharray="36 22" />
              <circle cx={590} cy={590} r={430} fill="none" stroke="#6366F1" strokeWidth={2.5} strokeDasharray="18 26" />
              <circle cx={590} cy={590} r={340} fill="none" stroke="#10B981" strokeWidth={2} strokeDasharray="10 20" />
            </svg>
          </AbsoluteFill>

          {/* DEPTH PLANE 1 (0.90): Mid-Back Props (Hanging Neon Sign, Starburst + !!!, ESP32 Telemetry, Stage 2 Orbital Core!) */}
          {!isCountdown && (
            <AbsoluteFill style={{ transformOrigin: "0 0", transform: layerTransform(0.9) }}>
              {/* Left Sky: Hanging Cyberpunk Neon Marquee Sign (flashes 3x — zero overlap!) */}
              <div style={{ position: "absolute", left: 325, top: 375 }}>
                <HangingCyberMarquee
                  topLine={isStage2Drop ? "SYSTEM ONLINE" : "WELCOME TO"}
                  mainLine={isStage2Drop ? "12 PROJECTS" : "RAYHAN.DEV"}
                  flashIntensity={signFlash}
                  swayDeg={signSway}
                />
              </div>

              {/* Left Mid: Live ESP32 Sensor Telemetry Oscilloscope Prop (cleanly separated!) */}
              <div style={{ position: "absolute", left: 265, top: 635 + Math.sin(sec * 3.1) * 6 }}>
                <LiveEsp32TelemetryWidget sec={sec} bass={bass} />
              </div>

              {/* Right Sky: Spinning Cyber Radar Starburst + 3x Sequential !!! */}
              <div style={{ position: "absolute", left: 1515, top: 315 }}>
                <CyberRadarStarburst spinDeg={starburstSpin} bangPops={bangPops} />
              </div>

              {/* Stage 2 Overdrive (19.70s+): Spinning Orbital Core Blazing Behind Rayhan! */}
              {isStage2Drop && (
                <div
                  style={{
                    position: "absolute",
                    left: 880,
                    top: 390,
                    transform: `rotate(${(sec * 52).toFixed(2)}deg) scale(${(1.0 + bass * 0.12).toFixed(3)})`,
                    opacity: 0.92,
                  }}
                >
                  <Img
                    src={staticFile("assets/orbital-core-holo.png")}
                    style={{
                      width: 640,
                      height: 500,
                      objectFit: "contain",
                      filter:
                        chromaSplit > 1
                          ? `drop-shadow(${chromaSplit.toFixed(1)}px 0 0 rgba(34,211,238,0.8)) drop-shadow(-${chromaSplit.toFixed(1)}px 0 0 rgba(99,102,241,0.8))`
                          : "drop-shadow(0 0 42px rgba(34, 211, 238, 0.55))",
                    }}
                  />
                </div>
              )}
            </AbsoluteFill>
          )}

          {/* DEPTH PLANE 2 (1.00): HERO CENTERPIECE + LEFT/RIGHT PROJECT WINGS + STAGE 2 OVERDRIVE */}
          <AbsoluteFill style={{ transformOrigin: "0 0", transform: layerTransform(1.0) }}>
            {!isCountdown && (
              <>
                {/* LEFT WING (IoT & ROBOTICS): WoodGuard 2.0 + VegiWash v2.0 (Clean non-overlapping spacing!) */}
                <div style={{ position: "absolute", left: 310, top: 905 + Math.sin(sec * 3.0) * 6 }}>
                  <WorldProjectCard
                    badge="SISTEM IoT // ROBOT PATROLI"
                    title="WoodGuard 2.0"
                    stack="Next.js · TypeScript · ESP32 · ESP32-CAM"
                    image="woodguard-2.webp"
                    accent="#22D3EE"
                    rotDeg={-2.5}
                    width={435}
                  />
                </div>
                <div style={{ position: "absolute", left: 665, top: 615 + Math.sin(sec * 3.2 + 1) * 6 }}>
                  <WorldProjectCard
                    badge="SISTEM IoT // WASHOPS"
                    title="VegiWash v2.0"
                    stack="Next.js · React · Neon PostgreSQL"
                    image="vegiwash.webp"
                    accent="#10B981"
                    rotDeg={2.2}
                    width={375}
                  />
                </div>

                {/* RIGHT WING (GAME & CODE STUDIO): Juragan Nusantara 2.0 + Video Maker Studio (Zero overlap with Poster!) */}
                <div style={{ position: "absolute", left: 1545, top: 470 + Math.sin(sec * 3.1 + 0.6) * 6 }}>
                  <WorldProjectCard
                    badge="GAME // MULTIPLAYER ONLINE"
                    title="Juragan Nusantara 2.0"
                    stack="JavaScript · HTML5 · CSS3 · WebRTC"
                    image="juragan-nusantara.webp"
                    accent="#F59E0B"
                    rotDeg={2.6}
                    width={440}
                  />
                </div>
                <div style={{ position: "absolute", left: 1475, top: 845 + Math.sin(sec * 3.0 + 1.4) * 6 }}>
                  <WorldProjectCard
                    badge="ANIMASI & VIDEO // CODE STUDIO"
                    title="Video Maker Studio"
                    stack="Remotion 4 · React 19 · Three.js"
                    image="video-maker.webp"
                    accent="#818CF8"
                    rotDeg={-2.0}
                    width={435}
                  />
                </div>

                {/* CENTER HERO: Real Studio-Retouched Rayhan Portrait with Cyberpunk Rim-Light */}
                <Img
                  src={staticFile("assets/rayhan_cyber.png")}
                  style={{
                    position: "absolute",
                    left: 855,
                    top: 660 + Math.sin(sec * 2.8) * 6,
                    width: 690,
                    height: 760,
                    objectFit: "contain",
                    objectPosition: "50% 100%",
                    filter:
                      chromaSplit > 1
                        ? `drop-shadow(${chromaSplit.toFixed(1)}px 0 0 rgba(34,211,238,0.8)) drop-shadow(-${chromaSplit.toFixed(1)}px 0 0 rgba(99,102,241,0.8))`
                        : "drop-shadow(0 26px 46px rgba(0, 0, 0, 0.85))",
                  }}
                />

                {/* BEAT 5 ORBITING PROFILE DOSSIER HUD CARDS AROUND RAYHAN (14.10 - 17.55s) */}
                {heroDossierOp > 0.01 && (
                  <>
                    <div
                      style={{
                        position: "absolute",
                        left: 790,
                        top: 475,
                        width: 820,
                        opacity: heroDossierOp,
                        padding: "16px 26px",
                        borderRadius: 20,
                        background: "rgba(10, 14, 28, 0.94)",
                        border: "2.5px solid #22D3EE",
                        boxShadow: "0 18px 40px rgba(0, 0, 0, 0.78)",
                        textAlign: "center",
                      }}
                    >
                      <div style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, color: "#22D3EE", letterSpacing: 2.2 }}>
                        MAHASISWA S1 TEKNIK INFORMATIKA · UIN SYARIF HIDAYATULLAH JAKARTA
                      </div>
                      <div style={{ fontFamily: FONTS.display, fontSize: 38, fontWeight: 700, color: "#F8FAFC", marginTop: 4 }}>
                        Muhammad Rayhan Ramadhan
                      </div>
                    </div>

                    <div
                      style={{
                        position: "absolute",
                        left: 800,
                        top: 1320,
                        width: 800,
                        opacity: heroDossierOp,
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr 1fr",
                        gap: 14,
                      }}
                    >
                      {[
                        { at: 14.6, n: "12", l: "PROYEK LIVE", c: "#22D3EE" },
                        { at: 14.88, n: "28", l: "GITHUB REPOS", c: "#818CF8" },
                        { at: 15.16, n: "07", l: "SERTIFIKASI", c: "#10B981" },
                      ].map((m) => {
                        const sp = spring({
                          frame: Math.max(0, frame - Math.round(m.at * FPS)),
                          fps: FPS,
                          config: { damping: 15, stiffness: 230, mass: 0.7 },
                        });
                        return (
                          <div
                            key={m.l}
                            style={{
                              padding: "14px 10px",
                              borderRadius: 18,
                              background: "rgba(12, 17, 32, 0.95)",
                              border: `2.5px solid ${m.c}`,
                              textAlign: "center",
                              opacity: Math.min(1, sp * 1.4),
                              transform: `scale(${(0.86 + sp * 0.14).toFixed(3)})`,
                            }}
                          >
                            <div style={{ fontFamily: FONTS.display, fontSize: 48, fontWeight: 700, color: m.c, lineHeight: 1 }}>
                              {m.n}
                            </div>
                            <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, color: "#F8FAFC", marginTop: 4 }}>
                              {m.l}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div
                      style={{
                        position: "absolute",
                        left: 810,
                        top: 1445,
                        width: 780,
                        opacity: heroDossierOp,
                        padding: "10px 20px",
                        borderRadius: 14,
                        background: "rgba(99, 102, 241, 0.22)",
                        border: "2px solid #818CF8",
                        textAlign: "center",
                        fontFamily: FONTS.mono,
                        fontSize: 15,
                        fontWeight: 700,
                        color: "#E0E7FF",
                      }}
                    >
                      Robotics Mentor @ Scitech Academy · Head of Entrepreneurship HIMTI UIN Jakarta
                    </div>
                  </>
                )}

                {/* STAGE 2 OVERDRIVE TOP MEDALS & CERT BADGE ROW (19.70s+ MASSIVE DROP!) */}
                {isStage2Drop && (
                  <div
                    style={{
                      position: "absolute",
                      left: 720,
                      top: 390,
                      width: 960,
                      display: "flex",
                      justifyContent: "center",
                      gap: 14,
                      flexWrap: "wrap",
                    }}
                  >
                    {[
                      { t: "SILVER MEDAL ARCK KOREA", c: "#22D3EE" },
                      { t: "BRONZE MEDAL IYMRC", c: "#F59E0B" },
                      { t: "RED HAT · CISCO · HUAWEI · DICODING", c: "#10B981" },
                    ].map((b) => (
                      <div
                        key={b.t}
                        style={{
                          padding: "9px 18px",
                          borderRadius: 999,
                          background: "rgba(8, 12, 24, 0.92)",
                          border: `2px solid ${b.c}`,
                          fontFamily: FONTS.mono,
                          fontSize: 15,
                          fontWeight: 700,
                          color: "#F8FAFC",
                          letterSpacing: 1.2,
                          boxShadow: `0 10px 24px rgba(0,0,0,0.7), 0 0 18px ${b.c}33`,
                        }}
                      >
                        {b.t}
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* ================================================================= */}
            {/* BEAT 6 (17.55 - 19.70s): "01 - 02 - 03" HYPE COUNTDOWN SPOTLIGHTS */}
            {/* ================================================================= */}
            {isCountdown && (
              <div
                style={{
                  position: "absolute",
                  left: 660,
                  top: 0,
                  width: 1080,
                  height: 1920,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "280px 64px",
                }}
              >
                {/* Giant Cyber Countdown Watermark Number */}
                <div
                  style={{
                    position: "absolute",
                    fontFamily: FONTS.display,
                    fontSize: 480,
                    fontWeight: 700,
                    color: "rgba(34, 211, 238, 0.16)",
                    WebkitTextStroke: "4px rgba(99, 102, 241, 0.55)",
                    letterSpacing: 10,
                  }}
                >
                  0{countdownIdx}
                </div>

                {countdownIdx === 1 && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 22, alignItems: "center", zIndex: 10 }}>
                    <div
                      style={{
                        padding: "8px 22px",
                        borderRadius: 999,
                        background: "#6366F1",
                        fontFamily: FONTS.mono,
                        fontSize: 20,
                        fontWeight: 700,
                        color: "#FFFFFF",
                        letterSpacing: 2.5,
                      }}
                    >
                      01 // GAME RPG &amp; ANDROID MOBILE
                    </div>
                    <WorldProjectCard
                      badge="2D FARMING RPG"
                      title="Undak Embun"
                      stack="Next.js 16 · React 19 · Phaser 4"
                      image="undak-embun.webp"
                      accent="#10B981"
                      width={760}
                    />
                    <WorldProjectCard
                      badge="ANDROID FINANCE"
                      title="SakuKu v3.0"
                      stack="Kotlin · Jetpack Compose · Room"
                      image="sakuku.webp"
                      accent="#22D3EE"
                      width={760}
                    />
                  </div>
                )}

                {countdownIdx === 2 && (
                  <div style={{ width: 920, display: "flex", flexDirection: "column", gap: 18, alignItems: "center", zIndex: 10 }}>
                    <div
                      style={{
                        padding: "8px 22px",
                        borderRadius: 999,
                        background: "#22D3EE",
                        fontFamily: FONTS.mono,
                        fontSize: 20,
                        fontWeight: 700,
                        color: "#08090D",
                        letterSpacing: 2.5,
                      }}
                    >
                      02 // 12 PROYEK LIVE · WEB, IoT &amp; ROBOTIKA
                    </div>
                    <div style={{ width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
                      <WorldProjectCard badge="ROBOTIKA" title="RoboLab" stack="Node.js · Express · SQLite" image="robolab.webp" accent="#F59E0B" width={450} />
                      <WorldProjectCard badge="IoT" title="PawSense" stack="Next.js · ESP32 · MQTT" image="pawsense.webp" accent="#22D3EE" width={450} />
                      <WorldProjectCard badge="WEB POS" title="Kelola" stack="React · Vite · SQLite" image="kelola.webp" accent="#818CF8" width={450} />
                      <WorldProjectCard badge="DASHBOARD" title="Kost Isnina" stack="React · TS · Express" image="kost-isnina.webp" accent="#10B981" width={450} />
                    </div>
                  </div>
                )}

                {countdownIdx === 3 && (
                  <div style={{ width: 910, display: "flex", flexDirection: "column", gap: 18, alignItems: "center", zIndex: 10 }}>
                    <div
                      style={{
                        padding: "8px 24px",
                        borderRadius: 999,
                        background: "#F59E0B",
                        fontFamily: FONTS.mono,
                        fontSize: 20,
                        fontWeight: 700,
                        color: "#08090D",
                        letterSpacing: 2.4,
                      }}
                    >
                      03 // MEDALI INTERNASIONAL &amp; 7 SERTIFIKASI
                    </div>
                    {[
                      { b: "SILVER MEDAL 2024", t: "AI Robot Challenge Korea (ARCK)", c: "#22D3EE" },
                      { b: "BRONZE MEDAL 2024", t: "International Youth Metaverse Robot Challenge (IYMRC)", c: "#F59E0B" },
                      { b: "JUARA HARAPAN 1 · 2023", t: "Kontes Robot Nusantara (KRON)", c: "#818CF8" },
                      { b: "7 OFFICIAL CERTS", t: "Red Hat (AD141, RH134) · Cisco CCNA · Huawei AI/Cloud/OS · Dicoding", c: "#10B981" },
                    ].map((row) => (
                      <div
                        key={row.t}
                        style={{
                          width: "100%",
                          padding: "18px 24px",
                          borderRadius: 20,
                          background: "rgba(10, 14, 28, 0.96)",
                          border: `3px solid ${row.c}`,
                          boxShadow: `0 16px 34px rgba(0, 0, 0, 0.8), 0 0 22px ${row.c}33`,
                        }}
                      >
                        <div style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, color: row.c, letterSpacing: 2 }}>
                          {row.b}
                        </div>
                        <div style={{ fontFamily: FONTS.display, fontSize: 28, fontWeight: 700, color: "#F8FAFC", marginTop: 4 }}>
                          {row.t}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </AbsoluteFill>

          {/* DEPTH PLANE 3 (1.14): Foreground 3D Props (Smoothly tucked away in Beat 5, Countdown & Stage 2 Drop!) */}
          {fgPropOp > 0.01 && (
            <AbsoluteFill style={{ opacity: fgPropOp, transformOrigin: "0 0", transform: layerTransform(1.14) }}>
              {/* Bottom-Left: 3D Holographic Code Signpost (Target of Beat 4 Tight Typing Zoom!) */}
              <div style={{ position: "absolute", left: 455, top: 1180 }}>
                <CyberCodeSignpost
                  urlCharsVisible={urlCharsVisible}
                  showCaret={showCaret}
                  caretOpacity={caretOp}
                />
              </div>

              {/* Bottom-Right: Tilted Floating Portfolio Showcase Poster + Pulsing Microchip (Cleanly below Video Maker Studio!) */}
              <div style={{ position: "absolute", left: 1690, top: 1245 + Math.sin(sec * 3.4) * 6 }}>
                <TiltedDevShowcasePoster />
              </div>
              <div style={{ position: "absolute", left: 1455, top: 1320 }}>
                <CyberMicrochipProp bassPulse={bass} />
              </div>
            </AbsoluteFill>
          )}

          {/* STAGE 2 GRAND FINALE CLIMAX STAMP (19.82 - 23.40s — Dead-Centered inside IG Safe Zone!) */}
          {isStage2Drop && (
            <div
              style={{
                position: "absolute",
                left: 64,
                right: 64,
                bottom: 274,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 14,
                zIndex: 45,
                opacity: Math.min(1, stampIn * 1.4),
                transform: `translateY(${((1 - stampIn) * 34).toFixed(1)}px) scale(${(0.92 + stampIn * 0.08).toFixed(4)})`,
              }}
            >
              <div
                style={{
                  width: "100%",
                  padding: "20px 28px",
                  borderRadius: 26,
                  background: "linear-gradient(135deg, rgba(10, 15, 32, 0.96) 0%, rgba(18, 28, 56, 0.95) 100%)",
                  border: "3.5px solid #22D3EE",
                  boxShadow: "0 24px 54px rgba(0, 0, 0, 0.88), 0 0 36px rgba(34, 211, 238, 0.42)",
                  textAlign: "center",
                }}
              >
                <div style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, color: "#A5B4FC", letterSpacing: 2.8 }}>
                  R. RAYHAN. · MUHAMMAD RAYHAN RAMADHAN
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontFamily: FONTS.display,
                    fontSize: 46,
                    fontWeight: 700,
                    letterSpacing: 1,
                    background: "linear-gradient(90deg, #F8FAFC 0%, #22D3EE 55%, #818CF8 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  www.rayhanramadan.my.id/id
                </div>
                <div style={{ marginTop: 8, fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, color: "#CBD5E1", letterSpacing: 1.6 }}>
                  12 PROYEK · 28 REPO @KingVolveyRAY · UIN JAKARTA
                </div>
              </div>
            </div>
          )}

          {/* Crisp Brief Cyber Flash on Warp Dive, 01-02-03 & Massive 19.70s Drop */}
          {swapFlash > 0.01 && (
            <AbsoluteFill style={{ backgroundColor: "#CFFAFE", opacity: swapFlash, pointerEvents: "none" }} />
          )}
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* SCREEN-SPACE TOP CYBER HUD (HIDDEN IN ORBITAL OPENING, SAFE ZONE!)    */}
      {/* ===================================================================== */}
      {hudOp > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 266,
            left: 64,
            right: 64,
            opacity: hudOp,
            zIndex: 55,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 18px",
              borderRadius: 999,
              background: "rgba(10, 14, 28, 0.90)",
              border: "2px solid rgba(99, 102, 241, 0.8)",
              boxShadow: "0 10px 24px rgba(0, 0, 0, 0.65)",
            }}
          >
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: 8,
                background: "linear-gradient(135deg, #6366F1, #4338CA)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONTS.display,
                fontSize: 18,
                fontWeight: 700,
                color: "#FFFFFF",
              }}
            >
              R<span style={{ color: "#22D3EE" }}>.</span>
            </div>
            <span style={{ fontFamily: FONTS.display, fontSize: 22, fontWeight: 700, color: "#F8FAFC" }}>
              rayhan<span style={{ color: "#22D3EE" }}>.</span>
            </span>
          </div>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 18px",
              borderRadius: 999,
              background: "rgba(10, 14, 28, 0.90)",
              border: "2px solid rgba(34, 211, 238, 0.8)",
              fontFamily: FONTS.mono,
              fontSize: 15,
              fontWeight: 700,
              color: "#22D3EE",
              letterSpacing: 1.5,
              boxShadow: "0 10px 24px rgba(0, 0, 0, 0.65)",
            }}
          >
            <span style={{ width: 8, height: 8, borderRadius: 99, backgroundColor: "#10B981" }} />
            FULL STACK · IoT · ROBOTIKA
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
