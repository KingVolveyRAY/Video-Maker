import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { LYRIC_LINES, LyricLine, WordCue } from "../data/storyboard";
import { FONTS } from "../fonts";
import { EASE, WINTER } from "../utils/motion";

/**
 * Top Pill Header — exact @lagujadicerita1 pill badge inside IG Story safe zone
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

  const outroFade = interpolate(frame, [55.2 * fps, 57.0 * fps], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const translateY = interpolate(enter, [0, 1], [-18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const noteBob = Math.sin((frame / fps) * 3.4) * 2.5;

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
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          padding: "14px 30px",
          borderRadius: 999,
          background: "rgba(18, 24, 46, 0.78)",
          border: "2.5px solid rgba(255, 224, 160, 0.28)",
          boxShadow: "0 10px 30px rgba(8, 10, 24, 0.48)",
          maxWidth: 960,
        }}
      >
        <span
          style={{
            display: "inline-block",
            fontSize: 30,
            color: WINTER.gold,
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
            fontSize: 28,
            fontWeight: 600,
            color: "#FFFFFF",
            letterSpacing: "0.01em",
            textShadow: "0 2px 6px rgba(10, 12, 26, 0.7)",
            whiteSpace: "nowrap",
          }}
        >
          Bleachers – Merry Christmas, Please Don&apos;t Call
        </span>
      </div>

      <div
        style={{
          marginTop: 12,
          fontFamily: FONTS.subtitle,
          fontSize: 23,
          fontWeight: 700,
          color: "rgba(255, 243, 224, 0.86)",
          letterSpacing: "0.06em",
          textShadow: "0 2px 8px rgba(10, 12, 26, 0.92)",
        }}
      >
        lagu jadi cerita
      </div>
    </div>
  );
};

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
        durationInFrames: 11,
      })
    : 0;

  const isCrimson = word.tone === "crimson";
  const highlightColor = isCrimson ? WINTER.crimsonBright : WINTER.gold;

  const textColor = isActive
    ? highlightColor
    : isPast
      ? word.highlight
        ? isCrimson
          ? "#FFB0C0"
          : "#FFE49E"
        : "#FFFBF4"
      : "rgba(255, 255, 255, 0.93)";

  const scale = isActive ? 1 + pop * 0.08 : 1;
  const liftY = isActive ? -pop * 5 : 0;

  const showUnderline = Boolean(word.highlight && (isActive || isPast));
  const waveShift = ((frame / fps) * 28) % 24;

  return (
    <span
      style={{
        position: "relative",
        display: "inline-block",
        margin: "0 8px",
        transform: `translateY(${liftY}px) scale(${scale})`,
        transformOrigin: "50% 80%",
      }}
    >
      <span
        style={{
          fontFamily: FONTS.display,
          fontSize: 50,
          fontWeight: 700,
          lineHeight: 1.24,
          color: textColor,
          WebkitTextStroke: "10px #191126",
          paintOrder: "stroke fill",
          textShadow: isActive
            ? `0 6px 18px ${isCrimson ? "rgba(255, 107, 133, 0.55)" : "rgba(255, 209, 102, 0.52)"}, 0 4px 0 #191126`
            : "0 4px 12px rgba(12, 8, 22, 0.8)",
        }}
      >
        {word.text}
      </span>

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
            stroke="#191126"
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
  const fadeIn = interpolate(nowSec, [line.startSec, line.startSec + 0.24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.decelerate,
  });
  const fadeOut = interpolate(nowSec, [line.endSec - 0.24, line.endSec], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.accelerate,
  });
  const opacity = Math.min(fadeIn, fadeOut);
  const riseY = interpolate(fadeIn, [0, 1], [15, 0], {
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
        padding: "0 44px",
        opacity,
        transform: `translateY(${riseY}px)`,
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "baseline" }}>
        {row1.map((w, idx) => (
          <KaraokeWord key={`${line.id}-r1-${idx}`} word={w} nowSec={nowSec} fps={fps} frame={frame} />
        ))}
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
          {row2.map((w, idx) => (
            <KaraokeWord key={`${line.id}-r2-${idx}`} word={w} nowSec={nowSec} fps={fps} frame={frame} />
          ))}
        </div>
      )}

      {/* Indonesian translation directly below English karaoke (exact @lagujadicerita1 format!) */}
      <div
        style={{
          marginTop: 16,
          fontFamily: FONTS.subtitle,
          fontSize: 28,
          fontWeight: 800,
          color: WINTER.cream,
          WebkitTextStroke: "6px #191126",
          paintOrder: "stroke fill",
          textShadow: "0 3px 10px rgba(10, 8, 22, 0.88)",
          maxWidth: 940,
          lineHeight: 1.32,
        }}
      >
        {line.indoSub}
      </div>
    </div>
  );
};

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
        bottom: 295,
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
