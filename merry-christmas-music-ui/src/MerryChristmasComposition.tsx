import React from "react";
import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import {
  AbsoluteFill,
  interpolate,
  staticFile,
  Track,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { z } from "zod";
import { SANS_FONT } from "./fonts";
import { Scene1TitleCard } from "./scenes/Scene1TitleCard";
import { Scene2DarkCode } from "./scenes/Scene2DarkCode";
import { Scene3IMessage } from "./scenes/Scene3IMessage";
import { Scene4LightDocs } from "./scenes/Scene4LightDocs";
import { Scene5VinylPlayer } from "./scenes/Scene5VinylPlayer";
import { Scene6ControlCenter } from "./scenes/Scene6ControlCenter";
import { Scene7LightCalendar } from "./scenes/Scene7LightCalendar";
import { Scene8DarkNotes } from "./scenes/Scene8DarkNotes";
import { Scene9LockScreen } from "./scenes/Scene9LockScreen";
import { aeWhip, aeZoomBlur } from "./transitions/aeTransitions";

export const MerryChristmasSchema = z.object({
  audioFile: z.string(),
  enableSfx: z.boolean(),
  showIgStoryGuides: z.boolean(),
});

export type MerryChristmasProps = z.infer<typeof MerryChristmasSchema>;

const MusicTrack: React.FC<{ readonly audioFile: string }> = ({ audioFile }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();

  const volume = interpolate(
    frame,
    [0, Math.round(0.35 * fps), durationInFrames - Math.round(1.4 * fps), durationInFrames],
    [0, 0.94, 0.94, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <Audio
      name="Merry Christmas Chorus"
      src={staticFile(audioFile)}
      volume={volume}
    />
  );
};

// Transition SFX timestamps at 60fps (subtle AE whoosh & pop cues on key scene switches)
const TRANSITION_SFX = [
  { id: "whoosh-1", frame: 174, src: "sfx/whoosh-out.wav", volume: 0.16 },
  { id: "pop-msg", frame: 356, src: "sfx/popup-open.wav", volume: 0.22 },
  { id: "whoosh-light-1", frame: 438, src: "sfx/whoosh-out.wav", volume: 0.18 },
  { id: "whoosh-vinyl", frame: 696, src: "sfx/whoosh-out.wav", volume: 0.18 },
  { id: "whoosh-light-2", frame: 1086, src: "sfx/whoosh-out.wav", volume: 0.18 },
  { id: "click-cal", frame: 1118, src: "sfx/popup-open.wav", volume: 0.24 },
  { id: "whoosh-notes", frame: 1230, src: "sfx/whoosh-out.wav", volume: 0.16 },
] as const;

const IgStorySafeGuides: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none", zIndex: 99 }}>
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 250,
        backgroundColor: "rgba(239, 68, 68, 0.16)",
        borderBottom: "2px dashed rgba(248, 113, 113, 0.85)",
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
      IG STORY TOP UI (Profile / Music)
    </div>
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 260,
        backgroundColor: "rgba(239, 68, 68, 0.16)",
        borderTop: "2px dashed rgba(248, 113, 113, 0.85)",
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

export const MerryChristmasComposition: React.FC<MerryChristmasProps> = ({
  audioFile,
  enableSfx,
  showIgStoryGuides,
}) => {
  const cleanAudio = audioFile.trim();

  return (
    <AbsoluteFill style={{ backgroundColor: "#060608", overflow: "hidden" }}>
      {/* Total exact duration = 1830 - (7*18 + 24) = 1680 frames = 28.00s at 60 FPS */}
      <TransitionSeries>
        {/* 0.0s - 3.0s (DARK): Editorial Album Title Card */}
        <TransitionSeries.Sequence name="1. Title Card (Dark)" durationInFrames={198}>
          <Scene1TitleCard />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={aeZoomBlur({ mode: "punch-in" })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        {/* 3.0s - 5.2s (DARK): 3D Code Editor — "But you should know" */}
        <TransitionSeries.Sequence name="2. Dark Code (Dark)" durationInFrames={150}>
          <Scene2DarkCode />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={aeWhip({ direction: "up" })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        {/* 5.2s - 7.4s (DARK): iOS Messages — "that I died slow" */}
        <TransitionSeries.Sequence name="3. iMessage (Dark)" durationInFrames={150}>
          <Scene3IMessage />
        </TransitionSeries.Sequence>

        {/* DARK -> BRIGHT LIGHT Flash Whip Transition */}
        <TransitionSeries.Transition
          presentation={aeWhip({ direction: "up", flashColor: "#ffffff" })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        {/* 7.4s - 11.7s (LIGHT!): Google Docs + Crimson Petals — "Running through the halls of your haunted home" */}
        <TransitionSeries.Sequence name="4. Light Docs (Light)" durationInFrames={276}>
          <Scene4LightDocs />
        </TransitionSeries.Sequence>

        {/* BRIGHT LIGHT -> DARK Zoom-Blur Snap */}
        <TransitionSeries.Transition
          presentation={aeZoomBlur({ mode: "punch-in", flashColor: "#ffffff" })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        {/* 11.7s - 16.0s (DARK): Spinning Vinyl Player + Synced Lyrics — "And the toughest part is that we both know" */}
        <TransitionSeries.Sequence name="5. Vinyl Player (Dark)" durationInFrames={276}>
          <Scene5VinylPlayer audioFile={cleanAudio} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={aeWhip({ direction: "left" })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        {/* 16.0s - 18.2s (DARK): iOS Control Center / Do Not Disturb — "What happened to you" */}
        <TransitionSeries.Sequence name="6. Control Center (Dark)" durationInFrames={150}>
          <Scene6ControlCenter />
        </TransitionSeries.Sequence>

        {/* DARK -> BRIGHT LIGHT Flash Zoom */}
        <TransitionSeries.Transition
          presentation={aeZoomBlur({ mode: "pull-out", flashColor: "#ffffff" })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        {/* 18.2s - 20.6s (LIGHT!): December 25 Calendar Modal — "Why you're out on your own" */}
        <TransitionSeries.Sequence name="7. Light Calendar Dec 25 (Light)" durationInFrames={162}>
          <Scene7LightCalendar />
        </TransitionSeries.Sequence>

        {/* BRIGHT LIGHT -> DARK Whip Down */}
        <TransitionSeries.Transition
          presentation={aeWhip({ direction: "down", flashColor: "#e2e8f0" })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        {/* 20.6s - 23.6s (DARK): Dark Apple Notes — "Merry Christmas, please don't call" */}
        <TransitionSeries.Sequence name="8. Dark Notes (Dark)" durationInFrames={204}>
          <Scene8DarkNotes />
        </TransitionSeries.Sequence>

        {/* Velvet Dissolve right onto 23.5s crescendo peak! */}
        <TransitionSeries.Transition
          presentation={aeZoomBlur({ mode: "dissolve" })}
          timing={linearTiming({ durationInFrames: 24 })}
        />

        {/* 23.6s - 28.0s (DARK FINALE): iOS Lock Screen Friday, December 25 · 12:00 */}
        <TransitionSeries.Sequence name="9. Lock Screen Finale (Dark)" durationInFrames={264}>
          <Scene9LockScreen audioFile={cleanAudio} />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {showIgStoryGuides ? <IgStorySafeGuides /> : null}

      {cleanAudio.length > 0 ? (
        <Track name="Music">
          <MusicTrack audioFile={cleanAudio} />
        </Track>
      ) : null}

      {enableSfx
        ? TRANSITION_SFX.map((ev) => (
            <Audio
              key={ev.id}
              name={ev.id}
              src={staticFile(ev.src)}
              from={ev.frame}
              volume={ev.volume}
            />
          ))
        : null}
    </AbsoluteFill>
  );
};
