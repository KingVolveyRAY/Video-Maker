import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SNOOZE_LYRICS, TOTAL_DURATION_SEC, WordCue } from "../data/storyboard";
import { FONTS } from "../fonts";
import { EASE, getAudio60, SNOOZE } from "../utils/motion";

/**
 * 90s Analog Camcorder / Lofi Vinyl Top Masthead (strictly inside IG Story safe zone, y = 254px).
 */
export const LofiTopBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalSec = frame / fps;
  const { bands } = getAudio60(globalSec);

  const entry = interpolate(globalSec, [0, 0.5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.silky,
  });
  const outroFade = interpolate(globalSec, [74.2, 76.6], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const recBlink = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(globalSec * 4.2));
  const pct = Math.min(100, (globalSec / TOTAL_DURATION_SEC) * 100);

  return (
    <div
      style={{
        position: "absolute",
        top: 254,
        left: 68,
        right: 68,
        opacity: entry * outroFade,
        transform: `translateY(${((1 - entry) * -14).toFixed(1)}px)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "12px 24px",
          borderRadius: 18,
          backgroundColor: "rgba(27, 17, 36, 0.72)",
          border: "1.5px solid rgba(255, 210, 184, 0.22)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 11,
              height: 11,
              borderRadius: "50%",
              backgroundColor: SNOOZE.terracotta,
              opacity: recBlink,
            }}
          />
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 18,
              fontWeight: 700,
              color: SNOOZE.peachSoft,
              letterSpacing: "0.08em",
            }}
          >
            60FPS • LOFI STORY
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span
            style={{
              fontFamily: FONTS.serifItalic,
              fontStyle: "italic",
              fontSize: 24,
              fontWeight: 600,
              color: SNOOZE.goldGlow,
            }}
          >
            SZA • Snooze
          </span>
          {/* Live 5-Bar Warm Sunset FFT Meter */}
          <div style={{ display: "flex", alignItems: "flex-end", gap: 3.5, height: 22 }}>
            {[1, 3, 5, 7, 9].map((b, i) => (
              <div
                key={i}
                style={{
                  width: 4,
                  height: 5 + bands[b] * 17,
                  borderRadius: 2,
                  backgroundColor: i % 2 === 0 ? SNOOZE.gold : SNOOZE.peach,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Warm Peach-Gold Film Progress Line */}
      <div
        style={{
          marginTop: 6,
          height: 3,
          borderRadius: 2,
          backgroundColor: "rgba(255, 210, 184, 0.14)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${pct.toFixed(2)}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${SNOOZE.terracotta}, ${SNOOZE.peach}, ${SNOOZE.gold})`,
          }}
        />
      </div>
    </div>
  );
};

const renderLyricWord = (w: WordCue, idx: number, globalSec: number) => {
  const isActive = globalSec >= w.startSec && globalSec <= w.endSec + 0.14;
  const isPast = globalSec > w.endSec + 0.14;
  const p = interpolate(globalSec, [w.startSec, w.startSec + 0.15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.silky,
  });

  const isItalic = w.accent === "italic";
  let color = "rgba(253, 245, 236, 0.45)";
  if (isPast) {
    color = w.accent === "gold" ? SNOOZE.goldGlow : w.accent === "peach" ? SNOOZE.peachSoft : SNOOZE.cream;
  } else if (isActive) {
    color = w.accent === "gold" ? SNOOZE.gold : w.accent === "peach" ? SNOOZE.peach : SNOOZE.goldGlow;
  }

  const scale = isActive ? 1 + 0.07 * p : 1;

  return (
    <span
      key={`${w.text}-${idx}`}
      style={{
        display: "inline-block",
        marginRight: 13,
        fontFamily: isItalic ? FONTS.serifItalic : FONTS.display,
        fontStyle: isItalic ? "italic" : "normal",
        fontWeight: isItalic ? 700 : 800,
        fontSize: isItalic ? 44 : 40,
        lineHeight: 1.18,
        color,
        transform: `scale(${scale.toFixed(4)}) translateY(${(isActive ? -2.5 * p : 0).toFixed(1)}px)`,
        textShadow: isActive
          ? "0 4px 22px rgba(249, 199, 107, 0.5)"
          : "0 3px 12px rgba(20, 10, 26, 0.85)",
      }}
    >
      {w.text}
    </span>
  );
};

/**
 * Dual-Tier Warm Plum-Frosted Karaoke Overlay (strictly inside IG Story safe zone, bottom: 298px).
 */
export const LofiKaraokeOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalSec = frame / fps;

  const active = SNOOZE_LYRICS.find(
    (line) => globalSec >= line.startSec - 0.12 && globalSec <= line.endSec + 0.25
  );
  if (!active) return null;

  const enter = interpolate(globalSec, [active.startSec - 0.12, active.startSec + 0.16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.silky,
  });
  const exit = interpolate(globalSec, [active.endSec - 0.06, active.endSec + 0.24], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });

  const row1 =
    active.breakAfterIndex !== undefined
      ? active.words.slice(0, active.breakAfterIndex + 1)
      : active.words;
  const row2 =
    active.breakAfterIndex !== undefined
      ? active.words.slice(active.breakAfterIndex + 1)
      : [];

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          bottom: 298,
          left: 52,
          right: 52,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          opacity: enter * exit,
          transform: `translateY(${((1 - enter) * 16).toFixed(1)}px)`,
        }}
      >
        <div
          style={{
            padding: "18px 28px 20px",
            borderRadius: 24,
            backgroundColor: "rgba(27, 17, 36, 0.78)",
            border: "1.5px solid rgba(255, 210, 184, 0.18)",
            maxWidth: 970,
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "baseline" }}>
            {row1.map((w, i) => renderLyricWord(w, i, globalSec))}
          </div>
          {row2.length > 0 && (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                alignItems: "baseline",
                marginTop: 3,
              }}
            >
              {row2.map((w, i) => renderLyricWord(w, i + row1.length, globalSec))}
            </div>
          )}

          <div
            style={{
              marginTop: 10,
              fontFamily: FONTS.ui,
              fontSize: 25,
              fontWeight: 600,
              color: "rgba(253, 245, 236, 0.9)",
              lineHeight: 1.32,
            }}
          >
            {active.indoSub}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
