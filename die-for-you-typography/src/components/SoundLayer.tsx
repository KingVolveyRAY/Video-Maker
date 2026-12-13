import React from "react";
import { Audio } from "@remotion/media";
import { interpolate, staticFile, Track, useCurrentFrame, useVideoConfig } from "remotion";
import { CODE_LINES, getLineText } from "../data/script";

type SfxEvent = {
  readonly id: string;
  readonly frame: number;
  readonly src: string;
  readonly volume: number;
};

function buildSfxEvents(): readonly SfxEvent[] {
  const events: SfxEvent[] = [];
  const keyClips = [
    "sfx/key-tap-1.wav",
    "sfx/key-tap-2.wav",
    "sfx/key-tap-3.wav",
  ];
  let tapIdx = 0;

  for (const line of CODE_LINES) {
    const textLen = getLineText(line).length;
    if (textLen > 0 && line.startFrame >= 10) {
      const step = Math.max(
        6,
        Math.floor(
          (line.endFrame - line.startFrame) /
            Math.min(7, Math.max(3, Math.floor(textLen / 4))),
        ),
      );
      for (let f = line.startFrame; f < line.endFrame - 2; f += step) {
        events.push({
          id: `tap-${line.lineNumber}-${f}`,
          frame: f,
          src: keyClips[tapIdx % keyClips.length],
          volume: 0.22,
        });
        tapIdx++;
      }
    }

    if (line.popup) {
      events.push({
        id: `popup-${line.lineNumber}`,
        frame: line.popup.showFromFrame,
        src: "sfx/popup-open.wav",
        volume: 0.3,
      });
    }

    if (line.badge) {
      events.push({
        id: `badge-${line.lineNumber}`,
        frame: line.badge.appearFrame,
        src: "sfx/badge-pop.wav",
        volume: 0.26,
      });
    }
  }

  // Big cinematic zoom-out whoosh right on final chorus peak (25.2s / frame 756)
  events.push({
    id: "whoosh-finale",
    frame: 756,
    src: "sfx/whoosh-out.wav",
    volume: 0.36,
  });

  return events;
}

const SFX_EVENTS = buildSfxEvents();

const MusicTrack: React.FC<{ readonly audioFile: string }> = ({ audioFile }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();

  const volume = interpolate(
    frame,
    [0, Math.round(0.25 * fps), durationInFrames - Math.round(1.1 * fps), durationInFrames],
    [0, 0.94, 0.94, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <Audio
      name="Die For You Audio"
      src={staticFile(audioFile)}
      volume={volume}
    />
  );
};

export const SoundLayer: React.FC<{
  readonly enableSfx: boolean;
  readonly audioFile: string;
}> = ({ enableSfx, audioFile }) => {
  const hasMusic = audioFile.trim().length > 0;
  // Keep typing SFX subtle & crisp underneath full music so vocals stay front-and-center
  const sfxScale = hasMusic ? 0.55 : 1;

  return (
    <>
      {hasMusic ? (
        <Track name="Music">
          <MusicTrack audioFile={audioFile.trim()} />
        </Track>
      ) : null}

      {enableSfx
        ? SFX_EVENTS.map((ev) => (
            <Audio
              key={ev.id}
              name={ev.id}
              src={staticFile(ev.src)}
              from={ev.frame}
              volume={ev.volume * sfxScale}
            />
          ))
        : null}
    </>
  );
};
