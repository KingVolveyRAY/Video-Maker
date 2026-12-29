import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from "remotion";
import {
  CROSSFADE_FRAMES,
  DAHLIA_SCENES,
  FPS,
  TAIL_BUFFER_FRAMES,
  TOTAL_DURATION_SEC,
} from "./data/storyboard";
import { AudioSample60, DAHLIA, EASE, getAudio60 } from "./utils/motion";
import {
  BotanicalAtmosphere,
  DahliaKaraokeOverlay,
  DahliaTopBar,
} from "./components/DahliaHud";
import {
  Scene01GlassConservatory,
  Scene02SunlitFlowerGarden,
  Scene03RainyGlassMergoDekne,
  Scene04CompassSplitDilemma,
  Scene05RestlessPendopo,
  Scene06DayToNightCelestial,
  Scene07LanternPrayerBridge,
} from "./components/DahliaScenesAct1";
import {
  Scene08GoldenGuitarRidge,
  Scene09KoploPendopoGroove,
  Scene10GebyokHeartDoor,
  Scene11SteppingStoneCourage,
  Scene12DahliaGardenReunion,
  Scene13IntertwinedHands,
  Scene14EternalBlossomFinale,
} from "./components/DahliaScenesAct2";

const SCENE_COMPONENTS: ReadonlyArray<
  React.FC<{ globalSec: number; audio: AudioSample60 }>
> = [
  Scene01GlassConservatory,
  Scene02SunlitFlowerGarden,
  Scene03RainyGlassMergoDekne,
  Scene04CompassSplitDilemma,
  Scene05RestlessPendopo,
  Scene06DayToNightCelestial,
  Scene07LanternPrayerBridge,
  Scene08GoldenGuitarRidge,
  Scene09KoploPendopoGroove,
  Scene10GebyokHeartDoor,
  Scene11SteppingStoneCourage,
  Scene12DahliaGardenReunion,
  Scene13IntertwinedHands,
  Scene14EternalBlossomFinale,
];

export const DahliaComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const globalSec = frame / FPS;
  const audio = getAudio60(frame);

  const currentScene =
    DAHLIA_SCENES.find((s) => globalSec >= s.startSec && globalSec < s.endSec) ??
    DAHLIA_SCENES[DAHLIA_SCENES.length - 1];

  const masterFadeIn = interpolate(globalSec, [0, 0.45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const masterFadeOut = interpolate(
    globalSec,
    [TOTAL_DURATION_SEC - 1.5, TOTAL_DURATION_SEC],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE.gentle,
    }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: DAHLIA.forestDeep }}>
      <Audio src={staticFile("dahlia-audio.mp3")} />

      <AbsoluteFill style={{ opacity: Math.min(masterFadeIn, masterFadeOut) }}>
        {/* Overlapping 60 FPS Handcrafted Scene Stack with Silky 39-Frame Cubic Dissolves */}
        {DAHLIA_SCENES.map((scene, idx) => {
          const startFrame = Math.round(scene.startSec * FPS);
          const endFrame = Math.round(scene.endSec * FPS);
          const halfFade = Math.floor(CROSSFADE_FRAMES / 2);

          const activeFrom = idx === 0 ? 0 : startFrame - halfFade;
          const activeUntil =
            idx === DAHLIA_SCENES.length - 1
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
            idx === DAHLIA_SCENES.length - 1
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

        {/* Persistent Global Botanical Petals & Fireflies Across All Acts */}
        <BotanicalAtmosphere globalSec={globalSec} audio={audio} />

        {/* Javanese Botanical Header & Bilingual Karaoke (IG Story Safe Zone) */}
        <DahliaTopBar
          globalSec={globalSec}
          audio={audio}
          sceneLabel={currentScene.label}
        />
        <DahliaKaraokeOverlay globalSec={globalSec} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
