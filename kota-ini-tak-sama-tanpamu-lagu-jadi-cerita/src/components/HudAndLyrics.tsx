import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { LYRIC_LINES, LyricLine, TOTAL_DURATION_SEC, WordCue } from "../data/storyboard";
import { FONTS } from "../fonts";
import { clamp01, EASE, KOTA, mix, secProg } from "../utils/motion";

export const TopSongPill: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nowSec = frame / fps;

  const enter = secProg(nowSec, 0.35, 1.25, EASE.gentleOut);
  const outro = 1 - secProg(nowSec, 117.2, 119.4, EASE.smooth);
  const opacity = enter * outro;
  const translateY = mix(-16, 0, enter);
  const noteBob = Math.sin(nowSec * 3.0) * 2.5;
  const progressPct = clamp01(nowSec / TOTAL_DURATION_SEC) * 100;

  return (
    <div
      style={{
        position: "absolute",
        top: 252,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity,
        transform: `translateY(${translateY}px)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          padding: "15px 34px",
          borderRadius: 999,
          background: "rgba(30, 22, 50, 0.78)",
          border: "2.5px solid rgba(255, 240, 214, 0.3)",
          boxShadow: "0 12px 32px rgba(14, 8, 28, 0.45)",
          overflow: "hidden",
          maxWidth: 940,
        }}
      >
        <span
          style={{
            display: "inline-block",
            fontSize: 30,
            color: KOTA.gold,
            transform: `translateY(${noteBob}px)`,
            textShadow: "0 2px 12px rgba(255, 214, 112, 0.65)",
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
            textShadow: "0 2px 6px rgba(16, 10, 30, 0.72)",
            whiteSpace: "nowrap",
          }}
        >
          Nadhif Basalamah – Kota Ini Tak Sama Tanpamu
        </span>

        <div
          style={{
            position: "absolute",
            left: 26,
            right: 26,
            bottom: 0,
            height: 3,
            borderRadius: 99,
            background: "rgba(255, 255, 255, 0.12)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${progressPct}%`,
              height: "100%",
              background: "linear-gradient(90deg, #F2798F 0%, #FFD670 100%)",
              borderRadius: 99,
            }}
          />
        </div>
      </div>

      <div
        style={{
          marginTop: 12,
          fontFamily: FONTS.subtitle,
          fontSize: 23,
          fontWeight: 700,
          color: "rgba(255, 246, 232, 0.92)",
          letterSpacing: "0.07em",
          textShadow: "0 2px 8px rgba(16, 10, 30, 0.92)",
        }}
      >
        lagu jadi cerita
      </div>
    </div>
  );
};

const KaraokeWord: React.FC<{ word: WordCue; nowSec: number }> = ({ word, nowSec }) => {
  const attack = secProg(nowSec, word.startSec - 0.04, word.startSec + 0.13, EASE.gentleOut);
  const release = 1 - secProg(nowSec, word.endSec, word.endSec + 0.25, EASE.smooth);
  const activeEnergy = clamp01(attack * release);
  const sungProgress = secProg(nowSec, word.startSec - 0.04, word.startSec + 0.14, EASE.gentleOut);

  const isRose = word.tone === "rose";
  const accentColor = isRose ? "#FF92A8" : KOTA.gold;
  const settledAccent = isRose ? "#FFC2CE" : "#FFE9AB";

  const textColor =
    activeEnergy > 0.35
      ? accentColor
      : sungProgress > 0.5
        ? word.highlight
          ? settledAccent
          : "#FFFBF2"
        : "rgba(255, 255, 255, 0.94)";

  const scale = 1 + activeEnergy * 0.074;
  const liftY = -activeEnergy * 5.0;
  const underlineAlpha = word.highlight ? sungProgress : 0;
  const waveShift = (nowSec * 28) % 24;

  return (
    <span
      style={{
        position: "relative",
        display: "inline-block",
        margin: "0 9px",
        transform: `translateY(${liftY.toFixed(2)}px) scale(${scale.toFixed(4)})`,
        transformOrigin: "50% 80%",
      }}
    >
      <span
        style={{
          fontFamily: FONTS.display,
          fontSize: 51,
          fontWeight: 700,
          lineHeight: 1.24,
          color: textColor,
          WebkitTextStroke: "10px #221830",
          paintOrder: "stroke fill",
          textShadow:
            activeEnergy > 0.15
              ? `0 6px 18px ${isRose ? "rgba(255, 146, 168, 0.55)" : "rgba(255, 214, 112, 0.55)"}, 0 4px 0 #221830`
              : "0 4px 12px rgba(16, 10, 28, 0.82)",
        }}
      >
        {word.text}
      </span>

      {underlineAlpha > 0.01 && (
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
            opacity: underlineAlpha,
          }}
        >
          <path
            d={`M ${-waveShift} 9 Q ${6 - waveShift} 2 ${12 - waveShift} 9 T ${24 - waveShift} 9 T ${36 - waveShift} 9 T ${48 - waveShift} 9 T ${60 - waveShift} 9 T ${72 - waveShift} 9 T ${84 - waveShift} 9 T ${96 - waveShift} 9 T ${108 - waveShift} 9 T ${120 - waveShift} 9 T ${132 - waveShift} 9 T ${144 - waveShift} 9`}
            fill="none"
            stroke="#221830"
            strokeWidth={9}
            strokeLinecap="round"
          />
          <path
            d={`M ${-waveShift} 9 Q ${6 - waveShift} 2 ${12 - waveShift} 9 T ${24 - waveShift} 9 T ${36 - waveShift} 9 T ${48 - waveShift} 9 T ${60 - waveShift} 9 T ${72 - waveShift} 9 T ${84 - waveShift} 9 T ${96 - waveShift} 9 T ${108 - waveShift} 9 T ${120 - waveShift} 9 T ${132 - waveShift} 9 T ${144 - waveShift} 9`}
            fill="none"
            stroke={accentColor}
            strokeWidth={4.8}
            strokeLinecap="round"
          />
        </svg>
      )}
    </span>
  );
};

const ActiveLyricBlock: React.FC<{ line: LyricLine; nowSec: number }> = ({ line, nowSec }) => {
  const fadeIn = interpolate(nowSec, [line.startSec, line.startSec + 0.3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentleOut,
  });
  const fadeOut = interpolate(nowSec, [line.endSec - 0.3, line.endSec], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const opacity = Math.min(fadeIn, fadeOut);
  if (opacity <= 0.005) return null;

  const yOffset = mix(14, 0, fadeIn) + mix(-8, 0, fadeOut);
  const splitIdx = line.breakAfterIndex ?? -1;
  const row1 = splitIdx >= 0 ? line.words.slice(0, splitIdx + 1) : line.words;
  const row2 = splitIdx >= 0 ? line.words.slice(splitIdx + 1) : [];

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        padding: "0 48px",
        opacity,
        transform: `translateY(${yOffset.toFixed(2)}px)`,
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "baseline" }}>
        {row1.map((w, idx) => (
          <KaraokeWord key={`${line.id}-r1-${idx}`} word={w} nowSec={nowSec} />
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
            <KaraokeWord key={`${line.id}-r2-${idx}`} word={w} nowSec={nowSec} />
          ))}
        </div>
      )}

      <div
        style={{
          marginTop: 18,
          fontFamily: FONTS.subtitle,
          fontSize: 27,
          fontWeight: 800,
          color: KOTA.cream,
          WebkitTextStroke: "6px #221830",
          paintOrder: "stroke fill",
          textShadow: "0 3px 10px rgba(16, 10, 28, 0.88)",
          maxWidth: 920,
          lineHeight: 1.32,
        }}
      >
        {line.englishSub}
      </div>
    </div>
  );
};

export const KaraokeLyricsOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nowSec = frame / fps;

  const visibleLines = LYRIC_LINES.filter(
    (l) => nowSec >= l.startSec - 0.05 && nowSec <= l.endSec + 0.05
  );
  if (visibleLines.length === 0) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 345,
        height: 180,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
      }}
    >
      {visibleLines.map((line) => (
        <ActiveLyricBlock key={line.id} line={line} nowSec={nowSec} />
      ))}
    </div>
  );
};
