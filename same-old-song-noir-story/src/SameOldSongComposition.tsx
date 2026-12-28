import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  CROSSFADE_FRAMES,
  FPS,
  NOIR_SCENES,
  NoirSceneDef,
  TAIL_BUFFER_FRAMES,
} from "./data/storyboard";
import { AudioSample60, EASE, getAudio60, NOIR } from "./utils/motion";
import { FONTS } from "./fonts";
import {
  CarLightSweepLayer,
  DiegeticStoryOverlay,
  NoirBokehLayer,
  NoirRainLayer,
} from "./components/NoirVfx";
import { NoirKaraokeOverlay, NoirTopBar } from "./components/NoirHud";

interface SceneLayerProps {
  scene: NoirSceneDef;
  globalSec: number;
  audio: AudioSample60;
}

const NoirSceneLayer: React.FC<SceneLayerProps> = ({ scene, globalSec, audio }) => {
  // Extended interpolation range so camera glides continuously through crossfades
  const p = interpolate(
    globalSec,
    [scene.startSec - 0.85, scene.endSec + 0.85],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE.gentle,
    }
  );

  const isChorusMood =
    scene.mood === "crimsonRain" ||
    scene.mood === "vinylNoir" ||
    scene.mood === "walkOut";
  const bassKick = isChorusMood ? audio.bass * 0.016 : audio.bass * 0.006;

  const scale =
    interpolate(p, [0, 1], [scene.camStart.scale, scene.camEnd.scale], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) + bassKick;
  const tx =
    interpolate(p, [0, 1], [scene.camStart.x, scene.camEnd.x], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) +
    Math.sin(globalSec * 0.9 + scene.id) * 3.5;
  const ty =
    interpolate(p, [0, 1], [scene.camStart.y, scene.camEnd.y], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) +
    Math.cos(globalSec * 0.75 + scene.id) * 3.0;

  // Special Scene 06: Dynamic Split-Screen Contrast ("THEN" 8 months ago vs "NOW" penthouse)
  if (scene.mood === "splitContrast") {
    const splitPct = interpolate(
      globalSec,
      [scene.startSec, scene.startSec + 1.4, scene.endSec - 0.8],
      [22, 50, 48],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE.smooth,
      }
    );
    const leftScale = interpolate(p, [0, 1], [1.08, 1.16], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const rightScale = interpolate(p, [0, 1], [1.05, 1.14], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    return (
      <AbsoluteFill style={{ backgroundColor: NOIR.bgDeep, overflow: "hidden" }}>
        {/* Left Half: 8 Months Ago Lonely Basement Studio (framed squarely on him!) */}
        <AbsoluteFill
          style={{
            clipPath: `inset(0 ${100 - splitPct}% 0 0)`,
          }}
        >
          <Img
            src={staticFile("scenes/s01.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "60% 42%",
              transform: `scale(${leftScale}) translate(${-260 + p * 22}px, 0px)`,
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(8,14,26,0.45) 0%, rgba(12,24,46,0.22) 55%, rgba(7,8,11,0.75) 100%)",
            }}
          />
        </AbsoluteFill>

        {/* Right Half: Present Luxury Penthouse Skyline (framed squarely on him!) */}
        <AbsoluteFill
          style={{
            clipPath: `inset(0 0 0 ${splitPct}%)`,
          }}
        >
          <Img
            src={staticFile("scenes/s04.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 42%",
              transform: `scale(${rightScale}) translate(${235 - p * 22}px, 0px)`,
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(20,14,8,0.28) 0%, rgba(232,201,143,0.08) 55%, rgba(7,8,11,0.72) 100%)",
            }}
          />
        </AbsoluteFill>

        {/* Sleek Glowing Vertical Split Line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${splitPct}%`,
            width: 3,
            marginLeft: -1.5,
            backgroundColor: NOIR.champagneBright,
            boxShadow: `0 0 24px ${NOIR.champagne}, 0 0 8px #FFFFFF`,
          }}
        />

        {/* Minimal Split Labels cleanly inside IG Story Safe Zone */}
        <div
          style={{
            position: "absolute",
            top: 356,
            left: 84,
            backgroundColor: "rgba(9, 13, 22, 0.78)",
            border: "1px solid rgba(147, 183, 216, 0.4)",
            borderRadius: 8,
            padding: "6px 14px",
            fontFamily: FONTS.mono,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: "0.14em",
            color: NOIR.rainBlue,
          }}
        >
          THEN • 8 MONTHS AGO
        </div>
        <div
          style={{
            position: "absolute",
            top: 356,
            right: 84,
            backgroundColor: "rgba(14, 11, 8, 0.8)",
            border: "1px solid rgba(232, 201, 143, 0.5)",
            borderRadius: 8,
            padding: "6px 14px",
            fontFamily: FONTS.mono,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: "0.14em",
            color: NOIR.champagneBright,
          }}
        >
          NOW • PENTHOUSE
        </div>

        <NoirRainLayer globalSec={globalSec} intensity={0.45} tint={NOIR.rainBlue} />
        <NoirBokehLayer
          globalSec={globalSec}
          audio={audio}
          primaryColor={NOIR.champagne}
          accentColor={NOIR.silverSoft}
          opacity={0.34}
        />
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: NOIR.bgDeep, overflow: "hidden" }}>
      {/* Painted Seinen Anime Noir Keyframe with Continuous 60 FPS Cinema Camera */}
      <Img
        src={staticFile(scene.image)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${scale.toFixed(4)})`,
        }}
      />

      {/* Scene-Specific Atmospheric Grading & Dynamic 60 FPS VFX */}
      {(scene.mood === "coldRain" ||
        scene.mood === "windowTears" ||
        scene.mood === "crimsonRain" ||
        scene.mood === "walkOut") && (
        <NoirRainLayer
          globalSec={globalSec}
          intensity={scene.mood === "crimsonRain" ? 1.15 : 0.78}
          tint={scene.mood === "crimsonRain" ? "#E8A2AE" : NOIR.rainBlue}
        />
      )}

      {scene.mood === "carNeon" && (
        <CarLightSweepLayer globalSec={globalSec} audio={audio} />
      )}

      {(scene.mood === "loungeGold" ||
        scene.mood === "skylineSilver" ||
        scene.mood === "stageGold" ||
        scene.mood === "vinylNoir" ||
        scene.mood === "walkOut") && (
        <NoirBokehLayer
          globalSec={globalSec}
          audio={audio}
          primaryColor={
            scene.mood === "skylineSilver" ? NOIR.silverSoft : NOIR.champagne
          }
          accentColor={
            scene.mood === "vinylNoir" || scene.mood === "walkOut"
              ? NOIR.crimsonSoft
              : NOIR.champagneBright
          }
          opacity={scene.mood === "stageGold" ? 0.5 : 0.36}
        />
      )}

      {/* Dramatic Chiaroscuro Half-Shadow + Moving Cold Moonlight Sweep for Scene 08 Cold Eyes */}
      {scene.mood === "coldEyes" && (
        <>
          <NoirRainLayer globalSec={globalSec} intensity={0.62} tint={NOIR.silverSoft} />
          <AbsoluteFill
            style={{
              background: `linear-gradient(108deg, rgba(5,6,10,0.72) 0%, rgba(5,6,10,0.12) 48%, rgba(215,38,61,${(
                0.08 +
                audio.bass * 0.14
              ).toFixed(3)}) 100%)`,
            }}
          />
        </>
      )}

      {/* Subtle Bass-Reactive Crimson Chiaroscuro Rim Pulse on Chorus Drop */}
      {scene.mood === "crimsonRain" && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 44%, rgba(215, 38, 61, 0) 38%, rgba(215, 38, 61, ${(
              0.14 +
              audio.bass * 0.22
            ).toFixed(3)}) 100%)`,
          }}
        />
      )}

      {/* Subtle Spinning Vinyl Specular Shimmer on Scene 11 */}
      {scene.mood === "vinylNoir" && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse at ${(50 + Math.sin(globalSec * 2.2) * 16).toFixed(1)}% 72%, rgba(232, 201, 143, ${(
              0.1 +
              audio.bass * 0.14
            ).toFixed(3)}) 0%, rgba(215, 38, 61, 0.06) 28%, rgba(7, 8, 11, 0) 58%)`,
          }}
        />
      )}

      {/* Subtle Gold Spotlight Atmosphere on Stage Scene */}
      {scene.mood === "stageGold" && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 28%, rgba(247, 228, 186, ${(
              0.12 +
              audio.rms * 0.14
            ).toFixed(3)}) 0%, rgba(7, 8, 11, 0) 62%)`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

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
        {/* Overlapping 60 FPS Cinema Scene Stack (Silky 42-frame Cubic Dissolves) */}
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

          return (
            <AbsoluteFill
              key={scene.key}
              style={{ opacity: Math.min(fadeIn, fadeOut) }}
            >
              <NoirSceneLayer
                scene={scene}
                globalSec={globalSec}
                audio={audio}
              />
            </AbsoluteFill>
          );
        })}

        {/* Cinema Edge Vignette & Safe-Zone Contrast Scrims */}
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(6,7,10,0.72) 0%, rgba(6,7,10,0.16) 19%, rgba(6,7,10,0) 36%, rgba(6,7,10,0) 68%, rgba(6,7,10,0.68) 84%, rgba(6,7,10,0.92) 100%)",
            pointerEvents: "none",
          }}
        />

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
