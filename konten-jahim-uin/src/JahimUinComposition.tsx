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
  HangingInformaticsSign,
  JahimShowcasePosterCard,
  StreetSignpost,
} from "./components/JahimProps";
import { sampleFft } from "./data/fftData";
import { FPS } from "./Root";

const EASE_SNAP = Easing.bezier(0.22, 1, 0.36, 1);
const EASE_WHIP = Easing.bezier(0.76, 0, 0.24, 1);

interface CamState {
  x: number;     // World focal point X (0..1920)
  y: number;     // World focal point Y (0..1080)
  scale: number; // Camera zoom
  rot: number;   // Subtle Dutch camera tilt (deg)
}

/**
 * Exact 3D Camera Whip-Pan & Zoom Path mirroring ref_jahim.mp4 (0.00s - 10.00s seamless loop!)
 * - 0.85-1.40s: Full Wide 3D Collage Stage
 * - 1.40-2.15s: Fast Whip-Pan RIGHT -> Megaphone + Jahim Poster Card + Right Duo
 * - 2.15-3.20s: Fast Whip-Pan LEFT  -> Left Cap Guy + Flashing "We're INFORMATICS" Sign
 * - 3.20-4.25s: Fast Whip-Pan RIGHT -> Right Shaka Duo + Spinning Starburst + Popping !!! + Chill Guy
 * - 4.25-5.12s: Fast Whip-Zoom      -> Tight track across Bottom Street Sign ("UIN JAKARTA" letter reveal!)
 * - 5.12-6.15s: Crisp Pull-Back     -> Both Angled Street Signs ("TEKNIK INFORMATIKA" + "UIN JAKARTA")
 * - 6.15-7.80s: Hero Wide Pull-Back -> Entire Living 3D Collage Stage
 * - 7.80-8.08s: Fast Zoom-Through   -> Straight into Center Subject -> loops to UIN Logo!
 */
const CAM_KEYS: Array<{ t: number; cam: CamState }> = [
  { t: 0.0,  cam: { x: 960,  y: 540, scale: 1.0,  rot: 0.0 } },
  { t: 0.82, cam: { x: 960,  y: 540, scale: 2.35, rot: 0.0 } },
  { t: 1.04, cam: { x: 960,  y: 540, scale: 1.02, rot: 0.0 } },
  { t: 1.40, cam: { x: 960,  y: 540, scale: 1.0,  rot: 0.0 } },
  // Beat 2: Whip Right -> Megaphone + Jahim Poster Card + Chill Guy (right below Right Duo!)
  { t: 1.62, cam: { x: 1475, y: 745, scale: 2.08, rot: 2.4 } },
  { t: 2.12, cam: { x: 1500, y: 735, scale: 2.16, rot: 2.8 } },
  // Beat 3: Whip Left -> Left Cap Guy + Glowing "We're INFORMATICS" Sign (sign 100% inside frame!)
  { t: 2.34, cam: { x: 455,  y: 385, scale: 1.88, rot: -2.0 } },
  { t: 3.16, cam: { x: 472,  y: 378, scale: 1.96, rot: -1.4 } },
  // Beat 4: Whip Right -> Right Shaka Duo (BOTH FACES CLEAR!) + Spinning Starburst + Popping !!!
  { t: 3.38, cam: { x: 1455, y: 405, scale: 1.86, rot: 1.8 } },
  { t: 4.22, cam: { x: 1440, y: 398, scale: 1.94, rot: 2.2 } },
  // Beat 5A: Whip Tight onto Bottom Arrow Sign & Track Left -> Right as "UIN JAKARTA" punches in!
  { t: 4.44, cam: { x: 255,  y: 830, scale: 3.05, rot: -5.2 } },
  { t: 5.02, cam: { x: 465,  y: 845, scale: 2.88, rot: -3.0 } },
  // Beat 5B: Snap out slightly to frame BOTH Street Signs cleanly centered
  { t: 5.26, cam: { x: 365,  y: 775, scale: 2.10, rot: 0.0 } },
  { t: 6.14, cam: { x: 372,  y: 770, scale: 2.16, rot: 0.4 } },
  // Beat 6: Epic Pull-Back to Full Wide 3D Collage Stage
  { t: 6.46, cam: { x: 960,  y: 540, scale: 1.03, rot: 0.0 } },
  { t: 7.78, cam: { x: 960,  y: 540, scale: 1.0,  rot: 0.0 } },
  // Beat 7: Fast Whip-Zoom straight into Center Hero -> transitions to UIN Logo!
  { t: 8.04, cam: { x: 955,  y: 500, scale: 3.4,  rot: 0.0 } },
  { t: 10.0, cam: { x: 960,  y: 540, scale: 1.0,  rot: 0.0 } },
];

function evalCam(sec: number): CamState {
  if (sec <= CAM_KEYS[0].t) return CAM_KEYS[0].cam;
  for (let i = 0; i < CAM_KEYS.length - 1; i++) {
    const a = CAM_KEYS[i];
    const b = CAM_KEYS[i + 1];
    if (sec >= a.t && sec <= b.t) {
      const span = Math.max(0.001, b.t - a.t);
      const raw = (sec - a.t) / span;
      // Fast whip segments (< 0.35s) use punchy After Effects whip curve; holds drift smoothly!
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

  // Instantaneous camera state + velocity for REAL After Effects Directional Motion Blur!
  const cam = evalCam(sec);
  const prevCam = evalCam(Math.max(0, sec - 1 / FPS));
  const vx = Math.abs(cam.x - prevCam.x) * FPS;
  const vy = Math.abs(cam.y - prevCam.y) * FPS;
  const vs = Math.abs(cam.scale - prevCam.scale) * FPS;

  const isCollageActive = sec >= 0.84 && sec <= 8.05;
  const blurX = isCollageActive ? Math.min(28, vx * 0.0075 + vs * 2.2) : 0;
  const blurY = isCollageActive ? Math.min(10, vy * 0.004 + vs * 1.6) : 0;

  // Stage visibility: Intro UIN Logo (0.00 - 0.88s) | Main 3D Collage (0.84 - 8.05s) | Outro UIN Logo Loop (7.98 - 10.00s)
  const collageOp =
    sec < 0.84 || sec > 8.05
      ? 0
      : Math.min(
          interpolate(sec, [0.84, 0.94], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          interpolate(sec, [7.94, 8.05], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        );

  // Intro UIN Logo 3D Y-Axis Flip-In (0.14s -> 0.42s) & Zoom-Out Punch (0.78s -> 0.90s)
  const introLogoVisible = sec >= 0.14 && sec <= 0.92;
  const introRotY = interpolate(sec, [0.14, 0.42], [90, 0], {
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

  // Outro UIN Logo Pop-In (7.98s) & Exact 3D Y-Axis Flip-Out (8.82s -> 9.14s) -> Clean Empty Loop!
  const outroLogoVisible = sec >= 7.98 && sec <= 9.16;
  const outroRotY = interpolate(sec, [8.82, 9.14], [0, -90], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_WHIP,
  });
  const outroScale = interpolate(sec, [7.98, 8.22], [1.65, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_SNAP,
  });
  const outroOp = interpolate(sec, [7.98, 8.1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Prop micro-animations synced strictly to beats!
  // 1) Neon flash flicker on Hanging Sign during Beat 3 (2.45s - 2.95s, mirroring ref "We're OPEN"!)
  const signFlash =
    sec >= 2.46 && sec <= 2.98
      ? Math.max(
          0,
          Math.sin(((sec - 2.46) / 0.17) * Math.PI) * (sec < 2.82 ? 1 : 0.7),
        )
      : bass * 0.12;
  const signSway = Math.sin(sec * 2.8) * 1.4;

  // 2) Comic Starburst continuous spin + !!! pop on Beat 4 (3.35s)
  const starburstSpin = sec * 28;
  const bangPop =
    sec < 3.32
      ? 0.92 + bass * 0.08
      : interpolate(sec, [3.32, 3.5, 3.66], [0.55, 1.18, 1.0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_SNAP,
        });

  // 3) Bottom Street Sign ("UIN JAKARTA") letter-by-letter reveal during Beat 5A (4.42s -> 5.02s)!
  const bottomLetters =
    sec >= 4.25 && sec <= 5.04
      ? interpolate(sec, [4.38, 5.0], [0, 11], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 11;

  // Parallax helper: shifts layers by different depth multipliers relative to camera focal point
  const layerTransform = (depth: number) => {
    const dx = (960 - cam.x) * depth;
    const dy = (540 - cam.y) * depth;
    const sc = 1 + (cam.scale - 1) * (0.72 + depth * 0.28);
    return `translate(960px, 540px) rotate(${cam.rot.toFixed(2)}deg) scale(${sc.toFixed(4)}) translate(${(dx - 960).toFixed(1)}px, ${(dy - 540).toFixed(1)}px)`;
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#081424", overflow: "hidden" }}>
      {/* Beat-locked 10.00s reference audio + subtle CC0 whip-pan whooshes */}
      <Audio src={staticFile("jahim-audio-10s.mp3")} />

      {/* SVG Directional Motion-Blur Filter driven dynamically by real camera whip velocity! */}
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <defs>
          <filter id="ae-whip-blur" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation={`${blurX.toFixed(2)} ${blurY.toFixed(2)}`} />
          </filter>
        </defs>
      </svg>

      {/* ====================================================================
          INTRO / OUTRO CLEAN UIN JAKARTA ROOFTOP BACKDROP + 3D FLIP UIN LOGO
          ==================================================================== */}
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
          {/* Subtle warm cinema vignette */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at 50% 50%, transparent 52%, rgba(6, 16, 32, 0.36) 100%)",
            }}
          />

          {/* Official UIN Jakarta Logo (3D Y-axis Flip In!) */}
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
                filter: "drop-shadow(0 18px 30px rgba(2, 6, 23, 0.48))",
              }}
            >
              <Img
                src={staticFile("uin_logo.png")}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
          )}

          {/* Official UIN Jakarta Logo (Outro Pop + 3D Y-axis Flip Out for Seamless Loop!) */}
          {outroLogoVisible && (
            <div
              style={{
                position: "absolute",
                left: 960 - 210,
                top: 540 - 210,
                width: 420,
                height: 420,
                opacity: outroOp,
                transform: `scale(${outroScale.toFixed(4)}) rotateY(${outroRotY.toFixed(2)}deg)`,
                filter: "drop-shadow(0 18px 30px rgba(2, 6, 23, 0.48))",
              }}
            >
              <Img
                src={staticFile("uin_logo.png")}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* ====================================================================
          MAIN 3D LAYERED PARALLAX COLLAGE WORLD (0.84s - 8.05s)
          ==================================================================== */}
      {collageOp > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: collageOp,
            filter: blurX > 1.2 || blurY > 1.2 ? "url(#ae-whip-blur)" : undefined,
          }}
        >
          {/* DEPTH PLANE 0: Real UIN Jakarta FST Green-Dome Rooftop Panorama */}
          <AbsoluteFill style={{ transformOrigin: "0 0", transform: layerTransform(0.76) }}>
            <Img
              src={staticFile("campus_bg.jpg")}
              style={{
                position: "absolute",
                left: -180,
                top: -100,
                width: 2280,
                height: 1280,
                objectFit: "cover",
              }}
            />
          </AbsoluteFill>

          {/* DEPTH PLANE 1: Mid-Back Props (Hanging Sign Left + Spinning Starburst & !!! Right) */}
          <AbsoluteFill style={{ transformOrigin: "0 0", transform: layerTransform(0.92) }}>
            <div style={{ position: "absolute", left: 118, top: 76 }}>
              <HangingInformaticsSign flashIntensity={signFlash} swayDeg={signSway} />
            </div>
            <div style={{ position: "absolute", left: 1165, top: 68 }}>
              <ComicStarburstAndBang spinDeg={starburstSpin} bangPop={bangPop} />
            </div>
          </AbsoluteFill>

          {/* DEPTH PLANE 2: Real Trimmed Photo Cutouts Wearing Official INFORMATICS Jahim (Matching Eye-Line!) */}
          <AbsoluteFill style={{ transformOrigin: "0 0", transform: layerTransform(1.0) }}>
            {/* LEFT SUBJECT: Cap Guy looking right toward center (jahim_04.jpg trimmed!) */}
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
                filter:
                  "drop-shadow(0 0 3px rgba(255,255,255,0.85)) drop-shadow(0 18px 26px rgba(2,6,23,0.48))",
              }}
            />

            {/* RIGHT SUBJECT: Two Friends throwing Shaka 🤙 in INFORMATICS Jahim (BOTH FACES HIGH & CLEAR!) */}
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
                filter:
                  "drop-shadow(0 0 3px rgba(255,255,255,0.85)) drop-shadow(0 18px 26px rgba(2,6,23,0.48))",
              }}
            />

            {/* CENTER HERO SUBJECT: Glasses Guy posing center-front (jahim_00.jpg trimmed!) */}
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
                filter:
                  "drop-shadow(0 0 3.5px rgba(255,255,255,0.9)) drop-shadow(0 22px 34px rgba(2,6,23,0.58))",
              }}
            />
          </AbsoluteFill>

          {/* DEPTH PLANE 3: Foreground 3D Props (Street Signpost Left + Lower-Right Megaphone, Poster & Chill Guy!) */}
          <AbsoluteFill style={{ transformOrigin: "0 0", transform: layerTransform(1.14) }}>
            {/* Bottom-Left 3D Street Signpost ("TEKNIK INFORMATIKA" / "UIN JAKARTA") */}
            <div style={{ position: "absolute", left: 100, top: 585 }}>
              <StreetSignpost bottomLettersVisible={bottomLetters} />
            </div>

            {/* Playful Chill Guy Wearing INFORMATICS Jahim (from jahim_03.jpg!) */}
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
                filter:
                  "drop-shadow(0 0 4px #FFFFFF) drop-shadow(0 16px 24px rgba(2,6,23,0.62))",
              }}
            />

            {/* Floating Tilted Jahim Showcase Poster Card (Positioned low-right so faces above stay 100% visible!) */}
            <div style={{ position: "absolute", left: 1415, top: 585 + Math.sin(sec * 3.4 + 0.6) * 5 }}>
              <JahimShowcasePosterCard />
            </div>

            {/* Foreground Essential Vector Megaphone pulsing with the beat */}
            <div style={{ position: "absolute", left: 1175, top: 675, transform: "scale(0.88)" }}>
              <EssentialMegaphone bassPulse={bass} />
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
