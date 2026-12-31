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
import { FONTS } from "./fonts";
import { FPS } from "./Root";

const EASE_SNAP = Easing.bezier(0.22, 1, 0.36, 1);
const EASE_WHIP = Easing.bezier(0.76, 0, 0.24, 1);

// 1:1 SHARED TIMESTAMPS with sfx_cues_tengil_23s.json (ZERO A/V drift!)
const IG_HANDLE = "@himtiuinjkt";
const IG_CHAR_TIMES = [
  14.35, 14.46, 14.57, 14.68, 14.79, 14.9, 15.01, 15.12, 15.23, 15.34, 15.45, 15.56,
];

const CHAT_BUBBLES = [
  { at: 8.75, sender: "himti", text: "Udah serius banget nungguin 99%?" },
  { at: 9.35, sender: "himti", text: "Sabar dong... masa langsung dikasih" },
  { at: 9.95, sender: "himti", text: "Biar makin penasaran dulu hehe" },
];

function evalPulse(sec: number, triggers: number[], dur = 0.22): number {
  let peak = 0;
  for (const t0 of triggers) {
    if (sec >= t0 && sec <= t0 + dur) {
      const p = (sec - t0) / dur;
      const val = p < 0.22 ? p / 0.22 : 1 - (p - 0.22) / 0.78;
      if (val > peak) peak = val;
    }
  }
  return peak;
}

/**
 * Clean 3-Logo Intro Lockup [UIN] [HIMTI] [Kabinet] — ZERO 'x' divider!
 */
const TripleIntroLockup: React.FC = () => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 28,
      padding: "22px 42px",
      borderRadius: 36,
      background: "linear-gradient(135deg, rgba(244,249,255,0.95) 0%, rgba(224,242,254,0.90) 100%)",
      border: "3.5px solid rgba(56, 189, 248, 0.92)",
      boxShadow: "0 22px 52px rgba(2, 6, 23, 0.72), 0 0 36px rgba(56, 189, 248, 0.34)",
    }}
  >
    <Img src={staticFile("uin_logo.png")} style={{ width: 136, height: 136, objectFit: "contain" }} />
    <Img src={staticFile("himti_logo.png")} style={{ width: 142, height: 142, objectFit: "contain" }} />
    <Img src={staticFile("kabinet_logo.png")} style={{ width: 168, height: 126, objectFit: "contain" }} />
  </div>
);

/**
 * Crisp Instagram Vector Icon (Zero raw emojis!)
 */
const InstagramIcon: React.FC<{ size?: number }> = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <defs>
      <linearGradient id="ig-grad-cyber" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#FFE432" />
        <stop offset="50%" stopColor="#38BDF8" />
        <stop offset="100%" stopColor="#A855F7" />
      </linearGradient>
    </defs>
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke="url(#ig-grad-cyber)" strokeWidth="2.2" />
    <circle cx="12" cy="12" r="4.3" stroke="url(#ig-grad-cyber)" strokeWidth="2.2" />
    <circle cx="17.4" cy="6.7" r="1.35" fill="#FFE432" />
  </svg>
);

/**
 * Crisp Bell Icon for Notification CTA
 */
const BellIcon: React.FC<{ size?: number }> = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"
      stroke="#040A18"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13.73 21a2 2 0 0 1-3.46 0"
      stroke="#040A18"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Handcrafted Pointer Cursor for Realistic Click Bait
 */
const PointerCursor: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <svg
    width={68}
    height={68}
    viewBox="0 0 64 64"
    style={{
      transform: `scale(${scale.toFixed(3)})`,
      filter: "drop-shadow(0 8px 16px rgba(2, 6, 23, 0.72))",
    }}
  >
    <path
      d="M12 6 L12 50 L23 39 L31 56 L39 52 L31 35 L47 35 Z"
      fill="#FFFFFF"
      stroke="#08203E"
      strokeWidth="4.2"
      strokeLinejoin="round"
    />
  </svg>
);

export const JahimTengilTeaser: React.FC = () => {
  const frame = useCurrentFrame();
  const sec = frame / FPS;

  // Phase flags
  const isAct1Intro = sec < 1.42;
  const isAct2Bait = sec >= 1.32 && sec < 4.85;
  const isAct3Error = sec >= 4.85 && sec < 6.2;
  const isAct4A = sec >= 6.2 && sec < 8.55;
  const isAct4B = sec >= 8.55 && sec < 10.65;
  const isAct5Tease = sec >= 10.65 && sec < 13.85;
  const isAct6Cta = sec >= 13.85;

  // HUD Guidelines [Kabinet | KWU] & White HIMTI WM — strictly hidden during Intro & closing fade!
  const hudOp =
    sec < 1.48 || sec > 17.45
      ? 0
      : Math.min(
          interpolate(sec, [1.48, 1.72], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          interpolate(sec, [17.15, 17.45], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        );

  // Subtle deterministic camera shake on big slams (ERROR 404 at 4.85, KEPO YAH at 6.95, UDAH CUKUP at 12.16, CTA DROP at 13.85)
  const slamIntensity = Math.max(
    evalPulse(sec, [4.85], 0.32) * 18,
    evalPulse(sec, [6.95], 0.22) * 9,
    evalPulse(sec, [12.16], 0.28) * 16,
    evalPulse(sec, [13.85], 0.26) * 12,
  );
  const shakeX = slamIntensity > 0.2 ? Math.sin(frame * 2.9) * slamIntensity : 0;
  const shakeY = slamIntensity > 0.2 ? Math.cos(frame * 3.7) * slamIntensity * 0.7 : 0;

  // Chromatic aberration RGB split during ERROR 404 slam & UDAH CUKUP slam
  const chromaSplit = Math.max(
    evalPulse(sec, [4.85, 5.02], 0.26) * 10,
    evalPulse(sec, [12.16], 0.2) * 7,
    evalPulse(sec, [13.85], 0.18) * 6,
  );

  // Brief bright cyber flash on major transitions
  const flashOp = Math.max(
    evalPulse(sec, [1.38], 0.16) * 0.36,
    evalPulse(sec, [4.85], 0.14) * 0.52,
    evalPulse(sec, [6.2], 0.16) * 0.34,
    evalPulse(sec, [11.2, 11.44, 11.68, 11.92], 0.1) * 0.42,
    evalPulse(sec, [12.16], 0.14) * 0.48,
    evalPulse(sec, [13.85], 0.18) * 0.45,
  );

  // =========================================================================
  // ACT 1: FAKE SERIOUS INTRO (0.00 - 1.42s) — Frame 0 is immediately bold!
  // =========================================================================
  const introScale =
    sec < 1.15
      ? interpolate(sec, [0.0, 0.34], [0.94, 1.0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_SNAP,
        })
      : interpolate(sec, [1.15, 1.42], [1.0, 2.3], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_WHIP,
        });
  const introOp = interpolate(sec, [1.24, 1.42], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // =========================================================================
  // ACT 2: REALISTIC CYBER VIDEO PLAYER BAIT (1.32 - 4.85s)
  // =========================================================================
  const baitEnter = spring({
    frame: Math.max(0, frame - Math.round(1.36 * FPS)),
    fps: FPS,
    config: { damping: 18, stiffness: 210, mass: 0.8 },
  });
  const baitOp = interpolate(sec, [1.32, 1.48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const playClicked = sec >= 2.05;
  const playBtnScale =
    sec < 2.02
      ? 1 + Math.sin(sec * 8) * 0.035
      : interpolate(sec, [2.02, 2.09, 2.2, 2.32], [1.0, 0.84, 1.08, 1.0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  const cursorX = interpolate(sec, [1.48, 2.02], [860, 548], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_SNAP,
  });
  const cursorY = interpolate(sec, [1.48, 2.02], [1360, 965], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_SNAP,
  });
  const cursorClickScale = interpolate(sec, [2.02, 2.08, 2.18], [1.0, 0.82, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorOp = interpolate(sec, [1.45, 1.6, 2.35, 2.55], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const clickRingProg = interpolate(sec, [2.05, 2.48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_SNAP,
  });
  // Fake loading progress climbs smoothly from 0% -> 99% and stalls teasingly at 99%!
  const loadPct = !playClicked
    ? 0
    : Math.min(
        99,
        Math.floor(
          interpolate(sec, [2.14, 2.85, 3.5, 4.15, 4.55, 4.85], [4, 38, 72, 94, 99, 99], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        ),
      );
  const countNum = sec >= 4.15 ? "1" : sec >= 3.5 ? "2" : sec >= 2.85 ? "3" : "";
  const countPulse = evalPulse(sec, [2.85, 3.5, 4.15], 0.34);

  // =========================================================================
  // ACT 3: ERROR 404 RUG-PULL (4.85 - 6.20s)
  // =========================================================================
  const errSpring = spring({
    frame: Math.max(0, frame - Math.round(4.85 * FPS)),
    fps: FPS,
    config: { damping: 14, stiffness: 260, mass: 0.7 },
  });
  const errJitterX = sec >= 4.85 && sec < 5.22 ? Math.sin(frame * 7.3) * 14 : 0;

  // =========================================================================
  // ACT 4A: "EITSSS... KEPO YAH SAMA KONTENNYA?!" (6.20 - 8.55s)
  // =========================================================================
  const w1Spring = spring({
    frame: Math.max(0, frame - Math.round(6.24 * FPS)),
    fps: FPS,
    config: { damping: 14, stiffness: 240, mass: 0.7 },
  });
  const w2Spring = spring({
    frame: Math.max(0, frame - Math.round(6.95 * FPS)),
    fps: FPS,
    config: { damping: 13, stiffness: 250, mass: 0.75 },
  });
  const w3Spring = spring({
    frame: Math.max(0, frame - Math.round(7.65 * FPS)),
    fps: FPS,
    config: { damping: 15, stiffness: 230, mass: 0.75 },
  });
  const bangScales = [7.75, 7.9, 8.05].map((t0) =>
    sec < t0
      ? 0
      : interpolate(sec, [t0, t0 + 0.08, t0 + 0.18], [0.1, 1.24, 1.0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_SNAP,
        }),
  );

  // =========================================================================
  // ACT 4B: CHILL GUY + SARCASTIC DM CHAT MOCKERY (8.55 - 10.65s)
  // =========================================================================
  const chillEnter = spring({
    frame: Math.max(0, frame - Math.round(8.56 * FPS)),
    fps: FPS,
    config: { damping: 16, stiffness: 190, mass: 0.85 },
  });

  // =========================================================================
  // ACT 5: "INTIP DIKIT AJA!" -> 4 STROBE FLASHES -> "UDAH!! CUKUP!!" (10.65 - 13.85s)
  // =========================================================================
  const teaseIntro = sec >= 10.65 && sec < 11.2;
  const strobeIdx =
    sec >= 11.2 && sec < 11.44
      ? 1
      : sec >= 11.44 && sec < 11.68
        ? 2
        : sec >= 11.68 && sec < 11.92
          ? 3
          : sec >= 11.92 && sec < 12.16
            ? 4
            : 0;
  const isStopSlam = sec >= 12.16 && sec < 13.85;
  const stopStampSpring = spring({
    frame: Math.max(0, frame - Math.round(12.16 * FPS)),
    fps: FPS,
    config: { damping: 13, stiffness: 280, mass: 0.7 },
  });
  const tibeeWhistleSpring = spring({
    frame: Math.max(0, frame - Math.round(12.66 * FPS)),
    fps: FPS,
    config: { damping: 15, stiffness: 210, mass: 0.75 },
  });

  // =========================================================================
  // ACT 6: CTA FINALE "TUNGGUIN YAH DI IG HIMTI UIN JAKARTA" + 1:1 TYPING @himtiuinjkt
  // =========================================================================
  const ctaSpring = spring({
    frame: Math.max(0, frame - Math.round(13.85 * FPS)),
    fps: FPS,
    config: { damping: 16, stiffness: 200, mass: 0.85 },
  });
  const typedCount =
    sec < 14.35 ? 0 : IG_CHAR_TIMES.filter((t) => sec >= t).length;
  const visibleHandle = IG_HANDLE.slice(0, typedCount);
  const handleDone = sec >= 15.72;
  const showCaret = sec >= 14.12 && sec < 16.05;
  const caretOp = Math.sin(sec * 20) > -0.25 ? 1 : 0.15;
  const followBtnScale =
    sec < 15.72
      ? 0.94
      : interpolate(sec, [15.72, 15.86, 16.04], [0.94, 1.09, 1.0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_SNAP,
        });

  // Seamless fade to #0D0C0F (exact corner BGR of official bumper_logo_himti.mp4!)
  const bumperEndFade = interpolate(sec, [17.48, 17.85], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#040A18", overflow: "hidden", fontFamily: FONTS.sans }}>
      <Audio src={staticFile("jahim-tengil-23s.mp3")} />

      {/* MASTER SHAKABLE STAGE */}
      <AbsoluteFill
        style={{
          transform: `translate(${shakeX.toFixed(1)}px, ${shakeY.toFixed(1)}px)`,
        }}
      >
        {/* CYBERPUNK CITY & HUD BACKDROP */}
        <Img
          src={staticFile("cyber_bg.jpg")}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 48%",
            transform: `scale(${(1.04 + Math.sin(sec * 1.1) * 0.015).toFixed(4)})`,
            filter: isAct3Error
              ? "brightness(0.45) contrast(1.25) hue-rotate(140deg) saturate(1.5)"
              : "brightness(0.78) contrast(1.1)",
          }}
        />

        {/* Radial Cyber Glow + Edge Vignette */}
        <AbsoluteFill
          style={{
            background: isAct3Error
              ? "radial-gradient(circle at 50% 48%, rgba(239, 68, 68, 0.34) 0%, rgba(15, 23, 42, 0.86) 68%, rgba(2, 6, 18, 0.96) 100%)"
              : "radial-gradient(circle at 50% 46%, rgba(56, 189, 248, 0.24) 0%, rgba(14, 116, 144, 0.10) 36%, rgba(4, 10, 24, 0.82) 80%, rgba(2, 6, 18, 0.95) 100%)",
          }}
        />

        {/* Subtle Rotating Cyber HUD Rings */}
        <svg
          width={980}
          height={980}
          viewBox="0 0 980 980"
          style={{
            position: "absolute",
            left: 50,
            top: 470,
            opacity: isAct3Error ? 0.22 : 0.36,
            transform: `rotate(${(sec * 14).toFixed(2)}deg)`,
          }}
        >
          <circle
            cx={490}
            cy={490}
            r={440}
            fill="none"
            stroke={isAct3Error ? "#EF4444" : "#38BDF8"}
            strokeWidth={2.5}
            strokeDasharray="34 22"
          />
          <circle
            cx={490}
            cy={490}
            r={355}
            fill="none"
            stroke={isAct3Error ? "#F59E0B" : "#A855F7"}
            strokeWidth={2}
            strokeDasharray="16 26"
          />
          <circle cx={490} cy={490} r={275} fill="none" stroke="#FFE432" strokeWidth={1.8} strokeDasharray="10 18" />
        </svg>

        {/* Subtle Scanlines */}
        <AbsoluteFill
          style={{
            backgroundImage:
              "repeating-linear-gradient(180deg, rgba(186, 230, 253, 0.03) 0px, rgba(186, 230, 253, 0.03) 1px, transparent 1px, transparent 6px)",
            pointerEvents: "none",
          }}
        />

        {/* ================================================================= */}
        {/* ACT 1: FAKE SERIOUS OFFICIAL INTRO (0.00 - 1.42s)                 */}
        {/* ================================================================= */}
        {isAct1Intro && (
          <AbsoluteFill
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              opacity: introOp,
              transform: `scale(${introScale.toFixed(4)})`,
              padding: "0 48px",
            }}
          >
            <div
              style={{
                marginBottom: 28,
                padding: "10px 28px",
                borderRadius: 999,
                background: "rgba(6, 20, 46, 0.88)",
                border: "2px solid rgba(56, 189, 248, 0.85)",
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: 4,
                color: "#38BDF8",
              }}
            >
              OFFICIAL RELEASE // JAHIM DAY
            </div>
            <TripleIntroLockup />
            <div
              style={{
                marginTop: 30,
                fontFamily: FONTS.display,
                fontSize: 58,
                color: "#FFE432",
                letterSpacing: 4,
                textShadow: "0 8px 24px rgba(2, 6, 23, 0.85)",
                textAlign: "center",
              }}
            >
              HIMTI UIN JAKARTA
            </div>
            <div
              style={{
                marginTop: 10,
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: 3.5,
                color: "#BAE6FD",
              }}
            >
              SATU JIWA, SATU NYAWA • MMIV
            </div>
          </AbsoluteFill>
        )}

        {/* ================================================================= */}
        {/* ACT 2: REALISTIC VIDEO PLAYER BAIT -> PLAY -> 99% (1.32 - 4.85s)  */}
        {/* ================================================================= */}
        {isAct2Bait && (
          <AbsoluteFill
            style={{
              opacity: baitOp,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "290px 56px 290px 56px",
              transform: `scale(${(0.92 + baitEnter * 0.08).toFixed(4)})`,
            }}
          >
            {/* Top Status Tag */}
            <div
              style={{
                marginBottom: 24,
                padding: "10px 26px",
                borderRadius: 999,
                background: "rgba(6, 20, 46, 0.90)",
                border: "2.5px solid #38BDF8",
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                boxShadow: "0 12px 28px rgba(2, 6, 23, 0.65)",
              }}
            >
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 999,
                  backgroundColor: playClicked ? "#FFE432" : "#22C55E",
                  boxShadow: playClicked ? "0 0 12px #FFE432" : "0 0 12px #22C55E",
                }}
              />
              <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: 2.6, color: "#E0F2FE" }}>
                {playClicked ? "NOW LOADING // JAHIM REVEAL" : "READY TO PLAY // JAHIM DAY"}
              </span>
            </div>

            {/* Realistic Cyber Video Player Window */}
            <div
              style={{
                width: 912,
                borderRadius: 34,
                overflow: "hidden",
                background: "linear-gradient(155deg, rgba(8, 28, 54, 0.95) 0%, rgba(4, 10, 24, 0.98) 100%)",
                border: "3.5px solid rgba(56, 189, 248, 0.88)",
                boxShadow: "0 28px 64px rgba(2, 6, 23, 0.88), 0 0 42px rgba(56, 189, 248, 0.25)",
              }}
            >
              {/* Window Title Bar */}
              <div
                style={{
                  height: 62,
                  padding: "0 24px",
                  background: "rgba(15, 23, 42, 0.95)",
                  borderBottom: "2px solid rgba(56, 189, 248, 0.35)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 14, height: 14, borderRadius: 999, backgroundColor: "#EF4444" }} />
                  <div style={{ width: 14, height: 14, borderRadius: 999, backgroundColor: "#F59E0B" }} />
                  <div style={{ width: 14, height: 14, borderRadius: 999, backgroundColor: "#22C55E" }} />
                </div>
                <div style={{ fontSize: 19, fontWeight: 700, letterSpacing: 1.5, color: "#BAE6FD" }}>
                  KONTEN_JAHIM_FINAL_v99.mp4
                </div>
                <div
                  style={{
                    padding: "4px 12px",
                    borderRadius: 8,
                    background: "rgba(56, 189, 248, 0.2)",
                    border: "1.5px solid #38BDF8",
                    fontSize: 15,
                    fontWeight: 800,
                    color: "#38BDF8",
                  }}
                >
                  60 FPS
                </div>
              </div>

              {/* Player Viewport (Blurred Teased Jahim + Squad Preview!) */}
              <div style={{ position: "relative", height: 640, overflow: "hidden" }}>
                {/* Blurred tantalizing preview inside player */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    filter: `blur(${playClicked ? Math.max(8, 22 - loadPct * 0.14).toFixed(1) : 14}px) brightness(${playClicked ? 0.68 : 0.56})`,
                    transform: `scale(${(1.06 + (loadPct / 100) * 0.08).toFixed(4)})`,
                  }}
                >
                  <Img
                    src={staticFile("cyber_bg.jpg")}
                    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  <Img
                    src={staticFile("jahim_front.png")}
                    style={{
                      position: "absolute",
                      left: 140,
                      top: 110,
                      width: 340,
                      height: 340,
                      objectFit: "contain",
                      transform: "rotate(-7deg)",
                    }}
                  />
                  <Img
                    src={staticFile("jahim_back.png")}
                    style={{
                      position: "absolute",
                      right: 140,
                      top: 110,
                      width: 340,
                      height: 340,
                      objectFit: "contain",
                      transform: "rotate(7deg)",
                    }}
                  />
                  <Img
                    src={staticFile("squad_7.png")}
                    style={{
                      position: "absolute",
                      left: 40,
                      bottom: -20,
                      width: 880,
                      height: 320,
                      objectFit: "contain",
                      objectPosition: "50% 100%",
                    }}
                  />
                </div>

                {/* Center Overlay: Play Button (before click) OR Fake Hype Loading + 3-2-1 Countdown (after click) */}
                <AbsoluteFill
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 36,
                  }}
                >
                  {!playClicked ? (
                    <>
                      <div
                        style={{
                          width: 158,
                          height: 158,
                          borderRadius: 999,
                          background: "linear-gradient(135deg, #38BDF8 0%, #0284C7 100%)",
                          border: "6px solid #FFFFFF",
                          boxShadow: "0 18px 46px rgba(56, 189, 248, 0.65)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transform: `scale(${playBtnScale.toFixed(4)})`,
                        }}
                      >
                        <svg width={68} height={68} viewBox="0 0 64 64" style={{ marginLeft: 10 }}>
                          <polygon points="10,6 58,32 10,58" fill="#FFFFFF" />
                        </svg>
                      </div>
                      <div
                        style={{
                          marginTop: 26,
                          fontFamily: FONTS.display,
                          fontSize: 48,
                          color: "#FFE432",
                          letterSpacing: 3.5,
                          textShadow: "0 6px 20px rgba(2, 6, 23, 0.9)",
                        }}
                      >
                        KLIK BUAT NONTON JAHIM DAY!!
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Expanding Click Ripple */}
                      {clickRingProg < 0.99 && (
                        <div
                          style={{
                            position: "absolute",
                            width: 160 + clickRingProg * 280,
                            height: 160 + clickRingProg * 280,
                            borderRadius: 999,
                            border: "5px solid #38BDF8",
                            opacity: 1 - clickRingProg,
                          }}
                        />
                      )}

                      {/* Spinning Neon Loader Ring + Countdown Number */}
                      <div
                        style={{
                          position: "relative",
                          width: 210,
                          height: 210,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width={210}
                          height={210}
                          viewBox="0 0 210 210"
                          style={{
                            position: "absolute",
                            transform: `rotate(${((sec - 2.05) * 340).toFixed(1)}deg)`,
                          }}
                        >
                          <circle
                            cx={105}
                            cy={105}
                            r={90}
                            fill="rgba(4, 10, 24, 0.65)"
                            stroke="rgba(56, 189, 248, 0.25)"
                            strokeWidth={12}
                          />
                          <circle
                            cx={105}
                            cy={105}
                            r={90}
                            fill="none"
                            stroke="#FFE432"
                            strokeWidth={12}
                            strokeLinecap="round"
                            strokeDasharray="175 400"
                          />
                        </svg>
                        <div
                          style={{
                            fontFamily: FONTS.display,
                            fontSize: countNum ? 112 : 58,
                            color: countNum ? "#FFE432" : "#F8FAFC",
                            transform: `scale(${(1 + countPulse * 0.22).toFixed(3)})`,
                            textShadow: "0 8px 26px rgba(2, 6, 23, 0.9)",
                          }}
                        >
                          {countNum || `${loadPct}%`}
                        </div>
                      </div>

                      <div
                        style={{
                          marginTop: 26,
                          fontFamily: FONTS.display,
                          fontSize: 42,
                          color: "#F8FAFC",
                          letterSpacing: 3,
                          textShadow: "0 6px 20px rgba(2, 6, 23, 0.9)",
                        }}
                      >
                        {loadPct >= 95
                          ? `${loadPct}%... BENTAR LAGI MUNCUL!!`
                          : loadPct >= 65
                            ? "SIAP-SIAP LIAT JAHIM BARU..."
                            : "MEMUAT KONTEN JAHIM..."}
                      </div>
                    </>
                  )}
                </AbsoluteFill>

                {/* Heart-Eyes Tibee peeking excited in bottom-left corner of player */}
                <Img
                  src={staticFile("lope_bonus.png")}
                  style={{
                    position: "absolute",
                    left: 22,
                    bottom: 18,
                    width: 118,
                    height: 118,
                    objectFit: "contain",
                    transform: `rotate(${(-8 + Math.sin(sec * 7) * 5).toFixed(1)}deg)`,
                    filter: "drop-shadow(0 8px 18px rgba(2, 6, 23, 0.75))",
                  }}
                />
              </div>

              {/* Player Scrubber & Loading Bar Footer */}
              <div
                style={{
                  padding: "20px 28px 24px 28px",
                  background: "rgba(6, 16, 36, 0.96)",
                  borderTop: "2px solid rgba(56, 189, 248, 0.28)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 20,
                    fontWeight: 800,
                    color: "#BAE6FD",
                    marginBottom: 10,
                  }}
                >
                  <span>{playClicked ? "BUFFERING HIGH-RES..." : "00:00 / 00:29"}</span>
                  <span style={{ color: "#FFE432" }}>{loadPct}%</span>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: 16,
                    borderRadius: 999,
                    background: "rgba(30, 41, 59, 0.95)",
                    overflow: "hidden",
                    border: "1.5px solid rgba(56, 189, 248, 0.35)",
                  }}
                >
                  <div
                    style={{
                      width: `${loadPct}%`,
                      height: "100%",
                      borderRadius: 999,
                      background: "linear-gradient(90deg, #38BDF8 0%, #FFE432 100%)",
                      boxShadow: "0 0 18px rgba(255, 228, 50, 0.65)",
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Animated White Pointer Cursor gliding onto Play button */}
            {cursorOp > 0.01 && (
              <div
                style={{
                  position: "absolute",
                  left: cursorX,
                  top: cursorY,
                  opacity: cursorOp,
                  zIndex: 50,
                  pointerEvents: "none",
                }}
              >
                <PointerCursor scale={cursorClickScale} />
              </div>
            )}
          </AbsoluteFill>
        )}

        {/* ================================================================= */}
        {/* ACT 3: ERROR 404 RUG-PULL (4.85 - 6.20s — DEAD SILENCE COMEDY!)   */}
        {/* ================================================================= */}
        {isAct3Error && (
          <AbsoluteFill
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "290px 54px",
              transform: `translateX(${errJitterX.toFixed(1)}px) scale(${(0.9 + errSpring * 0.1).toFixed(4)})`,
            }}
          >
            {/* Glitching Red/Cyan Hazard Ribbon */}
            <div
              style={{
                padding: "10px 32px",
                borderRadius: 12,
                background: "#EF4444",
                border: "3px solid #FFFFFF",
                fontFamily: FONTS.display,
                fontSize: 38,
                letterSpacing: 4,
                color: "#FFFFFF",
                boxShadow: "0 12px 30px rgba(239, 68, 68, 0.55)",
                marginBottom: 26,
              }}
            >
              [ ! ] SYSTEM INTERRUPTED
            </div>

            {/* Official Tibee SYNTAX ERROR! / ERROR 404 Sticker */}
            <Img
              src={staticFile("stiker_1.png")}
              style={{
                width: 440,
                height: 440,
                objectFit: "contain",
                filter:
                  chromaSplit > 1
                    ? `drop-shadow(${chromaSplit.toFixed(1)}px 0 0 rgba(56,189,248,0.85)) drop-shadow(-${chromaSplit.toFixed(1)}px 0 0 rgba(239,68,68,0.85))`
                    : "drop-shadow(0 24px 44px rgba(2, 6, 23, 0.85))",
              }}
            />

            {/* Terminal Alert Box */}
            <div
              style={{
                marginTop: 22,
                width: 876,
                padding: "28px 34px",
                borderRadius: 24,
                background: "rgba(10, 14, 28, 0.94)",
                border: "3.5px solid #EF4444",
                boxShadow: "0 20px 50px rgba(2, 6, 23, 0.88)",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 66,
                  color: "#FFE432",
                  letterSpacing: 3,
                  lineHeight: 1.04,
                }}
              >
                PLAYBACK DIBLOKIR!!
              </div>
              <div
                style={{
                  marginTop: 12,
                  fontSize: 28,
                  fontWeight: 800,
                  color: "#FCA5A5",
                  letterSpacing: 2.2,
                }}
              >
                ERROR 404 // BELUM WAKTUNYA BOS
              </div>
            </div>
          </AbsoluteFill>
        )}

        {/* ================================================================= */}
        {/* ACT 4A: TENGIL SLAM "EITSSS... KEPO YAH SAMA KONTENNYA?!"         */}
        {/* ================================================================= */}
        {isAct4A && (
          <AbsoluteFill
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "280px 44px",
            }}
          >
            {/* Mischievous :3 Tibee Sticker Top-Left */}
            <Img
              src={staticFile("tibee_imut_6.png")}
              style={{
                position: "absolute",
                left: 64,
                top: 390,
                width: 220,
                height: 220,
                objectFit: "contain",
                opacity: Math.min(1, w1Spring * 1.4),
                transform: `scale(${(0.7 + w1Spring * 0.3).toFixed(3)}) rotate(-12deg)`,
                filter: "drop-shadow(0 16px 32px rgba(56, 189, 248, 0.5))",
              }}
            />

            {/* Cheeky Laughing >w< Tibee Sticker Top-Right */}
            {sec >= 6.95 && (
              <Img
                src={staticFile("tibee_imut_1.png")}
                style={{
                  position: "absolute",
                  right: 58,
                  top: 410,
                  width: 235,
                  height: 235,
                  objectFit: "contain",
                  opacity: Math.min(1, w2Spring * 1.4),
                  transform: `scale(${(0.7 + w2Spring * 0.3).toFixed(3)}) rotate(11deg)`,
                  filter: "drop-shadow(0 16px 32px rgba(255, 228, 50, 0.45))",
                }}
              />
            )}

            {/* Word 1: EITSSS... */}
            <div
              style={{
                marginTop: 110,
                fontFamily: FONTS.display,
                fontSize: 132,
                color: "#38BDF8",
                letterSpacing: 6,
                lineHeight: 0.96,
                opacity: Math.min(1, w1Spring * 1.5),
                transform: `scale(${(0.78 + w1Spring * 0.22).toFixed(4)}) rotate(-4deg)`,
                textShadow: "0 10px 0 #08203E, 0 22px 42px rgba(2, 6, 23, 0.88)",
              }}
            >
              EITSSS...
            </div>

            {/* Word 2: KEPO YAH */}
            {sec >= 6.95 && (
              <div
                style={{
                  marginTop: 16,
                  fontFamily: FONTS.display,
                  fontSize: 172,
                  color: "#FFE432",
                  letterSpacing: 5,
                  lineHeight: 0.94,
                  opacity: Math.min(1, w2Spring * 1.5),
                  transform: `scale(${(0.76 + w2Spring * 0.24).toFixed(4)}) rotate(2.5deg)`,
                  textShadow:
                    "0 12px 0 #0B2545, 0 26px 48px rgba(2, 6, 23, 0.92), 0 0 44px rgba(255, 228, 50, 0.36)",
                }}
              >
                KEPO YAH
              </div>
            )}

            {/* Word 3: SAMA KONTENNYA?! + Sequential Comic Bangs !!! */}
            {sec >= 7.65 && (
              <div
                style={{
                  position: "relative",
                  marginTop: 24,
                  padding: "16px 36px",
                  borderRadius: 24,
                  background: "linear-gradient(135deg, #0F4C81 0%, #08203E 100%)",
                  border: "4.5px solid #FFFFFF",
                  boxShadow: "0 20px 44px rgba(2, 6, 23, 0.85)",
                  opacity: Math.min(1, w3Spring * 1.5),
                  transform: `scale(${(0.82 + w3Spring * 0.18).toFixed(4)}) rotate(-2deg)`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 76,
                    color: "#FFFFFF",
                    letterSpacing: 4,
                    lineHeight: 1.0,
                  }}
                >
                  SAMA KONTENNYA?!
                </div>

                {/* 3 Sequential Popping Exclamation Marks (1:1 SFX Locked — Cleanly tucked below-right, zero text overlap!) */}
                <svg
                  width={132}
                  height={120}
                  viewBox="0 0 260 240"
                  style={{
                    position: "absolute",
                    right: -34,
                    bottom: -74,
                    transform: "rotate(12deg)",
                    filter: "drop-shadow(0 10px 18px rgba(2, 6, 23, 0.72))",
                  }}
                >
                  {[
                    { x: 58, y: 120, rot: -22, col: "#38BDF8" },
                    { x: 124, y: 98, rot: -5, col: "#FFE432" },
                    { x: 186, y: 122, rot: 14, col: "#FFFFFF" },
                  ].map((b, idx) => {
                    const s = bangScales[idx];
                    if (s <= 0.01) return null;
                    return (
                      <g key={idx} transform={`translate(${b.x}, ${b.y}) rotate(${b.rot}) scale(${s.toFixed(3)})`}>
                        <polygon
                          points="-16,-78 16,-78 9,10 -9,10"
                          fill={b.col}
                          stroke="#08203E"
                          strokeWidth={7}
                          strokeLinejoin="round"
                        />
                        <circle cx={0} cy={36} r={14} fill={b.col} stroke="#08203E" strokeWidth={7} />
                      </g>
                    );
                  })}
                </svg>
              </div>
            )}

            {/* Cheeky Sub-Tag */}
            {sec >= 7.85 && (
              <div
                style={{
                  marginTop: 72,
                  fontFamily: FONTS.script,
                  fontSize: 44,
                  fontWeight: 700,
                  color: "#BAE6FD",
                  textShadow: "0 6px 18px rgba(2, 6, 23, 0.85)",
                }}
              >
                Kirain langsung tayang ya? Wkwk~
              </div>
            )}
          </AbsoluteFill>
        )}

        {/* ================================================================= */}
        {/* ACT 4B: CHILL GUY + SARCASTIC DM MOCKERY (8.55 - 10.65s)          */}
        {/* ================================================================= */}
        {isAct4B && (
          <AbsoluteFill
            style={{
              padding: "352px 76px 290px 76px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* Header Pill */}
            <div
              style={{
                padding: "11px 30px",
                borderRadius: 999,
                background: "rgba(6, 20, 46, 0.92)",
                border: "2.5px solid #FFE432",
                fontFamily: FONTS.display,
                fontSize: 42,
                letterSpacing: 3.5,
                color: "#FFE432",
                boxShadow: "0 12px 28px rgba(2, 6, 23, 0.65)",
                marginBottom: 28,
              }}
            >
              SANTAI DULU GA SIH...
            </div>

            {/* 3 Sarcastic DM Chat Bubbles Popping 1:1 with notif_msg SFX */}
            <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 16 }}>
              {CHAT_BUBBLES.map((b, idx) => {
                if (sec < b.at) return null;
                const sp = spring({
                  frame: Math.max(0, frame - Math.round(b.at * FPS)),
                  fps: FPS,
                  config: { damping: 16, stiffness: 230, mass: 0.75 },
                });
                const isRight = idx === 1;
                return (
                  <div
                    key={idx}
                    style={{
                      alignSelf: isRight ? "flex-end" : "flex-start",
                      maxWidth: 780,
                      padding: "20px 30px",
                      borderRadius: isRight ? "28px 28px 8px 28px" : "28px 28px 28px 8px",
                      background: isRight
                        ? "linear-gradient(135deg, #0284C7 0%, #0F4C81 100%)"
                        : "linear-gradient(135deg, rgba(15, 23, 42, 0.96) 0%, rgba(8, 28, 54, 0.96) 100%)",
                      border: `3px solid ${isRight ? "#FFE432" : "#38BDF8"}`,
                      boxShadow: "0 18px 38px rgba(2, 6, 23, 0.72)",
                      opacity: Math.min(1, sp * 1.4),
                      transform: `translateY(${((1 - sp) * 26).toFixed(1)}px) scale(${(0.92 + sp * 0.08).toFixed(4)})`,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 16,
                        fontWeight: 800,
                        letterSpacing: 2,
                        color: isRight ? "#FFE432" : "#38BDF8",
                        marginBottom: 5,
                      }}
                    >
                      @himtiuinjkt
                    </div>
                    <div
                      style={{
                        fontSize: 33,
                        fontWeight: 800,
                        color: "#F8FAFC",
                        lineHeight: 1.22,
                      }}
                    >
                      {b.text}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Iconic Tengil Chill Guy + Smug Laughing Tibee cleanly clear of bottom-right WM */}
            <div
              style={{
                position: "absolute",
                left: 84,
                right: 84,
                bottom: 405,
                height: 360,
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-between",
                transform: `translateY(${((1 - chillEnter) * 90).toFixed(1)}px)`,
                opacity: Math.min(1, chillEnter * 1.4),
              }}
            >
              <Img
                src={staticFile("chill_guy.png")}
                style={{
                  width: 310,
                  height: 360,
                  objectFit: "contain",
                  transform: `rotate(${(-4 + Math.sin(sec * 3.8) * 2.5).toFixed(2)}deg)`,
                  filter: "drop-shadow(0 20px 36px rgba(2, 6, 23, 0.85))",
                }}
              />
              <Img
                src={staticFile("tibee_imut_2.png")}
                style={{
                  width: 245,
                  height: 245,
                  objectFit: "contain",
                  marginBottom: 18,
                  transform: `rotate(${(6 + Math.sin(sec * 4.2 + 1) * 3.5).toFixed(2)}deg)`,
                  filter: "drop-shadow(0 18px 34px rgba(56, 189, 248, 0.48))",
                }}
              />
            </div>
          </AbsoluteFill>
        )}

        {/* ================================================================= */}
        {/* ACT 5: "INTIP DIKIT AJA!" -> 4 STROBE FLASHES -> "UDAH!! CUKUP!!" */}
        {/* ================================================================= */}
        {isAct5Tease && (
          <AbsoluteFill>
            {/* 5A: Cheeky Offer (10.65 - 11.20s) */}
            {teaseIntro && (
              <AbsoluteFill
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "280px 56px",
                  textAlign: "center",
                }}
              >
                <Img
                  src={staticFile("tibee_present.png")}
                  style={{
                    width: 270,
                    height: 270,
                    objectFit: "contain",
                    marginBottom: 24,
                    filter: "drop-shadow(0 18px 32px rgba(56, 189, 248, 0.5))",
                  }}
                />
                <div
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 96,
                    color: "#F8FAFC",
                    letterSpacing: 4,
                    lineHeight: 1.0,
                    textShadow: "0 10px 0 #08203E",
                  }}
                >
                  YAUDAH DEH...
                </div>
                <div
                  style={{
                    marginTop: 14,
                    padding: "14px 36px",
                    borderRadius: 20,
                    background: "#FFE432",
                    fontFamily: FONTS.display,
                    fontSize: 82,
                    color: "#08203E",
                    letterSpacing: 3,
                    boxShadow: "0 16px 38px rgba(255, 228, 50, 0.42)",
                  }}
                >
                  INTIP 0.5 DETIK AJA!!
                </div>
              </AbsoluteFill>
            )}

            {/* 5B: 4 ULTRA-FAST STROBE GLIMPSES (11.20 - 12.16s, camera_shutter x4!) */}
            {strobeIdx > 0 && (
              <AbsoluteFill
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "280px 44px",
                }}
              >
                {/* Strobe Frame #1: Official Front & Back Jahim */}
                {strobeIdx === 1 && (
                  <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                    <Img
                      src={staticFile("jahim_front.png")}
                      style={{
                        width: 470,
                        height: 470,
                        objectFit: "contain",
                        transform: "rotate(-6deg)",
                        filter: "drop-shadow(0 20px 40px rgba(56, 189, 248, 0.6))",
                      }}
                    />
                    <Img
                      src={staticFile("jahim_back.png")}
                      style={{
                        width: 470,
                        height: 470,
                        objectFit: "contain",
                        transform: "rotate(6deg)",
                        filter: "drop-shadow(0 20px 40px rgba(56, 189, 248, 0.6))",
                      }}
                    />
                  </div>
                )}

                {/* Strobe Frame #2: Real Informatics Hero Trio */}
                {strobeIdx === 2 && (
                  <div style={{ position: "relative", width: 1000, height: 840 }}>
                    <Img
                      src={staticFile("person_left_cover.png")}
                      style={{
                        position: "absolute",
                        left: -10,
                        bottom: 0,
                        width: 420,
                        height: 760,
                        objectFit: "contain",
                      }}
                    />
                    <Img
                      src={staticFile("person_hijab_cover.png")}
                      style={{
                        position: "absolute",
                        right: -10,
                        bottom: 0,
                        width: 390,
                        height: 780,
                        objectFit: "contain",
                      }}
                    />
                    <Img
                      src={staticFile("person_center_cover.png")}
                      style={{
                        position: "absolute",
                        left: 250,
                        bottom: 0,
                        width: 500,
                        height: 820,
                        objectFit: "contain",
                      }}
                    />
                  </div>
                )}

                {/* Strobe Frame #3: Full Squad Wearing Jahim */}
                {strobeIdx === 3 && (
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
                    <Img
                      src={staticFile("squad_7.png")}
                      style={{
                        width: 980,
                        height: 420,
                        objectFit: "contain",
                        filter: "drop-shadow(0 18px 34px rgba(56, 189, 248, 0.5))",
                      }}
                    />
                    <Img
                      src={staticFile("squad_4.png")}
                      style={{
                        width: 780,
                        height: 440,
                        objectFit: "contain",
                        filter: "drop-shadow(0 18px 34px rgba(56, 189, 248, 0.5))",
                      }}
                    />
                  </div>
                )}

                {/* Strobe Frame #4: Hornet Flag Banner */}
                {strobeIdx === 4 && (
                  <div
                    style={{
                      width: 860,
                      height: 720,
                      borderRadius: 28,
                      overflow: "hidden",
                      border: "8px solid #FFE432",
                      boxShadow: "0 28px 60px rgba(2, 6, 23, 0.88)",
                      transform: "rotate(-3deg)",
                    }}
                  >
                    <Img
                      src={staticFile("hornet_flag_full.jpg")}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                )}

                {/* Live REC Viewfinder Corner Frame */}
                <div
                  style={{
                    position: "absolute",
                    top: 340,
                    left: 60,
                    padding: "8px 20px",
                    borderRadius: 10,
                    background: "rgba(239, 68, 68, 0.9)",
                    fontSize: 22,
                    fontWeight: 900,
                    letterSpacing: 3,
                    color: "#FFFFFF",
                  }}
                >
                  REC // LEAK 0{strobeIdx}
                </div>
              </AbsoluteFill>
            )}

            {/* 5C: SECOND SLAM CUT — "UDAH!! CUKUP!!" (12.16 - 13.85s) */}
            {isStopSlam && (
              <AbsoluteFill
                style={{
                  background: "rgba(4, 10, 24, 0.88)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "280px 52px",
                  textAlign: "center",
                }}
              >
                {/* Big Diagonal Warning Tape Stamp */}
                <div
                  style={{
                    padding: "22px 46px",
                    borderRadius: 24,
                    background: "#FFE432",
                    border: "7px solid #08203E",
                    boxShadow: "0 24px 60px rgba(255, 228, 50, 0.36)",
                    transform: `scale(${(0.75 + stopStampSpring * 0.25).toFixed(4)}) rotate(-4deg)`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONTS.display,
                      fontSize: 116,
                      color: "#08203E",
                      letterSpacing: 5,
                      lineHeight: 0.95,
                    }}
                  >
                    UDAH!! CUKUP!!
                  </div>
                </div>

                <div
                  style={{
                    marginTop: 42,
                    fontSize: 38,
                    fontWeight: 800,
                    color: "#F8FAFC",
                    lineHeight: 1.32,
                    maxWidth: 840,
                    opacity: Math.min(1, stopStampSpring * 1.4),
                  }}
                >
                  Jangan banyak-banyak, nanti gak surprise dong!
                </div>

                {/* Cheeky Whistling >3< Tibee Sticker */}
                {sec >= 12.66 && (
                  <Img
                    src={staticFile("tibee_imut_5.png")}
                    style={{
                      marginTop: 28,
                      width: 245,
                      height: 245,
                      objectFit: "contain",
                      opacity: Math.min(1, tibeeWhistleSpring * 1.5),
                      transform: `scale(${(0.7 + tibeeWhistleSpring * 0.3).toFixed(3)}) rotate(6deg)`,
                      filter: "drop-shadow(0 18px 34px rgba(56, 189, 248, 0.5))",
                    }}
                  />
                )}
              </AbsoluteFill>
            )}
          </AbsoluteFill>
        )}

        {/* ================================================================= */}
        {/* ACT 6: HYPE CTA FINALE — "TUNGGUIN YAH DI IG HIMTI UIN JAKARTA"   */}
        {/* ================================================================= */}
        {isAct6Cta && (
          <AbsoluteFill
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "280px 46px 290px 46px",
              textAlign: "center",
              transform: `scale(${(0.92 + ctaSpring * 0.08).toFixed(4)})`,
            }}
          >
            {/* Script Eyebrow */}
            <div
              style={{
                fontFamily: FONTS.script,
                fontSize: 46,
                fontWeight: 700,
                color: "#BAE6FD",
                textShadow: "0 6px 20px rgba(2, 6, 23, 0.85)",
                marginBottom: 10,
              }}
            >
              Stay Tuned, Informatics!
            </div>

            {/* Huge CTA Headline */}
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 102,
                color: "#F8FAFC",
                letterSpacing: 4,
                lineHeight: 0.96,
                textShadow: "0 8px 0 #08203E, 0 18px 36px rgba(2, 6, 23, 0.88)",
              }}
            >
              TUNGGUIN YAH DI IG
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: FONTS.display,
                fontSize: 110,
                color: "#FFE432",
                letterSpacing: 3.5,
                lineHeight: 0.96,
                textShadow:
                  "0 9px 0 #0B2545, 0 20px 40px rgba(2, 6, 23, 0.92), 0 0 40px rgba(255, 228, 50, 0.34)",
              }}
            >
              HIMTI UIN JAKARTA
            </div>

            {/* 1:1 Sample-Accurate Live Typing Official Instagram Handle Pill (@himtiuinjkt) */}
            <div
              style={{
                marginTop: 30,
                width: 760,
                height: 108,
                padding: "0 36px",
                borderRadius: 999,
                background: "linear-gradient(135deg, rgba(6, 20, 46, 0.96) 0%, rgba(15, 76, 129, 0.95) 100%)",
                border: `4px solid ${handleDone ? "#FFE432" : "#38BDF8"}`,
                boxShadow: handleDone
                  ? "0 20px 46px rgba(2, 6, 23, 0.85), 0 0 36px rgba(255, 228, 50, 0.42)"
                  : "0 20px 46px rgba(2, 6, 23, 0.85), 0 0 28px rgba(56, 189, 248, 0.35)",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                gap: 22,
              }}
            >
              <InstagramIcon size={50} />
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 48,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  letterSpacing: 1.5,
                  whiteSpace: "pre",
                }}
              >
                {visibleHandle}
                {showCaret && <span style={{ color: "#FFE432", opacity: caretOp }}>|</span>}
              </div>
            </div>

            {/* Notification CTA Button (Pops right when handle typing hits Enter!) */}
            <div
              style={{
                marginTop: 24,
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                padding: "13px 30px",
                borderRadius: 999,
                background: "#FFE432",
                color: "#040A18",
                fontSize: 23,
                fontWeight: 900,
                letterSpacing: 2,
                boxShadow: "0 14px 32px rgba(255, 228, 50, 0.36)",
                transform: `scale(${followBtnScale.toFixed(4)})`,
              }}
            >
              <BellIcon size={26} />
              <span>NYALAIN NOTIFIKASI BIAR GAK KETINGGALAN</span>
            </div>

            {/* Flanking Official Tibee Mascots + Floating Mini Front/Back Jahim */}
            <div
              style={{
                marginTop: 26,
                width: 900,
                height: 280,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 12px",
              }}
            >
              <Img
                src={staticFile("tibee_jahim.png")}
                style={{
                  width: 175,
                  height: 270,
                  objectFit: "contain",
                  transform: `rotate(${(-5 + Math.sin(sec * 3.8) * 3).toFixed(2)}deg)`,
                  filter: "drop-shadow(0 16px 28px rgba(56, 189, 248, 0.45))",
                }}
              />

              {/* Center Official Jahim Front & Back Preview + Official Stamp */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Img
                    src={staticFile("jahim_front.png")}
                    style={{
                      width: 215,
                      height: 215,
                      objectFit: "contain",
                      transform: "rotate(-7deg)",
                      filter: "drop-shadow(0 16px 26px rgba(56, 189, 248, 0.5))",
                    }}
                  />
                  <Img
                    src={staticFile("jahim_back.png")}
                    style={{
                      width: 215,
                      height: 215,
                      objectFit: "contain",
                      transform: "rotate(7deg)",
                      filter: "drop-shadow(0 16px 26px rgba(56, 189, 248, 0.5))",
                    }}
                  />
                </div>
                <div
                  style={{
                    padding: "8px 20px",
                    borderRadius: 999,
                    background: "rgba(6, 20, 46, 0.90)",
                    border: "2.5px solid #38BDF8",
                    fontFamily: FONTS.display,
                    fontSize: 28,
                    color: "#FFE432",
                    letterSpacing: 2.4,
                    whiteSpace: "nowrap",
                  }}
                >
                  COMING SOON JAHIM DAY!! • MMIV
                </div>
              </div>

              <Img
                src={staticFile("tibee_wave.png")}
                style={{
                  width: 190,
                  height: 215,
                  objectFit: "contain",
                  transform: `rotate(${(6 + Math.sin(sec * 4.2 + 0.8) * 4).toFixed(2)}deg)`,
                  filter: "drop-shadow(0 16px 28px rgba(56, 189, 248, 0.45))",
                }}
              />
            </div>
          </AbsoluteFill>
        )}

        {/* Crisp Brief Cyber Flash on Slams & Strobe Glimpses */}
        {flashOp > 0.01 && (
          <AbsoluteFill
            style={{
              backgroundColor: isAct3Error ? "#FCA5A5" : "#E0F2FE",
              opacity: flashOp,
              pointerEvents: "none",
            }}
          />
        )}
      </AbsoluteFill>

      {/* =================================================================== */}
      {/* SCREEN-SPACE GUIDELINES HUD & WHITE HIMTI WM (IG SAFE ZONE!)        */}
      {/* STRICTLY HIDDEN IN INTRO (0..1.48s) AND CLOSING BUMPER!             */}
      {/* =================================================================== */}
      {hudOp > 0.01 && (
        <>
          {/* TOP-LEFT OFFICIAL [UIN] [HIMTI] PILL (ZERO 'x', STRICTLY INSIDE IG SAFE ZONE!) */}
          <div
            style={{
              position: "absolute",
              top: 268,
              left: 72,
              opacity: hudOp,
              zIndex: 40,
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "9px 20px",
              borderRadius: 999,
              background: "linear-gradient(135deg, rgba(244,249,255,0.94) 0%, rgba(224,242,254,0.90) 100%)",
              border: "2.5px solid rgba(56, 189, 248, 0.9)",
              boxShadow: "0 10px 24px rgba(2, 6, 23, 0.58)",
            }}
          >
            <Img src={staticFile("uin_logo.png")} style={{ width: 42, height: 42, objectFit: "contain" }} />
            <Img src={staticFile("himti_logo.png")} style={{ width: 44, height: 44, objectFit: "contain" }} />
          </div>

          {/* TOP-RIGHT GUIDELINES BADGE: [Kabinet] | [KWU] (STRICTLY INSIDE IG SAFE ZONE!) */}
          <div
            style={{
              position: "absolute",
              top: 268,
              right: 72,
              opacity: hudOp,
              zIndex: 40,
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "9px 20px",
              borderRadius: 999,
              background: "linear-gradient(135deg, rgba(244,249,255,0.94) 0%, rgba(224,242,254,0.90) 100%)",
              border: "2.5px solid rgba(56, 189, 248, 0.9)",
              boxShadow: "0 10px 24px rgba(2, 6, 23, 0.58)",
            }}
          >
            <Img src={staticFile("kabinet_logo.png")} style={{ height: 42, width: 64, objectFit: "contain" }} />
            <div style={{ width: 2, height: 30, backgroundColor: "rgba(15, 76, 129, 0.28)", borderRadius: 2 }} />
            <Img src={staticFile("kwu_logo.png")} style={{ height: 44, width: 30, objectFit: "contain" }} />
          </div>

          {/* BOTTOM-RIGHT OFFICIAL WHITE HIMTI WATERMARK (STRICTLY INSIDE IG SAFE ZONE!) */}
          <div
            style={{
              position: "absolute",
              right: 70,
              bottom: 278,
              opacity: hudOp * 0.76,
              zIndex: 38,
              pointerEvents: "none",
              filter: "drop-shadow(0 3px 12px rgba(0, 0, 0, 0.85))",
            }}
          >
            <Img
              src={staticFile("himti_wm.png")}
              style={{ width: 282, height: 100, objectFit: "contain" }}
            />
          </div>
        </>
      )}

      {/* Seamless Fade to Exact Bumper Backdrop (#0D0C0F) before Official HIMTI Closing Bumper */}
      {bumperEndFade > 0.01 && (
        <AbsoluteFill style={{ backgroundColor: "#0D0C0F", opacity: bumperEndFade, zIndex: 60 }} />
      )}
    </AbsoluteFill>
  );
};
