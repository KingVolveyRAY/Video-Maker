import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  ComicStarburstAndBang,
  EssentialMegaphone,
  FramedHornetFlagBanner,
  HangingInformaticsSign,
  JahimShowcasePosterCard,
  StreetSignpost,
} from "./components/JahimProps";
import { FONTS } from "./fonts";
import { sampleFft } from "./data/fftData";
import { FPS } from "./Root";

const EASE_SNAP = Easing.bezier(0.22, 1, 0.36, 1);
const EASE_WHIP = Easing.bezier(0.76, 0, 0.24, 1);

// EXACT 1:1 SHARED TIMESTAMPS with sfx_cues_cyber_29s.json (ZERO drift, ZERO early typing SFX!)
const COMING_SOON_CHAR_TIMES = [
  9.62, 9.73, 9.84, 9.95, 10.06, 10.17, 10.3, 10.45, 10.57, 10.69, 10.81,
];

const SIGN_FLASH_TIMES_S1 = [5.9, 6.35, 6.8];
const SIGN_FLASH_TIMES_S2 = [15.3, 15.75, 16.2];

interface CamState {
  x: number;
  y: number;
  scale: number;
  rot: number;
}

/**
 * 23.45s MAIN CYBERPUNK TECH BODY (+ 5.50s OFFICIAL CLOSING BUMPER WITH TECH SFX = 28.95s MASTER!)
 * - ALL 11/11 REAL PHOTOS (jahim_00..jahim_10) cleanly structured across 3 balanced stages + 1-2-3 hype countdown:
 *   * Stage 1 (1.24-13.40s): jahim_04, jahim_00, jahim_07, jahim_02 Poster, jahim_03 Chill Guy, Tibee Presenting
 *   * "1-2-3!" Countdown Spotlight (13.40-14.75s): "1!" jahim_10 (Hijab ✌️✌️) -> "2!" jahim_09 (4-Boy Squad) -> "3!" jahim_08 (7-Boy Squad)
 *   * Stage 2 (14.75-20.14s): Beat 7 jahim_05 + jahim_10 Left Duo + Jahim Tibee | Beat 8 jahim_01 + jahim_02 | Beat 9 jahim_06 + Hornet Flag + Waving Tibee
 *   * Stage 3 Grand All-Squad Finale (20.14-22.06s): jahim_08 (7-Boy Squad) + jahim_09 (4-Boy Squad) + Tibee + Centered COMING SOON Stamp!
 * - Intro (0.00-1.34s): [UIN] [HIMTI] [Kabinet] side-by-side (ZERO 'x', ZERO top-right guidelines!)
 * - In-Video Guidelines HUD (1.42-21.92s): Proportional Top-Right Cyber Pill [Kabinet | Departemen KWU] + Bottom-Right White HIMTI WM
 */
const CAM_KEYS: Array<{ t: number; cam: CamState }> = [
  { t: 0.0,   cam: { x: 960,  y: 540, scale: 1.0,  rot: 0.0 } },
  { t: 1.24,  cam: { x: 960,  y: 540, scale: 2.35, rot: 0.0 } },
  { t: 1.48,  cam: { x: 960,  y: 540, scale: 1.02, rot: 0.0 } },
  { t: 3.48,  cam: { x: 960,  y: 540, scale: 1.0,  rot: 0.0 } },
  // Beat 2: Whip Right -> Poster + Megaphone + Chill Guy
  { t: 3.72,  cam: { x: 1475, y: 745, scale: 2.06, rot: 2.2 } },
  { t: 5.44,  cam: { x: 1495, y: 735, scale: 2.14, rot: 2.6 } },
  // Beat 3: Whip Left -> jahim_04 + 3x Flashing "Coming Soon / JAHIM DAY" Sign + Presenting Tibee!
  { t: 5.68,  cam: { x: 472,  y: 356, scale: 1.74, rot: -1.6 } },
  { t: 7.24,  cam: { x: 488,  y: 350, scale: 1.82, rot: -1.1 } },
  // Beat 4: Whip Right -> jahim_07 Shaka Duo + Starburst + 3x Sequential !!!
  { t: 7.48,  cam: { x: 1455, y: 405, scale: 1.86, rot: 1.8 } },
  { t: 9.16,  cam: { x: 1440, y: 398, scale: 1.94, rot: 2.2 } },
  // Beat 5A: Whip Tight onto EMPTY bottom arrow -> Exact 1:1 "COMING SOON" Typing (9.62-10.96s)
  { t: 9.42,  cam: { x: 265,  y: 825, scale: 2.75, rot: -4.6 } },
  { t: 10.96, cam: { x: 450,  y: 842, scale: 2.68, rot: -2.6 } },
  // Beat 5B: Frame BOTH Street Signs cleanly centered ("JAHIM DAY" / "COMING SOON")
  { t: 11.22, cam: { x: 365,  y: 775, scale: 2.1,  rot: 0.0 } },
  { t: 12.02, cam: { x: 372,  y: 770, scale: 2.15, rot: 0.4 } },
  // Beat 6: Wide Pull-Back -> "1 (13.40) - 2 (13.85) - 3 (14.30)!" Countdown Spotlights (jahim_10 -> jahim_09 -> jahim_08!) -> DROP (14.75)!
  { t: 12.28, cam: { x: 960,  y: 540, scale: 1.0,  rot: 0.0 } },
  { t: 13.34, cam: { x: 960,  y: 540, scale: 1.02, rot: 0.0 } },
  { t: 13.48, cam: { x: 960,  y: 535, scale: 1.08, rot: -0.9 } },
  { t: 13.78, cam: { x: 960,  y: 535, scale: 1.13, rot: -0.4 } },
  { t: 13.93, cam: { x: 960,  y: 530, scale: 1.07, rot: 0.9 } },
  { t: 14.23, cam: { x: 960,  y: 530, scale: 1.13, rot: 0.4 } },
  { t: 14.38, cam: { x: 960,  y: 525, scale: 1.06, rot: -1.1 } },
  { t: 14.75, cam: { x: 960,  y: 525, scale: 1.18, rot: -1.5 } },
  // Beat 7 (Stage 2): Whip Left -> jahim_05 + jahim_10 (Hijab ✌️✌️) Duo + "Get Ready / INFORMATICS" + Jahim Tibee!
  { t: 15.10, cam: { x: 468,  y: 382, scale: 1.66, rot: -1.4 } },
  { t: 16.48, cam: { x: 484,  y: 374, scale: 1.72, rot: -0.9 } },
  // Beat 8 (Stage 2): Whip Center -> jahim_01 Snap-Finger Hero + Floating Front & Back Jahim
  { t: 16.72, cam: { x: 960,  y: 525, scale: 1.56, rot: 0.6 } },
  { t: 18.32, cam: { x: 960,  y: 515, scale: 1.64, rot: -0.4 } },
  // Beat 9 (Stage 2): Whip Right -> jahim_06 Arms-Crossed Duo + Hornet Flag + 3x !!! + Waving Tibee!
  { t: 18.56, cam: { x: 1490, y: 425, scale: 1.62, rot: 1.5 } },
  { t: 20.14, cam: { x: 1480, y: 418, scale: 1.68, rot: 1.9 } },
  // Beat 10 (Stage 3 Grand All-Squad Finale!): Pull-Back Wide -> 7-Boy Squad (jahim_08) + 4-Boy Squad (jahim_09) + Centered Stamp!
  { t: 20.42, cam: { x: 960,  y: 540, scale: 1.03, rot: 0.0 } },
  { t: 21.82, cam: { x: 960,  y: 540, scale: 1.0,  rot: 0.0 } },
  // Beat 11: Fast Center Zoom-Through -> Brief 3-Logo Outro + Fade to Black -> Official Closing Bumper!
  { t: 22.06, cam: { x: 960,  y: 500, scale: 3.3,  rot: 0.0 } },
  { t: 23.45, cam: { x: 960,  y: 540, scale: 1.0,  rot: 0.0 } },
];

function evalCam(sec: number): CamState {
  if (sec <= CAM_KEYS[0].t) return CAM_KEYS[0].cam;
  for (let i = 0; i < CAM_KEYS.length - 1; i++) {
    const a = CAM_KEYS[i];
    const b = CAM_KEYS[i + 1];
    if (sec >= a.t && sec <= b.t) {
      const span = Math.max(0.001, b.t - a.t);
      const raw = (sec - a.t) / span;
      const t = span <= 0.32 ? EASE_WHIP(raw) : EASE_SNAP(raw);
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

function evalPulse(sec: number, triggers: number[], dur = 0.2): number {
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

function evalBangPop(sec: number, startSec: number, triggerSec: number): number {
  if (sec < startSec) return 0.92;
  if (sec < triggerSec) return 0;
  return interpolate(sec, [triggerSec, triggerSec + 0.08, triggerSec + 0.18], [0.05, 1.24, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_SNAP,
  });
}

/**
 * Clean 3-Logo Lockup [UIN] [HIMTI] [Kabinet] — ZERO 'x' symbol!
 */
const TripleOfficialLogoLockup: React.FC<{ size?: number }> = ({ size = 205 }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 38,
      padding: "28px 56px",
      borderRadius: 42,
      background: "linear-gradient(135deg, rgba(244,249,255,0.94) 0%, rgba(224,242,254,0.88) 100%)",
      border: "3.5px solid rgba(56, 189, 248, 0.92)",
      boxShadow:
        "0 22px 54px rgba(2, 6, 23, 0.65), 0 0 38px rgba(56, 189, 248, 0.32)",
    }}
  >
    <Img src={staticFile("uin_logo.png")} style={{ width: size, height: size, objectFit: "contain" }} />
    <Img src={staticFile("himti_logo.png")} style={{ width: size + 6, height: size + 6, objectFit: "contain" }} />
    <Img
      src={staticFile("kabinet_logo.png")}
      style={{ width: Math.round(size * 1.24), height: Math.round(size * 0.92), objectFit: "contain" }}
    />
  </div>
);

export const JahimUinComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const sec = frame / FPS;
  const { bass } = sampleFft(frame);

  const cam = evalCam(sec);
  const prevCam = evalCam(Math.max(0, sec - 1 / FPS));
  const vx = Math.abs(cam.x - prevCam.x) * FPS;
  const vy = Math.abs(cam.y - prevCam.y) * FPS;
  const vs = Math.abs(cam.scale - prevCam.scale) * FPS;

  const isCollageActive = sec >= 1.24 && sec <= 22.06;

  // Clean 4-phase stage state so ZERO photos ever crowd or fight each other:
  // "stage1" (1.24-13.40s) -> "countdown" (13.40-14.75s: 1=jahim_10, 2=jahim_09, 3=jahim_08!)
  // -> "stage2" (14.75-20.18s) -> "stage3" Grand All-Squad Finale (20.18-22.06s: jahim_08 + jahim_09!)
  const isCountdown = sec >= 13.4 && sec < 14.75;
  const countdownIdx = sec < 13.85 ? 1 : sec < 14.3 ? 2 : 3;
  const isStage2 = sec >= 14.75 && sec < 20.18;
  const isStage3 = sec >= 20.18;
  const isAfterDrop = sec >= 14.75;

  // Apply SVG directional whip blur ONLY during rapid camera whips
  const blurX = isCollageActive ? Math.min(24, vx * 0.0068 + vs * 2.0) : 0;
  const blurY = isCollageActive ? Math.min(9, vy * 0.0036 + vs * 1.3) : 0;
  const useWhipBlur = blurX > 2.2 || blurY > 2.2;

  const collageOp =
    sec < 1.24 || sec > 22.06
      ? 0
      : Math.min(
          interpolate(sec, [1.24, 1.36], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          interpolate(sec, [21.92, 22.06], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        );

  // In-Video Guidelines HUD ([Kabinet | KWU] top-right) & Watermark (bottom-right) — STRICTLY hidden in Intro & Bumper!
  const hudOp =
    sec < 1.4 || sec > 21.95
      ? 0
      : Math.min(
          interpolate(sec, [1.4, 1.65], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          interpolate(sec, [21.72, 21.95], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        );

  // Intro 3-Logo Lockup ([UIN] [HIMTI] [Kabinet] — ZERO 'x'!)
  const introLogoVisible = sec >= 0.14 && sec <= 1.34;
  const introRotY = interpolate(sec, [0.14, 0.48], [90, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_SNAP,
  });
  const introScale =
    sec < 1.18
      ? interpolate(sec, [0.14, 0.38, 0.52], [0.76, 1.06, 1.0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_SNAP,
        })
      : interpolate(sec, [1.18, 1.34], [1.0, 2.55], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_WHIP,
        });
  const introOp = interpolate(sec, [1.2, 1.34], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Brief Outro Bridge (21.96s -> 23.38s) -> Smooth fade-to-black straight into official HIMTI Closing Bumper (23.45s)!
  const outroLogoVisible = sec >= 21.96 && sec <= 23.38;
  const outroRotY = interpolate(sec, [22.94, 23.28], [0, -90], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_WHIP,
  });
  const outroScale = interpolate(sec, [21.96, 22.2], [1.45, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_SNAP,
  });
  const outroOp = interpolate(sec, [21.96, 22.08], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const outroTagOp = interpolate(sec, [22.14, 22.34, 22.84, 23.02], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bumperBlackFade = interpolate(sec, [23.12, 23.44], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const signFlash = Math.max(
    evalPulse(sec, isAfterDrop ? SIGN_FLASH_TIMES_S2 : SIGN_FLASH_TIMES_S1, 0.22),
    bass * 0.12,
  );
  const signSway = Math.sin(sec * 2.8) * 1.3;
  const starburstSpin = sec * 28;

  const bangPops: [number, number, number] = !isAfterDrop
    ? [
        evalBangPop(sec, 7.24, 7.58),
        evalBangPop(sec, 7.24, 7.76),
        evalBangPop(sec, 7.24, 7.94),
      ]
    : [
        evalBangPop(sec, 18.32, 18.82),
        evalBangPop(sec, 18.32, 18.98),
        evalBangPop(sec, 18.32, 19.14),
      ];

  // EXACT 1:1 TYPING SYNC FOR "COMING SOON"
  const isTypingWindow = sec >= 9.16 && sec < 10.96;
  const bottomLetters = isTypingWindow
    ? COMING_SOON_CHAR_TIMES.filter((t) => sec >= t).length
    : 11;
  const showCaret = sec >= 9.42 && sec < 10.96;
  const caretOpacity = Math.sin(sec * 22) > -0.25 ? 1 : 0.15;

  // Tibee Mascot pops
  const tibeePresentPop = interpolate(sec, [5.68, 5.96], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_SNAP,
  });
  const tibeeJahimPop = interpolate(sec, [15.1, 15.38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_SNAP,
  });
  const tibeeWavePop = interpolate(sec, [18.64, 18.92], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_SNAP,
  });

  // Stage 2 Beat 8 floating Jahim Front/Back design pop (zips cleanly away before Beat 9!)
  const designOut = interpolate(sec, [18.22, 18.4], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const designPopL = Math.min(
    interpolate(sec, [16.84, 17.08], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_SNAP,
    }),
    designOut,
  );
  const designPopR = Math.min(
    interpolate(sec, [17.1, 17.34], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_SNAP,
    }),
    designOut,
  );

  // Stage 3 Floating Hero Front & Back Jahim pop-in (fills center cyberpunk ring above 7-boy squad!)
  const stage3JahimL = interpolate(sec, [20.22, 20.52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_SNAP,
  });
  const stage3JahimR = interpolate(sec, [20.32, 20.62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_SNAP,
  });

  // Stage 3 Grand All-Squad Climax Stamp (20.36s -> 21.88s)
  const stampIn = interpolate(sec, [20.36, 20.66], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_SNAP,
  });
  const stampOut = interpolate(sec, [21.66, 21.88], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stampOp = Math.min(stampIn, stampOut);

  // Crisp cyber flash on 1-2-3 countdown hits, 14.75s "WE ON GO!" drop, & 20.18s Stage 3 All-Squad reveal!
  const countdownFlash = evalPulse(sec, [13.4, 13.85, 14.3], 0.14) * 0.28;
  const stage3Flash = evalPulse(sec, [20.18], 0.16) * 0.34;
  const swapFlash = Math.max(
    countdownFlash,
    stage3Flash,
    interpolate(sec, [14.68, 14.76, 14.92], [0, 0.52, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const layerTransform = (depth: number) => {
    const dx = (960 - cam.x) * depth;
    const dy = (540 - cam.y) * depth;
    const sc = 1 + (cam.scale - 1) * (0.72 + depth * 0.28);
    return `translate(960px, 540px) rotate(${cam.rot.toFixed(2)}deg) scale(${sc.toFixed(4)}) translate(${(dx - 960).toFixed(1)}px, ${(dy - 540).toFixed(1)}px)`;
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#040A18", overflow: "hidden" }}>
      <Audio src={staticFile("jahim-cyber-29s.mp3")} />

      <svg width={0} height={0} style={{ position: "absolute" }}>
        <defs>
          <filter id="ae-whip-blur" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation={`${blurX.toFixed(2)} ${blurY.toFixed(2)}`} />
          </filter>
        </defs>
      </svg>

      {/* INTRO / OUTRO CYBERPUNK BACKDROP + [UIN] [HIMTI] [KABINET] 3-LOGO LOCKUP (ZERO 'x'!) */}
      {collageOp < 0.99 && (
        <AbsoluteFill style={{ perspective: 1200 }}>
          <Img
            src={staticFile("cyber_bg.jpg")}
            style={{
              width: 1920,
              height: 1080,
              objectFit: "cover",
              transform: `scale(${(1.02 + Math.sin(sec * 0.9) * 0.01).toFixed(4)})`,
            }}
          />
          <svg
            width={920}
            height={920}
            viewBox="0 0 920 920"
            style={{
              position: "absolute",
              left: 500,
              top: 80,
              opacity: 0.36,
              transform: `rotate(${(sec * 16).toFixed(2)}deg)`,
            }}
          >
            <circle cx={460} cy={460} r={410} fill="none" stroke="#38BDF8" strokeWidth={2.5} strokeDasharray="24 18" />
            <circle cx={460} cy={460} r={345} fill="none" stroke="#FBBF24" strokeWidth={2} strokeDasharray="10 22" />
          </svg>

          {introLogoVisible && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                opacity: introOp,
                transform: `scale(${introScale.toFixed(4)}) rotateY(${introRotY.toFixed(2)}deg)`,
              }}
            >
              <TripleOfficialLogoLockup size={205} />
              <div
                style={{
                  marginTop: 26,
                  padding: "10px 32px",
                  borderRadius: 999,
                  background: "rgba(6, 18, 42, 0.88)",
                  border: "2.5px solid #38BDF8",
                  fontFamily: FONTS.sans,
                  fontSize: 23,
                  fontWeight: 800,
                  letterSpacing: 3.4,
                  color: "#E0F2FE",
                  boxShadow: "0 10px 26px rgba(2, 6, 23, 0.55)",
                }}
              >
                HIMTI • UIN SYARIF HIDAYATULLAH JAKARTA
              </div>
            </div>
          )}

          {outroLogoVisible && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                opacity: outroOp,
                transform: `scale(${outroScale.toFixed(4)}) rotateY(${outroRotY.toFixed(2)}deg)`,
              }}
            >
              <TripleOfficialLogoLockup size={190} />

              {outroTagOp > 0.01 && (
                <div
                  style={{
                    marginTop: 28,
                    opacity: outroTagOp,
                    padding: "14px 44px",
                    borderRadius: 999,
                    background: "rgba(6, 18, 42, 0.92)",
                    border: "3px solid #38BDF8",
                    fontFamily: FONTS.display,
                    fontSize: 44,
                    letterSpacing: 4,
                    color: "#FFE432",
                    boxShadow: "0 14px 32px rgba(2, 6, 23, 0.65), 0 0 24px rgba(56, 189, 248, 0.35)",
                  }}
                >
                  COMING SOON JAHIM DAY!!
                </div>
              )}
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* MAIN 3D LAYERED PARALLAX CYBERPUNK COLLAGE WORLD */}
      {collageOp > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: collageOp,
            filter: useWhipBlur ? "url(#ae-whip-blur)" : undefined,
          }}
        >
          {/* DEPTH PLANE 0: Futuristic Cyberpunk City & Neon Grid Backdrop + Live Rotating HUD Ring */}
          <AbsoluteFill style={{ transformOrigin: "0 0", transform: layerTransform(0.76) }}>
            <Img
              src={staticFile("cyber_bg.jpg")}
              style={{ position: "absolute", left: -180, top: -100, width: 2280, height: 1280, objectFit: "cover" }}
            />
            <svg
              width={1100}
              height={1100}
              viewBox="0 0 1100 1100"
              style={{
                position: "absolute",
                left: 410,
                top: -55,
                opacity: 0.28 + bass * 0.14,
                transform: `rotate(${(sec * 14).toFixed(2)}deg)`,
              }}
            >
              <circle cx={550} cy={550} r={470} fill="none" stroke="#38BDF8" strokeWidth={3} strokeDasharray="36 24" />
              <circle cx={550} cy={550} r={390} fill="none" stroke="#A855F7" strokeWidth={2.5} strokeDasharray="16 28" />
              <circle cx={550} cy={550} r={310} fill="none" stroke="#FBBF24" strokeWidth={2} strokeDasharray="8 18" />
            </svg>
          </AbsoluteFill>

          {/* DEPTH PLANE 1: Mid-Back Props + Official Tibee Mascots (Hidden cleanly during 1-2-3 Spotlight!) */}
          {!isCountdown && (
            <AbsoluteFill style={{ transformOrigin: "0 0", transform: layerTransform(0.92) }}>
              <div style={{ position: "absolute", left: 118, top: 76 }}>
                <HangingInformaticsSign
                  topLine={isAfterDrop ? "Get Ready" : "Coming Soon"}
                  mainLine={isAfterDrop ? "INFORMATICS" : "JAHIM DAY"}
                  flashIntensity={signFlash}
                  swayDeg={signSway}
                />
              </div>

              {!isAfterDrop ? (
                <>
                  <div style={{ position: "absolute", left: 1165, top: 68 }}>
                    <ComicStarburstAndBang spinDeg={starburstSpin} bangPops={bangPops} />
                  </div>
                  {tibeePresentPop > 0.01 && (
                    <Img
                      src={staticFile("tibee_present.png")}
                      style={{
                        position: "absolute",
                        left: 650,
                        top: 122 + Math.sin(sec * 3.8) * 8,
                        width: 175,
                        height: 175,
                        objectFit: "contain",
                        opacity: tibeePresentPop,
                        transform: `scale(${(0.65 + tibeePresentPop * 0.35).toFixed(3)}) rotate(${(-4 + Math.sin(sec * 2.5) * 3).toFixed(2)}deg)`,
                        filter: "drop-shadow(0 12px 24px rgba(56, 189, 248, 0.45))",
                      }}
                    />
                  )}
                </>
              ) : (
                <>
                  <div style={{ position: "absolute", left: 1165, top: 68, opacity: isStage3 ? 0.62 : 0.92 }}>
                    <ComicStarburstAndBang spinDeg={starburstSpin} bangPops={bangPops} accentColor="#0B2545" />
                  </div>
                  <div style={{ position: "absolute", left: 1255, top: 96, opacity: isStage3 ? 0.88 : 1 }}>
                    <FramedHornetFlagBanner swayDeg={Math.sin(sec * 2.2) * 1.1} />
                  </div>
                  {tibeeJahimPop > 0.01 && (
                    <Img
                      src={staticFile("tibee_jahim.png")}
                      style={{
                        position: "absolute",
                        left: 658,
                        top: (isStage3 ? 92 : 118) + Math.sin(sec * 3.6) * 7,
                        width: 148,
                        height: 236,
                        objectFit: "contain",
                        opacity: tibeeJahimPop,
                        transform: `scale(${(0.65 + tibeeJahimPop * 0.35).toFixed(3)}) rotate(${(3 + Math.sin(sec * 2.4) * 3).toFixed(2)}deg)`,
                        filter: "drop-shadow(0 14px 26px rgba(56, 189, 248, 0.48))",
                      }}
                    />
                  )}
                  {tibeeWavePop > 0.01 && (
                    <Img
                      src={staticFile("tibee_wave.png")}
                      style={{
                        position: "absolute",
                        left: 1685,
                        top: 158 + Math.sin(sec * 4.0 + 0.9) * 8,
                        width: 192,
                        height: 205,
                        objectFit: "contain",
                        opacity: tibeeWavePop,
                        transform: `scale(${(0.65 + tibeeWavePop * 0.35).toFixed(3)}) rotate(${(5 + Math.sin(sec * 3.1) * 4).toFixed(2)}deg)`,
                        filter: "drop-shadow(0 14px 26px rgba(56, 189, 248, 0.48))",
                      }}
                    />
                  )}
                </>
              )}
            </AbsoluteFill>
          )}

          {/* DEPTH PLANE 2: ALL 11/11 REAL PHOTO SUBJECTS — CLEANLY ORGANIZED PER STAGE! */}
          <AbsoluteFill style={{ transformOrigin: "0 0", transform: layerTransform(1.0) }}>
            {/* STAGE 1 (1.24 - 13.40s): jahim_04, jahim_00, jahim_07 */}
            {!isCountdown && !isAfterDrop && (
              <>
                <Img
                  src={staticFile("person_left.png")}
                  style={{
                    position: "absolute",
                    left: 175,
                    top: 250 + Math.sin(sec * 3.1) * 5,
                    width: 590,
                    height: 840,
                    objectFit: "contain",
                    objectPosition: "50% 100%",
                    filter: "drop-shadow(0 18px 28px rgba(2,6,23,0.68))",
                  }}
                />
                <Img
                  src={staticFile("person_duo.png")}
                  style={{
                    position: "absolute",
                    left: 1145,
                    top: 205 + Math.sin(sec * 3.1 + 1.6) * 5,
                    width: 650,
                    height: 885,
                    objectFit: "contain",
                    objectPosition: "50% 100%",
                    filter: "drop-shadow(0 18px 28px rgba(2,6,23,0.68))",
                  }}
                />
                <Img
                  src={staticFile("person_center.png")}
                  style={{
                    position: "absolute",
                    left: 615,
                    top: 178 + Math.sin(sec * 3.1 + 0.8) * 5,
                    width: 690,
                    height: 912,
                    objectFit: "contain",
                    objectPosition: "50% 100%",
                    filter: "drop-shadow(0 22px 34px rgba(2,6,23,0.74))",
                  }}
                />
              </>
            )}

            {/* HYPE "1 - 2 - 3!" COUNTDOWN SPOTLIGHT (13.40 - 14.75s): NEW PHOTOS #10 -> #9 -> #8! */}
            {isCountdown && (
              <>
                {/* Giant Stylized Cyber Countdown Number Behind Hero Squad */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: FONTS.display,
                    fontSize: 640,
                    color: "rgba(56, 189, 248, 0.22)",
                    WebkitTextStroke: "5px rgba(255, 228, 50, 0.55)",
                    letterSpacing: 12,
                    transform: "translateY(-40px)",
                  }}
                >
                  0{countdownIdx}
                </div>

                {countdownIdx === 1 && (
                  <Img
                    src={staticFile("person_hijab.png")}
                    style={{
                      position: "absolute",
                      left: 610,
                      top: 110,
                      width: 700,
                      height: 980,
                      objectFit: "contain",
                      objectPosition: "50% 100%",
                      filter: "drop-shadow(0 24px 38px rgba(56,189,248,0.45))",
                    }}
                  />
                )}
                {countdownIdx === 2 && (
                  <Img
                    src={staticFile("squad_4.png")}
                    style={{
                      position: "absolute",
                      left: 340,
                      top: 145,
                      width: 1240,
                      height: 945,
                      objectFit: "contain",
                      objectPosition: "50% 100%",
                      filter: "drop-shadow(0 24px 38px rgba(56,189,248,0.45))",
                    }}
                  />
                )}
                {countdownIdx === 3 && (
                  <Img
                    src={staticFile("squad_7.png")}
                    style={{
                      position: "absolute",
                      left: 90,
                      top: 390,
                      width: 1740,
                      height: 690,
                      objectFit: "contain",
                      objectPosition: "50% 100%",
                      filter: "drop-shadow(0 24px 38px rgba(56,189,248,0.42))",
                    }}
                  />
                )}
              </>
            )}

            {/* STAGE 2 (14.75 - 20.18s): Beat 7 jahim_05 + jahim_10 Left Duo | Beat 8 jahim_01 + jahim_02 | Beat 9 jahim_06 */}
            {isStage2 && (
              <>
                {/* STAGE 2 LEFT #1: jahim_05 (Cap Side Profile) */}
                <Img
                  src={staticFile("person_side.png")}
                  style={{
                    position: "absolute",
                    left: 58,
                    top: 270 + Math.sin(sec * 3.1) * 5,
                    width: 470,
                    height: 820,
                    objectFit: "contain",
                    objectPosition: "50% 100%",
                    filter: "drop-shadow(0 18px 28px rgba(2,6,23,0.68))",
                  }}
                />
                {/* STAGE 2 LEFT #2: jahim_10 (Hijab + Cap Double-Peace ✌️✌️ — clean clear partner!) */}
                <Img
                  src={staticFile("person_hijab.png")}
                  style={{
                    position: "absolute",
                    left: 340,
                    top: 272 + Math.sin(sec * 3.1 + 0.5) * 5,
                    width: 440,
                    height: 818,
                    objectFit: "contain",
                    objectPosition: "50% 100%",
                    filter: "drop-shadow(0 18px 28px rgba(2,6,23,0.72))",
                  }}
                />
                {/* STAGE 2 RIGHT: jahim_06 (Arms-Crossed Duo under Hornet Flag) */}
                <Img
                  src={staticFile("person_duo_arms.png")}
                  style={{
                    position: "absolute",
                    left: 1170,
                    top: 255 + Math.sin(sec * 3.1 + 1.4) * 5,
                    width: 625,
                    height: 835,
                    objectFit: "contain",
                    objectPosition: "50% 100%",
                    filter: "drop-shadow(0 18px 28px rgba(2,6,23,0.68))",
                  }}
                />
                {/* STAGE 2 BEAT 8 FLOATING FRONT & BACK JAHIM (jahim_02) */}
                {designPopL > 0.01 && (
                  <Img
                    src={staticFile("jahim_front.png")}
                    style={{
                      position: "absolute",
                      left: 590,
                      top: 245 + Math.sin(sec * 3.6) * 8,
                      width: 215,
                      height: 235,
                      objectFit: "contain",
                      opacity: designPopL,
                      transform: `scale(${(0.75 + designPopL * 0.25).toFixed(3)}) rotate(-9deg)`,
                      filter: "drop-shadow(0 14px 22px rgba(56,189,248,0.42))",
                    }}
                  />
                )}
                {designPopR > 0.01 && (
                  <Img
                    src={staticFile("jahim_back.png")}
                    style={{
                      position: "absolute",
                      left: 1060,
                      top: 165 + Math.sin(sec * 3.6 + 1.1) * 8,
                      width: 215,
                      height: 235,
                      objectFit: "contain",
                      opacity: designPopR,
                      transform: `scale(${(0.75 + designPopR * 0.25).toFixed(3)}) rotate(9deg)`,
                      filter: "drop-shadow(0 14px 22px rgba(56,189,248,0.42))",
                    }}
                  />
                )}
                {/* STAGE 2 CENTER: jahim_01 (Cool Snap-Finger Glasses Pose) */}
                <Img
                  src={staticFile("person_alt.png")}
                  style={{
                    position: "absolute",
                    left: 645,
                    top: 192 + Math.sin(sec * 3.1 + 0.8) * 5,
                    width: 675,
                    height: 898,
                    objectFit: "contain",
                    objectPosition: "50% 100%",
                    filter: "drop-shadow(0 22px 34px rgba(2,6,23,0.74))",
                  }}
                />
              </>
            )}

            {/* STAGE 3 GRAND ALL-SQUAD FINALE (20.18 - 22.06s): FLOATING FRONT/BACK JAHIM + 7-BOY SQUAD + 4-BOY SQUAD! */}
            {isStage3 && (
              <>
                {/* CENTER CYBER SHOWCASE: Floating Official Front & Back Jahim filling center space above squad! */}
                {stage3JahimL > 0.01 && (
                  <Img
                    src={staticFile("jahim_front.png")}
                    style={{
                      position: "absolute",
                      left: 488,
                      top: 356 + Math.sin(sec * 3.4) * 7,
                      width: 324,
                      height: 324,
                      objectFit: "contain",
                      opacity: stage3JahimL,
                      transform: `scale(${(0.76 + stage3JahimL * 0.24).toFixed(3)}) rotate(-8deg)`,
                      filter: "drop-shadow(0 18px 32px rgba(56, 189, 248, 0.52))",
                    }}
                  />
                )}
                {stage3JahimR > 0.01 && (
                  <Img
                    src={staticFile("jahim_back.png")}
                    style={{
                      position: "absolute",
                      left: 824,
                      top: 350 + Math.sin(sec * 3.4 + 1.1) * 7,
                      width: 324,
                      height: 324,
                      objectFit: "contain",
                      opacity: stage3JahimR,
                      transform: `scale(${(0.76 + stage3JahimR * 0.24).toFixed(3)}) rotate(8deg)`,
                      filter: "drop-shadow(0 18px 32px rgba(56, 189, 248, 0.52))",
                    }}
                  />
                )}
                {/* LEFT-CENTER: jahim_08 (All 7 Arms-Crossed Informatics Boys — Flush Studio Base!) */}
                <Img
                  src={staticFile("squad_7.png")}
                  style={{
                    position: "absolute",
                    left: 14,
                    top: 575 + Math.sin(sec * 3.0) * 4,
                    width: 1180,
                    height: 510,
                    objectFit: "contain",
                    objectPosition: "50% 100%",
                    filter: "drop-shadow(0 20px 32px rgba(2,6,23,0.78))",
                  }}
                />
                {/* RIGHT: jahim_09 (All 4 Studio-Graded Peace-Sign Boys — Flush Studio Base!) */}
                <Img
                  src={staticFile("squad_4.png")}
                  style={{
                    position: "absolute",
                    left: 1175,
                    top: 570 + Math.sin(sec * 3.0 + 1.0) * 4,
                    width: 730,
                    height: 515,
                    objectFit: "contain",
                    objectPosition: "50% 100%",
                    filter: "drop-shadow(0 20px 32px rgba(2,6,23,0.78))",
                  }}
                />
              </>
            )}
          </AbsoluteFill>

          {/* DEPTH PLANE 3: Foreground 3D Props (Cleanly tucked out during 1-2-3 Spotlight & Stage 3 Full Squad!) */}
          {!isCountdown && !isStage3 && (
            <AbsoluteFill style={{ transformOrigin: "0 0", transform: layerTransform(1.14) }}>
              <div style={{ position: "absolute", left: 100, top: 585 }}>
                <StreetSignpost
                  bottomLettersVisible={bottomLetters}
                  showCaret={showCaret}
                  caretOpacity={caretOpacity}
                />
              </div>

              <Img
                src={staticFile("chill_guy.png")}
                style={{
                  position: "absolute",
                  left: 1685,
                  top: 660 + Math.sin(sec * 4.2) * 6,
                  width: 205,
                  height: 325,
                  objectFit: "contain",
                  transform: "rotate(-6deg)",
                  filter: "drop-shadow(0 14px 22px rgba(2,6,23,0.68))",
                }}
              />

              {!isAfterDrop && (
                <>
                  <div style={{ position: "absolute", left: 1415, top: 575 + Math.sin(sec * 3.4 + 0.6) * 5 }}>
                    <JahimShowcasePosterCard />
                  </div>
                  <div style={{ position: "absolute", left: 1175, top: 675, transform: "scale(0.88)" }}>
                    <EssentialMegaphone bassPulse={bass} />
                  </div>
                </>
              )}
            </AbsoluteFill>
          )}

          {/* GRAND STAGE 3 CLIMAX STAMP (20.36s - 21.88s) — Dead-Centered Above Full 11-Person Squad! */}
          {stampOp > 0.01 && (
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 44,
                display: "flex",
                justifyContent: "center",
                opacity: stampOp,
                transform: `translateY(${((1 - stampIn) * 32).toFixed(1)}px) scale(${(0.92 + stampIn * 0.08).toFixed(3)})`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  padding: "14px 32px",
                  borderRadius: 22,
                  background: "linear-gradient(135deg, rgba(6,20,46,0.96) 0%, rgba(15,76,129,0.95) 100%)",
                  border: "3.5px solid #38BDF8",
                  boxShadow: "0 20px 44px rgba(2, 6, 23, 0.8), 0 0 28px rgba(56,189,248,0.34)",
                }}
              >
                <Img src={staticFile("uin_logo.png")} style={{ width: 58, height: 58, objectFit: "contain" }} />
                <div style={{ textAlign: "center" }}>
                  <div
                    style={{
                      fontFamily: FONTS.display,
                      fontSize: 48,
                      color: "#FFE432",
                      letterSpacing: 3,
                      lineHeight: 1.0,
                    }}
                  >
                    COMING SOON JAHIM DAY!!
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 20,
                      fontWeight: 800,
                      color: "#E0F2FE",
                      letterSpacing: 3.2,
                      marginTop: 5,
                    }}
                  >
                    HIMTI UIN JAKARTA
                  </div>
                </div>
                <Img src={staticFile("himti_logo.png")} style={{ width: 60, height: 60, objectFit: "contain" }} />
              </div>
            </div>
          )}

          {/* Crisp Brief Cyber Flash on 1-2-3 Countdown, 14.75s Drop, & 20.18s Stage 3 All-Squad Reveal */}
          {swapFlash > 0.01 && (
            <AbsoluteFill style={{ backgroundColor: "#E0F2FE", opacity: swapFlash }} />
          )}
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* SCREEN-SPACE HUD OVERLAYS (STRICTLY HIDDEN IN INTRO & CLOSING BUMPER) */}
      {/* ===================================================================== */}
      {hudOp > 0.01 && (
        <>
          {/* TOP-RIGHT GUIDELINES BADGE: [Logo Kabinet] | [Logo Departemen KWU] */}
          <div
            style={{
              position: "absolute",
              top: 34,
              right: 42,
              opacity: hudOp,
              zIndex: 30,
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: "10px 22px",
              borderRadius: 999,
              background: "linear-gradient(135deg, rgba(244,249,255,0.94) 0%, rgba(224,242,254,0.90) 100%)",
              border: "2.5px solid rgba(56, 189, 248, 0.9)",
              boxShadow: "0 10px 26px rgba(2, 6, 23, 0.55), 0 0 18px rgba(56, 189, 248, 0.28)",
            }}
          >
            <Img
              src={staticFile("kabinet_logo.png")}
              style={{ height: 48, width: 72, objectFit: "contain" }}
            />
            <div style={{ width: 2, height: 34, backgroundColor: "rgba(15, 76, 129, 0.28)", borderRadius: 2 }} />
            <Img
              src={staticFile("kwu_logo.png")}
              style={{ height: 50, width: 34, objectFit: "contain" }}
            />
          </div>

          {/* BOTTOM-RIGHT OFFICIAL WHITE HIMTI WATERMARK (Larger official scale, clean & non-destructive!) */}
          <div
            style={{
              position: "absolute",
              right: 34,
              bottom: 18,
              opacity: hudOp * 0.64,
              zIndex: 25,
              pointerEvents: "none",
              filter: "drop-shadow(0 3px 12px rgba(0, 0, 0, 0.78))",
            }}
          >
            <Img
              src={staticFile("himti_wm.png")}
              style={{ width: 385, height: 136, objectFit: "contain" }}
            />
          </div>
        </>
      )}

      {/* Smooth Fade to Pure Black (23.12s -> 23.45s) straight into bumper_logo_himti.mp4! */}
      {bumperBlackFade > 0.01 && (
        <AbsoluteFill style={{ backgroundColor: "#000000", opacity: bumperBlackFade, zIndex: 40 }} />
      )}
    </AbsoluteFill>
  );
};
