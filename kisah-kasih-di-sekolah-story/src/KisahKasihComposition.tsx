import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from "remotion";
import {
  CROSSFADE_FRAMES,
  FPS,
  SCENES,
  TAIL_BUFFER_FRAMES,
} from "./data/storyboard";
import { AudioSample60, EASE, getAudio60, SCHOOL } from "./utils/motion";
import { SchoolKaraokeOverlay, SchoolTopBar } from "./components/SchoolHud";
import {
  Scene01CorridorHook,
  Scene02RedAntsIntro,
  Scene03SuspiciousAnts,
  Scene04AntInterrogation,
  Scene05WaitingAnswer,
  Scene06SecretNote,
} from "./components/SchoolScenesAct1";
import {
  Scene07RequestHighlight,
  Scene08SchoolyardWalk,
  Scene09ClassroomNotes,
  Scene10GoldenGate,
  Scene11YearbookScrapbook,
  Scene12ChimeOutro,
} from "./components/SchoolScenesAct2";

const SCENE_COMPONENTS: ReadonlyArray<
  React.FC<{ globalSec: number; audio: AudioSample60 }>
> = [
  Scene01CorridorHook,
  Scene02RedAntsIntro,
  Scene03SuspiciousAnts,
  Scene04AntInterrogation,
  Scene05WaitingAnswer,
  Scene06SecretNote,
  Scene07RequestHighlight,
  Scene08SchoolyardWalk,
  Scene09ClassroomNotes,
  Scene10GoldenGate,
  Scene11YearbookScrapbook,
  Scene12ChimeOutro,
];

export const KisahKasihComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const globalSec = frame / FPS;
  const audio = getAudio60(frame);

  const currentScene =
    SCENES.find((s) => globalSec >= s.startSec && globalSec < s.endSec) ??
    SCENES[SCENES.length - 1];

  return (
    <AbsoluteFill style={{ backgroundColor: SCHOOL.boardDeep }}>
      <Audio src={staticFile("kisah-kasih-climax.mp3")} />

      {/* Overlapping active scene stack with silky 39-frame cubic dissolve */}
      {SCENES.map((scene, idx) => {
        const startFrame = Math.round(scene.startSec * FPS);
        const endFrame = Math.round(scene.endSec * FPS);
        const halfFade = Math.floor(CROSSFADE_FRAMES / 2);

        const activeFrom = idx === 0 ? 0 : startFrame - halfFade;
        const activeUntil =
          idx === SCENES.length - 1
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
          idx === SCENES.length - 1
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

        const opacity = Math.min(fadeIn, fadeOut);
        const SceneComponent = SCENE_COMPONENTS[idx];

        return (
          <AbsoluteFill key={scene.key} style={{ opacity }}>
            <SceneComponent globalSec={globalSec} audio={audio} />
          </AbsoluteFill>
        );
      })}

      {/* Persistent Vintage School Header & Chalkboard Word-by-Word Karaoke (IG Story Safe Zone) */}
      <SchoolTopBar
        globalSec={globalSec}
        audio={audio}
        chapterLabel={currentScene.chapterLabel}
      />
      <SchoolKaraokeOverlay globalSec={globalSec} />
    </AbsoluteFill>
  );
};
