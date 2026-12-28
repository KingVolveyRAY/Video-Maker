import React from "react";
import { interpolate } from "remotion";
import { FONTS } from "../fonts";
import { SCHOOL_LYRICS, TOTAL_DURATION_SEC } from "../data/storyboard";
import { AudioSample60, EASE, SCHOOL } from "../utils/motion";

interface TopBarProps {
  globalSec: number;
  audio: AudioSample60;
  chapterLabel: string;
}

/**
 * Vintage School Notebook Header Bar
 * Safely positioned below Instagram Story top profile bar (top: 254px)
 */
export const SchoolTopBar: React.FC<TopBarProps> = ({
  globalSec,
  audio,
  chapterLabel,
}) => {
  const progressPct = Math.min(100, Math.max(0, (globalSec / TOTAL_DURATION_SEC) * 100));
  const enterOpacity = interpolate(globalSec, [0, 0.55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });

  const barHeights = [0, 2, 4, 7, 10].map((idx) => {
    const val = audio.bands[idx] ?? 0.2;
    return Math.round(6 + val * 16);
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 254,
        left: 70,
        width: 940,
        opacity: enterOpacity,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(250, 243, 224, 0.94)",
          borderRadius: 16,
          border: `2.5px solid ${SCHOOL.ink}`,
          boxShadow: "0 6px 0 rgba(24, 51, 44, 0.28)",
          padding: "13px 22px 15px 22px",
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
          {/* Left: 60FPS retro school badge */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 99,
                backgroundColor: SCHOOL.antCrimson,
              }}
            />
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.06em",
                color: SCHOOL.boardDeep,
              }}
            >
              60FPS • {chapterLabel.toUpperCase()}
            </span>
          </div>

          {/* Right: Song title + mini live FFT bars */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span
              style={{
                fontFamily: FONTS.serif,
                fontStyle: "italic",
                fontSize: 19,
                fontWeight: 600,
                color: SCHOOL.ink,
              }}
            >
              Obbie Messakh • Kisah Kasih Di Sekolah
            </span>
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: 3,
                height: 22,
              }}
            >
              {barHeights.map((h, i) => (
                <div
                  key={i}
                  style={{
                    width: 4,
                    height: h,
                    borderRadius: 2,
                    backgroundColor: i % 2 === 0 ? SCHOOL.antCrimson : SCHOOL.boardMid,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Crisp timeline progress hairline along bottom edge */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 4,
            backgroundColor: "rgba(35, 29, 26, 0.12)",
          }}
        >
          <div
            style={{
              width: `${progressPct}%`,
              height: "100%",
              backgroundColor: SCHOOL.antCrimson,
            }}
          />
        </div>
      </div>
    </div>
  );
};

interface KaraokeProps {
  globalSec: number;
}

/**
 * Vintage Chalkboard Word-by-Word Karaoke Overlay
 * Positioned cleanly above Instagram Story reply box (bottom: 296px -> y <= 1624)
 */
export const SchoolKaraokeOverlay: React.FC<KaraokeProps> = ({ globalSec }) => {
  const activeLine = SCHOOL_LYRICS.find(
    (line) => globalSec >= line.start - 0.12 && globalSec <= line.end + 0.18
  );

  if (!activeLine) return null;

  const fadeIn = interpolate(globalSec, [activeLine.start - 0.12, activeLine.start + 0.24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const fadeOut = interpolate(globalSec, [activeLine.end - 0.18, activeLine.end + 0.18], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });
  const opacity = Math.min(fadeIn, fadeOut);
  const riseY = interpolate(fadeIn, [0, 1], [12, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isRequestBadge = Boolean(activeLine.badge);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 296,
        left: 60,
        right: 60,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity,
        transform: `translateY(${riseY}px)`,
        pointerEvents: "none",
      }}
    >
      {isRequestBadge && (
        <div
          style={{
            marginBottom: 12,
            padding: "7px 20px",
            borderRadius: 999,
            backgroundColor: SCHOOL.chalkYellow,
            border: `2.5px solid ${SCHOOL.ink}`,
            boxShadow: "0 4px 0 rgba(24, 51, 44, 0.32)",
            fontFamily: FONTS.sans,
            fontSize: 19,
            fontWeight: 800,
            letterSpacing: "0.04em",
            color: SCHOOL.ink,
          }}
        >
          {activeLine.badge}
        </div>
      )}

      {/* Slate-Green Chalkboard Subtitle Plate (AAA contrast > 11:1) */}
      <div
        style={{
          backgroundColor: "rgba(24, 51, 44, 0.94)",
          borderRadius: 20,
          border: isRequestBadge
            ? `3px solid ${SCHOOL.chalkYellow}`
            : `2.5px solid rgba(250, 243, 224, 0.45)`,
          boxShadow: "0 10px 26px rgba(18, 28, 24, 0.34)",
          padding: "22px 38px",
          maxWidth: 920,
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "baseline",
            columnGap: 15,
            rowGap: 8,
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
            const color =
              spoken > 0.45
                ? w.accent
                  ? SCHOOL.chalkYellow
                  : SCHOOL.chalkSoft
                : "rgba(250, 243, 224, 0.56)";

            return (
              <span
                key={`${w.text}-${idx}`}
                style={{
                  fontFamily: w.accent ? FONTS.serif : FONTS.sans,
                  fontStyle: w.accent ? "italic" : "normal",
                  fontWeight: w.accent ? 700 : 700,
                  fontSize: w.accent ? 44 : 40,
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
      </div>
    </div>
  );
};
