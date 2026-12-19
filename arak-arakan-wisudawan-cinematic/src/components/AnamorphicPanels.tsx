import React from "react";
import { Video } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { GradePreset, getBeatImpulse } from "../timeline";
import { getGradeFilter } from "./CinematicFootage";

/**
 * 1. ANAMORPHIC WIDESCREEN SCOPE SHOT
 * Frames rotated 16:9 widescreen footage inside an ultra-sleek centered cinema window
 * with ambient blurred crimson backlight reflection above & below.
 */
type AnamorphicScopeShotProps = {
  readonly src: string;
  readonly globalFrom: number;
  readonly durationInFrames: number;
  readonly trimBeforeSeconds: number;
  readonly playbackRate: number;
  readonly grade: GradePreset;
  readonly impactCut: boolean;
  readonly flashColor?: "crimson" | "white-gold" | "none";
  readonly bassEnergy: number;
};

export const AnamorphicScopeShot: React.FC<AnamorphicScopeShotProps> = ({
  src,
  globalFrom,
  durationInFrames,
  trimBeforeSeconds,
  playbackRate,
  grade,
  impactCut,
  flashColor = "crimson",
  bassEnergy,
}) => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = globalFrom + localFrame;
  const progress = Math.min(1, localFrame / Math.max(1, durationInFrames - 1));
  const beatImpulse = getBeatImpulse(globalFrame, 11);

  const revealScale = impactCut
    ? interpolate(localFrame, [0, 10], [1.14, 1.0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.exp),
      })
    : 1.0;

  const apertureHeight = interpolate(localFrame, [0, 12], [0.82, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const innerZoom =
    interpolate(progress, [0, 1], [1.04, 1.13]) +
    beatImpulse * 0.045 +
    bassEnergy * 0.025;

  const filterStr = getGradeFilter(grade, beatImpulse * 0.1, 0, 0);

  const flashOpacity =
    flashColor !== "none"
      ? interpolate(localFrame, [0, 2, 10], [0.48, 0.3, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#040102",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Ambient blurred crimson atmosphere bleed behind scope frame */}
      <AbsoluteFill
        style={{
          scale: "1.35",
          filter: "blur(55px) saturate(1.6) brightness(0.45)",
          opacity: 0.55 + bassEnergy * 0.25,
        }}
      >
        <Video
          src={staticFile(src)}
          trimBefore={Math.round(trimBeforeSeconds * fps)}
          playbackRate={playbackRate}
          muted
          objectFit="cover"
          style={{ width: "100%", height: "100%" }}
        />
      </AbsoluteFill>

      {/* Dark radial mask to keep the matte background rich obsidian */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 90% 42% at 50% 50%, rgba(20,2,6,0.15) 0%, rgba(4,1,2,0.92) 85%)",
        }}
      />

      {/* Centered 16:9 Anamorphic Cinema Window (1080 x 650px inside IG Safe Zone) */}
      <div
        style={{
          position: "relative",
          width: 1080,
          height: Math.round(660 * apertureHeight),
          overflow: "hidden",
          boxShadow:
            "0 0 90px rgba(220, 20, 48, 0.35), 0 28px 80px rgba(0, 0, 0, 0.9)",
          borderTop: "1px solid rgba(255, 225, 215, 0.24)",
          borderBottom: "1px solid rgba(255, 225, 215, 0.24)",
        }}
      >
        <AbsoluteFill
          style={{
            scale: `${innerZoom * revealScale}`,
            filter: filterStr,
          }}
        >
          <Video
            src={staticFile(src)}
            trimBefore={Math.round(trimBeforeSeconds * fps)}
            playbackRate={playbackRate}
            muted
            objectFit="cover"
            style={{
              width: "100%",
              height: "100%",
            }}
          />
        </AbsoluteFill>

        {/* Subtle anamorphic edge vignette inside window */}
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(90deg, rgba(0,0,0,0.35) 0%, transparent 12%, transparent 88%, rgba(0,0,0,0.35) 100%)",
            pointerEvents: "none",
          }}
        />
      </div>

      {/* Optical cut flash */}
      {flashOpacity > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: flashOpacity,
            mixBlendMode: "screen",
            background:
              flashColor === "white-gold"
                ? "radial-gradient(circle at 50% 50%, rgba(255,248,230,0.95) 0%, rgba(255,80,55,0.45) 50%, transparent 80%)"
                : "radial-gradient(circle at 50% 50%, rgba(255,35,60,0.8) 0%, transparent 75%)",
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};

/**
 * 2. DUAL ANAMORPHIC CINEMA STACK
 * Two stacked 16:9 rotated widescreen frames separated by a razor-clean obsidian gutter
 * inside the IG Story safe zone, moving in opposing rhythmic parallax!
 */
type DualCinemaStackProps = {
  readonly globalFrom: number;
  readonly durationInFrames: number;
  readonly top: {
    readonly src: string;
    readonly trimBeforeSeconds: number;
    readonly playbackRate: number;
  };
  readonly bottom: {
    readonly src: string;
    readonly trimBeforeSeconds: number;
    readonly playbackRate: number;
  };
  readonly grade: GradePreset;
  readonly flashColor?: "crimson" | "white-gold" | "none";
  readonly bassEnergy: number;
};

export const DualCinemaStack: React.FC<DualCinemaStackProps> = ({
  globalFrom,
  durationInFrames,
  top,
  bottom,
  grade,
  flashColor = "crimson",
  bassEnergy,
}) => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = globalFrom + localFrame;
  const progress = Math.min(1, localFrame / Math.max(1, durationInFrames - 1));
  const beatImpulse = getBeatImpulse(globalFrame, 11);

  const slideTopX = interpolate(localFrame, [0, 10], [-95, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.exp),
  });
  const slideBotX = interpolate(localFrame, [0, 10], [95, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.exp),
  });

  const filterStr = getGradeFilter(grade, beatImpulse * 0.1, 0, 0);
  const topScale = interpolate(progress, [0, 1], [1.05, 1.15]) + beatImpulse * 0.04 + bassEnergy * 0.02;
  const botScale = interpolate(progress, [0, 1], [1.15, 1.05]) + beatImpulse * 0.04 + bassEnergy * 0.02;

  const flashOpacity =
    flashColor !== "none"
      ? interpolate(localFrame, [0, 2, 10], [0.46, 0.28, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#040102",
        justifyContent: "center",
        alignItems: "center",
        gap: 14,
        paddingTop: 256,
        paddingBottom: 260,
        paddingLeft: 24,
        paddingRight: 24,
        boxSizing: "border-box",
      }}
    >
      {/* Top Widescreen Panel */}
      <div
        style={{
          position: "relative",
          width: "100%",
          flex: 1,
          overflow: "hidden",
          translate: `${slideTopX}px 0px`,
          border: "1px solid rgba(255, 220, 210, 0.2)",
          boxShadow: "0 18px 50px rgba(0, 0, 0, 0.85)",
        }}
      >
        <AbsoluteFill style={{ scale: `${topScale}`, filter: filterStr }}>
          <Video
            src={staticFile(top.src)}
            trimBefore={Math.round(top.trimBeforeSeconds * fps)}
            playbackRate={top.playbackRate}
            muted
            objectFit="cover"
            style={{ width: "100%", height: "100%" }}
          />
        </AbsoluteFill>
      </div>

      {/* Bottom Widescreen Panel */}
      <div
        style={{
          position: "relative",
          width: "100%",
          flex: 1,
          overflow: "hidden",
          translate: `${slideBotX}px 0px`,
          border: "1px solid rgba(255, 220, 210, 0.2)",
          boxShadow: "0 18px 50px rgba(0, 0, 0, 0.85)",
        }}
      >
        <AbsoluteFill style={{ scale: `${botScale}`, filter: filterStr }}>
          <Video
            src={staticFile(bottom.src)}
            trimBefore={Math.round(bottom.trimBeforeSeconds * fps)}
            playbackRate={bottom.playbackRate}
            muted
            objectFit="cover"
            style={{ width: "100%", height: "100%" }}
          />
        </AbsoluteFill>
      </div>

      {flashOpacity > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: flashOpacity,
            mixBlendMode: "screen",
            background:
              "radial-gradient(circle at 50% 50%, rgba(255,48,68,0.8) 0%, transparent 75%)",
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};

/**
 * 3. TRIPLE ANAMORPHIC SPLIT-SCREEN TRIPTYCH
 * Three synchronized widescreen cinema strips snapped onto the beat in staggered counter-motion!
 * Framed cleanly inside IG Story safe bounds (y = 252 .. 1668) with blazing crimson depth.
 */
type TripleAnamorphicTriptychProps = {
  readonly globalFrom: number;
  readonly durationInFrames: number;
  readonly panels: readonly [
    { readonly src: string; readonly trimBeforeSeconds: number; readonly playbackRate: number },
    { readonly src: string; readonly trimBeforeSeconds: number; readonly playbackRate: number },
    { readonly src: string; readonly trimBeforeSeconds: number; readonly playbackRate: number },
  ];
  readonly grade: GradePreset;
  readonly flashColor?: "crimson" | "white-gold" | "none";
  readonly bassEnergy: number;
};

export const TripleAnamorphicTriptych: React.FC<TripleAnamorphicTriptychProps> = ({
  globalFrom,
  durationInFrames,
  panels,
  grade,
  flashColor = "white-gold",
  bassEnergy,
}) => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = globalFrom + localFrame;
  const progress = Math.min(1, localFrame / Math.max(1, durationInFrames - 1));
  const beatImpulse = getBeatImpulse(globalFrame, 11);

  const filterBase = getGradeFilter(grade, beatImpulse * 0.12, 0, 0);

  const flashOpacity =
    flashColor !== "none"
      ? interpolate(localFrame, [0, 2, 12], [0.58, 0.36, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#040102",
        justifyContent: "center",
        alignItems: "center",
        paddingTop: 248,
        paddingBottom: 256,
        paddingLeft: 18,
        paddingRight: 18,
        gap: 12,
        boxSizing: "border-box",
      }}
    >
      {/* Subtle Crimson Backlight Glow behind the 3 film strips */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 85% 65% at 50% 50%, rgba(200,15,40,0.28) 0%, rgba(4,1,2,0.98) 80%)",
          pointerEvents: "none",
        }}
      />

      {panels.map((panel, idx) => {
        // Staggered kinetic lock-in: center hero snaps first, top from left, bottom from right!
        const delay = idx === 1 ? 0 : idx === 0 ? 2 : 3;
        const startOffset = idx === 0 ? -130 : idx === 2 ? 130 : 0;
        const slideX = interpolate(localFrame, [delay, delay + 9], [startOffset, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.exp),
        });
        const centerPop =
          idx === 1
            ? interpolate(localFrame, [0, 9], [1.14, 1.0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.exp),
              })
            : 1.0;

        const panelScale =
          (idx === 1
            ? interpolate(progress, [0, 1], [1.04, 1.15])
            : interpolate(progress, [0, 1], [1.12, 1.05])) *
            centerPop +
          beatImpulse * (idx === 1 ? 0.055 : 0.035) +
          bassEnergy * 0.02;

        return (
          <div
            key={`${globalFrom}-panel-${idx}`}
            style={{
              position: "relative",
              width: "100%",
              flex: idx === 1 ? 1.28 : 0.92,
              overflow: "hidden",
              translate: `${slideX}px 0px`,
              borderTop:
                idx === 1
                  ? "1.5px solid rgba(255, 232, 220, 0.36)"
                  : "1px solid rgba(255, 180, 180, 0.16)",
              borderBottom:
                idx === 1
                  ? "1.5px solid rgba(255, 232, 220, 0.36)"
                  : "1px solid rgba(255, 180, 180, 0.16)",
              boxShadow:
                idx === 1
                  ? "0 0 50px rgba(235, 30, 58, 0.32)"
                  : "0 12px 32px rgba(0, 0, 0, 0.85)",
            }}
          >
            <AbsoluteFill
              style={{
                scale: `${panelScale}`,
                filter: filterBase,
              }}
            >
              <Video
                src={staticFile(panel.src)}
                trimBefore={Math.round(panel.trimBeforeSeconds * fps)}
                playbackRate={panel.playbackRate}
                muted
                objectFit="cover"
                style={{ width: "100%", height: "100%" }}
              />
            </AbsoluteFill>
          </div>
        );
      })}

      {/* Explosive White-Gold / Crimson Beat Flash */}
      {flashOpacity > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: flashOpacity,
            mixBlendMode: "screen",
            background:
              flashColor === "white-gold"
                ? "radial-gradient(circle at 50% 50%, rgba(255,244,220,0.95) 0%, rgba(255,70,50,0.5) 48%, transparent 82%)"
                : "radial-gradient(circle at 50% 50%, rgba(255,35,65,0.85) 0%, transparent 78%)",
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
