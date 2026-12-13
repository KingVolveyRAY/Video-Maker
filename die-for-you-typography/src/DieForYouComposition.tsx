import React from "react";
import { useWindowedAudioData, visualizeAudio } from "@remotion/media-utils";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { z } from "zod";
import { BottomEqualizerBar } from "./components/BottomEqualizerBar";
import { CameraStage } from "./components/CameraStage";
import { CodeEditorWindow } from "./components/CodeEditorWindow";
import { FloatingBubbles } from "./components/FloatingBubbles";
import { SoundLayer } from "./components/SoundLayer";
import { SANS_FONT } from "./fonts";
import { THEMES, type EditorTheme, type ThemeMode } from "./theme";

export const DieForYouSchema = z.object({
  theme: z.enum(["light-ice", "starboy-crimson"]),
  title: z.string(),
  artist: z.string(),
  filename: z.string(),
  enableSfx: z.boolean(),
  audioFile: z.string(),
  showIgStoryGuides: z.boolean(),
});

export type DieForYouProps = z.infer<typeof DieForYouSchema>;

const BassReactiveAura: React.FC<{
  readonly audioFile: string;
  readonly theme: EditorTheme;
}> = ({ audioFile, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { audioData, dataOffsetInSeconds } = useWindowedAudioData({
    src: staticFile(audioFile),
    frame,
    fps,
    windowInSeconds: 32,
  });

  // Gentle, silky bass swell (no harsh flashing)
  let bassEnergy = 0;
  if (audioData) {
    const freqs = visualizeAudio({
      fps,
      frame,
      audioData,
      numberOfSamples: 64,
      optimizeFor: "speed",
      dataOffsetInSeconds,
    });
    const lowBins = freqs.slice(0, 8);
    const avg = lowBins.reduce((sum, v) => sum + v, 0) / lowBins.length;
    bassEnergy = Math.min(1, avg * 1.4);
  }

  const glowShiftX = interpolate(frame, [0, 900], [-30, 35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const glowShiftY = interpolate(frame, [0, 900], [-20, 28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const auraScale = 1 + bassEnergy * 0.08;
  const auraOpacity = 0.78 + bassEnergy * 0.18;

  return (
    <>
      <div
        style={{
          position: "absolute",
          top: -190,
          left: 110,
          width: 840,
          height: 840,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${theme.ambientGlowTop} 0%, transparent 66%)`,
          translate: `${glowShiftX.toFixed(1)}px ${glowShiftY.toFixed(1)}px`,
          scale: `${auraScale.toFixed(3)}`,
          opacity: auraOpacity,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -170,
          right: 40,
          width: 820,
          height: 820,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${theme.ambientGlowBottom} 0%, transparent 66%)`,
          translate: `${(-glowShiftX * 0.8).toFixed(1)}px ${(-glowShiftY * 0.8).toFixed(1)}px`,
          scale: `${(1 + bassEnergy * 0.06).toFixed(3)}`,
          opacity: auraOpacity,
          pointerEvents: "none",
        }}
      />
    </>
  );
};

const StaticAmbientAura: React.FC<{
  readonly theme: EditorTheme;
}> = ({ theme }) => {
  const frame = useCurrentFrame();
  const glowShiftX = interpolate(frame, [0, 900], [-30, 35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const glowShiftY = interpolate(frame, [0, 900], [-20, 28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <>
      <div
        style={{
          position: "absolute",
          top: -180,
          left: 140,
          width: 780,
          height: 780,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${theme.ambientGlowTop} 0%, transparent 68%)`,
          translate: `${glowShiftX.toFixed(1)}px ${glowShiftY.toFixed(1)}px`,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -160,
          right: 60,
          width: 760,
          height: 760,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${theme.ambientGlowBottom} 0%, transparent 68%)`,
          translate: `${(-glowShiftX * 0.8).toFixed(1)}px ${(-glowShiftY * 0.8).toFixed(1)}px`,
          pointerEvents: "none",
        }}
      />
    </>
  );
};

const AmbientBackdrop: React.FC<{
  readonly themeMode: ThemeMode;
  readonly audioFile: string;
}> = ({ themeMode, audioFile }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const theme = THEMES[themeMode];

  const fadeOut = interpolate(
    frame,
    [durationInFrames - 18, durationInFrames],
    [1, 0.92],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.4, 0, 0.2, 1),
    },
  );

  return (
    <AbsoluteFill
      style={{
        background: theme.bgGradient,
        opacity: fadeOut,
      }}
    >
      {audioFile.trim().length > 0 ? (
        <BassReactiveAura audioFile={audioFile.trim()} theme={theme} />
      ) : (
        <StaticAmbientAura theme={theme} />
      )}
    </AbsoluteFill>
  );
};

const IgStorySafeGuides: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none", zIndex: 99 }}>
    {/* Top IG Story header overlay zone (0..250px) */}
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 250,
        backgroundColor: "rgba(239, 68, 68, 0.16)",
        borderBottom: "2px dashed rgba(248, 113, 113, 0.8)",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        paddingBottom: 10,
        fontFamily: SANS_FONT,
        fontSize: 18,
        fontWeight: 700,
        color: "#fca5a5",
      }}
    >
      IG STORY TOP UI (Profile / Music Sticker)
    </div>

    {/* Bottom IG Story reply / send message zone (1660..1920px) */}
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 260,
        backgroundColor: "rgba(239, 68, 68, 0.16)",
        borderTop: "2px dashed rgba(248, 113, 113, 0.8)",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        paddingTop: 10,
        fontFamily: SANS_FONT,
        fontSize: 18,
        fontWeight: 700,
        color: "#fca5a5",
      }}
    >
      IG STORY BOTTOM UI (Send Message / Share)
    </div>
  </AbsoluteFill>
);

export const DieForYouComposition: React.FC<DieForYouProps> = ({
  theme,
  title,
  artist,
  filename,
  enableSfx,
  audioFile,
  showIgStoryGuides,
}) => {
  const activeTheme = THEMES[theme];

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AmbientBackdrop themeMode={theme} audioFile={audioFile} />

      <CameraStage>
        <CodeEditorWindow
          theme={activeTheme}
          themeMode={theme}
          title={title}
          artist={artist}
          filename={filename}
        />
      </CameraStage>

      <FloatingBubbles theme={activeTheme} />

      {/* Subtle top & bottom gradient scrims so IG Story top profile/music & bottom reply UI always stay clean */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 260,
          background:
            theme === "starboy-crimson"
              ? "linear-gradient(180deg, rgba(6, 4, 9, 0.92) 0%, rgba(6, 4, 9, 0.55) 55%, rgba(6, 4, 9, 0) 100%)"
              : "linear-gradient(180deg, rgba(235, 245, 255, 0.9) 0%, rgba(235, 245, 255, 0.45) 55%, rgba(235, 245, 255, 0) 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 360,
          background:
            theme === "starboy-crimson"
              ? "linear-gradient(0deg, rgba(6, 4, 9, 0.96) 0%, rgba(6, 4, 9, 0.78) 58%, rgba(6, 4, 9, 0) 100%)"
              : "linear-gradient(0deg, rgba(217, 236, 254, 0.95) 0%, rgba(217, 236, 254, 0.75) 58%, rgba(217, 236, 254, 0) 100%)",
          pointerEvents: "none",
        }}
      />

      <BottomEqualizerBar
        theme={activeTheme}
        filename={filename}
        audioFile={audioFile}
      />

      {showIgStoryGuides ? <IgStorySafeGuides /> : null}

      <SoundLayer enableSfx={enableSfx} audioFile={audioFile} />
    </AbsoluteFill>
  );
};
