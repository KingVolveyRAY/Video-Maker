import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from "remotion";
import {
  CROSSFADE_FRAMES,
  FPS,
  STUCK_SCENES,
  TAIL_BUFFER_FRAMES,
} from "./data/storyboard";
import { AudioSample60, EASE, getAudio60, STUCK } from "./utils/motion";
import { StuckKaraokeOverlay, StuckTopBar } from "./components/StuckHud";
import {
  Scene01SleepCallSplit,
  Scene02StayOnLine,
  Scene03WorstFear,
  Scene04MovedOnSplit,
  Scene05StuckOrbit,
  Scene06CoastalDrive,
  Scene07MoonlitPier,
} from "./components/StuckScenesAct1";
import {
  Scene08LoveRunsDry,
  Scene09RainShield,
  Scene10AuroraCrescendo,
  Scene11PianoDropClose,
  Scene12FinalExplosion,
  Scene13CoastalSunrise,
  Scene14PolaroidOutro,
} from "./components/StuckScenesAct2";

const SCENE_COMPONENTS: ReadonlyArray<
  React.FC<{ globalSec: number; audio: AudioSample60 }>
> = [
  Scene01SleepCallSplit,
  Scene02StayOnLine,
  Scene03WorstFear,
  Scene04MovedOnSplit,
  Scene05StuckOrbit,
  Scene06CoastalDrive,
  Scene07MoonlitPier,
  Scene08LoveRunsDry,
  Scene09RainShield,
  Scene10AuroraCrescendo,
  Scene11PianoDropClose,
  Scene12FinalExplosion,
  Scene13CoastalSunrise,
  Scene14PolaroidOutro,
];

export const StuckComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const globalSec = frame / FPS;
  const audio = getAudio60(frame);

  const currentScene =
    STUCK_SCENES.find((s) => globalSec >= s.startSec && globalSec < s.endSec) ??
    STUCK_SCENES[STUCK_SCENES.length - 1];

  const masterFadeIn = interpolate(globalSec, [0, 0.45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const masterFadeOut = interpolate(globalSec, [108.6, 110.0], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: STUCK.nightDeep }}>
      <Audio src={staticFile("lany-stuck-climax.mp3")} />

      <AbsoluteFill style={{ opacity: Math.min(masterFadeIn, masterFadeOut) }}>
        {/* Overlapping 60 FPS Handcrafted Scene Stack with Silky 39-Frame Cubic Dissolves */}
        {STUCK_SCENES.map((scene, idx) => {
          const startFrame = Math.round(scene.startSec * FPS);
          const endFrame = Math.round(scene.endSec * FPS);
          const halfFade = Math.floor(CROSSFADE_FRAMES / 2);

          const activeFrom = idx === 0 ? 0 : startFrame - halfFade;
          const activeUntil =
            idx === STUCK_SCENES.length - 1
              ? endFrame + 2
              : endFrame + halfFade + TAIL_BUFFER_FRAMES;

          if (frame < activeFrom || frame > activeUntil) {
            return null;
          }

          const fadeIn =
            idx === 0
              ? 1
              : interpolate(
                  frame,
                  [startFrame - halfFade, startFrame + halfFade],
                  [0, 1],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: EASE.dissolve,
                  }
                );

          const fadeOut =
            idx === STUCK_SCENES.length - 1
              ? 1
              : interpolate(
                  frame,
                  [endFrame - halfFade, endFrame + halfFade],
                  [1, 0],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: EASE.dissolve,
                  }
                );

          const SceneComponent = SCENE_COMPONENTS[idx];

          return (
            <AbsoluteFill
              key={scene.key}
              style={{ opacity: Math.min(fadeIn, fadeOut) }}
            >
              <SceneComponent globalSec={globalSec} audio={audio} />
            </AbsoluteFill>
          );
        })}

        {/* Persistent Malibu Dream-Pop Header & Bilingual Karaoke (IG Story Safe Zone) */}
        <StuckTopBar
          globalSec={globalSec}
          audio={audio}
          sceneLabel={currentScene.label}
        />
        <StuckKaraokeOverlay globalSec={globalSec} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
