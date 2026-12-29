import React from "react";
import { interpolate } from "remotion";
import { FONTS } from "../fonts";
import { DAHLIA_LYRICS, TOTAL_DURATION_SEC } from "../data/storyboard";
import { AudioSample60, DAHLIA, EASE } from "../utils/motion";
import { DahliaFlower } from "./DahliaCharacters";

/**
 * Continuous Global Botanical Petals & Warm Javanese Fireflies
 * Runs unbroken from 0.0s to 134.5s so scene cross-dissolves feel seamless!
 */
export const BotanicalAtmosphere: React.FC<{
  globalSec: number;
  audio: AudioSample60;
}> = ({ globalSec, audio }) => {
  const petalCount = 16;
  const fireflyCount = 14;
  const windBoost = 1 + audio.energy * 0.55;

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      {/* Drifting Crimson & Rose Dahlia Petals */}
      {Array.from({ length: petalCount }).map((_, i) => {
        const seed = i * 137.508;
        const speedY = 44 + (i % 5) * 14;
        const rawY = ((globalSec * speedY + seed * 9) % 2120) - 100;
        const baseX = ((seed * 19.3) % 1020) + 30;
        const driftX = Math.sin(globalSec * (0.9 + (i % 4) * 0.22) + seed) * (46 * windBoost);
        const rot = globalSec * (28 + (i % 3) * 16) + seed;
        const sz = 0.72 + (i % 4) * 0.22;
        const col =
          i % 4 === 0
            ? DAHLIA.marigold
            : i % 3 === 0
              ? DAHLIA.crimsonHot
              : DAHLIA.crimson;

        return (
          <g
            key={`p-${i}`}
            transform={`translate(${(baseX + driftX).toFixed(1)}, ${rawY.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${sz.toFixed(2)})`}
            opacity={0.56}
          >
            <path
              d="M 0 -16 C -8 -6 -9 8 0 18 C 9 8 8 -6 0 -16 Z"
              fill={col}
              stroke={DAHLIA.ink}
              strokeWidth={1.2}
            />
          </g>
        );
      })}

      {/* Warm Marigold Fireflies Floating Gently */}
      {Array.from({ length: fireflyCount }).map((_, i) => {
        const seed = i * 91.7 + 17;
        const x = ((seed * 31.1) % 980) + 50 + Math.sin(globalSec * 0.8 + seed) * 44;
        const y = 320 + ((seed * 47.3) % 1240) + Math.cos(globalSec * 0.65 + seed * 1.4) * 38;
        const pulse = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(globalSec * (2.4 + (i % 3) * 0.7) + seed));
        const r = 3.2 + (i % 3) * 1.6 + audio.bass * 2.2;

        return (
          <g key={`ff-${i}`} opacity={(pulse * (0.65 + audio.energy * 0.35)).toFixed(3)}>
            <circle cx={x.toFixed(1)} cy={y.toFixed(1)} r={(r * 3.4).toFixed(1)} fill={DAHLIA.marigold} opacity={0.26} />
            <circle cx={x.toFixed(1)} cy={y.toFixed(1)} r={r.toFixed(1)} fill={DAHLIA.amberWarm} />
          </g>
        );
      })}
    </svg>
  );
};

/**
 * Refined Javanese Botanical Editorial Top Header
 * Cleanly inside IG Story safe zone (top: 256px) with zero artificial badges.
 */
export const DahliaTopBar: React.FC<{
  globalSec: number;
  audio: AudioSample60;
  sceneLabel: string;
}> = ({ globalSec, audio, sceneLabel }) => {
  const progressPct = Math.min(100, Math.max(0, (globalSec / TOTAL_DURATION_SEC) * 100));
  const enterOpacity = interpolate(globalSec, [0, 0.6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });

  const bars = [1, 3, 5, 7, 10].map((idx) => Math.round(5 + (audio.bands[idx] ?? 0.2) * 17));

  return (
    <div
      style={{
        position: "absolute",
        top: 256,
        left: 72,
        width: 936,
        opacity: enterOpacity,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(13, 30, 23, 0.80)",
          borderRadius: 18,
          border: "1.5px solid rgba(245, 166, 35, 0.38)",
          boxShadow: "0 12px 32px rgba(6, 14, 10, 0.52)",
          padding: "12px 22px 14px 22px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Left: Tiny Botanical Emblem + Chapter Title */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <svg width={24} height={24} viewBox="-32 -32 64 64">
              <DahliaFlower x={0} y={0} scale={0.48} bloom={1} globalSec={globalSec} />
            </svg>
            <span
              style={{
                fontFamily: FONTS.sans,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.08em",
                color: DAHLIA.amberWarm,
              }}
            >
              {sceneLabel.toUpperCase()}
            </span>
          </div>

          {/* Right: Poetic Song Title + Live 5-Bar Marigold-Crimson Visualizer */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span
              style={{
                fontFamily: FONTS.serifItalic,
                fontSize: 22,
                fontWeight: 600,
                color: DAHLIA.cream,
              }}
            >
              Dahlia
            </span>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 22 }}>
              {bars.map((h, i) => (
                <div
                  key={i}
                  style={{
                    width: 4,
                    height: h,
                    borderRadius: 2,
                    backgroundColor: i % 2 === 0 ? DAHLIA.crimsonHot : DAHLIA.marigold,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Hairline Crimson-to-Marigold Story Progress Track */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 3.5,
            backgroundColor: "rgba(253, 245, 230, 0.12)",
          }}
        >
          <div
            style={{
              width: `${progressPct.toFixed(2)}%`,
              height: "100%",
              background: `linear-gradient(90deg, ${DAHLIA.crimson}, ${DAHLIA.marigold})`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

/**
 * Bilingual Word-Synced Javanese Karaoke + Natural Indonesian Translation
 * Positioned cleanly inside IG Story safe zone (y = 1410..1646px, well above y = 1660px).
 */
export const DahliaKaraokeOverlay: React.FC<{ globalSec: number }> = ({ globalSec }) => {
  const activeCue = DAHLIA_LYRICS.find(
    (cue) => globalSec >= cue.startSec && globalSec <= cue.endSec
  );

  if (!activeCue) {
    return null;
  }

  const cueDuration = Math.max(0.35, activeCue.endSec - activeCue.startSec);
  const localT = globalSec - activeCue.startSec;

  const fadeIn = interpolate(localT, [0, 0.24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const fadeOut = interpolate(
    localT,
    [Math.max(0.24, cueDuration - 0.26), cueDuration],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE.gentle,
    }
  );
  const opacity = Math.min(fadeIn, fadeOut);
  const riseY = interpolate(localT, [0, 0.28], [14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.enter,
  });

  const words = activeCue.text.split(" ");
  const progress = Math.min(1, Math.max(0, localT / Math.max(0.25, cueDuration - 0.15)));
  const activeWordIdx = Math.min(words.length - 1, Math.floor(progress * words.length));

  const accentHex =
    activeCue.accent === "crimson"
      ? DAHLIA.crimsonHot
      : activeCue.accent === "marigold"
        ? DAHLIA.amberWarm
        : DAHLIA.cream;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 274,
        left: 72,
        width: 936,
        opacity,
        transform: `translateY(${riseY.toFixed(1)}px)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(15, 28, 22, 0.84)",
          borderRadius: 24,
          border: `1.5px solid ${
            activeCue.accent === "crimson"
              ? "rgba(255, 77, 109, 0.45)"
              : "rgba(245, 166, 35, 0.42)"
          }`,
          boxShadow: "0 18px 42px rgba(5, 11, 8, 0.62)",
          padding: "22px 32px 20px 32px",
          textAlign: "center",
        }}
      >
        {/* Javanese Word-by-Word Highlighted Lyric Line */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "6px 12px",
            marginBottom: 10,
          }}
        >
          {words.map((word, idx) => {
            const isPast = idx < activeWordIdx;
            const isCurrent = idx === activeWordIdx;
            const color = isCurrent
              ? accentHex
              : isPast
                ? DAHLIA.cream
                : "rgba(253, 245, 230, 0.56)";
            return (
              <span
                key={`${word}-${idx}`}
                style={{
                  fontFamily: FONTS.serifItalic,
                  fontSize: 42,
                  fontWeight: 700,
                  lineHeight: 1.18,
                  color,
                  textShadow: isCurrent
                    ? `0 0 18px ${accentHex}88, 0 2px 10px rgba(0,0,0,0.65)`
                    : "0 2px 8px rgba(0,0,0,0.55)",
                }}
              >
                {word}
              </span>
            );
          })}
        </div>

        {/* Natural Indonesian Translation */}
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 22,
            fontWeight: 600,
            letterSpacing: "0.02em",
            color: DAHLIA.creamMuted,
            opacity: 0.92,
          }}
        >
          {activeCue.translation}
        </div>
      </div>
    </div>
  );
};
