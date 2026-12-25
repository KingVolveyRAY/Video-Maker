import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { LYRIC_LINES, LyricLine, WordCue } from "../data/storyboard";
import { FONTS } from "../fonts";
import { EASE, PALETTE } from "../utils/motion";

/**
 * Top Pill Header — exact @lagujadicerita1 aesthetic, positioned cleanly inside IG Story safe zone
 */
export const TopSongPill: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: 20,
  });

  const outroFade = interpolate(frame, [58.0 * fps, 59.4 * fps], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const translateY = interpolate(enter, [0, 1], [-18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const noteBob = Math.sin((frame / fps) * 3.2) * 2.5;

  return (
    <div
      style={{
        position: "absolute",
        top: 215,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity: enter * outroFade,
        transform: `translateY(${translateY}px)`,
        pointerEvents: "none",
      }}
    >
      {/* Translucent dark plum rounded pill */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          padding: "16px 38px",
          borderRadius: 999,
          background: "rgba(26, 17, 42, 0.72)",
          border: "2.5px solid rgba(255, 240, 214, 0.24)",
          boxShadow: "0 10px 30px rgba(10, 5, 20, 0.42)",
        }}
      >
        <span
          style={{
            display: "inline-block",
            fontSize: 32,
            color: PALETTE.gold,
            transform: `translateY(${noteBob}px)`,
            textShadow: "0 2px 10px rgba(255, 209, 102, 0.55)",
            lineHeight: 1,
          }}
        >
          ♪
        </span>
        <span
          style={{
            fontFamily: FONTS.display,
            fontSize: 33,
            fontWeight: 600,
            color: "#FFFFFF",
            letterSpacing: "0.015em",
            textShadow: "0 2px 6px rgba(18, 10, 30, 0.65)",
          }}
        >
          For Revenge – Serana
        </span>
      </div>

      {/* Subtle brand-style subtitle right below pill */}
      <div
        style={{
          marginTop: 14,
          fontFamily: FONTS.subtitle,
          fontSize: 24,
          fontWeight: 700,
          color: "rgba(255, 245, 232, 0.86)",
          letterSpacing: "0.06em",
          textShadow: "0 2px 8px rgba(16, 8, 28, 0.9)",
        }}
      >
        lagu jadi cerita
      </div>
    </div>
  );
};

/**
 * Single Karaoke Word with thick dark-plum outline, active golden pop, and optional wavy underline
 */
const KaraokeWord: React.FC<{
  word: WordCue;
  nowSec: number;
  fps: number;
  frame: number;
}> = ({ word, nowSec, fps, frame }) => {
  const isActive = nowSec >= word.startSec && nowSec <= word.endSec + 0.14;
  const isPast = nowSec > word.endSec + 0.14;

  const activeFrames = Math.max(0, Math.round((nowSec - word.startSec) * fps));
  const pop = isActive
    ? spring({
        frame: activeFrames,
        fps,
        config: { damping: 14, stiffness: 210, mass: 0.7 },
        durationInFrames: 12,
      })
    : 0;

  const isCrimson = word.tone === "crimson";
  const highlightColor = isCrimson ? "#FF7597" : PALETTE.gold;

  const textColor = isActive
    ? highlightColor
    : isPast
      ? word.highlight
        ? isCrimson
          ? "#FFB0C4"
          : "#FFE394"
        : "#FFFBF2"
      : "rgba(255, 255, 255, 0.92)";

  const scale = isActive ? 1 + pop * 0.08 : 1;
  const liftY = isActive ? -pop * 5 : 0;

  const showUnderline = Boolean(word.highlight && (isActive || isPast));
  const waveShift = ((frame / fps) * 28) % 24;

  return (
    <span
      style={{
        position: "relative",
        display: "inline-block",
        margin: "0 9px",
        transform: `translateY(${liftY}px) scale(${scale})`,
        transformOrigin: "50% 80%",
      }}
    >
      <span
        style={{
          fontFamily: FONTS.display,
          fontSize: 52,
          fontWeight: 700,
          lineHeight: 1.24,
          color: textColor,
          WebkitTextStroke: "10px #1E112B",
          paintOrder: "stroke fill",
          textShadow: isActive
            ? `0 6px 18px ${isCrimson ? "rgba(255, 117, 151, 0.55)" : "rgba(255, 209, 102, 0.52)"}, 0 4px 0 #1E112B`
            : "0 4px 12px rgba(15, 7, 25, 0.78)",
        }}
      >
        {word.text}
      </span>

      {/* Signature @lagujadicerita1 wavy underline beneath key emotional words */}
      {showUnderline && (
        <svg
          width="100%"
          height="16"
          viewBox="0 0 120 16"
          preserveAspectRatio="none"
          style={{
            position: "absolute",
            left: 0,
            bottom: -7,
            overflow: "hidden",
          }}
        >
          <path
            d={`M ${-waveShift} 9 Q ${6 - waveShift} 2 ${12 - waveShift} 9 T ${24 - waveShift} 9 T ${36 - waveShift} 9 T ${48 - waveShift} 9 T ${60 - waveShift} 9 T ${72 - waveShift} 9 T ${84 - waveShift} 9 T ${96 - waveShift} 9 T ${108 - waveShift} 9 T ${120 - waveShift} 9 T ${132 - waveShift} 9 T ${144 - waveShift} 9`}
            fill="none"
            stroke="#1E112B"
            strokeWidth={9}
            strokeLinecap="round"
          />
          <path
            d={`M ${-waveShift} 9 Q ${6 - waveShift} 2 ${12 - waveShift} 9 T ${24 - waveShift} 9 T ${36 - waveShift} 9 T ${48 - waveShift} 9 T ${60 - waveShift} 9 T ${72 - waveShift} 9 T ${84 - waveShift} 9 T ${96 - waveShift} 9 T ${108 - waveShift} 9 T ${120 - waveShift} 9 T ${132 - waveShift} 9 T ${144 - waveShift} 9`}
            fill="none"
            stroke={highlightColor}
            strokeWidth={4.8}
            strokeLinecap="round"
          />
        </svg>
      )}
    </span>
  );
};

const ActiveLyricBlock: React.FC<{ line: LyricLine; nowSec: number; frame: number; fps: number }> = ({
  line,
  nowSec,
  frame,
  fps,
}) => {
  const fadeIn = interpolate(nowSec, [line.startSec, line.startSec + 0.28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.decelerate,
  });
  const fadeOut = interpolate(nowSec, [line.endSec - 0.28, line.endSec], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.accelerate,
  });
  const opacity = Math.min(fadeIn, fadeOut);
  const riseY = interpolate(fadeIn, [0, 1], [16, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const splitIdx = line.breakAfterIndex ?? -1;
  const row1 = splitIdx >= 0 ? line.words.slice(0, splitIdx + 1) : line.words;
  const row2 = splitIdx >= 0 ? line.words.slice(splitIdx + 1) : [];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        padding: "0 48px",
        opacity,
        transform: `translateY(${riseY}px)`,
      }}
    >
      {/* Row 1 */}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "baseline" }}>
        {row1.map((w, idx) => (
          <KaraokeWord key={`${line.id}-r1-${idx}`} word={w} nowSec={nowSec} fps={fps} frame={frame} />
        ))}
      </div>

      {/* Row 2 */}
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
          {row2.map((w, idx) => (
            <KaraokeWord key={`${line.id}-r2-${idx}`} word={w} nowSec={nowSec} fps={fps} frame={frame} />
          ))}
        </div>
      )}

      {/* Secondary warm cream poetic translation subtitle (matches @lagujadicerita1 dual-tier rhythm) */}
      <div
        style={{
          marginTop: 18,
          fontFamily: FONTS.subtitle,
          fontSize: 28,
          fontWeight: 800,
          color: PALETTE.cream,
          WebkitTextStroke: "6px #1E112B",
          paintOrder: "stroke fill",
          textShadow: "0 3px 10px rgba(15, 7, 25, 0.85)",
          maxWidth: 920,
          lineHeight: 1.32,
        }}
      >
        {line.englishSub}
      </div>
    </div>
  );
};

/**
 * Lower-Third Karaoke Lyrics Overlay — positioned safely above IG Story bottom reply bar (y=1660)
 */
export const KaraokeLyricsOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nowSec = frame / fps;

  const activeLine = LYRIC_LINES.find((l) => nowSec >= l.startSec && nowSec <= l.endSec);

  if (!activeLine) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 295, // Keeps lyrics cleanly in y ~ 1380..1615, safely above y=1660 IG Story safe limit!
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
      }}
    >
      <ActiveLyricBlock line={activeLine} nowSec={nowSec} frame={frame} fps={fps} />
    </div>
  );
};
