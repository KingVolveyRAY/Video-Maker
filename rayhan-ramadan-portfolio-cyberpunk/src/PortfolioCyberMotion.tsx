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

// 1:1 SHARED TIMESTAMPS with sfx_cues_cyber_portfolio.json (ZERO A/V drift!)
const LIVE_URL = "rayhanramadan.my.id/id";
const URL_CHAR_TIMES = Array.from({ length: LIVE_URL.length }, (_, i) => Number((0.3 + i * 0.05).toFixed(2)));

function evalPulse(sec: number, triggers: number[], dur = 0.24): number {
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
 * Official Live Brand Mark ("R. rayhan.") extracted 1:1 from rayhanramadan.my.id/id
 */
const RayhanBrandMark: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 12,
      transform: `scale(${scale})`,
      transformOrigin: "left center",
    }}
  >
    <div
      style={{
        width: 44,
        height: 44,
        borderRadius: 11,
        background: "linear-gradient(135deg, #6366F1 0%, #4338CA 100%)",
        border: "1.5px solid rgba(165, 180, 252, 0.65)",
        boxShadow: "0 0 22px rgba(99, 102, 241, 0.55)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: FONTS.display,
        fontSize: 24,
        fontWeight: 700,
        color: "#FFFFFF",
      }}
    >
      R<span style={{ color: "#22D3EE" }}>.</span>
    </div>
    <span
      style={{
        fontFamily: FONTS.display,
        fontSize: 28,
        fontWeight: 700,
        color: "#F8FAFC",
        letterSpacing: -0.5,
      }}
    >
      rayhan<span style={{ color: "#22D3EE" }}>.</span>
    </span>
  </div>
);

/**
 * Crisp Pointer Cursor for Interactive Motion Frame Clicks
 */
const CyberCursor: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <svg
    width={54}
    height={54}
    viewBox="0 0 64 64"
    style={{
      transform: `scale(${scale.toFixed(3)})`,
      filter: "drop-shadow(0 6px 14px rgba(34, 211, 238, 0.55))",
    }}
  >
    <path
      d="M12 6 L12 49 L23 38 L31 55 L38 51 L30 34 L46 34 Z"
      fill="#F8FAFC"
      stroke="#08090D"
      strokeWidth="4.2"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Reusable Cyberpunk Motion Frame Project Card (100% real screenshots & verified stacks)
 */
const ProjectCyberCard: React.FC<{
  category: string;
  title: string;
  desc: string;
  image: string;
  tags: string[];
  accent: string;
  enterProgress: number;
  direction?: number;
}> = ({ category, title, desc, image, tags, accent, enterProgress, direction = 1 }) => {
  const slideX = (1 - enterProgress) * 68 * direction;
  const tiltY = (1 - enterProgress) * 14 * direction;
  return (
    <div
      style={{
        width: "100%",
        borderRadius: 24,
        overflow: "hidden",
        background: "linear-gradient(155deg, rgba(15, 20, 34, 0.94) 0%, rgba(9, 12, 22, 0.97) 100%)",
        border: `2px solid ${accent}88`,
        boxShadow: `0 22px 48px rgba(0, 0, 0, 0.72), 0 0 28px ${accent}26`,
        opacity: Math.min(1, enterProgress * 1.4),
        transform: `perspective(1000px) translateX(${slideX.toFixed(1)}px) rotateY(${tiltY.toFixed(2)}deg) scale(${(0.95 + enterProgress * 0.05).toFixed(4)})`,
      }}
    >
      {/* Real High-Res Screenshot Header */}
      <div style={{ position: "relative", height: 274, overflow: "hidden", borderBottom: `2px solid ${accent}55` }}>
        <Img
          src={staticFile(`assets/${image}`)}
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 42%" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(8,9,13,0.12) 0%, rgba(8,9,13,0.72) 100%)",
          }}
        />
        {/* Category HUD Tag */}
        <div
          style={{
            position: "absolute",
            top: 14,
            left: 16,
            padding: "6px 14px",
            borderRadius: 8,
            background: "rgba(8, 9, 13, 0.86)",
            border: `1.5px solid ${accent}`,
            fontFamily: FONTS.mono,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: 1.8,
            color: accent,
          }}
        >
          {category}
        </div>
        {/* Live Node Dot */}
        <div
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "5px 12px",
            borderRadius: 999,
            background: "rgba(8, 9, 13, 0.82)",
            border: "1px solid rgba(148, 163, 184, 0.35)",
            fontFamily: FONTS.mono,
            fontSize: 13,
            color: "#CBD5E1",
          }}
        >
          <span style={{ width: 8, height: 8, borderRadius: 99, backgroundColor: "#10B981" }} />
          VERIFIED
        </div>
      </div>

      {/* Card Body */}
      <div style={{ padding: "18px 22px 20px 22px" }}>
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 33,
            fontWeight: 700,
            color: "#F8FAFC",
            letterSpacing: -0.4,
            lineHeight: 1.08,
          }}
        >
          {title}
        </div>
        <div
          style={{
            marginTop: 7,
            fontFamily: FONTS.sans,
            fontSize: 19,
            fontWeight: 500,
            color: "#94A3B8",
            lineHeight: 1.32,
          }}
        >
          {desc}
        </div>
        <div style={{ marginTop: 14, display: "flex", flexWrap: "wrap", gap: 8 }}>
          {tags.map((t) => (
            <span
              key={t}
              style={{
                padding: "5px 12px",
                borderRadius: 8,
                background: `${accent}1A`,
                border: `1px solid ${accent}66`,
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 700,
                color: "#E2E8F0",
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export const PortfolioCyberMotion: React.FC = () => {
  const frame = useCurrentFrame();
  const sec = frame / FPS;

  // Frame index (01..06) for persistent Cyberpunk Motion Frame OS rail
  const frameIdx =
    sec < 4.2 ? 1 : sec < 8.2 ? 2 : sec < 14.6 ? 3 : sec < 18.8 ? 4 : sec < 23.4 ? 5 : 6;
  const frameNames = [
    "",
    "01 // HERO CORE",
    "02 // PROFILE ID",
    "03 // 12 PROJECTS",
    "04 // TECH STACK",
    "05 // MEDALS & CERTS",
    "06 // LIVE PORTAL",
  ];

  // 124 BPM subtle kinetic synth pulse (locks ambient cyber glow to the beat!)
  const beatPhase = (sec * (124 / 60)) % 1;
  const kickPulse = sec >= 1.65 && sec < 27.0 ? Math.exp(-beatPhase * 8.0) : 0;

  // Impact shake & chromatic RGB split on hero drops (1.65s, 18.80s, 23.40s)
  const dropPulse = Math.max(
    evalPulse(sec, [1.65], 0.28),
    evalPulse(sec, [8.26], 0.2) * 0.65,
    evalPulse(sec, [18.8], 0.24) * 0.75,
    evalPulse(sec, [23.4], 0.3),
  );
  const shakeX = dropPulse > 0.05 ? Math.sin(frame * 3.1) * dropPulse * 10 : 0;
  const shakeY = dropPulse > 0.05 ? Math.cos(frame * 3.7) * dropPulse * 7 : 0;
  const chromaPx = dropPulse * 7;

  // Crisp transition flash on frame handoffs
  const flashOp = Math.max(
    evalPulse(sec, [1.65], 0.16) * 0.32,
    evalPulse(sec, [4.2], 0.14) * 0.24,
    evalPulse(sec, [8.2], 0.14) * 0.24,
    evalPulse(sec, [14.6], 0.14) * 0.22,
    evalPulse(sec, [18.8], 0.16) * 0.26,
    evalPulse(sec, [23.4], 0.18) * 0.34,
  );

  // =========================================================================
  // FRAME 01 (0.00 - 4.20s): CYBER BOOT, 1:1 URL TYPING & ORBITAL HERO
  // =========================================================================
  const isF1 = sec < 4.2;
  const urlChars = URL_CHAR_TIMES.filter((t) => sec >= t).length;
  const visibleUrl = LIVE_URL.slice(0, urlChars);
  const urlCaretOp = sec < 1.62 && Math.sin(sec * 22) > -0.25 ? 1 : 0;
  const heroDropSpring = spring({
    frame: Math.max(0, frame - Math.round(1.62 * FPS)),
    fps: FPS,
    config: { damping: 16, stiffness: 210, mass: 0.8 },
  });
  const f1Exit = interpolate(sec, [3.95, 4.2], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_WHIP,
  });

  // =========================================================================
  // FRAME 02 (4.20 - 8.20s): HOLOGRAPHIC PROFILE DOSSIER + REAL STATS
  // =========================================================================
  const isF2 = sec >= 4.2 && sec < 8.2;
  const f2Enter = spring({
    frame: Math.max(0, frame - Math.round(4.2 * FPS)),
    fps: FPS,
    config: { damping: 17, stiffness: 200, mass: 0.85 },
  });
  const f2Exit = interpolate(sec, [7.95, 8.2], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_WHIP,
  });
  const scanLineY = ((sec - 4.2) * 180) % 340;

  // =========================================================================
  // FRAME 03 (8.20 - 14.60s): INTERACTIVE 12-PROJECT MOTION DECK
  // =========================================================================
  const isF3 = sec >= 8.2 && sec < 14.6;
  const projSlide = sec < 10.05 ? 0 : sec < 11.65 ? 1 : sec < 13.25 ? 2 : 3;
  const f3Exit = interpolate(sec, [14.35, 14.6], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_WHIP,
  });
  const pCard0 = spring({
    frame: Math.max(0, frame - Math.round(8.26 * FPS)),
    fps: FPS,
    config: { damping: 16, stiffness: 220, mass: 0.8 },
  });
  const pCard1 = spring({
    frame: Math.max(0, frame - Math.round(10.05 * FPS)),
    fps: FPS,
    config: { damping: 16, stiffness: 220, mass: 0.8 },
  });
  const pCard2 = spring({
    frame: Math.max(0, frame - Math.round(11.65 * FPS)),
    fps: FPS,
    config: { damping: 16, stiffness: 220, mass: 0.8 },
  });
  // Cursor clicks Filter Tab 2 at 9.95s & Tab 3 at 11.55s!
  const f3CursorOp =
    (sec >= 9.5 && sec <= 10.22) || (sec >= 11.1 && sec <= 11.82)
      ? Math.min(
          1,
          sec < 10.5
            ? interpolate(sec, [9.5, 9.65, 10.08, 10.22], [0, 1, 1, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            : interpolate(sec, [11.1, 11.25, 11.68, 11.82], [0, 1, 1, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
        )
      : 0;
  const f3CursorX =
    sec < 10.5
      ? interpolate(sec, [9.5, 9.92], [720, 445], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_SNAP,
        })
      : interpolate(sec, [11.1, 11.52], [445, 725], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_SNAP,
        });
  const f3CursorY =
    sec < 10.5
      ? interpolate(sec, [9.5, 9.92], [610, 452], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_SNAP,
        })
      : interpolate(sec, [11.1, 11.52], [580, 452], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_SNAP,
        });
  const f3ClickScale =
    sec >= 9.92 && sec <= 10.08
      ? interpolate(sec, [9.92, 9.96, 10.08], [1, 0.82, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : sec >= 11.52 && sec <= 11.68
        ? interpolate(sec, [11.52, 11.56, 11.68], [1, 0.82, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
        : 1;

  // =========================================================================
  // FRAME 04 (14.60 - 18.80s): TECH STACK MATRIX + GITHUB LIVE TELEMETRY
  // =========================================================================
  const isF4 = sec >= 14.6 && sec < 18.8;
  const f4Exit = interpolate(sec, [18.55, 18.8], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_WHIP,
  });
  const ghFill = interpolate(sec, [16.1, 17.15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_SNAP,
  });

  // =========================================================================
  // FRAME 05 (18.80 - 23.40s): INTERNATIONAL MEDALS + LEADERSHIP + 7 CERTS
  // =========================================================================
  const isF5 = sec >= 18.8 && sec < 23.4;
  const f5Enter = spring({
    frame: Math.max(0, frame - Math.round(18.8 * FPS)),
    fps: FPS,
    config: { damping: 16, stiffness: 210, mass: 0.8 },
  });
  const f5Exit = interpolate(sec, [23.15, 23.4], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_WHIP,
  });

  // =========================================================================
  // FRAME 06 (23.40 - 28.00s): CYBER FINALE & LIVE PORTAL CTA
  // =========================================================================
  const isF6 = sec >= 23.4;
  const f6Spring = spring({
    frame: Math.max(0, frame - Math.round(23.4 * FPS)),
    fps: FPS,
    config: { damping: 15, stiffness: 200, mass: 0.85 },
  });
  const ctaClicked = sec >= 25.1;
  const ctaBtnScale =
    sec < 25.06
      ? 1 + kickPulse * 0.025
      : interpolate(sec, [25.06, 25.13, 25.26, 25.38], [1.0, 0.91, 1.06, 1.0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  const f6CursorOp = interpolate(sec, [24.55, 24.75, 25.55, 25.78], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const f6CursorX = interpolate(sec, [24.55, 25.08], [840, 560], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_SNAP,
  });
  const f6CursorY = interpolate(sec, [24.55, 25.08], [1480, 1285], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_SNAP,
  });

  const gridDriftY = (sec * 42) % 64;

  return (
    <AbsoluteFill style={{ backgroundColor: "#08090D", overflow: "hidden", fontFamily: FONTS.sans }}>
      <Audio src={staticFile("portfolio-cyber-mix.mp3")} />

      {/* SHAKABLE CYBERPUNK MASTER WORLD */}
      <AbsoluteFill style={{ transform: `translate(${shakeX.toFixed(1)}px, ${shakeY.toFixed(1)}px)` }}>
        {/* LAYER 0: OBSIDIAN CYBERPUNK GRID + NEON ATMOSPHERE (EXTRACTED FROM LIVE PORTFOLIO!) */}
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(ellipse 85% 55% at 50% 32%, rgba(99, 102, 241, 0.22) 0%, rgba(34, 211, 238, 0.08) 42%, rgba(8, 9, 13, 0.98) 82%)",
          }}
        />
        {/* Animated Cyber Grid Lines */}
        <AbsoluteFill
          style={{
            backgroundImage:
              "linear-gradient(rgba(99, 102, 241, 0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(34, 211, 238, 0.07) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            backgroundPosition: `0px ${gridDriftY.toFixed(1)}px`,
            opacity: 0.72,
          }}
        />
        {/* Beat-Reactive Top & Bottom Ambient Cyber Aura */}
        <div
          style={{
            position: "absolute",
            left: -120,
            top: 200,
            width: 680,
            height: 680,
            borderRadius: 999,
            background: "radial-gradient(circle, rgba(99,102,241,0.22) 0%, rgba(99,102,241,0) 70%)",
            opacity: 0.75 + kickPulse * 0.25,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -140,
            bottom: 240,
            width: 720,
            height: 720,
            borderRadius: 999,
            background: "radial-gradient(circle, rgba(34,211,238,0.18) 0%, rgba(34,211,238,0) 70%)",
            opacity: 0.7 + kickPulse * 0.3,
          }}
        />
        {/* Ultra-Subtle CRT Tech Scanlines */}
        <AbsoluteFill
          style={{
            backgroundImage:
              "repeating-linear-gradient(180deg, rgba(248, 250, 252, 0.025) 0px, rgba(248, 250, 252, 0.025) 1px, transparent 1px, transparent 5px)",
            pointerEvents: "none",
          }}
        />

        {/* ================================================================= */}
        {/* PERSISTENT CYBERPUNK MOTION FRAME CHROME (IG SAFE ZONE y=256..1650) */}
        {/* ================================================================= */}
        {/* Top OS Header Bar (Strictly inside IG Safe Zone y=268!) */}
        <div
          style={{
            position: "absolute",
            top: 268,
            left: 68,
            right: 68,
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            zIndex: 50,
          }}
        >
          <RayhanBrandMark scale={0.94} />
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 18px",
              borderRadius: 999,
              background: "rgba(15, 20, 34, 0.88)",
              border: "1.5px solid rgba(34, 211, 238, 0.55)",
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 700,
              color: "#22D3EE",
              letterSpacing: 1.5,
            }}
          >
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: 99,
                backgroundColor: "#10B981",
                boxShadow: "0 0 10px #10B981",
              }}
            />
            {frameNames[frameIdx]}
          </div>
        </div>

        {/* Bottom Motion Frame Progress Rail (Strictly inside IG Safe Zone y <= 1650!) */}
        <div
          style={{
            position: "absolute",
            bottom: 274,
            left: 68,
            right: 68,
            zIndex: 50,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 8,
              fontFamily: FONTS.mono,
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: 1.8,
              color: "#94A3B8",
            }}
          >
            <span>RAYHANRAMADAN.MY.ID/ID</span>
            <span style={{ color: "#22D3EE" }}>FRAME 0{frameIdx} / 06</span>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {[1, 2, 3, 4, 5, 6].map((idx) => {
              const active = idx === frameIdx;
              const done = idx < frameIdx;
              return (
                <div
                  key={idx}
                  style={{
                    flex: 1,
                    height: 5,
                    borderRadius: 99,
                    background: done
                      ? "#6366F1"
                      : active
                        ? "linear-gradient(90deg, #6366F1 0%, #22D3EE 100%)"
                        : "rgba(148, 163, 184, 0.22)",
                    boxShadow: active ? "0 0 12px rgba(34, 211, 238, 0.75)" : undefined,
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* ================================================================= */}
        {/* FRAME 01 (0.00 - 4.20s): CYBER BOOT + 1:1 URL TYPING + ORBITAL HERO */}
        {/* ================================================================= */}
        {isF1 && (
          <AbsoluteFill
            style={{
              opacity: f1Exit,
              transform: `scale(${(1 + (1 - f1Exit) * 0.08).toFixed(4)})`,
              padding: "354px 68px 340px 68px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {/* 1:1 Synced Cyber URL Address Bar */}
            <div
              style={{
                width: "100%",
                height: 68,
                padding: "0 24px",
                borderRadius: 18,
                background: "rgba(12, 16, 28, 0.94)",
                border: `2px solid ${sec >= 1.48 ? "#22D3EE" : "rgba(99, 102, 241, 0.6)"}`,
                boxShadow:
                  sec >= 1.48
                    ? "0 14px 34px rgba(0,0,0,0.6), 0 0 24px rgba(34, 211, 238, 0.34)"
                    : "0 12px 28px rgba(0,0,0,0.5)",
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <div style={{ display: "flex", gap: 7 }}>
                <span style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: "#EF4444" }} />
                <span style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: "#F59E0B" }} />
                <span style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: "#10B981" }} />
              </div>
              <span style={{ fontFamily: FONTS.mono, fontSize: 18, color: "#64748B" }}>https://</span>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  color: "#F8FAFC",
                  letterSpacing: 0.4,
                  whiteSpace: "pre",
                }}
              >
                {visibleUrl}
                {urlCaretOp > 0 && <span style={{ color: "#22D3EE" }}>|</span>}
              </span>
            </div>

            {/* Real 3D Orbital Core Centerpiece with Holographic Telemetry Ring */}
            <div
              style={{
                position: "relative",
                width: 530,
                height: 410,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                width={460}
                height={460}
                viewBox="0 0 460 460"
                style={{
                  position: "absolute",
                  transform: `rotate(${(sec * 22).toFixed(2)}deg)`,
                  opacity: 0.65,
                }}
              >
                <circle cx={230} cy={230} r={210} fill="none" stroke="#6366F1" strokeWidth={2} strokeDasharray="28 16" />
                <circle cx={230} cy={230} r={175} fill="none" stroke="#22D3EE" strokeWidth={1.8} strokeDasharray="10 20" />
              </svg>
              <Img
                src={staticFile("assets/orbital-core-holo.png")}
                style={{
                  width: 520,
                  height: 400,
                  objectFit: "contain",
                  transform: `scale(${(0.98 + kickPulse * 0.05 + Math.sin(sec * 2.5) * 0.02).toFixed(4)})`,
                  filter:
                    chromaPx > 1
                      ? `brightness(1.12) contrast(1.06) drop-shadow(${chromaPx.toFixed(1)}px 0 0 rgba(34,211,238,0.65)) drop-shadow(-${chromaPx.toFixed(1)}px 0 0 rgba(99,102,241,0.65))`
                      : "brightness(1.12) contrast(1.06) drop-shadow(0 0 32px rgba(99, 102, 241, 0.42))",
                }}
              />
            </div>

            {/* Hero Name & Real Tagline Block */}
            <div
              style={{
                width: "100%",
                textAlign: "center",
                transform: `translateY(${((1 - heroDropSpring) * 28).toFixed(1)}px)`,
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "8px 22px",
                  borderRadius: 999,
                  background: "rgba(99, 102, 241, 0.16)",
                  border: "1.5px solid rgba(99, 102, 241, 0.7)",
                  fontFamily: FONTS.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  letterSpacing: 3,
                  color: "#A5B4FC",
                  marginBottom: 18,
                }}
              >
                <span style={{ width: 8, height: 8, borderRadius: 99, backgroundColor: "#22D3EE" }} />
                FULL STACK · IoT · ROBOTIKA
              </div>

              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 78,
                  fontWeight: 700,
                  color: "#F8FAFC",
                  letterSpacing: -1.8,
                  lineHeight: 0.98,
                }}
              >
                Muhammad
              </div>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 80,
                  fontWeight: 700,
                  letterSpacing: -1.8,
                  lineHeight: 1.02,
                  background: "linear-gradient(90deg, #818CF8 0%, #6366F1 42%, #22D3EE 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Rayhan Ramadhan
              </div>

              <div
                style={{
                  marginTop: 18,
                  fontSize: 24,
                  fontWeight: 500,
                  color: "#CBD5E1",
                  lineHeight: 1.4,
                  maxWidth: 860,
                  marginLeft: "auto",
                  marginRight: "auto",
                }}
              >
                Membangun aplikasi web &amp; sistem IoT yang menghubungkan perangkat fisik dengan pengalaman digital.
              </div>

              <div
                style={{
                  marginTop: 22,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 16,
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: 2.4,
                  color: "#22D3EE",
                }}
              >
                <span>PERANGKAT FISIK</span>
                <span style={{ width: 58, height: 2, background: "linear-gradient(90deg, #6366F1, #22D3EE)" }} />
                <span>SISTEM DIGITAL</span>
              </div>
            </div>
          </AbsoluteFill>
        )}

        {/* ================================================================= */}
        {/* FRAME 02 (4.20 - 8.20s): HOLOGRAPHIC PROFILE DOSSIER + REAL STATS */}
        {/* ================================================================= */}
        {isF2 && (
          <AbsoluteFill
            style={{
              opacity: f2Exit,
              transform: `scale(${(0.95 + f2Enter * 0.05).toFixed(4)})`,
              padding: "362px 68px 344px 68px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            {/* Section Eyebrow + Headline */}
            <div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  letterSpacing: 3.2,
                  color: "#22D3EE",
                  marginBottom: 10,
                }}
              >
                // TENTANG SAYA
              </div>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 64,
                  fontWeight: 700,
                  color: "#F8FAFC",
                  lineHeight: 1.04,
                  letterSpacing: -1.4,
                }}
              >
                Dari <span style={{ color: "#22D3EE" }}>sensor</span> ke{" "}
                <span style={{ color: "#818CF8" }}>antarmuka.</span>
              </div>
            </div>

            {/* Holographic Cyber ID Card with Studio-Retouched Real Portrait */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 28,
                padding: "24px 26px",
                borderRadius: 28,
                background: "linear-gradient(145deg, rgba(15, 22, 38, 0.94) 0%, rgba(10, 14, 26, 0.96) 100%)",
                border: "2px solid rgba(99, 102, 241, 0.65)",
                boxShadow: "0 24px 54px rgba(0, 0, 0, 0.72), 0 0 32px rgba(99, 102, 241, 0.22)",
              }}
            >
              {/* Retouched Cyberpunk Portrait Frame */}
              <div
                style={{
                  position: "relative",
                  width: 285,
                  height: 325,
                  borderRadius: 22,
                  overflow: "hidden",
                  flexShrink: 0,
                  background:
                    "radial-gradient(circle at 50% 38%, rgba(99,102,241,0.34) 0%, rgba(34,211,238,0.14) 52%, rgba(8,9,13,0.96) 100%)",
                  border: "2px solid rgba(34, 211, 238, 0.72)",
                }}
              >
                <Img
                  src={staticFile("assets/rayhan_cyber.png")}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "50% 10%",
                    transform: "scale(1.08)",
                  }}
                />
                {/* Cyber Scanline Beam */}
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: scanLineY,
                    height: 3,
                    background: "linear-gradient(90deg, transparent, #22D3EE, transparent)",
                    boxShadow: "0 0 14px #22D3EE",
                    opacity: 0.75,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: 10,
                    bottom: 10,
                    padding: "4px 10px",
                    borderRadius: 6,
                    background: "rgba(8, 9, 13, 0.85)",
                    border: "1px solid #22D3EE",
                    fontFamily: FONTS.mono,
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#22D3EE",
                  }}
                >
                  ID // RAYHAN
                </div>
              </div>

              {/* Verified Identity Details */}
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ fontFamily: FONTS.display, fontSize: 34, fontWeight: 700, color: "#F8FAFC", lineHeight: 1.1 }}>
                  Muhammad Rayhan Ramadhan
                </div>
                <div style={{ fontSize: 20, fontWeight: 600, color: "#A5B4FC", lineHeight: 1.3 }}>
                  Mahasiswa S1 Teknik Informatika
                </div>
                <div
                  style={{
                    padding: "12px 16px",
                    borderRadius: 14,
                    background: "rgba(8, 9, 13, 0.72)",
                    border: "1px solid rgba(148, 163, 184, 0.25)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                  }}
                >
                  <span style={{ fontFamily: FONTS.mono, fontSize: 13, color: "#22D3EE", letterSpacing: 1.8 }}>
                    PENDIDIKAN
                  </span>
                  <span style={{ fontSize: 19, fontWeight: 700, color: "#F8FAFC" }}>
                    UIN Syarif Hidayatullah Jakarta
                  </span>
                  <span style={{ fontSize: 16, color: "#94A3B8" }}>Jakarta / Tangerang Selatan, ID</span>
                </div>
                <div style={{ fontSize: 18, color: "#CBD5E1", lineHeight: 1.38 }}>
                  Tertarik pada seluruh alur sistem — dari perakitan perangkat hingga antarmuka pengguna.
                </div>
              </div>
            </div>

            {/* 3 Staggered Verified Telemetry Stat Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18 }}>
              {[
                { at: 4.85, num: "12", label: "PROYEK PILIHAN", sub: "6 Kategori", col: "#22D3EE" },
                { at: 5.15, num: "28", label: "REPO PUBLIK", sub: "@KingVolveyRAY", col: "#818CF8" },
                { at: 5.45, num: "07", label: "SERTIFIKASI", sub: "Red Hat · Cisco · Huawei", col: "#10B981" },
              ].map((s, idx) => {
                const sp = spring({
                  frame: Math.max(0, frame - Math.round(s.at * FPS)),
                  fps: FPS,
                  config: { damping: 15, stiffness: 230, mass: 0.75 },
                });
                return (
                  <div
                    key={idx}
                    style={{
                      padding: "20px 18px",
                      borderRadius: 22,
                      background: "rgba(15, 20, 34, 0.92)",
                      border: `2px solid ${s.col}66`,
                      boxShadow: `0 16px 34px rgba(0,0,0,0.55), 0 0 22px ${s.col}1A`,
                      opacity: Math.min(1, sp * 1.4),
                      transform: `translateY(${((1 - sp) * 24).toFixed(1)}px) scale(${(0.92 + sp * 0.08).toFixed(4)})`,
                      textAlign: "center",
                    }}
                  >
                    <div style={{ fontFamily: FONTS.display, fontSize: 64, fontWeight: 700, color: s.col, lineHeight: 1.0 }}>
                      {s.num}
                    </div>
                    <div
                      style={{
                        marginTop: 8,
                        fontFamily: FONTS.mono,
                        fontSize: 15,
                        fontWeight: 700,
                        color: "#F8FAFC",
                        letterSpacing: 1.2,
                      }}
                    >
                      {s.label}
                    </div>
                    <div style={{ marginTop: 4, fontSize: 15, color: "#94A3B8" }}>{s.sub}</div>
                  </div>
                );
              })}
            </div>

            {/* Active Roles Strip */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { role: "Robotics Mentor", org: "Scitech Academy · 2025–Sekarang", col: "#22D3EE" },
                { role: "Head of Dept. Entrepreneurship", org: "HIMTI UIN Syarif Hidayatullah Jakarta", col: "#818CF8" },
              ].map((r, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: "14px 22px",
                    borderRadius: 16,
                    background: "rgba(15, 20, 34, 0.88)",
                    borderLeft: `5px solid ${r.col}`,
                    borderTop: "1px solid rgba(148, 163, 184, 0.2)",
                    borderRight: "1px solid rgba(148, 163, 184, 0.2)",
                    borderBottom: "1px solid rgba(148, 163, 184, 0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span style={{ fontFamily: FONTS.display, fontSize: 22, fontWeight: 700, color: "#F8FAFC" }}>
                    {r.role}
                  </span>
                  <span style={{ fontFamily: FONTS.mono, fontSize: 15, color: "#94A3B8" }}>{r.org}</span>
                </div>
              ))}
            </div>
          </AbsoluteFill>
        )}

        {/* ================================================================= */}
        {/* FRAME 03 (8.20 - 14.60s): INTERACTIVE 12-PROJECT MOTION DECK      */}
        {/* ================================================================= */}
        {isF3 && (
          <AbsoluteFill
            style={{
              opacity: f3Exit,
              padding: "354px 68px 340px 68px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Header + Interactive Filter Tabs */}
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 18 }}>
              <div>
                <div style={{ fontFamily: FONTS.mono, fontSize: 17, fontWeight: 700, letterSpacing: 3, color: "#22D3EE" }}>
                  // PROYEK PILIHAN (12)
                </div>
                <div style={{ fontFamily: FONTS.display, fontSize: 52, fontWeight: 700, color: "#F8FAFC", lineHeight: 1.04 }}>
                  Dari <span style={{ color: "#818CF8" }}>ide</span> ke <span style={{ color: "#22D3EE" }}>sistem.</span>
                </div>
              </div>
              <div
                style={{
                  padding: "6px 14px",
                  borderRadius: 10,
                  background: "rgba(99, 102, 241, 0.18)",
                  border: "1.5px solid #6366F1",
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  fontWeight: 700,
                  color: "#A5B4FC",
                }}
              >
                0{projSlide + 1} / 04
              </div>
            </div>

            {/* Interactive Cyber Filter Chips (Visibly clicked by Pointer Cursor!) */}
            <div style={{ display: "flex", gap: 10, marginBottom: 22 }}>
              {[
                { label: "Sistem IoT", active: projSlide === 0 },
                { label: "Game & Video", active: projSlide === 1 },
                { label: "RPG & Mobile", active: projSlide === 2 },
                { label: "Web & Robotika", active: projSlide === 3 },
              ].map((tab) => (
                <div
                  key={tab.label}
                  style={{
                    flex: 1,
                    textAlign: "center",
                    padding: "10px 8px",
                    borderRadius: 12,
                    background: tab.active
                      ? "linear-gradient(135deg, #6366F1 0%, #0EA5E9 100%)"
                      : "rgba(15, 20, 34, 0.88)",
                    border: `1.5px solid ${tab.active ? "#22D3EE" : "rgba(148, 163, 184, 0.28)"}`,
                    fontFamily: FONTS.mono,
                    fontSize: 16,
                    fontWeight: 700,
                    color: tab.active ? "#FFFFFF" : "#94A3B8",
                    boxShadow: tab.active ? "0 0 22px rgba(34, 211, 238, 0.35)" : undefined,
                  }}
                >
                  {tab.label}
                </div>
              ))}
            </div>

            {/* Slide 0: SISTEM IoT (WoodGuard 2.0 + VegiWash v2.0) */}
            {projSlide === 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                <ProjectCyberCard
                  category="SISTEM IoT // ROBOT PATROLI"
                  title="WoodGuard 2.0"
                  desc="Dasbor IoT robot patroli tanaman, pemantauan sensor & pengendalian penyiraman."
                  image="woodguard-2.webp"
                  tags={["Next.js", "TypeScript", "ESP32", "ESP32-CAM"]}
                  accent="#22D3EE"
                  enterProgress={pCard0}
                  direction={1}
                />
                <ProjectCyberCard
                  category="SISTEM IoT // WASHOPS"
                  title="VegiWash v2.0"
                  desc="Dasbor WashOps pemantau kualitas air & kendali siklus pencucian sayuran otomatis."
                  image="vegiwash.webp"
                  tags={["Next.js", "TypeScript", "React", "Neon PostgreSQL"]}
                  accent="#10B981"
                  enterProgress={pCard0}
                  direction={-1}
                />
              </div>
            )}

            {/* Slide 1: GAME & ANIMASI KODE (Juragan Nusantara 2.0 + Video Maker Studio) */}
            {projSlide === 1 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                <ProjectCyberCard
                  category="GAME // MULTIPLAYER ONLINE"
                  title="Juragan Nusantara 2.0"
                  desc="Game papan monopoli 2–6 pemain bernuansa Nusantara dengan mode online & voice chat."
                  image="juragan-nusantara.webp"
                  tags={["JavaScript", "HTML5", "CSS3", "WebRTC"]}
                  accent="#F59E0B"
                  enterProgress={pCard1}
                  direction={1}
                />
                <ProjectCyberCard
                  category="ANIMASI & VIDEO // CODE STUDIO"
                  title="Video Maker Studio"
                  desc="Studio produksi konten animasi & video vertikal 9:16 berbasis kode dengan FFT/BPM."
                  image="video-maker.webp"
                  tags={["Remotion 4", "React 19", "TypeScript", "Three.js"]}
                  accent="#818CF8"
                  enterProgress={pCard1}
                  direction={-1}
                />
              </div>
            )}

            {/* Slide 2: RPG & SELULER (Undak Embun + SakuKu v3.0) */}
            {projSlide === 2 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                <ProjectCyberCard
                  category="GAME // 2D FARMING RPG"
                  title="Undak Embun"
                  desc="Game RPG simulasi kehidupan & bertani 2D bernuansa pedesaan Nusantara."
                  image="undak-embun.webp"
                  tags={["Next.js 16", "React 19", "TypeScript", "Phaser 4"]}
                  accent="#10B981"
                  enterProgress={pCard2}
                  direction={1}
                />
                <ProjectCyberCard
                  category="APLIKASI SELULER // ANDROID"
                  title="SakuKu v3.0"
                  desc="Aplikasi keuangan pribadi untuk transaksi, target tabungan & jadwal kerja lokal."
                  image="sakuku.webp"
                  tags={["Kotlin", "Jetpack Compose", "Room"]}
                  accent="#22D3EE"
                  enterProgress={pCard2}
                  direction={-1}
                />
              </div>
            )}

            {/* Slide 3: RAPID 4-TILE BENTO SHOWCASE (+6 Proyek Lainnya!) */}
            {projSlide === 3 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
                  {[
                    { at: 13.3, title: "RoboLab", cat: "ROBOTIKA", stack: "Node.js · Express · SQLite", img: "robolab.webp", col: "#F59E0B" },
                    { at: 13.5, title: "PawSense", cat: "SISTEM IoT", stack: "Next.js · ESP32 · MQTT", img: "pawsense.webp", col: "#22D3EE" },
                    { at: 13.7, title: "Kelola", cat: "WEB POS", stack: "React · Vite · Express", img: "kelola.webp", col: "#818CF8" },
                    { at: 13.9, title: "Kost Isnina", cat: "WEB DASHBOARD", stack: "React · TypeScript · Vite", img: "kost-isnina.webp", col: "#10B981" },
                  ].map((item) => {
                    const sp = spring({
                      frame: Math.max(0, frame - Math.round(item.at * FPS)),
                      fps: FPS,
                      config: { damping: 16, stiffness: 250, mass: 0.7 },
                    });
                    return (
                      <div
                        key={item.title}
                        style={{
                          borderRadius: 20,
                          overflow: "hidden",
                          background: "rgba(15, 20, 34, 0.95)",
                          border: `2px solid ${item.col}77`,
                          opacity: Math.min(1, sp * 1.4),
                          transform: `scale(${(0.9 + sp * 0.1).toFixed(4)})`,
                        }}
                      >
                        <div style={{ height: 220, overflow: "hidden", borderBottom: `2px solid ${item.col}55` }}>
                          <Img
                            src={staticFile(`assets/${item.img}`)}
                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                          />
                        </div>
                        <div style={{ padding: "14px 16px" }}>
                          <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, color: item.col, letterSpacing: 1.4 }}>
                            {item.cat}
                          </div>
                          <div style={{ fontFamily: FONTS.display, fontSize: 28, fontWeight: 700, color: "#F8FAFC", marginTop: 2 }}>
                            {item.title}
                          </div>
                          <div style={{ fontFamily: FONTS.mono, fontSize: 14, color: "#94A3B8", marginTop: 4 }}>
                            {item.stack}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div
                  style={{
                    padding: "16px 24px",
                    borderRadius: 16,
                    background: "rgba(99, 102, 241, 0.18)",
                    border: "2px solid #6366F1",
                    textAlign: "center",
                    fontFamily: FONTS.mono,
                    fontSize: 18,
                    fontWeight: 700,
                    color: "#E0E7FF",
                    letterSpacing: 1.2,
                  }}
                >
                  + Smart Monitoring Garden &amp; Rayhan Portfolio · TOTAL 12 PROYEK LIVE
                </div>
              </div>
            )}

            {/* Animated Interactive Pointer Cursor */}
            {f3CursorOp > 0.01 && (
              <div
                style={{
                  position: "absolute",
                  left: f3CursorX,
                  top: f3CursorY,
                  opacity: f3CursorOp,
                  zIndex: 60,
                  pointerEvents: "none",
                }}
              >
                <CyberCursor scale={f3ClickScale} />
              </div>
            )}
          </AbsoluteFill>
        )}

        {/* ================================================================= */}
        {/* FRAME 04 (14.60 - 18.80s): TECH STACK MATRIX + GITHUB TELEMETRY   */}
        {/* ================================================================= */}
        {isF4 && (
          <AbsoluteFill
            style={{
              opacity: f4Exit,
              padding: "362px 68px 344px 68px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 32,
            }}
          >
            <div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 3.2, color: "#22D3EE" }}>
                // KEAHLIAN &amp; GITHUB
              </div>
              <div style={{ fontFamily: FONTS.display, fontSize: 60, fontWeight: 700, color: "#F8FAFC", lineHeight: 1.04 }}>
                Ekosistem <span style={{ color: "#22D3EE" }}>teknologi.</span>
              </div>
              <div style={{ marginTop: 10, fontSize: 21, fontWeight: 500, color: "#94A3B8", lineHeight: 1.38 }}>
                Teknologi untuk membangun antarmuka interaktif, layanan backend, hingga perangkat IoT &amp; robotika.
              </div>
            </div>

            {/* 4-Layer Cyber Tech Stack Cards (100% Real Verified Skills!) */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
              {[
                {
                  at: 15.05,
                  cat: "FRONTEND",
                  col: "#22D3EE",
                  items: ["React", "Next.js", "Tailwind CSS", "HTML5 Canvas", "GSAP"],
                },
                {
                  at: 15.27,
                  cat: "BACKEND & DB",
                  col: "#818CF8",
                  items: ["Node.js", "Express", "NestJS", "Prisma", "PostgreSQL", "Supabase"],
                },
                {
                  at: 15.49,
                  cat: "IoT & ROBOTIKA",
                  col: "#10B981",
                  items: ["ESP32", "ESP32-CAM", "Arduino", "MQTT", "WebSockets", "Sensors"],
                },
                {
                  at: 15.71,
                  cat: "BAHASA & TOOLS",
                  col: "#F59E0B",
                  items: ["TypeScript", "JavaScript", "C / C++", "Kotlin", "Python", "Docker"],
                },
              ].map((grp) => {
                const sp = spring({
                  frame: Math.max(0, frame - Math.round(grp.at * FPS)),
                  fps: FPS,
                  config: { damping: 16, stiffness: 230, mass: 0.75 },
                });
                return (
                  <div
                    key={grp.cat}
                    style={{
                      padding: "20px 20px 22px 20px",
                      borderRadius: 22,
                      background: "rgba(15, 20, 34, 0.94)",
                      border: `2px solid ${grp.col}66`,
                      opacity: Math.min(1, sp * 1.4),
                      transform: `translateY(${((1 - sp) * 24).toFixed(1)}px)`,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 16,
                        fontWeight: 700,
                        letterSpacing: 2,
                        color: grp.col,
                        marginBottom: 14,
                      }}
                    >
                      {grp.cat}
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {grp.items.map((it) => (
                        <span
                          key={it}
                          style={{
                            padding: "6px 12px",
                            borderRadius: 8,
                            background: `${grp.col}18`,
                            border: `1px solid ${grp.col}55`,
                            fontFamily: FONTS.mono,
                            fontSize: 16,
                            fontWeight: 700,
                            color: "#F1F5F9",
                          }}
                        >
                          {it}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Live GitHub Telemetry Card (@KingVolveyRAY · 28 Repositori Publik) */}
            <div
              style={{
                padding: "24px 28px",
                borderRadius: 26,
                background: "linear-gradient(145deg, rgba(14, 19, 34, 0.96) 0%, rgba(8, 11, 20, 0.98) 100%)",
                border: "2px solid rgba(34, 211, 238, 0.55)",
                boxShadow: "0 20px 44px rgba(0, 0, 0, 0.72)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
                <div>
                  <div style={{ fontFamily: FONTS.mono, fontSize: 15, color: "#22D3EE", letterSpacing: 2 }}>
                    DATA PUBLIK GITHUB
                  </div>
                  <div style={{ fontFamily: FONTS.display, fontSize: 34, fontWeight: 700, color: "#F8FAFC" }}>
                    @KingVolveyRAY
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: FONTS.display, fontSize: 44, fontWeight: 700, color: "#818CF8", lineHeight: 1 }}>
                    28
                  </div>
                  <div style={{ fontFamily: FONTS.mono, fontSize: 14, color: "#94A3B8" }}>REPOSITORI PUBLIK</div>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { lang: "TypeScript", count: "9 repo", pct: 100, col: "#38BDF8" },
                  { lang: "JavaScript", count: "9 repo", pct: 100, col: "#F59E0B" },
                  { lang: "Kotlin", count: "2 repo", pct: 34, col: "#A855F7" },
                  { lang: "Python", count: "2 repo", pct: 34, col: "#10B981" },
                  { lang: "C++", count: "1 repo", pct: 20, col: "#F43F5E" },
                ].map((bar) => (
                  <div key={bar.lang} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <span style={{ width: 132, fontFamily: FONTS.mono, fontSize: 17, fontWeight: 700, color: "#E2E8F0" }}>
                      {bar.lang}
                    </span>
                    <div
                      style={{
                        flex: 1,
                        height: 14,
                        borderRadius: 99,
                        background: "rgba(30, 41, 59, 0.9)",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${(bar.pct * ghFill).toFixed(1)}%`,
                          height: "100%",
                          borderRadius: 99,
                          background: bar.col,
                          boxShadow: `0 0 14px ${bar.col}99`,
                        }}
                      />
                    </div>
                    <span style={{ width: 78, textAlign: "right", fontFamily: FONTS.mono, fontSize: 15, color: "#94A3B8" }}>
                      {bar.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </AbsoluteFill>
        )}

        {/* ================================================================= */}
        {/* FRAME 05 (18.80 - 23.40s): INTERNATIONAL MEDALS + 7 CERTIFICATIONS */}
        {/* ================================================================= */}
        {isF5 && (
          <AbsoluteFill
            style={{
              opacity: f5Exit,
              transform: `scale(${(0.95 + f5Enter * 0.05).toFixed(4)})`,
              padding: "360px 68px 344px 68px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 28,
            }}
          >
            <div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 3.2, color: "#F59E0B" }}>
                // PENCAPAIAN &amp; SERTIFIKASI
              </div>
              <div style={{ fontFamily: FONTS.display, fontSize: 56, fontWeight: 700, color: "#F8FAFC", lineHeight: 1.05 }}>
                Prestasi <span style={{ color: "#22D3EE" }}>Robotika</span> &amp;{" "}
                <span style={{ color: "#818CF8" }}>Lisensi.</span>
              </div>
              <div style={{ marginTop: 10, fontSize: 20, fontWeight: 500, color: "#94A3B8", lineHeight: 1.38 }}>
                Dari laboratorium robotika internasional hingga kepemimpinan di HIMTI UIN Jakarta, IMALA &amp; Scitech Academy.
              </div>
            </div>

            {/* 3 Verified International / National Robotics Medals */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                {
                  at: 19.3,
                  year: "2024",
                  badge: "SILVER MEDAL",
                  title: "AI Robot Challenge Korea (ARCK)",
                  col: "#E2E8F0",
                  accent: "#22D3EE",
                },
                {
                  at: 19.6,
                  year: "2024",
                  badge: "BRONZE MEDAL",
                  title: "International Youth Metaverse Robot Challenge (IYMRC)",
                  col: "#F59E0B",
                  accent: "#F59E0B",
                },
                {
                  at: 19.9,
                  year: "2023",
                  badge: "HARAPAN 1",
                  title: "Kontes Robot Nusantara (KRON)",
                  col: "#818CF8",
                  accent: "#818CF8",
                },
              ].map((m) => {
                const sp = spring({
                  frame: Math.max(0, frame - Math.round(m.at * FPS)),
                  fps: FPS,
                  config: { damping: 16, stiffness: 220, mass: 0.75 },
                });
                return (
                  <div
                    key={m.title}
                    style={{
                      padding: "18px 22px",
                      borderRadius: 20,
                      background: "linear-gradient(135deg, rgba(16, 22, 38, 0.96) 0%, rgba(10, 14, 24, 0.96) 100%)",
                      border: `2px solid ${m.accent}77`,
                      display: "flex",
                      alignItems: "center",
                      gap: 18,
                      opacity: Math.min(1, sp * 1.4),
                      transform: `translateX(${((1 - sp) * 44).toFixed(1)}px)`,
                    }}
                  >
                    <div
                      style={{
                        minWidth: 162,
                        padding: "10px 14px",
                        borderRadius: 12,
                        background: `${m.accent}1E`,
                        border: `1.5px solid ${m.accent}`,
                        textAlign: "center",
                        fontFamily: FONTS.mono,
                        fontSize: 16,
                        fontWeight: 700,
                        color: m.col,
                        letterSpacing: 1,
                      }}
                    >
                      {m.badge}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: FONTS.display, fontSize: 25, fontWeight: 700, color: "#F8FAFC", lineHeight: 1.15 }}>
                        {m.title}
                      </div>
                      <div style={{ fontFamily: FONTS.mono, fontSize: 15, color: "#94A3B8", marginTop: 4 }}>
                        TAHUN {m.year} · ROBOTICS &amp; AI
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 7 Official Industry Certifications Grid (Red Hat, Cisco, Huawei, Dicoding) */}
            <div
              style={{
                padding: "22px 24px",
                borderRadius: 24,
                background: "rgba(15, 20, 34, 0.94)",
                border: "2px solid rgba(99, 102, 241, 0.55)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 16,
                }}
              >
                <span style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: 2, color: "#22D3EE" }}>
                  7 LISENSI &amp; SERTIFIKASI RESMI
                </span>
                <span style={{ fontFamily: FONTS.mono, fontSize: 14, color: "#10B981", fontWeight: 700 }}>
                  CREDLY VERIFIED
                </span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {[
                  { vendor: "RED HAT", name: "Python (AD141) & SysAdmin II (RH134)", col: "#EF4444" },
                  { vendor: "CISCO", name: "CCNA: Introduction to Networks", col: "#38BDF8" },
                  { vendor: "HUAWEI", name: "HCIA-AI V4.0 · Cloud · openEuler OS", col: "#F59E0B" },
                  { vendor: "DICODING", name: "Belajar Dasar AI (2025–2028)", col: "#10B981" },
                ].map((c) => (
                  <div
                    key={c.vendor}
                    style={{
                      padding: "14px 16px",
                      borderRadius: 14,
                      background: "rgba(8, 9, 13, 0.82)",
                      borderLeft: `4px solid ${c.col}`,
                      borderTop: "1px solid rgba(148,163,184,0.18)",
                      borderRight: "1px solid rgba(148,163,184,0.18)",
                      borderBottom: "1px solid rgba(148,163,184,0.18)",
                    }}
                  >
                    <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, color: c.col, letterSpacing: 1.8 }}>
                      {c.vendor}
                    </div>
                    <div style={{ fontSize: 17, fontWeight: 600, color: "#E2E8F0", marginTop: 4, lineHeight: 1.28 }}>
                      {c.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AbsoluteFill>
        )}

        {/* ================================================================= */}
        {/* FRAME 06 (23.40 - 28.00s): CYBER FINALE & LIVE PORTAL CTA         */}
        {/* ================================================================= */}
        {isF6 && (
          <AbsoluteFill
            style={{
              padding: "366px 68px 346px 68px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              textAlign: "center",
              transform: `scale(${(0.93 + f6Spring * 0.07).toFixed(4)})`,
            }}
          >
            {/* Returning 3D Orbital Core Hologram */}
            <div
              style={{
                position: "relative",
                width: 440,
                height: 360,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                width={420}
                height={420}
                viewBox="0 0 420 420"
                style={{
                  position: "absolute",
                  transform: `rotate(${(-sec * 24).toFixed(2)}deg)`,
                  opacity: 0.72,
                }}
              >
                <circle cx={210} cy={210} r={195} fill="none" stroke="#22D3EE" strokeWidth={2.2} strokeDasharray="30 16" />
                <circle cx={210} cy={210} r={155} fill="none" stroke="#6366F1" strokeWidth={2} strokeDasharray="12 18" />
              </svg>
              <Img
                src={staticFile("assets/orbital-core-holo.png")}
                style={{
                  width: 460,
                  height: 360,
                  objectFit: "contain",
                  transform: `scale(${(0.98 + kickPulse * 0.045).toFixed(4)})`,
                  filter: "brightness(1.12) contrast(1.06) drop-shadow(0 0 34px rgba(34, 211, 238, 0.42))",
                }}
              />
            </div>

            {/* Finale Headline */}
            <div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  letterSpacing: 3.4,
                  color: "#22D3EE",
                  marginBottom: 14,
                }}
              >
                // JELAJAHI PORTOFOLIO LENGKAP
              </div>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 68,
                  fontWeight: 700,
                  color: "#F8FAFC",
                  letterSpacing: -1.4,
                  lineHeight: 1.02,
                }}
              >
                Mari membangun
              </div>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 68,
                  fontWeight: 700,
                  letterSpacing: -1.4,
                  lineHeight: 1.06,
                  background: "linear-gradient(90deg, #818CF8 0%, #6366F1 40%, #22D3EE 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                sesuatu yang berarti.
              </div>
            </div>

            {/* Live Clickable Domain Portal Button */}
            <div
              style={{
                width: "100%",
                maxWidth: 820,
                padding: "24px 36px",
                borderRadius: 999,
                background: ctaClicked
                  ? "linear-gradient(135deg, #22D3EE 0%, #6366F1 100%)"
                  : "linear-gradient(135deg, #6366F1 0%, #0EA5E9 100%)",
                border: "3px solid #E0F2FE",
                boxShadow: ctaClicked
                  ? "0 20px 52px rgba(34, 211, 238, 0.58)"
                  : "0 18px 46px rgba(99, 102, 241, 0.52)",
                transform: `scale(${ctaBtnScale.toFixed(4)})`,
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 33,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  letterSpacing: 1,
                }}
              >
                www.rayhanramadan.my.id/id
              </div>
            </div>

            {/* Real Contact & Social Links Strip */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <div style={{ display: "flex", gap: 14 }}>
                {["GitHub @KingVolveyRAY", "LinkedIn", "CV Tersedia"].map((pill) => (
                  <span
                    key={pill}
                    style={{
                      padding: "8px 18px",
                      borderRadius: 999,
                      background: "rgba(15, 20, 34, 0.9)",
                      border: "1.5px solid rgba(148, 163, 184, 0.35)",
                      fontFamily: FONTS.mono,
                      fontSize: 16,
                      fontWeight: 700,
                      color: "#E2E8F0",
                    }}
                  >
                    {pill}
                  </span>
                ))}
              </div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 18, color: "#94A3B8", marginTop: 4 }}>
                rayhanramadan402@gmail.com
              </div>
            </div>

            {/* Finale Pointer Cursor Clicking the Portal Pill */}
            {f6CursorOp > 0.01 && (
              <div
                style={{
                  position: "absolute",
                  left: f6CursorX,
                  top: f6CursorY,
                  opacity: f6CursorOp,
                  zIndex: 60,
                  pointerEvents: "none",
                }}
              >
                <CyberCursor scale={ctaClicked && sec < 25.25 ? 0.82 : 1} />
              </div>
            )}
          </AbsoluteFill>
        )}

        {/* Crisp Brief Cyber Flash on Scene Cuts & Drops */}
        {flashOp > 0.01 && (
          <AbsoluteFill style={{ backgroundColor: "#E0F2FE", opacity: flashOp, pointerEvents: "none" }} />
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
