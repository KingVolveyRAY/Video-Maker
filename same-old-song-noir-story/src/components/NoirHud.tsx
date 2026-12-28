import React from "react";
import { interpolate } from "remotion";
import { FONTS } from "../fonts";
import { NOIR_LYRICS, TOTAL_DURATION_SEC } from "../data/storyboard";
import { AudioSample60, EASE, NOIR } from "../utils/motion";

interface NoirTopBarProps {
  globalSec: number;
  audio: AudioSample60;
  chapterCode: string;
  chapterTitle: string;
}

/**
 * Minimalist XO Noir Cinema Header
 * Safely positioned below Instagram Story profile overlay (top: 254px)
 */
export const NoirTopBar: React.FC<NoirTopBarProps> = ({
  globalSec,
  audio,
  chapterCode,
  chapterTitle,
}) => {
  const progressPct = Math.min(100, Math.max(0, (globalSec / TOTAL_DURATION_SEC) * 100));
  const enterOpacity = interpolate(globalSec, [0, 0.65], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });

  const miniBars = [1, 3, 5, 8, 10].map((idx) => Math.round(5 + (audio.bands[idx] ?? 0.2) * 16));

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
          backgroundColor: "rgba(9, 11, 16, 0.78)",
          borderRadius: 14,
          border: "1px solid rgba(214, 220, 230, 0.18)",
          padding: "12px 22px 14px 22px",
          position: "relative",
          overflow: "hidden",
          boxShadow: "0 8px 28px rgba(0, 0, 0, 0.45)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Left: Cinema Act Code */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: 99,
                backgroundColor: globalSec >= 69.5 ? NOIR.crimson : NOIR.champagne,
              }}
            />
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: NOIR.silverSoft,
              }}
            >
              {chapterCode} • {chapterTitle}
            </span>
          </div>

          {/* Right: Track Title + Live Mini Equalizer */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span
              style={{
                fontFamily: FONTS.serifItalic,
                fontSize: 22,
                fontWeight: 600,
                color: NOIR.champagneBright,
              }}
            >
              The Weeknd • Same Old Song
            </span>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 22 }}>
              {miniBars.map((h, i) => (
                <div
                  key={i}
                  style={{
                    width: 3.5,
                    height: h,
                    borderRadius: 2,
                    backgroundColor:
                      globalSec >= 69.5
                        ? i % 2 === 0
                          ? NOIR.crimsonSoft
                          : NOIR.white
                        : i % 2 === 0
                        ? NOIR.champagne
                        : NOIR.silverSoft,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Hairline Cinema Progress Bar */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 2.5,
            backgroundColor: "rgba(255, 255, 255, 0.1)",
          }}
        >
          <div
            style={{
              width: `${progressPct}%`,
              height: "100%",
              backgroundColor: globalSec >= 69.5 ? NOIR.crimson : NOIR.champagne,
            }}
          />
        </div>
      </div>
    </div>
  );
};

/**
 * Luxury XO Noir Word-by-Word Karaoke + Indonesian Subtitle
 * Strictly inside IG Story Safe Zone (bottom: 292px -> sits above y = 1660 reply box)
 */
export const NoirKaraokeOverlay: React.FC<{ globalSec: number }> = ({ globalSec }) => {
  const activeLine = NOIR_LYRICS.find(
    (line) => globalSec >= line.start - 0.14 && globalSec <= line.end + 0.2
  );

  if (!activeLine) return null;

  const fadeIn = interpolate(globalSec, [activeLine.start - 0.14, activeLine.start + 0.28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const fadeOut = interpolate(globalSec, [activeLine.end - 0.22, activeLine.end + 0.2], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });
  const opacity = Math.min(fadeIn, fadeOut);
  const riseY = interpolate(fadeIn, [0, 1], [14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isChorus = Boolean(activeLine.isChorus);
  const isLongLine = activeLine.words.length >= 10;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 290,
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
          backgroundColor: "rgba(8, 10, 15, 0.86)",
          borderRadius: 20,
          border: isChorus
            ? `1.5px solid rgba(215, 38, 61, 0.65)`
            : `1px solid rgba(232, 201, 143, 0.28)`,
          boxShadow: isChorus
            ? "0 14px 44px rgba(215, 38, 61, 0.24), 0 10px 30px rgba(0, 0, 0, 0.72)"
            : "0 12px 34px rgba(0, 0, 0, 0.68)",
          padding: isChorus ? "24px 40px 22px 40px" : "20px 34px 18px 34px",
          maxWidth: isLongLine ? 820 : 920,
        }}
      >
        {/* English Word-by-Word Karaoke */}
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
            const spoken = interpolate(globalSec, [w.at - 0.05, w.at + 0.16], [0, 1], {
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
                ? NOIR.crimsonSoft
                : NOIR.white
              : w.accent
              ? NOIR.champagneBright
              : NOIR.white;
            const color = spoken > 0.45 ? activeColor : "rgba(214, 220, 230, 0.46)";

            return (
              <span
                key={`${w.text}-${idx}`}
                style={{
                  fontFamily: w.accent ? FONTS.serifItalic : FONTS.sans,
                  fontWeight: w.accent ? 700 : 600,
                  fontSize: isChorus ? (w.accent ? 54 : 44) : w.accent ? 44 : 36,
                  lineHeight: 1.22,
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

        {/* Poetic Indonesian Subtitle Line */}
        <div
          style={{
            marginTop: 12,
            textAlign: "center",
            fontFamily: FONTS.sans,
            fontSize: 21,
            fontWeight: 500,
            lineHeight: 1.35,
            color: NOIR.silverSoft,
            opacity: 0.9,
          }}
        >
          {activeLine.translation}
        </div>
      </div>
    </div>
  );
};
