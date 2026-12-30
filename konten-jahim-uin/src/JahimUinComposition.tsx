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

interface CamState {
  x: number;
  y: number;
  scale: number;
  rot: number;
}

/**
 * 18.0-SECOND SEAMLESS LOOP — "COMING SOON • JAHIM DAY" (ALL 8/8 REAL PHOTOS + OFFICIAL UIN LOGO!)
 *
 * STAGE 1 (0.85s - 8.85s): jahim_04 (Left), jahim_00 (Center), jahim_07 (Right Shaka Duo), jahim_02 (Poster), jahim_03 (Chill Guy)
 * - 0.00-0.88s: Clean Campus Brick Wall + Official UIN Logo 3D Flip-In
 * - 0.88-1.85s: Snap Zoom-Out -> Full Wide Stage 1
 * - 1.85-3.15s: Whip Right -> Megaphone + Jahim Day Poster (jahim_02) + Chill Guy (jahim_03)
 * - 3.15-4.55s: Whip Left  -> Cap Guy (jahim_04) + Flashing "Coming Soon / JAHIM DAY" Marquee Sign
 * - 4.55-5.95s: Whip Right -> Shaka Duo (jahim_07) + Spinning Starburst + Popping !!!
 * - 5.95-7.80s: Whip Tight -> Street Signpost "JAHIM DAY / COMING SOON" (letter-by-letter sweep + dual reveal)
 * - 7.80-8.85s: Wide Pull-Back -> Whip-Drop Punch into Stage 2!
 *
 * STAGE 2 (8.85s - 16.05s): jahim_05 (Left Side Profile), jahim_01 (Center Snap Pose), jahim_06 (Right Arms-Crossed Duo + Hornet Flag!)
 * - 8.85-10.50s: Whip Left   -> Cap Side Profile (jahim_05) + Flashing "Get Ready / INFORMATICS" Sign
 * - 10.50-11.95s: Whip Center -> Cool Snap Pose (jahim_01) flanked by Floating Real Front & Back Jahim (jahim_02)
 * - 11.95-13.50s: Whip Right  -> Arms-Crossed Duo (jahim_06) + Giant Real INFORMATIKA Hornet Flag + Chill Guy
 * - 13.50-15.85s: Grand Final Pull-Back -> Full Stage 2 Squad + Bold "COMING SOON • JAHIM DAY" Stamp!
 * - 15.85-18.00s: Whip-Zoom Through Center -> Official UIN Logo 3D Flip-Out -> Clean Wall Seamless Loop!
 */
const CAM_KEYS: Array<{ t: number; cam: CamState }> = [
  { t: 0.0,   cam: { x: 960,  y: 540, scale: 1.0,  rot: 0.0 } },
  { t: 0.84,  cam: { x: 960,  y: 540, scale: 2.35, rot: 0.0 } },
  { t: 1.08,  cam: { x: 960,  y: 540, scale: 1.02, rot: 0.0 } },
  { t: 1.82,  cam: { x: 960,  y: 540, scale: 1.0,  rot: 0.0 } },
  // Beat 2: Whip Right -> Megaphone + Jahim Day Poster + Chill Guy
  { t: 2.06,  cam: { x: 1475, y: 745, scale: 2.06, rot: 2.2 } },
  { t: 3.12,  cam: { x: 1495, y: 735, scale: 2.14, rot: 2.6 } },
  // Beat 3: Whip Left -> jahim_04 + Flashing "Coming Soon / JAHIM DAY" Sign
  { t: 3.36,  cam: { x: 455,  y: 385, scale: 1.88, rot: -2.0 } },
  { t: 4.52,  cam: { x: 472,  y: 378, scale: 1.96, rot: -1.4 } },
  // Beat 4: Whip Right -> jahim_07 Shaka Duo + Spinning Starburst + !!!
  { t: 4.76,  cam: { x: 1455, y: 405, scale: 1.86, rot: 1.8 } },
  { t: 5.92,  cam: { x: 1440, y: 398, scale: 1.94, rot: 2.2 } },
  // Beat 5A: Tight sweep across Bottom Arrow Sign ("COMING SOON" letter-by-letter!)
  { t: 6.16,  cam: { x: 255,  y: 830, scale: 3.05, rot: -5.2 } },
  { t: 6.78,  cam: { x: 465,  y: 845, scale: 2.88, rot: -3.0 } },
  // Beat 5B: Frame BOTH Street Signs cleanly centered ("JAHIM DAY" / "COMING SOON")
  { t: 7.02,  cam: { x: 365,  y: 775, scale: 2.1,  rot: 0.0 } },
  { t: 7.78,  cam: { x: 372,  y: 770, scale: 2.15, rot: 0.4 } },
  // Beat 6: Wide Pull-Back -> Whip-Drop Punch at 8.85s into Stage 2!
  { t: 8.08,  cam: { x: 960,  y: 540, scale: 1.02, rot: 0.0 } },
  { t: 8.68,  cam: { x: 960,  y: 540, scale: 1.05, rot: 0.0 } },
  { t: 8.88,  cam: { x: 960,  y: 540, scale: 1.38, rot: -1.5 } },
  // Beat 7 (Stage 2): Whip Left -> jahim_05 Side Profile + Flashing "Get Ready / INFORMATICS" Sign
  { t: 9.22,  cam: { x: 460,  y: 385, scale: 1.88, rot: -2.0 } },
  { t: 10.46, cam: { x: 478,  y: 378, scale: 1.96, rot: -1.4 } },
  // Beat 8 (Stage 2): Whip Center -> jahim_01 Snap-Finger Hero + Floating Front & Back Jahim Design!
  { t: 10.72, cam: { x: 960,  y: 525, scale: 1.56, rot: 0.6 } },
  { t: 11.92, cam: { x: 960,  y: 515, scale: 1.64, rot: -0.4 } },
  // Beat 9 (Stage 2): Whip Right -> jahim_06 Arms-Crossed Duo + Giant INFORMATIKA Hornet Flag + Chill Guy!
  { t: 12.16, cam: { x: 1475, y: 420, scale: 1.66, rot: 1.6 } },
  { t: 13.46, cam: { x: 1465, y: 412, scale: 1.72, rot: 2.0 } },
  // Beat 10: Grand Final Wide Pull-Back -> Full Stage 2 Squad + "COMING SOON • JAHIM DAY" Ribbon Stamp!
  { t: 13.78, cam: { x: 960,  y: 540, scale: 1.03, rot: 0.0 } },
  { t: 15.82, cam: { x: 960,  y: 540, scale: 1.0,  rot: 0.0 } },
  // Beat 11: Fast Zoom-Through straight into Center -> Outro Official UIN Logo Loop!
  { t: 16.08, cam: { x: 960,  y: 500, scale: 3.3,  rot: 0.0 } },
  { t: 18.0,  cam: { x: 960,  y: 540, scale: 1.0,  rot: 0.0 } },
];

function evalCam(sec: number): CamState {
  if (sec <= CAM_KEYS[0].t) return CAM_KEYS[0].cam;
  for (let i = 0; i < CAM_KEYS.length - 1; i++) {
    const a = CAM_KEYS[i];
    const b = CAM_KEYS[i + 1];
    if (sec >= a.t && sec <= b.t) {
      const span = Math.max(0.001, b.t - a.t);
      const raw = (sec - a.t) / span;
      const t = span <= 0.36 ? EASE_WHIP(raw) : EASE_SNAP(raw);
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

export const JahimUinComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const sec = frame / FPS;
  const { bass } = sampleFft(frame);

  const cam = evalCam(sec);
  const prevCam = evalCam(Math.max(0, sec - 1 / FPS));
  const vx = Math.abs(cam.x - prevCam.x) * FPS;
  const vy = Math.abs(cam.y - prevCam.y) * FPS;
  const vs = Math.abs(cam.scale - prevCam.scale) * FPS;

  const isCollageActive = sec >= 0.84 && sec <= 16.08;
  const isStage2 = sec >= 8.85;

  // Apply SVG directional blur ONLY during rapid camera whips (fast 60 FPS render + authentic AE whip blur!)
  const blurX = isCollageActive ? Math.min(26, vx * 0.0072 + vs * 2.1) : 0;
  const blurY = isCollageActive ? Math.min(9, vy * 0.0038 + vs * 1.4) : 0;
  const useWhipBlur = blurX > 2.2 || blurY > 2.2;

  const collageOp =
    sec < 0.84 || sec > 16.08
      ? 0
      : Math.min(
          interpolate(sec, [0.84, 0.94], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          interpolate(sec, [15.96, 16.08], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        );

  // Intro UIN Logo 3D Flip-In (0.14s -> 0.44s) & Zoom-Out Punch (0.78s -> 0.92s)
  const introLogoVisible = sec >= 0.14 && sec <= 0.92;
  const introRotY = interpolate(sec, [0.14, 0.44], [90, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_SNAP,
  });
  const introScale =
    sec < 0.78
      ? interpolate(sec, [0.14, 0.36, 0.48], [0.75, 1.07, 1.0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_SNAP,
        })
      : interpolate(sec, [0.78, 0.92], [1.0, 2.6], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_WHIP,
        });
  const introOp = interpolate(sec, [0.8, 0.92], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Outro UIN Logo Pop-In (16.00s) + "COMING SOON • JAHIM DAY" Tag -> 3D Flip-Out (16.95s -> 17.28s) -> Clean Wall Loop!
  const outroLogoVisible = sec >= 16.0 && sec <= 17.3;
  const outroRotY = interpolate(sec, [16.95, 17.28], [0, -90], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_WHIP,
  });
  const outroScale = interpolate(sec, [16.0, 16.24], [1.62, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_SNAP,
  });
  const outroOp = interpolate(sec, [16.0, 16.12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const outroTagOp = interpolate(sec, [16.18, 16.38, 16.82, 17.0], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Prop micro-animations synced to beats
  const signFlash =
    (sec >= 3.48 && sec <= 4.12)
      ? Math.max(0, Math.sin(((sec - 3.48) / 0.19) * Math.PI))
      : (sec >= 9.38 && sec <= 10.02)
        ? Math.max(0, Math.sin(((sec - 9.38) / 0.19) * Math.PI))
        : bass * 0.12;
  const signSway = Math.sin(sec * 2.8) * 1.3;
  const starburstSpin = sec * 28;

  const bangPop =
    sec < 4.72
      ? 0.92 + bass * 0.08
      : interpolate(sec, [4.72, 4.9, 5.08], [0.55, 1.18, 1.0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_SNAP,
        });

  const bottomLetters =
    sec >= 5.95 && sec <= 6.82
      ? interpolate(sec, [6.12, 6.76], [0, 11], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 11;

  // Stage 2 Beat 8 floating Jahim Front/Back design pop around jahim_01 (zips out cleanly before Beat 9!)
  const designOut = interpolate(sec, [11.86, 12.08], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const designPopL =
    Math.min(
      interpolate(sec, [10.62, 10.92], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE_SNAP,
      }),
      designOut,
    );
  const designPopR =
    Math.min(
      interpolate(sec, [10.78, 11.08], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE_SNAP,
      }),
      designOut,
    );

  // Stage 2 Beat 10 Grand "COMING SOON • JAHIM DAY" Final Ribbon Stamp (13.80s -> 15.80s)!
  const stampIn = interpolate(sec, [13.78, 14.08], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_SNAP,
  });
  const stampOut = interpolate(sec, [15.65, 15.88], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stampOp = Math.min(stampIn, stampOut);

  // Brief bright transition flash right on the 8.85s Stage 1 -> Stage 2 swap!
  const swapFlash = interpolate(sec, [8.76, 8.86, 9.0], [0, 0.45, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const layerTransform = (depth: number) => {
    const dx = (960 - cam.x) * depth;
    const dy = (540 - cam.y) * depth;
    const sc = 1 + (cam.scale - 1) * (0.72 + depth * 0.28);
    return `translate(960px, 540px) rotate(${cam.rot.toFixed(2)}deg) scale(${sc.toFixed(4)}) translate(${(dx - 960).toFixed(1)}px, ${(dy - 540).toFixed(1)}px)`;
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#081424", overflow: "hidden" }}>
      <Audio src={staticFile("jahim-coming-soon-18s.mp3")} />

      <svg width={0} height={0} style={{ position: "absolute" }}>
        <defs>
          <filter id="ae-whip-blur" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation={`${blurX.toFixed(2)} ${blurY.toFixed(2)}`} />
          </filter>
        </defs>
      </svg>

      {/* INTRO / OUTRO CLEAN CAMPUS BRICK WALL + 3D FLIP OFFICIAL UIN LOGO */}
      {collageOp < 0.99 && (
        <AbsoluteFill style={{ perspective: 1100 }}>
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
                left: 960 - 210,
                top: 540 - 210,
                width: 420,
                height: 420,
                opacity: introOp,
                transform: `scale(${introScale.toFixed(4)}) rotateY(${introRotY.toFixed(2)}deg)`,
                filter: "drop-shadow(0 18px 28px rgba(2, 6, 23, 0.48))",
              }}
            >
              <Img src={staticFile("uin_logo.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
            </div>
          )}

          {outroLogoVisible && (
            <>
              <div
                style={{
                  position: "absolute",
                  left: 960 - 205,
                  top: 495 - 205,
                  width: 410,
                  height: 410,
                  opacity: outroOp,
                  transform: `scale(${outroScale.toFixed(4)}) rotateY(${outroRotY.toFixed(2)}deg)`,
                  filter: "drop-shadow(0 18px 28px rgba(2, 6, 23, 0.48))",
                }}
              >
                <Img src={staticFile("uin_logo.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
              </div>
              {outroTagOp > 0.01 && (
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: 726,
                    display: "flex",
                    justifyContent: "center",
                    opacity: outroTagOp,
                  }}
                >
                  <div
                    style={{
                      padding: "14px 40px",
                      borderRadius: 999,
                      background: "rgba(8, 28, 54, 0.92)",
                      border: "3.5px solid #FFFFFF",
                      fontFamily: FONTS.display,
                      fontSize: 42,
                      letterSpacing: 4,
                      color: "#FFE432",
                      boxShadow: "0 12px 24px rgba(2, 6, 23, 0.52)",
                    }}
                  >
                    COMING SOON • JAHIM DAY
                  </div>
                </div>
              )}
            </>
          )}
        </AbsoluteFill>
      )}

      {/* MAIN 3D LAYERED PARALLAX COLLAGE WORLD (STAGE 1: 0.84-8.85s | STAGE 2: 8.85-16.08s) */}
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
                <ComicStarburstAndBang spinDeg={starburstSpin} bangPop={bangPop} />
              </div>
            ) : (
              <>
                <div style={{ position: "absolute", left: 1165, top: 68, opacity: 0.85 }}>
                  <ComicStarburstAndBang spinDeg={starburstSpin} bangPop={1} accentColor="#0B2545" />
                </div>
                {/* Stage 2 Hero Backdrop: Real INFORMATIKA Hornet Flag Banner behind Arms-Crossed Duo! */}
                <div style={{ position: "absolute", left: 1255, top: 96 }}>
                  <FramedHornetFlagBanner swayDeg={Math.sin(sec * 2.2) * 1.1} />
                </div>
              </>
            )}
          </AbsoluteFill>

          {/* DEPTH PLANE 2: Real Cutout Subjects (Stage 1: jahim_04, jahim_00, jahim_07 | Stage 2: jahim_05, jahim_01, jahim_06!) */}
          <AbsoluteFill style={{ transformOrigin: "0 0", transform: layerTransform(1.0) }}>
            {!isStage2 ? (
              <>
                {/* STAGE 1 LEFT: jahim_04 (Cap guy looking right) */}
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
                {/* STAGE 1 RIGHT: jahim_07 (Shaka Duo 🤙) */}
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
                {/* STAGE 1 CENTER: jahim_00 (Glasses hero) */}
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
                {/* STAGE 2 LEFT: jahim_05 (Sharp Cap Side Profile!) */}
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
                {/* STAGE 2 RIGHT: jahim_06 (Arms-Crossed Duo under the Real Hornet Flag!) */}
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
                {/* STAGE 2 BEAT 8 FLOATING FRONT & BACK JAHIM DESIGNS (jahim_02.jpg) flanking Center Hero! */}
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
                {/* STAGE 2 CENTER: jahim_01 (Cool Snap-Finger Glasses Pose!) */}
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
              <StreetSignpost bottomLettersVisible={bottomLetters} />
            </div>

            {/* Playful Chill Guy Jahim (jahim_03.jpg) visible in BOTH Stage 1 & Stage 2! */}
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

          {/* GRAND STAGE 2 CLIMAX STAMP (Beat 10: 13.78s - 15.88s) — Clear of Signpost (left) & Chill Guy (right)! */}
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
                  gap: 20,
                  padding: "14px 32px",
                  borderRadius: 22,
                  background: "linear-gradient(135deg, rgba(8,28,54,0.95) 0%, rgba(15,76,129,0.94) 100%)",
                  border: "4px solid #FFFFFF",
                  boxShadow: "0 20px 44px rgba(2, 6, 23, 0.72)",
                }}
              >
                <Img src={staticFile("uin_logo.png")} style={{ width: 60, height: 60, objectFit: "contain" }} />
                <div>
                  <div
                    style={{
                      fontFamily: FONTS.display,
                      fontSize: 48,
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
                      fontSize: 19,
                      fontWeight: 800,
                      color: "#E0F2FE",
                      letterSpacing: 2.0,
                      marginTop: 4,
                    }}
                  >
                    TEKNIK INFORMATIKA • UIN SYARIF HIDAYATULLAH JAKARTA
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Crisp Brief White Flash on Stage 1 -> Stage 2 Beat Swap (8.85s) */}
          {swapFlash > 0.01 && (
            <AbsoluteFill style={{ backgroundColor: "#E0F2FE", opacity: swapFlash }} />
          )}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
