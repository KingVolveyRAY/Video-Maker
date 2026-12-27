import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { MOTH_LYRICS, TOTAL_DURATION_SEC, WordCue } from "../data/storyboard";
import { FONTS } from "../fonts";
import { EASE, FLAME, getAudioAt } from "../utils/motion";

/**
 * Editorial Magazine Track Masthead (distinct from rounded pills of prior videos).
 * Positioned strictly inside IG Story safe zone (y = 258px).
 */
export const EditorialTopMasthead: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalSec = frame / fps;
  const { bands } = getAudioAt(globalSec);

  const entry = interpolate(globalSec, [0, 0.45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.snappy,
  });
  const outroFade = interpolate(globalSec, [112.2, 114.6], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const progressPct = Math.min(100, (globalSec / TOTAL_DURATION_SEC) * 100);

  return (
    <div
      style={{
        position: "absolute",
        top: 256,
        left: 72,
        right: 72,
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
          paddingBottom: 12,
          borderBottom: "1px solid rgba(255, 224, 194, 0.18)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {/* Live 5-bar real FFT audio meter */}
          <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 22 }}>
            {[1, 3, 5, 7, 9].map((bandIdx, k) => {
              const h = 6 + bands[bandIdx] * 18;
              return (
                <div
                  key={k}
                  style={{
                    width: 4,
                    height: h,
                    borderRadius: 2,
                    backgroundColor: k % 2 === 0 ? FLAME.crimson : FLAME.gold,
                  }}
                />
              );
            })}
          </div>
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 22,
              fontWeight: 800,
              color: FLAME.ivory,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            MOTH TO A FLAME
          </div>
        </div>

        <div
          style={{
            fontFamily: FONTS.serif,
            fontStyle: "italic",
            fontSize: 25,
            color: FLAME.goldHot,
            letterSpacing: "0.02em",
          }}
        >
          Swedish House Mafia & The Weeknd
        </div>
      </div>

      {/* Razor-thin live crimson progress track */}
      <div
        style={{
          width: "100%",
          height: 2.5,
          backgroundColor: "rgba(255, 224, 194, 0.1)",
          marginTop: -1.5,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${progressPct.toFixed(2)}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${FLAME.crimson}, ${FLAME.gold})`,
          }}
        />
      </div>
    </div>
  );
};

const renderWordSpan = (w: WordCue, idx: number, globalSec: number) => {
  const isActive = globalSec >= w.startSec && globalSec <= w.endSec + 0.12;
  const isPast = globalSec > w.endSec + 0.12;
  const p = interpolate(globalSec, [w.startSec, w.startSec + 0.16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.snappy,
  });

  const isSerif = w.accent === "serif";
  let color = "rgba(246, 242, 235, 0.42)";
  if (isPast) {
    color = w.accent === "crimson" ? "#FF8A95" : w.accent === "gold" ? FLAME.goldHot : FLAME.ivory;
  } else if (isActive) {
    color = w.accent === "crimson" ? FLAME.crimson : w.accent === "gold" ? FLAME.gold : FLAME.ivory;
  }

  const scale = isActive ? 1 + 0.08 * p : 1;

  return (
    <span
      key={`${w.text}-${idx}`}
      style={{
        display: "inline-block",
        marginRight: 11,
        fontFamily: isSerif ? FONTS.serif : FONTS.display,
        fontStyle: isSerif ? "italic" : "normal",
        fontWeight: isSerif ? 400 : 800,
        fontSize: isSerif ? 48 : 37,
        lineHeight: 1.18,
        color,
        transform: `scale(${scale.toFixed(4)}) translateY(${(isActive ? -3 * p : 0).toFixed(1)}px)`,
        textShadow: isActive
          ? w.accent === "crimson"
            ? "0 4px 24px rgba(232, 40, 59, 0.55)"
            : "0 4px 24px rgba(255, 176, 56, 0.45)"
          : "0 3px 12px rgba(0, 0, 0, 0.85)",
      }}
    >
      {w.text}
    </span>
  );
};

/**
 * High-contrast Dual-Tier Editorial Karaoke Overlay positioned strictly above IG bottom safe line (y <= 1660).
 */
export const EditorialLyricsOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalSec = frame / fps;

  // Find active lyric line
  const activeLine = MOTH_LYRICS.find(
    (line) => globalSec >= line.startSec - 0.12 && globalSec <= line.endSec + 0.25
  );

  if (!activeLine) return null;

  const enter = interpolate(globalSec, [activeLine.startSec - 0.12, activeLine.startSec + 0.16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.snappy,
  });
  const exit = interpolate(globalSec, [activeLine.endSec - 0.05, activeLine.endSec + 0.25], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const opacity = enter * exit;
  const yShift = (1 - enter) * 18;

  const row1 =
    activeLine.breakAfterIndex !== undefined
      ? activeLine.words.slice(0, activeLine.breakAfterIndex + 1)
      : activeLine.words;
  const row2 =
    activeLine.breakAfterIndex !== undefined
      ? activeLine.words.slice(activeLine.breakAfterIndex + 1)
      : [];

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          bottom: 300,
          left: 56,
          right: 56,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          opacity,
          transform: `translateY(${yShift.toFixed(1)}px)`,
        }}
      >
        {/* Subtle dark readability scrim behind text */}
        <div
          style={{
            padding: "18px 30px 20px",
            borderRadius: 24,
            backgroundColor: "rgba(7, 6, 7, 0.72)",
            border: "1px solid rgba(255, 224, 194, 0.12)",
            maxWidth: 960,
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "baseline" }}>
            {row1.map((w, i) => renderWordSpan(w, i, globalSec))}
          </div>
          {row2.length > 0 && (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                alignItems: "baseline",
                marginTop: 4,
              }}
            >
              {row2.map((w, i) => renderWordSpan(w, i + row1.length, globalSec))}
            </div>
          )}

          {/* Crisp Natural Indonesian Subtitle */}
          <div
            style={{
              marginTop: 12,
              fontFamily: FONTS.ui,
              fontSize: 26,
              fontWeight: 600,
              color: "rgba(246, 242, 235, 0.88)",
              letterSpacing: "0.01em",
              lineHeight: 1.35,
            }}
          >
            {activeLine.indoSub}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
