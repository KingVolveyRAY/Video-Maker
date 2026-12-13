import React from "react";
import { useWindowedAudioData, visualizeAudio } from "@remotion/media-utils";
import { staticFile, useVideoConfig } from "remotion";

/**
 * Real-time 60 FPS FFT audio equalizer bar component.
 * Receives globalFrame explicitly so it stays perfectly synced inside <TransitionSeries>.
 */
export const LiveEqualizer: React.FC<{
  readonly globalFrame: number;
  readonly audioFile: string;
  readonly barCount?: number;
  readonly barWidth?: number;
  readonly barGap?: number;
  readonly maxHeight?: number;
  readonly color?: string;
}> = ({
  globalFrame,
  audioFile,
  barCount = 24,
  barWidth = 5,
  barGap = 4,
  maxHeight = 42,
  color = "#f43f5e",
}) => {
  const { fps } = useVideoConfig();

  const { audioData, dataOffsetInSeconds } = useWindowedAudioData({
    src: staticFile(audioFile),
    frame: globalFrame,
    fps,
    windowInSeconds: 30,
  });

  const frequencies = audioData
    ? visualizeAudio({
        fps,
        frame: globalFrame,
        audioData,
        numberOfSamples: 64,
        optimizeFor: "speed",
        dataOffsetInSeconds,
      })
    : null;

  const minDb = -74;
  const maxDb = -16;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        gap: barGap,
        height: maxHeight,
      }}
    >
      {Array.from({ length: barCount }).map((_, i) => {
        let norm = 0.25;
        if (frequencies) {
          const binIdx = Math.min(30, 1 + Math.floor((i / barCount) * 24));
          const raw = Math.max(1e-5, frequencies[binIdx] ?? 0);
          const db = 20 * Math.log10(raw);
          norm = Math.max(0.08, Math.min(1, (db - minDb) / (maxDb - minDb)));
        }
        const h = Math.max(4, Math.round(norm * maxHeight));

        return (
          <div
            key={i}
            style={{
              width: barWidth,
              height: h,
              borderRadius: 99,
              backgroundColor: color,
              opacity: 0.72 + norm * 0.28,
            }}
          />
        );
      })}
    </div>
  );
};
