import React from "react";
import { Audio } from "@remotion/media";
import { useWindowedAudioData, visualizeAudio } from "@remotion/media-utils";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  AnamorphicScopeShot,
  DualCinemaStack,
  TripleAnamorphicTriptych,
} from "./components/AnamorphicPanels";
import { CinemaAtmosphere } from "./components/CinemaAtmosphere";
import { PortraitShotLayer } from "./components/CinematicFootage";
import { OpeningTitle } from "./components/OpeningTitle";
import { TIMELINE_SHOTS, TOTAL_FRAMES } from "./timeline";

const AUDIO_SRC = "heavenly-jumpstyle.mp3";

const AudioTrack: React.FC = () => {
  const frame = useCurrentFrame();

  const volume = interpolate(
    frame,
    [0, 16, TOTAL_FRAMES - 95, TOTAL_FRAMES - 4],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return <Audio src={staticFile(AUDIO_SRC)} volume={volume} />;
};

export const ArakArakanComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Real-time 60 FPS FFT audio analysis driving subtle sub-bass lens & halation energy
  const { audioData, dataOffsetInSeconds } = useWindowedAudioData({
    src: staticFile(AUDIO_SRC),
    frame,
    fps,
    windowInSeconds: 36,
  });

  let bassEnergy = 0;
  if (audioData) {
    const frequencies = visualizeAudio({
      fps,
      frame,
      audioData,
      numberOfSamples: 128,
      optimizeFor: "speed",
      dataOffsetInSeconds,
    });
    // Low sub-bass bins (0..10) capture the Heavenly Jumpstyle kick drum
    let sum = 0;
    for (let i = 0; i < 10; i++) {
      sum += frequencies[i] ?? 0;
    }
    const avg = sum / 10;
    bassEnergy = Math.min(1, Math.max(0, (avg - 0.08) * 1.9));
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#040102", overflow: "hidden" }}>
      {/* Master Phonk Audio Track (Heavenly Jumpstyle) */}
      <AudioTrack />

      {/* Master Beat-Locked Cinematic Video Timeline (24 Hand-Curated Shots) */}
      {TIMELINE_SHOTS.map((shot) => {
        // Only premount nearby shots (~0.7s ahead) so Chrome keeps memory crisp and seeks instantly
        const premount = Math.round(fps * 0.7);
        return (
          <Sequence
            key={shot.id}
            name={shot.id}
            from={shot.from}
            durationInFrames={shot.durationInFrames}
            premountFor={premount}
          >
            {shot.kind === "portrait" && (
              <PortraitShotLayer
                src={shot.src}
                globalFrom={shot.from}
                durationInFrames={shot.durationInFrames}
                trimBeforeSeconds={shot.trimBeforeSeconds}
                playbackRate={shot.playbackRate}
                grade={shot.grade}
                motion={shot.motion}
                impactCut={shot.impactCut}
                flashColor={shot.flashColor}
                bassEnergy={bassEnergy}
              />
            )}

            {shot.kind === "scope" && (
              <AnamorphicScopeShot
                src={shot.src}
                globalFrom={shot.from}
                durationInFrames={shot.durationInFrames}
                trimBeforeSeconds={shot.trimBeforeSeconds}
                playbackRate={shot.playbackRate}
                grade={shot.grade}
                impactCut={shot.impactCut}
                flashColor={shot.flashColor}
                bassEnergy={bassEnergy}
              />
            )}

            {shot.kind === "dual" && (
              <DualCinemaStack
                globalFrom={shot.from}
                durationInFrames={shot.durationInFrames}
                top={shot.top}
                bottom={shot.bottom}
                grade={shot.grade}
                flashColor={shot.flashColor}
                bassEnergy={bassEnergy}
              />
            )}

            {shot.kind === "triptych" && (
              <TripleAnamorphicTriptych
                globalFrom={shot.from}
                durationInFrames={shot.durationInFrames}
                panels={shot.panels}
                grade={shot.grade}
                flashColor={shot.flashColor}
                bassEnergy={bassEnergy}
              />
            )}
          </Sequence>
        );
      })}

      {/* Prologue Cinema Title: "Please Welcome" / "Arak-Arakan Wisudawan" (Zero lyrics!) */}
      <OpeningTitle />

      {/* Global 35mm Film Optics, Halation, Silence-Gap Flashes, Grain & Dynamic Letterbox */}
      <CinemaAtmosphere bassEnergy={bassEnergy} />
    </AbsoluteFill>
  );
};
