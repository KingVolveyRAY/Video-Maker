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

// EXACT 1:1 SHARED TIMESTAMPS with sfx_cues_23_5s.json (ZERO drift, ZERO early typing SFX!)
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
 * 23.50-SECOND UNCUT FULL-SONG MASTER — "COMING SOON • JAHIM DAY"
 * ALL 8/8 REAL PHOTOS + BOTH OFFICIAL LOGOS (UIN JAKARTA × HIMTI UIN JAKARTA) + 1:1 LOCKED STUDIO SFX
 *
 * - 0.00-1.45s: Clean Campus Wall + Official UIN × HIMTI Dual Logo 3D Flip-In ("Honorable...")
 * - 1.45-3.50s: Stage 1 Wide Establishing Shot (jahim_04, jahim_00, jahim_07, jahim_02 poster, jahim_03)
 * - 3.50-5.46s: Whip Right -> Poster + Megaphone + Chill Guy ("Uh-huh!" #1)
 * - 5.46-7.24s: Whip Left  -> Cap Guy (jahim_04) + 3x Neon Flashing "Coming Soon / JAHIM DAY" Sign
 * - 7.24-9.16s: Whip Right -> Shaka Duo (jahim_07) + Starburst + 3x Sequential Popping !!! ("Uh-huh!" #2)
 * - 9.16-12.02s: Whip Tight -> Exact 1:1 Mechanical Keystroke Typing "COMING SOON" (9.62-10.96s) -> Pull-Back Both Arrows!
 * - 12.02-14.75s: Wide Pull-Back -> Rhythmic "1 (13.40s) - 2 (13.85s) - 3 (14.30s)!" Punch-Zoom -> MASSIVE "WE ON GO!" DROP (14.75s)!
 * - 14.75-16.48s: Stage 2 Left -> Cap Side Profile (jahim_05) + 3x Neon Flashing "Get Ready / INFORMATICS" Sign
 * - 16.48-18.32s: Stage 2 Center -> Snap-Finger Hero (jahim_01) + Popping Front/Back Jahim (jahim_02, zips away at 18.24s)
 * - 18.32-20.14s: Stage 2 Right -> Arms-Crossed Duo (jahim_06) + Giant Real INFORMATIKA Hornet Flag + 3x Popping !!!
 * - 20.14-21.82s: Grand Final Wide Pull-Back -> Full Stage 2 Squad + Official Dual-Logo "COMING SOON • JAHIM DAY" Stamp!
 * - 21.82-23.50s: Center Zoom-Through -> Official UIN × HIMTI Outro Lockup + Pill -> 3D Flip-Out on Natural Reverb Tail!
 */
const CAM_KEYS: Array<{ t: number; cam: CamState }> = [
  { t: 0.0,   cam: { x: 960,  y: 540, scale: 1.0,  rot: 0.0 } },
  { t: 1.24,  cam: { x: 960,  y: 540, scale: 2.35, rot: 0.0 } },
  { t: 1.48,  cam: { x: 960,  y: 540, scale: 1.02, rot: 0.0 } },
  { t: 3.48,  cam: { x: 960,  y: 540, scale: 1.0,  rot: 0.0 } },
  // Beat 2: Whip Right -> Poster + Megaphone + Chill Guy (midpoint 3.60s)
  { t: 3.72,  cam: { x: 1475, y: 745, scale: 2.06, rot: 2.2 } },
  { t: 5.44,  cam: { x: 1495, y: 735, scale: 2.14, rot: 2.6 } },
  // Beat 3: Whip Left -> jahim_04 + 3x Flashing "Coming Soon / JAHIM DAY" Sign (midpoint 5.56s)
  { t: 5.68,  cam: { x: 455,  y: 385, scale: 1.88, rot: -2.0 } },
  { t: 7.24,  cam: { x: 472,  y: 378, scale: 1.96, rot: -1.4 } },
  // Beat 4: Whip Right -> jahim_07 Shaka Duo + Starburst + 3x Sequential !!! (midpoint 7.36s)
  { t: 7.48,  cam: { x: 1455, y: 405, scale: 1.86, rot: 1.8 } },
  { t: 9.16,  cam: { x: 1440, y: 398, scale: 1.94, rot: 2.2 } },
  // Beat 5A: Whip Tight onto EMPTY bottom arrow (midpoint 9.28s, lands cleanly at 9.42s BEFORE typing starts at 9.62s!)
  { t: 9.42,  cam: { x: 265,  y: 825, scale: 2.75, rot: -4.6 } },
  { t: 10.96, cam: { x: 450,  y: 842, scale: 2.68, rot: -2.6 } },
  // Beat 5B: Pull-Back to frame BOTH Street Signs cleanly centered ("JAHIM DAY" / "COMING SOON")
  { t: 11.22, cam: { x: 365,  y: 775, scale: 2.1,  rot: 0.0 } },
  { t: 12.02, cam: { x: 372,  y: 770, scale: 2.15, rot: 0.4 } },
  // Beat 6: Wide Pull-Back (midpoint 12.14s) -> Rhythmic "1 (13.40) - 2 (13.85) - 3 (14.30)!" Punch-Zoom -> DROP (14.75)!
  { t: 12.28, cam: { x: 960,  y: 540, scale: 1.0,  rot: 0.0 } },
  { t: 13.34, cam: { x: 960,  y: 540, scale: 1.02, rot: 0.0 } },
  { t: 13.48, cam: { x: 960,  y: 535, scale: 1.13, rot: -0.8 } },
  { t: 13.78, cam: { x: 960,  y: 535, scale: 1.11, rot: -0.5 } },
  { t: 13.93, cam: { x: 960,  y: 530, scale: 1.24, rot: 0.8 } },
  { t: 14.23, cam: { x: 960,  y: 530, scale: 1.22, rot: 0.5 } },
  { t: 14.38, cam: { x: 960,  y: 525, scale: 1.38, rot: -1.2 } },
  { t: 14.75, cam: { x: 960,  y: 525, scale: 1.44, rot: -1.6 } },
  // Beat 7 (Stage 2): Whip Left -> jahim_05 Side Profile + 3x Flashing "Get Ready / INFORMATICS" Sign (midpoint 14.96s)
  { t: 15.10, cam: { x: 460,  y: 385, scale: 1.88, rot: -2.0 } },
  { t: 16.48, cam: { x: 478,  y: 378, scale: 1.96, rot: -1.4 } },
  // Beat 8 (Stage 2): Whip Center -> jahim_01 Snap-Finger Hero + Floating Front & Back Jahim (midpoint 16.60s)
  { t: 16.72, cam: { x: 960,  y: 525, scale: 1.56, rot: 0.6 } },
  { t: 18.32, cam: { x: 960,  y: 515, scale: 1.64, rot: -0.4 } },
  // Beat 9 (Stage 2): Whip Right -> jahim_06 Arms-Crossed Duo + Giant INFORMATIKA Hornet Flag + 3x !!! (midpoint 18.44s)
  { t: 18.56, cam: { x: 1475, y: 420, scale: 1.66, rot: 1.6 } },
  { t: 20.14, cam: { x: 1465, y: 412, scale: 1.72, rot: 2.0 } },
  // Beat 10 (Stage 2): Grand Final Wide Pull-Back + Dual-Logo "COMING SOON • JAHIM DAY" Ribbon Stamp (midpoint 20.26s)
  { t: 20.42, cam: { x: 960,  y: 540, scale: 1.03, rot: 0.0 } },
  { t: 21.82, cam: { x: 960,  y: 540, scale: 1.0,  rot: 0.0 } },
  // Beat 11: Fast Center Zoom-Through -> Outro Official UIN × HIMTI Logo + Pill -> Clean Wall Finish!
  { t: 22.06, cam: { x: 960,  y: 500, scale: 3.3,  rot: 0.0 } },
  { t: 23.5,  cam: { x: 960,  y: 540, scale: 1.0,  rot: 0.0 } },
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
  const isStage2 = sec >= 14.75;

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

  // Intro Official Dual Logo (UIN × HIMTI) 3D Flip-In (0.14s -> 0.48s) & Zoom-Out Punch (1.18s -> 1.34s)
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

  // Outro Official Dual Logo (UIN × HIMTI) + "COMING SOON • JAHIM DAY" Pill -> 3D Flip-Out (22.92s -> 23.26s)
  const outroLogoVisible = sec >= 21.96 && sec <= 23.28;
  const outroRotY = interpolate(sec, [22.92, 23.26], [0, -90], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_WHIP,
  });
  const outroScale = interpolate(sec, [21.96, 22.2], [1.58, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_SNAP,
  });
  const outroOp = interpolate(sec, [21.96, 22.08], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const outroTagOp = interpolate(sec, [22.14, 22.34, 22.8, 22.98], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Hanging marquee neon flashes locked 1:1 to mech_switch SFX (5.90, 6.35, 6.80 | 15.30, 15.75, 16.20)
  const signFlash = Math.max(
    evalPulse(sec, isStage2 ? SIGN_FLASH_TIMES_S2 : SIGN_FLASH_TIMES_S1, 0.22),
    bass * 0.1,
  );
  const signSway = Math.sin(sec * 2.8) * 1.3;
  const starburstSpin = sec * 28;

  // 3x Sequential Exclamation Marks (!!! locked 1:1 to 3 ascending pop SFX in Beat 4 & Beat 9!)
  const bangPops: [number, number, number] = !isStage2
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

  // EXACT 1:1 TYPING SYNC FOR "COMING SOON" (locked to COMING_SOON_CHAR_TIMES + blinking caret!)
  const isTypingWindow = sec >= 9.16 && sec < 10.96;
  const bottomLetters = isTypingWindow
    ? COMING_SOON_CHAR_TIMES.filter((t) => sec >= t).length
    : 11;
  const showCaret = sec >= 9.42 && sec < 10.96;
  const caretOpacity = Math.sin(sec * 22) > -0.25 ? 1 : 0.15;

  // Stage 2 Beat 8 floating Jahim Front/Back design pop (locked to pop_med at 16.86s & 17.12s, zip_out at 18.24s!)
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

  // Stage 2 Beat 10 Grand Dual-Logo "COMING SOON • JAHIM DAY" Final Ribbon Stamp (20.40s -> 21.85s)
  const stampIn = interpolate(sec, [20.4, 20.68], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_SNAP,
  });
  const stampOut = interpolate(sec, [21.66, 21.88], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stampOp = Math.min(stampIn, stampOut);

  // Brief bright transition flash on "1-2-3" hits & MASSIVE 14.75s "WE ON GO!" drop!
  const countdownFlash = evalPulse(sec, [13.4, 13.85, 14.3], 0.12) * 0.14;
  const swapFlash = Math.max(
    countdownFlash,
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
    <AbsoluteFill style={{ backgroundColor: "#081424", overflow: "hidden" }}>
      <Audio src={staticFile("jahim-coming-soon-23s.mp3")} />

      <svg width={0} height={0} style={{ position: "absolute" }}>
        <defs>
          <filter id="ae-whip-blur" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation={`${blurX.toFixed(2)} ${blurY.toFixed(2)}`} />
          </filter>
        </defs>
      </svg>

      {/* INTRO / OUTRO CLEAN CAMPUS BRICK WALL + 3D FLIP OFFICIAL UIN × HIMTI DUAL LOGO LOCKUP */}
      {collageOp < 0.99 && (
        <AbsoluteFill style={{ perspective: 1200 }}>
          <Img
            src={staticFile("campus_bg.jpg")}
            style={{
              width: 1920,
              height: 1080,
              objectFit: "cover",
              transform: `scale(${(1.02 + Math.sin(sec * 0.9) * 0.01).toFixed(4)})`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at 50% 50%, transparent 52%, rgba(6, 16, 32, 0.34) 100%)",
            }}
          />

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
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 44,
                  filter: "drop-shadow(0 18px 28px rgba(2, 6, 23, 0.48))",
                }}
              >
                <Img src={staticFile("uin_logo.png")} style={{ width: 320, height: 320, objectFit: "contain" }} />
                <div
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 78,
                    color: "#FFFFFF",
                    textShadow: "0 6px 18px rgba(8, 28, 54, 0.65)",
                  }}
                >
                  ×
                </div>
                <Img src={staticFile("himti_logo.png")} style={{ width: 325, height: 325, objectFit: "contain" }} />
              </div>
              <div
                style={{
                  marginTop: 22,
                  padding: "10px 30px",
                  borderRadius: 999,
                  background: "rgba(8, 28, 54, 0.88)",
                  border: "3px solid #FFFFFF",
                  fontFamily: FONTS.sans,
                  fontSize: 24,
                  fontWeight: 800,
                  letterSpacing: 3.5,
                  color: "#E0F2FE",
                  boxShadow: "0 10px 22px rgba(2, 6, 23, 0.45)",
                }}
              >
                HIMTI UIN SYARIF HIDAYATULLAH JAKARTA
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
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 42,
                  filter: "drop-shadow(0 18px 28px rgba(2, 6, 23, 0.48))",
                }}
              >
                <Img src={staticFile("uin_logo.png")} style={{ width: 305, height: 305, objectFit: "contain" }} />
                <div
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 74,
                    color: "#FFFFFF",
                    textShadow: "0 6px 18px rgba(8, 28, 54, 0.65)",
                  }}
                >
                  ×
                </div>
                <Img src={staticFile("himti_logo.png")} style={{ width: 310, height: 310, objectFit: "contain" }} />
              </div>

              {outroTagOp > 0.01 && (
                <div
                  style={{
                    marginTop: 26,
                    opacity: outroTagOp,
                    padding: "14px 42px",
                    borderRadius: 999,
                    background: "rgba(8, 28, 54, 0.92)",
                    border: "3.5px solid #FFFFFF",
                    fontFamily: FONTS.display,
                    fontSize: 44,
                    letterSpacing: 4,
                    color: "#FFE432",
                    boxShadow: "0 12px 24px rgba(2, 6, 23, 0.52)",
                  }}
                >
                  COMING SOON • JAHIM DAY
                </div>
              )}
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* MAIN 3D LAYERED PARALLAX COLLAGE WORLD (STAGE 1: 1.24-14.75s | STAGE 2: 14.75-22.06s) */}
      {collageOp > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: collageOp,
            filter: useWhipBlur ? "url(#ae-whip-blur)" : undefined,
          }}
        >
          {/* DEPTH PLANE 0: Clean Terracotta Brick Campus Corner Backdrop */}
          <AbsoluteFill style={{ transformOrigin: "0 0", transform: layerTransform(0.76) }}>
            <Img
              src={staticFile("campus_bg.jpg")}
              style={{ position: "absolute", left: -180, top: -100, width: 2280, height: 1280, objectFit: "cover" }}
            />
          </AbsoluteFill>

          {/* DEPTH PLANE 1: Mid-Back Props */}
          <AbsoluteFill style={{ transformOrigin: "0 0", transform: layerTransform(0.92) }}>
            <div style={{ position: "absolute", left: 118, top: 76 }}>
              <HangingInformaticsSign
                topLine={isStage2 ? "Get Ready" : "Coming Soon"}
                mainLine={isStage2 ? "INFORMATICS" : "JAHIM DAY"}
                flashIntensity={signFlash}
                swayDeg={signSway}
              />
            </div>

            {!isStage2 ? (
              <div style={{ position: "absolute", left: 1165, top: 68 }}>
                <ComicStarburstAndBang spinDeg={starburstSpin} bangPops={bangPops} />
              </div>
            ) : (
              <>
                <div style={{ position: "absolute", left: 1165, top: 68, opacity: 0.92 }}>
                  <ComicStarburstAndBang spinDeg={starburstSpin} bangPops={bangPops} accentColor="#0B2545" />
                </div>
                <div style={{ position: "absolute", left: 1255, top: 96 }}>
                  <FramedHornetFlagBanner swayDeg={Math.sin(sec * 2.2) * 1.1} />
                </div>
              </>
            )}
          </AbsoluteFill>

          {/* DEPTH PLANE 2: All 8/8 Real Photo Cutout Subjects */}
          <AbsoluteFill style={{ transformOrigin: "0 0", transform: layerTransform(1.0) }}>
            {!isStage2 ? (
              <>
                {/* STAGE 1 LEFT: jahim_04 */}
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
                    filter: "drop-shadow(0 16px 24px rgba(2,6,23,0.5))",
                  }}
                />
                {/* STAGE 1 RIGHT: jahim_07 */}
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
                    filter: "drop-shadow(0 16px 24px rgba(2,6,23,0.5))",
                  }}
                />
                {/* STAGE 1 CENTER: jahim_00 */}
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
                    filter: "drop-shadow(0 20px 30px rgba(2,6,23,0.58))",
                  }}
                />
              </>
            ) : (
              <>
                {/* STAGE 2 LEFT: jahim_05 */}
                <Img
                  src={staticFile("person_side.png")}
                  style={{
                    position: "absolute",
                    left: 175,
                    top: 252 + Math.sin(sec * 3.1) * 5,
                    width: 590,
                    height: 838,
                    objectFit: "contain",
                    objectPosition: "50% 100%",
                    filter: "drop-shadow(0 16px 24px rgba(2,6,23,0.5))",
                  }}
                />
                {/* STAGE 2 RIGHT: jahim_06 */}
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
                    filter: "drop-shadow(0 16px 24px rgba(2,6,23,0.52))",
                  }}
                />
                {/* STAGE 2 BEAT 8 FLOATING FRONT & BACK JAHIM (jahim_02, zips cleanly away before Beat 9!) */}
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
                      filter: "drop-shadow(0 14px 22px rgba(2,6,23,0.58))",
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
                      filter: "drop-shadow(0 14px 22px rgba(2,6,23,0.58))",
                    }}
                  />
                )}
                {/* STAGE 2 CENTER: jahim_01 */}
                <Img
                  src={staticFile("person_alt.png")}
                  style={{
                    position: "absolute",
                    left: 615,
                    top: 190 + Math.sin(sec * 3.1 + 0.8) * 5,
                    width: 695,
                    height: 900,
                    objectFit: "contain",
                    objectPosition: "50% 100%",
                    filter: "drop-shadow(0 20px 30px rgba(2,6,23,0.58))",
                  }}
                />
              </>
            )}
          </AbsoluteFill>

          {/* DEPTH PLANE 3: Foreground 3D Props */}
          <AbsoluteFill style={{ transformOrigin: "0 0", transform: layerTransform(1.14) }}>
            <div style={{ position: "absolute", left: 100, top: 585 }}>
              <StreetSignpost
                bottomLettersVisible={bottomLetters}
                showCaret={showCaret}
                caretOpacity={caretOpacity}
              />
            </div>

            {/* Chill Guy (jahim_03) visible in BOTH Stage 1 & Stage 2! */}
            <Img
              src={staticFile("chill_guy.png")}
              style={{
                position: "absolute",
                left: 1685,
                top: 680 + Math.sin(sec * 4.2) * 6,
                width: 210,
                height: 335,
                objectFit: "contain",
                transform: "rotate(-6deg)",
                filter: "drop-shadow(0 14px 22px rgba(2,6,23,0.58))",
              }}
            />

            {!isStage2 && (
              <>
                <div style={{ position: "absolute", left: 1415, top: 585 + Math.sin(sec * 3.4 + 0.6) * 5 }}>
                  <JahimShowcasePosterCard />
                </div>
                <div style={{ position: "absolute", left: 1175, top: 675, transform: "scale(0.88)" }}>
                  <EssentialMegaphone bassPulse={bass} />
                </div>
              </>
            )}
          </AbsoluteFill>

          {/* GRAND STAGE 2 CLIMAX STAMP (Beat 10: 20.40s - 21.88s) — BOTH Official UIN & HIMTI Logos! */}
          {stampOp > 0.01 && (
            <div
              style={{
                position: "absolute",
                left: 650,
                width: 990,
                bottom: 48,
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
                  padding: "14px 28px",
                  borderRadius: 22,
                  background: "linear-gradient(135deg, rgba(8,28,54,0.95) 0%, rgba(15,76,129,0.94) 100%)",
                  border: "4px solid #FFFFFF",
                  boxShadow: "0 20px 44px rgba(2, 6, 23, 0.72)",
                }}
              >
                <Img src={staticFile("uin_logo.png")} style={{ width: 58, height: 58, objectFit: "contain" }} />
                <div style={{ textAlign: "center" }}>
                  <div
                    style={{
                      fontFamily: FONTS.display,
                      fontSize: 46,
                      color: "#FFE432",
                      letterSpacing: 3,
                      lineHeight: 1.0,
                    }}
                  >
                    COMING SOON • JAHIM DAY
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 18,
                      fontWeight: 800,
                      color: "#E0F2FE",
                      letterSpacing: 1.8,
                      marginTop: 4,
                    }}
                  >
                    HIMTI • TEKNIK INFORMATIKA UIN JAKARTA
                  </div>
                </div>
                <Img src={staticFile("himti_logo.png")} style={{ width: 60, height: 60, objectFit: "contain" }} />
              </div>
            </div>
          )}

          {/* Crisp Brief Flash on 1-2-3 Buildup & Massive 14.75s "WE ON GO!" Drop! */}
          {swapFlash > 0.01 && (
            <AbsoluteFill style={{ backgroundColor: "#E0F2FE", opacity: swapFlash }} />
          )}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
