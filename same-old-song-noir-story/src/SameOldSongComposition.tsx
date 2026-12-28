import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from "remotion";
import {
  CROSSFADE_FRAMES,
  FPS,
  NOIR_SCENES,
  TAIL_BUFFER_FRAMES,
} from "./data/storyboard";
import { AudioSample60, EASE, getAudio60, NOIR } from "./utils/motion";
import { DiegeticStoryOverlay } from "./components/NoirVfx";
import { NoirKaraokeOverlay, NoirTopBar } from "./components/NoirHud";
import {
  Scene01BasementStudio,
  Scene02VelvetLoungeCall,
  Scene03RainWindowLonging,
  Scene04PenthouseSkyline,
  Scene05GoldenStageSpotlight,
  Scene06ThenVsNowSplit,
} from "./components/NoirScenesAct1";
import {
  Scene07MidnightBackseat,
  Scene08ColdGazeCloseUp,
  Scene09BalconyRainChorus,
  Scene10TearfulMacroCloseUp,
  Scene11SpinningVinylNoir,
  Scene12MidnightWalkout,
} from "./components/NoirScenesAct2";

const SCENE_COMPONENTS: ReadonlyArray<
  React.FC<{ globalSec: number; audio: AudioSample60 }>
> = [
  Scene01BasementStudio,
  Scene02VelvetLoungeCall,
  Scene03RainWindowLonging,
  Scene04PenthouseSkyline,
  Scene05GoldenStageSpotlight,
  Scene06ThenVsNowSplit,
  Scene07MidnightBackseat,
  Scene08ColdGazeCloseUp,
  Scene09BalconyRainChorus,
  Scene10TearfulMacroCloseUp,
  Scene11SpinningVinylNoir,
  Scene12MidnightWalkout,
];

export const SameOldSongComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const globalSec = frame / FPS;
  const audio = getAudio60(frame);

  const currentScene =
    NOIR_SCENES.find((s) => globalSec >= s.startSec && globalSec < s.endSec) ??
    NOIR_SCENES[NOIR_SCENES.length - 1];

  const masterFadeIn = interpolate(globalSec, [0, 0.5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const masterFadeOut = interpolate(globalSec, [106.5, 108.0], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: NOIR.bgDeep }}>
      <Audio src={staticFile("same-old-song-cut.mp3")} />

      <AbsoluteFill style={{ opacity: Math.min(masterFadeIn, masterFadeOut) }}>
        {/* Overlapping 100% Pure Handcrafted SVG Scene Stack (42-Frame 60 FPS Dissolves) */}
        {NOIR_SCENES.map((scene, idx) => {
          const startFrame = Math.round(scene.startSec * FPS);
          const endFrame = Math.round(scene.endSec * FPS);
          const halfFade = Math.floor(CROSSFADE_FRAMES / 2);

          const activeFrom = idx === 0 ? 0 : startFrame - halfFade;
          const activeUntil =
            idx === NOIR_SCENES.length - 1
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
            idx === NOIR_SCENES.length - 1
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

        {/* Subtle Diegetic Story Moments (100% natural cinema narrative) */}
        <DiegeticStoryOverlay globalSec={globalSec} audio={audio} />

        {/* Minimalist Luxury XO Noir Header & Bilingual Word-by-Word Karaoke */}
        <NoirTopBar
          globalSec={globalSec}
          audio={audio}
          chapterCode={currentScene.chapterCode}
          chapterTitle={currentScene.chapterTitle}
        />
        <NoirKaraokeOverlay globalSec={globalSec} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
