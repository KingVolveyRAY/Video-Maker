import React from "react";
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import {
  BEATS,
  TAIL_BUFFER_FRAMES,
  TOTAL_FRAMES,
  TRANSITION_FRAMES,
} from "./data/storyboard";
import { Beat01GreenFlag, Beat02CrackingFacade, Beat03FriendsPoll, Beat04GlitchAlert, Beat05IncomingCall, Beat06ActiveCall, BeatProps } from "./components/BeatsAct1";
import { Beat07FaceIdVault, Beat08SecretPolaroids, Beat09RainWindow, Beat10UnsentDraft, Beat11HeartbeatECG, Beat12FlameIgnition } from "./components/BeatsAct2";
import { Beat13RadarPing, Beat14NotifCascade, Beat15EclipseOrbit, Beat16DropRiser, Beat17SynthDrop1, Beat18SynthDrop2Outro } from "./components/BeatsAct3";
import { EmberSparkField } from "./components/FlameVisuals";
import { EditorialLyricsOverlay, EditorialTopMasthead } from "./components/EditorialHud";
import { EASE, FLAME, getAudioAt } from "./utils/motion";

const BEAT_COMPONENTS: React.FC<BeatProps>[] = [
  Beat01GreenFlag,
  Beat02CrackingFacade,
  Beat03FriendsPoll,
  Beat04GlitchAlert,
  Beat05IncomingCall,
  Beat06ActiveCall,
  Beat07FaceIdVault,
  Beat08SecretPolaroids,
  Beat09RainWindow,
  Beat10UnsentDraft,
  Beat11HeartbeatECG,
  Beat12FlameIgnition,
  Beat13RadarPing,
  Beat14NotifCascade,
  Beat15EclipseOrbit,
  Beat16DropRiser,
  Beat17SynthDrop1,
  Beat18SynthDrop2Outro,
];

const GlobalFlameAtmosphere: React.FC<{ globalSec: number }> = ({ globalSec }) => {
  const { bass } = getAudioAt(globalSec);

  // Sharp kinetic crimson-amber impact flash at Chorus 2 drop (15.8s) and Final Synth Drop (82.0s)
  const chorusImpact = interpolate(globalSec, [15.5, 15.85, 16.45], [0, 0.55, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const synthDropImpact = interpolate(globalSec, [81.75, 82.05, 82.85], [0, 0.72, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });

  return (
    <>
      {/* Continuous global rising ember sparks so transitions never break atmosphere */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <EmberSparkField globalSec={globalSec} count={26} opacity={0.62 + bass * 0.25} />
      </svg>

      {chorusImpact > 0.005 && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 48%, ${FLAME.goldHot} 0%, ${FLAME.crimson} 60%, rgba(7,6,7,0) 100%)`,
            opacity: chorusImpact,
            pointerEvents: "none",
          }}
        />
      )}

      {synthDropImpact > 0.005 && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 46%, ${FLAME.goldHot} 0%, ${FLAME.ember} 52%, rgba(7,6,7,0) 100%)`,
            opacity: synthDropImpact,
            pointerEvents: "none",
          }}
        />
      )}
    </>
  );
};

export const MothToAFlameComposition: React.FC = () => {
  const globalFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalSec = globalFrame / fps;

  // Brief crisp opening & closing veil
  const openVeil = interpolate(globalSec, [0, 0.28], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.snappy,
  });
  const closeVeil = interpolate(globalSec, [113.7, 114.95], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const veilOpacity = Math.max(openVeil, closeVeil);

  return (
    <AbsoluteFill style={{ backgroundColor: FLAME.obsidian, overflow: "hidden" }}>
      <Audio src={staticFile("moth-to-a-flame-cut.mp3")} />

      {/* 18 Rapid-Cut Beat-Synced Scenes with overlapping cross-morph & zero frame jumps */}
      {BEATS.map((beat, idx) => {
        const isFirst = idx === 0;
        const isLast = idx === BEATS.length - 1;
        const baseStart = Math.round(beat.startSec * fps);
        const baseEnd = Math.round(beat.endSec * fps);

        const renderStart = isFirst ? 0 : Math.max(0, baseStart - Math.floor(TRANSITION_FRAMES / 2));
        const renderEnd = isLast
          ? TOTAL_FRAMES
          : Math.min(TOTAL_FRAMES, baseEnd + Math.ceil(TRANSITION_FRAMES / 2) + TAIL_BUFFER_FRAMES);

        if (globalFrame < renderStart || globalFrame > renderEnd) {
          return null;
        }

        const localFrame = globalFrame - renderStart;
        const opacity = isFirst
          ? 1
          : interpolate(localFrame, [0, TRANSITION_FRAMES], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE.snappy,
            });

        // Subtle kinetic zoom-snap entrance on every cut (zero abrupt pop, high editorial energy!)
        const morphScale = isFirst
          ? 1
          : interpolate(localFrame, [0, TRANSITION_FRAMES], [1.032, 1.0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE.snappy,
            });

        const BeatComp = BEAT_COMPONENTS[idx];

        return (
          <AbsoluteFill
            key={beat.id}
            style={{
              opacity,
              transform: morphScale !== 1 ? `scale(${morphScale.toFixed(5)})` : undefined,
              transformOrigin: "50% 48%",
            }}
          >
            <BeatComp globalSec={globalSec} />
          </AbsoluteFill>
        );
      })}

      {/* Continuous global rising embers + chorus/drop flashes */}
      <GlobalFlameAtmosphere globalSec={globalSec} />

      {/* Crisp obsidian edge vignette + smooth lower cinematic feather behind lyrics */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(7,6,7,0.45) 0%, rgba(7,6,7,0) 16%, rgba(7,6,7,0) 64%, rgba(7,6,7,0.68) 74%, rgba(7,6,7,0.96) 84%)",
          pointerEvents: "none",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 58%, rgba(4, 3, 4, 0.52) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Editorial Top Masthead & Dual-Tier Kinetic Karaoke inside IG Story Safe Zone */}
      <EditorialTopMasthead />
      <EditorialLyricsOverlay />

      {veilOpacity > 0.004 && (
        <AbsoluteFill
          style={{
            backgroundColor: FLAME.obsidian,
            opacity: veilOpacity,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
