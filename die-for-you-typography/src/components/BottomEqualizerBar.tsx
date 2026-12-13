import React from "react";
import { useWindowedAudioData, visualizeAudio } from "@remotion/media-utils";
import { staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { getActiveTypingState } from "../data/script";
import { MONO_FONT, SANS_FONT } from "../fonts";
import type { EditorTheme } from "../theme";

const BAR_COUNT = 22;
const BPM = 134;

const LiveSpectrumBars: React.FC<{
  readonly audioFile: string;
  readonly color: string;
}> = ({ audioFile, color }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { audioData, dataOffsetInSeconds } = useWindowedAudioData({
    src: staticFile(audioFile),
    frame,
    fps,
    windowInSeconds: 32,
  });

  if (!audioData) {
    return null;
  }

  const frequencies = visualizeAudio({
    fps,
    frame,
    audioData,
    numberOfSamples: 64,
    optimizeFor: "speed",
    dataOffsetInSeconds,
  });

  const minDb = -74;
  const maxDb = -16;
  const half = BAR_COUNT / 2;

  return (
    <>
      {Array.from({ length: BAR_COUNT }).map((_, i) => {
        const distIdx = Math.floor(Math.abs(i - (BAR_COUNT - 1) / 2));
        const binIdx = Math.min(31, 1 + Math.floor(distIdx * 2.2));
        const raw = Math.max(1e-5, frequencies[binIdx] ?? 0);
        const db = 20 * Math.log10(raw);
        const norm = Math.max(0, Math.min(1, (db - minDb) / (maxDb - minDb)));
        const bell = 1 - (distIdx / half) * 0.25;
        const heightPx = Math.max(4, Math.min(28, Math.round(4 + norm * 24 * bell)));

        return (
          <div
            key={i}
            style={{
              width: 3.5,
              height: heightPx,
              borderRadius: 99,
              backgroundColor: color,
              opacity: 0.72 + (1 - distIdx / half) * 0.28,
            }}
          />
        );
      })}
    </>
  );
};

const ProceduralSpectrumBars: React.FC<{
  readonly color: string;
}> = ({ color }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const timeSec = frame / fps;
  const beats = timeSec * (BPM / 60);
  const beatPulse = Math.exp(-(beats % 1) * 5.2);
  const halfBeatPulse = Math.exp(-((beats * 2) % 1) * 6.5) * 0.45;

  return (
    <>
      {Array.from({ length: BAR_COUNT }).map((_, i) => {
        const distFromCenter =
          Math.abs(i - (BAR_COUNT - 1) / 2) / ((BAR_COUNT - 1) / 2);
        const bellShape = 1 - distFromCenter * 0.58;
        const wave1 = Math.sin(timeSec * 9.5 + i * 0.65) * 0.5 + 0.5;
        const wave2 = Math.cos(timeSec * 15.2 - i * 1.1) * 0.5 + 0.5;
        const level =
          (0.22 + wave1 * 0.36 + wave2 * 0.22 + beatPulse * 0.45 + halfBeatPulse * 0.2) *
          bellShape;
        const heightPx = Math.max(4, Math.min(26, Math.round(level * 24)));

        return (
          <div
            key={i}
            style={{
              width: 3.5,
              height: heightPx,
              borderRadius: 99,
              backgroundColor: color,
              opacity: 0.72 + (1 - distFromCenter) * 0.28,
            }}
          />
        );
      })}
    </>
  );
};

/**
 * Floating IDE status + real-time audio equalizer HUD positioned safely
 * ABOVE Instagram Story's bottom "Send message" & reply UI (bottom >= 260px).
 */
export const BottomEqualizerBar: React.FC<{
  readonly theme: EditorTheme;
  readonly filename: string;
  readonly audioFile: string;
}> = ({ theme, filename, audioFile }) => {
  const frame = useCurrentFrame();
  const { activeLineNumber, activeCol } = getActiveTypingState(frame);
  const hasAudio = audioFile.trim().length > 0;

  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        bottom: 276,
        height: 54,
        borderRadius: 18,
        background: theme.statusBarBg,
        border: `1px solid ${theme.windowBorder}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
        color: theme.statusBarText,
        fontFamily: SANS_FONT,
        fontSize: 14.5,
        fontWeight: 600,
        letterSpacing: "0.01em",
        boxShadow:
          "0 18px 42px rgba(0, 0, 0, 0.36), 0 0 28px rgba(225, 29, 72, 0.26)",
      }}
    >
      {/* Left IDE branch + cursor position */}
      <div style={{ display: "flex", alignItems: "center", gap: 14, minWidth: 220 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 6, opacity: 0.94 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <circle cx="6" cy="6" r="2.5" stroke="currentColor" strokeWidth="2.2" />
            <circle cx="18" cy="6" r="2.5" stroke="currentColor" strokeWidth="2.2" />
            <circle cx="6" cy="18" r="2.5" stroke="currentColor" strokeWidth="2.2" />
            <path
              d="M6 8.5V15.5M18 8.5C18 12.5 6 11.5 6 15.5"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
          main
        </span>
        <span style={{ fontFamily: MONO_FONT, fontSize: 13.5, opacity: 0.9 }}>
          Ln {activeLineNumber}, Col {activeCol + 1}
        </span>
      </div>

      {/* Center live audio spectrum equalizer */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 3.5,
          height: 30,
        }}
      >
        {hasAudio ? (
          <LiveSpectrumBars audioFile={audioFile.trim()} color={theme.equalizerColor} />
        ) : (
          <ProceduralSpectrumBars color={theme.equalizerColor} />
        )}
      </div>

      {/* Right IDE metadata */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          gap: 14,
          minWidth: 220,
          fontFamily: MONO_FONT,
          fontSize: 13,
          opacity: 0.9,
        }}
      >
        <span>{filename}</span>
        <span>{BPM} BPM</span>
      </div>
    </div>
  );
};
