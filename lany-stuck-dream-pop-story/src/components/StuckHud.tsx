import React from "react";
import { interpolate } from "remotion";
import { FONTS } from "../fonts";
import { STUCK_LYRICS, TOTAL_DURATION_SEC } from "../data/storyboard";
import { AudioSample60, EASE, STUCK } from "../utils/motion";

interface TopBarProps {
  globalSec: number;
  audio: AudioSample60;
  sceneLabel: string;
}

/**
 * Malibu Midnight Dream-Pop Top Header Bar
 * Safely positioned inside IG Story safe zone (top: 254px)
 */
export const StuckTopBar: React.FC<TopBarProps> = ({
  globalSec,
  audio,
  sceneLabel,
}) => {
  const progressPct = Math.min(100, Math.max(0, (globalSec / TOTAL_DURATION_SEC) * 100));
  const enterOpacity = interpolate(globalSec, [0, 0.55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });

  const bars = [1, 3, 5, 8, 10].map((idx) => Math.round(5 + (audio.bands[idx] ?? 0.2) * 16));

  return (
    <div
      style={{
        position: "absolute",
        top: 254,
        left: 72,
        width: 936,
        opacity: enterOpacity,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(11, 21, 48, 0.82)",
          borderRadius: 16,
          border: "1.5px solid rgba(244, 114, 182, 0.35)",
          boxShadow: "0 10px 30px rgba(4, 9, 24, 0.52)",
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
          {/* Left: Scene Chapter Indicator */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 9,
                height: 9,
                borderRadius: 99,
                backgroundColor: STUCK.rose,
              }}
            />
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.08em",
                color: STUCK.cyanSoft,
              }}
            >
              {sceneLabel.toUpperCase()}
            </span>
          </div>

          {/* Right: Song Title + Live Mini FFT */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span
              style={{
                fontFamily: FONTS.serifItalic,
                fontSize: 21,
                fontWeight: 600,
                color: STUCK.cream,
              }}
            >
              LANY • Stuck
            </span>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 22 }}>
              {bars.map((h, i) => (
                <div
                  key={i}
                  style={{
                    width: 4,
                    height: h,
                    borderRadius: 2,
                    backgroundColor: i % 2 === 0 ? STUCK.rose : STUCK.cyan,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Hairline Dream-Pop Progress Bar */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 3,
            backgroundColor: "rgba(248, 250, 252, 0.12)",
          }}
        >
          <div
            style={{
              width: `${progressPct}%`,
              height: "100%",
              background: `linear-gradient(90deg, ${STUCK.cyan}, ${STUCK.rose})`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

/**
 * Malibu Dream-Pop Word-by-Word Karaoke + Indonesian Subtitle
 * Strictly inside IG Story Safe Zone (bottom: 292px -> safely above y = 1660)
 */
export const StuckKaraokeOverlay: React.FC<{ globalSec: number }> = ({ globalSec }) => {
  const activeLine = STUCK_LYRICS.find(
    (line) => globalSec >= line.start - 0.12 && globalSec <= line.end + 0.16
  );

  if (!activeLine) return null;

  const fadeIn = interpolate(globalSec, [activeLine.start - 0.12, activeLine.start + 0.22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const fadeOut = interpolate(globalSec, [activeLine.end - 0.18, activeLine.end + 0.16], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });
  const opacity = Math.min(fadeIn, fadeOut);
  const riseY = interpolate(fadeIn, [0, 1], [12, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isChorus = Boolean(activeLine.isChorus);
  const isLong = activeLine.words.length >= 9;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 292,
        left: 56,
        right: 56,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity,
        transform: `translateY(${riseY}px)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(9, 15, 36, 0.88)",
          borderRadius: 22,
          border: isChorus
            ? `2px solid rgba(244, 114, 182, 0.65)`
            : `1.5px solid rgba(56, 189, 248, 0.35)`,
          boxShadow: isChorus
            ? "0 12px 38px rgba(244, 114, 182, 0.22), 0 10px 28px rgba(4, 9, 24, 0.65)"
            : "0 10px 30px rgba(4, 9, 24, 0.65)",
          padding: isChorus ? "22px 38px 20px 38px" : "18px 34px 18px 34px",
          maxWidth: isLong ? 750 : 920,
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "baseline",
            columnGap: 13,
            rowGap: 6,
            textAlign: "center",
          }}
        >
          {activeLine.words.map((w, idx) => {
            const spoken = interpolate(globalSec, [w.at - 0.04, w.at + 0.16], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE.smooth,
            });
            const lift = interpolate(spoken, [0, 1], [3, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const activeColor = isChorus
              ? w.accent
                ? STUCK.roseSoft
                : STUCK.cream
              : w.accent
              ? STUCK.cyanSoft
              : STUCK.cream;
            const color = spoken > 0.45 ? activeColor : "rgba(226, 232, 240, 0.48)";

            return (
              <span
                key={`${w.text}-${idx}`}
                style={{
                  fontFamily: w.accent ? FONTS.serifItalic : FONTS.sans,
                  fontWeight: w.accent ? 700 : 700,
                  fontSize: isChorus ? (w.accent ? 48 : 42) : isLong ? (w.accent ? 38 : 34) : w.accent ? 44 : 38,
                  lineHeight: 1.24,
                  color,
                  display: "inline-block",
                  transform: `translateY(${lift}px)`,
                }}
              >
                {w.text}
              </span>
            );
          })}
        </div>

        <div
          style={{
            marginTop: 10,
            textAlign: "center",
            fontFamily: FONTS.sans,
            fontSize: 20,
            fontWeight: 500,
            lineHeight: 1.35,
            color: STUCK.cyanSoft,
            opacity: 0.9,
          }}
        >
          {activeLine.translation}
        </div>
      </div>
    </div>
  );
};
