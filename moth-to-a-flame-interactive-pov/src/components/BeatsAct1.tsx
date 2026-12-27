import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { FONTS } from "../fonts";
import { beatPulse120, EASE, FLAME, getAudioAt, mix, secProg } from "../utils/motion";
import { ArtDecoMoth, PhoneStageCard } from "./FlameVisuals";

export interface BeatProps {
  globalSec: number;
}

/**
 * BEAT 01 (0.0s - 4.0s): THE GREEN FLAG HOOK
 * Instant 0-second relatable IG POV hook + Daylight "Green Flag" checklist while crimson embers burn underneath.
 */
export const Beat01GreenFlag: React.FC<BeatProps> = ({ globalSec }) => {
  const { bass } = getAudioAt(globalSec);
  const hookIn = secProg(globalSec, 0.0, 0.45, EASE.snappy);
  const cardIn = secProg(globalSec, 0.15, 0.75, EASE.snappy);
  const camScale = interpolate(globalSec, [-0.4, 4.4], [0.96, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.editorial,
  });

  const checks = [
    { label: "Calls on time, zero drama", sub: "Selalu ada & penuh perhatian", at: 0.55 },
    { label: "Remembers every little detail", sub: "Semua temanmu bilang dia ideal", at: 1.45 },
    { label: "100% safe, calm & predictable", sub: "Semua terlihat sempurna di luar...", at: 2.35 },
  ];

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 44%, #1A1315 0%, ${FLAME.obsidian} 74%)`,
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: 346,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: 880,
          transform: `scale(${(camScale + bass * 0.015).toFixed(4)})`,
        }}
      >
        {/* 0-SECOND VIRAL HOOK STRIP */}
        <div
          style={{
            marginBottom: 28,
            padding: "14px 28px",
            borderRadius: 14,
            backgroundColor: "rgba(232, 40, 59, 0.16)",
            border: `1.5px solid ${FLAME.borderHot}`,
            opacity: hookIn,
            transform: `translateY(${((1 - hookIn) * -18).toFixed(1)}px)`,
            textAlign: "center",
          }}
        >
          <span
            style={{
              fontFamily: FONTS.ui,
              fontSize: 27,
              fontWeight: 700,
              color: FLAME.ivory,
              letterSpacing: "0.01em",
            }}
          >
            POV: dia pacar sempurna... tapi jam 2 pagi masih cari kamu.
          </span>
        </div>

        {/* CONTRAST DAYLIGHT "GREEN FLAG" CARD */}
        <div
          style={{
            width: 820,
            borderRadius: 34,
            backgroundColor: FLAME.daylightCard,
            color: FLAME.daylightInk,
            padding: "36px 40px 38px",
            boxShadow: "0 26px 70px rgba(0, 0, 0, 0.72)",
            opacity: cardIn,
            transform: `translateY(${((1 - cardIn) * 42).toFixed(1)}px)`,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 26 }}>
            <div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 19,
                  fontWeight: 700,
                  color: "#57534E",
                  letterSpacing: "0.1em",
                }}
              >
                PROFILE MATCH
              </div>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 38,
                  fontWeight: 800,
                  color: FLAME.daylightInk,
                  marginTop: 4,
                  whiteSpace: "nowrap",
                }}
              >
                THE GOOD GUY
              </div>
            </div>
            <div
              style={{
                padding: "10px 20px",
                borderRadius: 12,
                backgroundColor: "#DCFCE7",
                border: "2px solid #16A34A",
                fontFamily: FONTS.mono,
                fontSize: 19,
                fontWeight: 700,
                color: "#15803D",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              GREEN FLAG ✓
            </div>
          </div>

          {/* Live animated checklist rows */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {checks.map((item, idx) => {
              const p = secProg(globalSec, item.at, item.at + 0.42, EASE.snappy);
              return (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 20,
                    padding: "18px 22px",
                    borderRadius: 18,
                    backgroundColor: "#FFFFFF",
                    border: "1px solid rgba(23, 20, 19, 0.08)",
                    opacity: p,
                    transform: `translateX(${((1 - p) * -28).toFixed(1)}px)`,
                  }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      backgroundColor: FLAME.greenFlag,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#FFFFFF",
                      fontFamily: FONTS.ui,
                      fontWeight: 800,
                      fontSize: 23,
                      flexShrink: 0,
                      transform: `scale(${(0.5 + 0.5 * p).toFixed(3)})`,
                    }}
                  >
                    ✓
                  </div>
                  <div>
                    <div style={{ fontFamily: FONTS.ui, fontSize: 26, fontWeight: 700, color: FLAME.daylightInk }}>
                      {item.label}
                    </div>
                    <div style={{ fontFamily: FONTS.ui, fontSize: 20, fontWeight: 500, color: "#68625D", marginTop: 2 }}>
                      {item.sub}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEAT 02 (4.0s - 7.9s): THE CRACKING FACADE
 * Daylight "safe" card literally fractures diagonally as molten crimson light & the Moth tear through!
 */
export const Beat02CrackingFacade: React.FC<BeatProps> = ({ globalSec }) => {
  const crackP = secProg(globalSec, 4.3, 6.9, EASE.editorial);
  const mothP = secProg(globalSec, 5.1, 7.6, EASE.snappy);
  const { bass } = getAudioAt(globalSec);

  const leftShiftX = -crackP * 92;
  const leftShiftY = -crackP * 38;
  const leftRot = -crackP * 6.5;

  const rightShiftX = crackP * 92;
  const rightShiftY = crackP * 44;
  const rightRot = crackP * 7.2;

  const mothX = mix(180, 620, mothP);
  const mothY = mix(1060, 740, mothP) + Math.sin(globalSec * 5) * 18;

  return (
    <AbsoluteFill style={{ backgroundColor: FLAME.obsidian }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <radialGradient id="b02Molten" cx="50%" cy="46%" r="52%">
            <stop offset="0%" stopColor={FLAME.gold} stopOpacity={0.62 * crackP} />
            <stop offset="42%" stopColor={FLAME.crimson} stopOpacity={0.52 * crackP} />
            <stop offset="100%" stopColor={FLAME.obsidian} stopOpacity={0} />
          </radialGradient>
          <clipPath id="b02TopHalf">
            <polygon points="0,0 1080,0 1080,680 0,1080" />
          </clipPath>
          <clipPath id="b02BotHalf">
            <polygon points="0,1080 1080,680 1080,1920 0,1920" />
          </clipPath>
        </defs>

        {/* Blazing crimson fissure core beneath the splitting card */}
        <rect width={1080} height={1920} fill="url(#b02Molten)" />

        {/* Top-left fractured card half */}
        <g clipPath="url(#b02TopHalf)">
          <g transform={`translate(${leftShiftX.toFixed(1)}, ${leftShiftY.toFixed(1)}) rotate(${leftRot.toFixed(2)}, 540, 840)`}>
            <rect x={140} y={440} width={800} height={680} rx={36} fill={FLAME.daylightCard} />
            <text x={200} y={545} fontFamily={FONTS.mono} fontSize={22} fontWeight={700} fill="#15803D">
              STATUS: SAFE &amp; GOOD FOR YOU
            </text>
            <text x={200} y={625} fontFamily={FONTS.display} fontSize={54} fontWeight={800} fill={FLAME.daylightInk}>
              FEELS RIGHT
            </text>
            <text x={200} y={690} fontFamily={FONTS.serif} fontStyle="italic" fontSize={44} fill="#57534E">
              on paper, everything works...
            </text>
          </g>
        </g>

        {/* Bottom-right fractured card half */}
        <g clipPath="url(#b02BotHalf)">
          <g transform={`translate(${rightShiftX.toFixed(1)}, ${rightShiftY.toFixed(1)}) rotate(${rightRot.toFixed(2)}, 540, 840)`}>
            <rect x={140} y={440} width={800} height={680} rx={36} fill="#E5DFD5" />
            <text x={560} y={955} textAnchor="middle" fontFamily={FONTS.mono} fontSize={22} fontWeight={700} fill="#78716C">
              BUT SOMETHING IS MISSING
            </text>
            <text x={560} y={1012} textAnchor="middle" fontFamily={FONTS.display} fontSize={30} fontWeight={800} fill={FLAME.crimsonDeep}>
              CRACKING AT THE SEAMS
            </text>
          </g>
        </g>

        {/* Razor glowing fissure bolt */}
        <line
          x1={-40}
          y1={1095}
          x2={1120}
          y2={665}
          stroke={FLAME.goldHot}
          strokeWidth={4 + crackP * 8 + bass * 6}
          opacity={0.35 + crackP * 0.65}
        />
        <line
          x1={-40}
          y1={1095}
          x2={1120}
          y2={665}
          stroke={FLAME.crimson}
          strokeWidth={14 + crackP * 18}
          opacity={0.32 * crackP}
        />

        {/* Editorial Moth bursting out of the glowing fissure */}
        <ArtDecoMoth
          x={mothX}
          y={mothY}
          scale={0.7 + mothP * 0.85}
          rotationDeg={-22 + Math.sin(globalSec * 4) * 6}
          globalSec={globalSec}
          flapSpeed={18}
          opacity={mothP}
        />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * BEAT 03 (7.9s - 11.8s): LIVE GROUP CHAT & INTERACTIVE IG STORY POLL
 * Besties hype up the green flag -> Interactive IG Poll bar swings dramatically toward "CALL HIM AT 2AM"!
 */
export const Beat03FriendsPoll: React.FC<BeatProps> = ({ globalSec }) => {
  const m1 = secProg(globalSec, 8.0, 8.45, EASE.snappy);
  const m2 = secProg(globalSec, 8.75, 9.2, EASE.snappy);
  const pollIn = secProg(globalSec, 9.3, 9.85, EASE.snappy);
  // Tap ripple fires right at 10.25s and swings the poll bar violently to crimson!
  const tapP = secProg(globalSec, 10.2, 10.95, EASE.punch);
  const stayPct = Math.round(mix(96, 18, tapP));
  const callPct = 100 - stayPct;
  const rippleR = interpolate(globalSec, [10.18, 10.85], [10, 95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rippleOp = interpolate(globalSec, [10.18, 10.45, 10.9], [0, 0.9, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 42%, #1E1115 0%, ${FLAME.obsidian} 75%)`,
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: 375,
      }}
    >
      <PhoneStageCard timeLabel="02:41" statusTag="GROUP CHAT • 3 ONLINE" accentColor={FLAME.gold}>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Bubble 1 */}
          <div
            style={{
              alignSelf: "flex-start",
              maxWidth: "84%",
              padding: "20px 26px",
              borderRadius: "24px 24px 24px 6px",
              backgroundColor: FLAME.surfaceLight,
              border: "1px solid rgba(255, 224, 194, 0.12)",
              opacity: m1,
              transform: `translateY(${((1 - m1) * 26).toFixed(1)}px)`,
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 17, fontWeight: 700, color: FLAME.gold, marginBottom: 6 }}>
              BESTIE #1
            </div>
            <div style={{ fontFamily: FONTS.ui, fontSize: 27, fontWeight: 600, color: FLAME.ivory, lineHeight: 1.3 }}>
              He&apos;s literally the one!! Don&apos;t fumble him pls.
            </div>
          </div>

          {/* Bubble 2 */}
          <div
            style={{
              alignSelf: "flex-start",
              maxWidth: "84%",
              padding: "20px 26px",
              borderRadius: "24px 24px 24px 6px",
              backgroundColor: FLAME.surfaceLight,
              border: "1px solid rgba(255, 224, 194, 0.12)",
              opacity: m2,
              transform: `translateY(${((1 - m2) * 26).toFixed(1)}px)`,
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 17, fontWeight: 700, color: FLAME.greenFlag, marginBottom: 6 }}>
              BESTIE #2
            </div>
            <div style={{ fontFamily: FONTS.ui, fontSize: 27, fontWeight: 600, color: FLAME.ivory, lineHeight: 1.3 }}>
              His love for you is so genuine. Stay with him.
            </div>
          </div>

          {/* Interactive IG Story Poll Widget */}
          <div
            style={{
              marginTop: 14,
              borderRadius: 26,
              backgroundColor: "#0D0A0B",
              border: `1.5px solid ${tapP > 0.2 ? FLAME.borderHot : "rgba(255, 224, 194, 0.16)"}`,
              padding: "24px 26px 26px",
              opacity: pollIn,
              transform: `scale(${(0.92 + 0.08 * pollIn).toFixed(4)})`,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 27,
                fontWeight: 800,
                color: FLAME.ivory,
                textAlign: "center",
                letterSpacing: "0.04em",
                marginBottom: 20,
              }}
            >
              WHO WINS AT 2 AM?
            </div>

            {/* Dual Poll Bar */}
            <div
              style={{
                display: "flex",
                height: 102,
                borderRadius: 18,
                overflow: "hidden",
                border: "1px solid rgba(255,255,255,0.12)",
                position: "relative",
              }}
            >
              <div
                style={{
                  width: `${stayPct}%`,
                  backgroundColor: "#14532D",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  padding: "0 12px",
                  overflow: "hidden",
                }}
              >
                <span style={{ fontFamily: FONTS.mono, fontSize: 28, fontWeight: 700, color: "#BBF7D0" }}>
                  {stayPct}%
                </span>
                {stayPct > 30 && (
                  <span style={{ fontFamily: FONTS.ui, fontSize: 16, fontWeight: 700, color: "#DCFCE7" }}>
                    STAY SAFE
                  </span>
                )}
              </div>

              <div
                style={{
                  width: `${callPct}%`,
                  background: `linear-gradient(135deg, ${FLAME.crimson}, ${FLAME.ember})`,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  padding: "0 14px",
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                <span style={{ fontFamily: FONTS.mono, fontSize: 32, fontWeight: 700, color: "#FFFFFF" }}>
                  {callPct}%
                </span>
                {callPct > 30 && (
                  <span style={{ fontFamily: FONTS.display, fontSize: 19, fontWeight: 800, color: FLAME.goldHot }}>
                    CALL HIM AT 2 AM
                  </span>
                )}
              </div>

              {/* Animated Finger Tap Ripple hitting the crimson side */}
              {rippleOp > 0.01 && (
                <div
                  style={{
                    position: "absolute",
                    right: 70,
                    top: 46,
                    width: rippleR * 2,
                    height: rippleR * 2,
                    marginTop: -rippleR,
                    marginRight: -rippleR,
                    borderRadius: "50%",
                    border: `4px solid ${FLAME.goldHot}`,
                    backgroundColor: "rgba(255, 232, 184, 0.25)",
                    opacity: rippleOp,
                  }}
                />
              )}
            </div>
          </div>
        </div>
      </PhoneStageCard>
    </AbsoluteFill>
  );
};

/**
 * BEAT 04 (11.8s - 15.8s): TENSION GLITCH & 02:47 AM DROP ALERT
 * Huge editorial statement -> Lock-screen Incoming Call banner drops sharply -> "HEY!" crimson impact!
 */
export const Beat04GlitchAlert: React.FC<BeatProps> = ({ globalSec }) => {
  const { bass } = getAudioAt(globalSec);
  const zoomP = secProg(globalSec, 11.8, 15.5, EASE.editorial);
  const bannerP = secProg(globalSec, 13.7, 14.35, EASE.punch);
  const heyFlash = interpolate(globalSec, [15.35, 15.55, 15.85], [0, 1, 0.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shakeX = heyFlash > 0.1 ? Math.sin(globalSec * 90) * 18 * heyFlash : 0;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 48%, rgba(142, 16, 34, ${(0.22 + heyFlash * 0.65).toFixed(3)}) 0%, ${FLAME.obsidian} 74%)`,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Dropping Lock-Screen Notification Banner */}
      <div
        style={{
          position: "absolute",
          top: 365,
          width: 860,
          borderRadius: 28,
          backgroundColor: "rgba(24, 15, 18, 0.96)",
          border: `2px solid ${FLAME.crimson}`,
          padding: "24px 32px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: bannerP,
          transform: `translateY(${((1 - bannerP) * -80).toFixed(1)}px) translateX(${shakeX.toFixed(1)}px)`,
          boxShadow: "0 18px 55px rgba(232, 40, 59, 0.35)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              backgroundColor: FLAME.crimson,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: FONTS.display,
              fontSize: 30,
              fontWeight: 800,
              color: "#FFFFFF",
            }}
          >
            !
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 700, color: FLAME.gold, letterSpacing: "0.08em" }}>
              INCOMING CALL • 02:47 AM
            </div>
            <div style={{ fontFamily: FONTS.display, fontSize: 34, fontWeight: 800, color: FLAME.ivory, marginTop: 2 }}>
              &ldquo;Don&apos;t Answer.&rdquo;
            </div>
          </div>
        </div>
        <div
          style={{
            padding: "10px 20px",
            borderRadius: 14,
            backgroundColor: "rgba(232, 40, 59, 0.2)",
            fontFamily: FONTS.mono,
            fontSize: 20,
            fontWeight: 700,
            color: FLAME.crimson,
          }}
        >
          RINGING...
        </div>
      </div>

      {/* Central Bold Editorial Tension Block */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          marginTop: 60,
          transform: `scale(${(0.92 + zoomP * 0.16 + bass * 0.04).toFixed(4)}) translateX(${shakeX.toFixed(1)}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 22,
            fontWeight: 700,
            color: FLAME.gold,
            letterSpacing: "0.22em",
            marginBottom: 18,
          }}
        >
          EVERYONE THINKS IT&apos;S PERFECT
        </div>
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 88,
            fontWeight: 800,
            color: FLAME.ivory,
            lineHeight: 0.98,
            letterSpacing: "-0.02em",
          }}
        >
          HIS LOVE
        </div>
        <div
          style={{
            fontFamily: FONTS.serif,
            fontStyle: "italic",
            fontSize: 102,
            color: heyFlash > 0.2 ? FLAME.crimson : FLAME.goldHot,
            lineHeight: 1.0,
            marginTop: 4,
          }}
        >
          is true...
        </div>

        {/* HEY! Bass Drop Adlib Stamp */}
        {heyFlash > 0.05 && (
          <div
            style={{
              marginTop: 28,
              padding: "10px 36px",
              borderRadius: 12,
              backgroundColor: FLAME.crimson,
              fontFamily: FONTS.display,
              fontSize: 48,
              fontWeight: 800,
              color: "#FFFFFF",
              letterSpacing: "0.14em",
              transform: `scale(${(0.85 + heyFlash * 0.25).toFixed(3)})`,
            }}
          >
            HEY!
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEAT 05 (15.8s - 19.8s): 02:47 AM INCOMING CALL SLIDE-TO-ANSWER
 * Audio-reactive sonar rings + interactive glowing slider physically gliding to CONNECTED!
 */
export const Beat05IncomingCall: React.FC<BeatProps> = ({ globalSec }) => {
  const { bass } = getAudioAt(globalSec);
  const pulse = beatPulse120(globalSec);
  const slideP = secProg(globalSec, 17.0, 19.45, EASE.inOutExpo);
  const knobTravel = slideP * 545;
  const connected = slideP > 0.94;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 45%, rgba(232, 40, 59, ${(0.18 + bass * 0.22).toFixed(3)}) 0%, ${FLAME.obsidian} 72%)`,
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: 370,
      }}
    >
      <PhoneStageCard
        timeLabel="02:47"
        statusTag={connected ? "CONNECTED" : "SECRET CALL"}
        accentColor={connected ? FLAME.greenFlag : FLAME.crimson}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 14 }}>
          {/* Pulsing Avatar + Concentric Sonar Rings */}
          <div style={{ position: "relative", width: 220, height: 220, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {[0, 1, 2].map((ring) => {
              const rProg = ((globalSec * 1.1 + ring * 0.33) % 1);
              const size = 128 + rProg * 140;
              return (
                <div
                  key={ring}
                  style={{
                    position: "absolute",
                    width: size,
                    height: size,
                    borderRadius: "50%",
                    border: `2.5px solid ${FLAME.crimson}`,
                    opacity: (1 - rProg) * 0.72,
                  }}
                />
              );
            })}
            <div
              style={{
                width: 132,
                height: 132,
                borderRadius: "50%",
                background: `linear-gradient(135deg, ${FLAME.crimson}, ${FLAME.ember})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transform: `scale(${(1 + pulse * 0.09).toFixed(4)})`,
                boxShadow: "0 0 40px rgba(232, 40, 59, 0.55)",
              }}
            >
              <svg width={58} height={58} viewBox="0 0 24 24" fill="none">
                <path
                  d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.574 2.81.7A2 2 0 0 1 22 16.92z"
                  fill="#FFFFFF"
                />
              </svg>
            </div>
          </div>

          <div style={{ fontFamily: FONTS.mono, fontSize: 20, fontWeight: 700, color: FLAME.gold, letterSpacing: "0.14em", marginTop: 18 }}>
            NO CALLER ID • 2:47 AM
          </div>
          <div style={{ fontFamily: FONTS.display, fontSize: 54, fontWeight: 800, color: FLAME.ivory, marginTop: 6 }}>
            Don&apos;t Answer.
          </div>
          <div style={{ fontFamily: FONTS.serif, fontStyle: "italic", fontSize: 34, color: FLAME.muted, marginTop: 4 }}>
            He&apos;s sleeping right next to you...
          </div>

          {/* Interactive Slide-to-Answer Bar */}
          <div
            style={{
              marginTop: 52,
              width: 650,
              height: 104,
              borderRadius: 52,
              backgroundColor: connected ? "rgba(34, 197, 94, 0.22)" : "rgba(255, 255, 255, 0.08)",
              border: `1.5px solid ${connected ? FLAME.greenFlag : "rgba(255, 224, 194, 0.2)"}`,
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 8,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.ui,
                fontSize: 25,
                fontWeight: 700,
                color: connected ? "#86EFAC" : "rgba(246, 242, 235, 0.65)",
                letterSpacing: "0.06em",
                opacity: connected ? 1 : 1 - slideP * 0.85,
              }}
            >
              {connected ? "CALL CONNECTED" : "slide to answer  >>>"}
            </div>

            {/* Sliding Knob */}
            <div
              style={{
                position: "absolute",
                left: 8 + knobTravel,
                top: 8,
                width: 88,
                height: 88,
                borderRadius: "50%",
                backgroundColor: connected ? FLAME.greenFlag : FLAME.ivory,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 6px 24px rgba(0, 0, 0, 0.55)",
              }}
            >
              <svg width={38} height={38} viewBox="0 0 24 24" fill="none">
                <path
                  d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.574 2.81.7A2 2 0 0 1 22 16.92z"
                  fill={connected ? "#FFFFFF" : FLAME.crimson}
                />
              </svg>
            </div>
          </div>
        </div>
      </PhoneStageCard>
    </AbsoluteFill>
  );
};

/**
 * BEAT 06 (19.8s - 23.7s): ACTIVE CALL WHILE HE SLEEPS
 * Live ticking call timer + real-time 12-band FFT live voice visualizer + Whisper Mode HUD!
 */
export const Beat06ActiveCall: React.FC<BeatProps> = ({ globalSec }) => {
  const { bands, bass } = getAudioAt(globalSec);
  const callSec = Math.max(1, Math.floor(globalSec - 19.0) + 41);
  const timerStr = `00:${String(callSec).padStart(2, "0")}`;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 46%, rgba(255, 94, 43, ${(0.16 + bass * 0.18).toFixed(3)}) 0%, ${FLAME.obsidian} 74%)`,
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: 370,
      }}
    >
      <PhoneStageCard timeLabel="02:48" statusTag="LIVE CALL • WHISPER" accentColor={FLAME.greenFlag}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 10 }}>
          <div style={{ fontFamily: FONTS.display, fontSize: 48, fontWeight: 800, color: FLAME.ivory }}>
            Don&apos;t Answer.
          </div>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 38,
              fontWeight: 700,
              color: FLAME.gold,
              marginTop: 8,
              letterSpacing: "0.1em",
            }}
          >
            {timerStr}
          </div>

          {/* Real-time 12-band mirrored FFT Live Voice Spectrum */}
          <div
            style={{
              marginTop: 34,
              marginBottom: 34,
              width: "100%",
              height: 210,
              borderRadius: 24,
              backgroundColor: "rgba(7, 6, 7, 0.72)",
              border: "1px solid rgba(255, 224, 194, 0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              padding: "0 24px",
            }}
          >
            {Array.from({ length: 24 }).map((_, i) => {
              const idx = i < 12 ? 11 - i : i - 12;
              const val = Math.max(0.1, bands[idx]);
              const h = 20 + val * 155;
              const bg = val > 0.65 ? FLAME.goldHot : val > 0.35 ? FLAME.gold : FLAME.crimson;
              return (
                <div
                  key={i}
                  style={{
                    width: 14,
                    height: h,
                    borderRadius: 7,
                    backgroundColor: bg,
                  }}
                />
              );
            })}
          </div>

          {/* Interactive Call Controls Status Strip */}
          <div style={{ display: "flex", gap: 22, width: "100%", justifyContent: "center" }}>
            {[
              { title: "WHISPER", active: true },
              { title: "LOW VOLUME", active: true },
              { title: "HE SLEEPS", active: false },
            ].map((btn, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  padding: "18px 14px",
                  borderRadius: 18,
                  backgroundColor: btn.active ? "rgba(232, 40, 59, 0.18)" : "rgba(255, 255, 255, 0.05)",
                  border: `1.5px solid ${btn.active ? FLAME.borderHot : "rgba(255,255,255,0.1)"}`,
                  textAlign: "center",
                  fontFamily: FONTS.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  color: btn.active ? FLAME.goldHot : FLAME.muted,
                }}
              >
                {btn.title}
              </div>
            ))}
          </div>
        </div>
      </PhoneStageCard>
    </AbsoluteFill>
  );
};
