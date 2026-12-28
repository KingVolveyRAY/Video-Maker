import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { AKAD_LYRICS, TOTAL_DURATION_SEC, WordCue } from "../data/storyboard";
import { FONTS } from "../fonts";
import { AKAD, EASE, getAudio60 } from "../utils/motion";

/**
 * Vintage Scrapbook Botanical Top Header (strictly inside IG Story safe zone, y = 254px).
 * Warm Ivory Paper card with espresso ink & sage-honey accent for bright daylight readability!
 */
export const BotanicalTopBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalSec = frame / fps;
  const { bands } = getAudio60(globalSec);

  const entry = interpolate(globalSec, [0, 0.5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.silky,
  });
  const outroFade = interpolate(globalSec, [81.6, 83.8], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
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
          backgroundColor: "rgba(255, 253, 249, 0.9)",
          border: `1.5px solid rgba(43, 30, 23, 0.16)`,
          boxShadow: "0 8px 28px rgba(43, 30, 23, 0.12)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 11,
              height: 11,
              borderRadius: "50%",
              backgroundColor: AKAD.sage,
            }}
          />
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 17,
              fontWeight: 700,
              color: AKAD.olive,
              letterSpacing: "0.06em",
            }}
          >
            60FPS • LAGU JADI CERITA
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span
            style={{
              fontFamily: FONTS.italic,
              fontStyle: "italic",
              fontSize: 23,
              fontWeight: 700,
              color: AKAD.espresso,
            }}
          >
            Payung Teduh • Akad
          </span>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 3.5, height: 22 }}>
            {[1, 3, 5, 7, 9].map((b, i) => (
              <div
                key={i}
                style={{
                  width: 4,
                  height: 5 + bands[b] * 17,
                  borderRadius: 2,
                  backgroundColor: i % 2 === 0 ? AKAD.honey : AKAD.sage,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Honey-Sage Progress Track */}
      <div
        style={{
          marginTop: 6,
          height: 3.5,
          borderRadius: 2,
          backgroundColor: "rgba(43, 30, 23, 0.14)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${pct.toFixed(2)}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${AKAD.sage}, ${AKAD.honey}, ${AKAD.terracotta})`,
          }}
        />
      </div>
    </div>
  );
};

const renderWord = (w: WordCue, idx: number, globalSec: number) => {
  const isActive = globalSec >= w.startSec && globalSec <= w.endSec + 0.14;
  const isPast = globalSec > w.endSec + 0.14;
  const p = interpolate(globalSec, [w.startSec, w.startSec + 0.15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.silky,
  });

  const isItalic = w.accent === "italic";
  let color = "rgba(255, 253, 249, 0.48)";
  if (isPast) {
    color = w.accent === "honey" ? AKAD.honeyBright : w.accent === "rose" ? "#FFC5C5" : AKAD.white;
  } else if (isActive) {
    color = w.accent === "honey" ? AKAD.honeyBright : w.accent === "rose" ? "#FFAFAA" : AKAD.honeyBright;
  }

  const scale = isActive ? 1 + 0.08 * p : 1;

  return (
    <span
      key={`${w.text}-${idx}`}
      style={{
        display: "inline-block",
        marginRight: 12,
        fontFamily: isItalic ? FONTS.italic : FONTS.display,
        fontStyle: isItalic ? "italic" : "normal",
        fontWeight: isItalic ? 700 : 800,
        fontSize: isItalic ? 48 : 42,
        lineHeight: 1.2,
        color,
        transform: `scale(${scale.toFixed(4)}) translateY(${(isActive ? -3 * p : 0).toFixed(1)}px)`,
        textShadow: isActive ? "0 4px 20px rgba(255, 212, 102, 0.42)" : "none",
      }}
    >
      {w.text}
    </span>
  );
};

/**
 * High-Contrast Warm Espresso Frosted Karaoke Card (guaranteed > 11:1 contrast over bright sunlit meadow!).
 */
export const BotanicalKaraokeOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalSec = frame / fps;

  const active = AKAD_LYRICS.find(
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
          bottom: 300,
          left: 56,
          right: 56,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          opacity: enter * exit,
          transform: `translateY(${((1 - enter) * 16).toFixed(1)}px)`,
        }}
      >
        {active.note && (
          <div
            style={{
              marginBottom: 10,
              padding: "6px 18px",
              borderRadius: 12,
              backgroundColor: AKAD.honeyBright,
              border: `2px solid ${AKAD.espresso}`,
              fontFamily: FONTS.mono,
              fontSize: 18,
              fontWeight: 700,
              color: AKAD.espresso,
            }}
          >
            {active.note}
          </div>
        )}

        <div
          style={{
            padding: "18px 32px 22px",
            borderRadius: 26,
            backgroundColor: "rgba(43, 30, 23, 0.88)",
            border: `2px solid rgba(255, 212, 102, 0.35)`,
            boxShadow: "0 18px 46px rgba(43, 30, 23, 0.28)",
            maxWidth: 960,
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "baseline" }}>
            {row1.map((w, i) => renderWord(w, i, globalSec))}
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
              {row2.map((w, i) => renderWord(w, i + row1.length, globalSec))}
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
