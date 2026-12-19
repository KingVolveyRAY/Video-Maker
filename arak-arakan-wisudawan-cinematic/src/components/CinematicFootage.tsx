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
import {
  CameraMotion,
  GradePreset,
  getBeatImpulse,
  getSilenceBreathIntensity,
} from "../timeline";

export function getGradeFilter(
  grade: GradePreset,
  extraBrightness = 0,
  extraBlur = 0,
  freezeTension = 0
): string {
  const b = (base: number) => (base + extraBrightness).toFixed(3);
  const blurStr = extraBlur > 0.08 ? ` blur(${extraBlur.toFixed(2)}px)` : "";

  if (freezeTension > 0.05) {
    // High-contrast crimson noir freeze-flash during exact 150ms silence breaths
    const sat = 1 - freezeTension * 0.65;
    const con = 1.25 + freezeTension * 0.55;
    const br = 0.92 + freezeTension * 0.22;
    return `contrast(${con.toFixed(2)}) saturate(${sat.toFixed(2)}) brightness(${br.toFixed(2)})${blurStr}`;
  }

  switch (grade) {
    case "prologue-crimson":
      // Deep A24 moody obsidian blacks, rich velvet crimson, soft dream highlights
      return `contrast(1.16) saturate(1.12) brightness(${b(0.84)}) sepia(0.08) hue-rotate(-6deg)${blurStr}`;
    case "flare-inferno":
      // High-octane cinema phonk grade: punchy crushed shadows, fiery ruby & incandescent highlights
      return `contrast(1.26) saturate(1.24) brightness(${b(0.96)}) hue-rotate(-4deg)${blurStr}`;
    case "corridor-noir":
      // Razor-sharp anamorphic thriller contrast for wide corridor & split-screen panels
      return `contrast(1.30) saturate(1.18) brightness(${b(0.95)}) hue-rotate(-3deg)${blurStr}`;
    case "golden-exhale":
      // Warm incandescent amber-gold smoke nostalgic resolve
      return `contrast(1.18) saturate(1.16) brightness(${b(0.96)}) sepia(0.14) hue-rotate(-2deg)${blurStr}`;
  }
}

type PortraitShotLayerProps = {
  readonly src: string;
  readonly globalFrom: number;
  readonly durationInFrames: number;
  readonly trimBeforeSeconds: number;
  readonly playbackRate: number;
  readonly grade: GradePreset;
  readonly motion: CameraMotion;
  readonly impactCut: boolean;
  readonly flashColor?: "crimson" | "white-gold" | "none";
  readonly bassEnergy: number;
};

export const PortraitShotLayer: React.FC<PortraitShotLayerProps> = ({
  src,
  globalFrom,
  durationInFrames,
  trimBeforeSeconds,
  playbackRate,
  grade,
  motion,
  impactCut,
  flashColor = "none",
  bassEnergy,
}) => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = globalFrom + localFrame;
  const progress = Math.min(1, localFrame / Math.max(1, durationInFrames - 1));

  // Real-time beat kick pulse + audio bass breathing
  const beatImpulse = getBeatImpulse(globalFrame, 11);
  const freezeTension = getSilenceBreathIntensity(globalFrame);

  // Opening rack-focus dreaminess on the very first shot of Act I
  const openingBlur =
    globalFrom === 0
      ? interpolate(localFrame, [0, 70], [10, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;

  // Impact cut whip-zoom & velocity blur decay (first 9 frames on drop/pre-drop cuts)
  const impactScale = impactCut
    ? interpolate(localFrame, [0, 9], [0.11, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.exp),
      })
    : 0;

  const impactBlur = impactCut
    ? interpolate(localFrame, [0, 6], [4.5, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
      })
    : 0;

  const impactBrightness = impactCut
    ? interpolate(localFrame, [0, 8], [0.22, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      })
    : 0;

  // Base cinematic camera drift
  let baseScale = 1.04;
  let tx = 0;
  let ty = 0;
  let rot = 0;

  if (motion === "push-in") {
    baseScale = interpolate(progress, [0, 1], [1.03, 1.13]);
    ty = interpolate(progress, [0, 1], [6, -10]);
  } else if (motion === "pull-out") {
    baseScale = interpolate(progress, [0, 1], [1.14, 1.04]);
    ty = interpolate(progress, [0, 1], [-8, 6]);
  } else if (motion === "drift-right") {
    baseScale = 1.09;
    tx = interpolate(progress, [0, 1], [-22, 22]);
  } else if (motion === "drift-left") {
    baseScale = 1.09;
    tx = interpolate(progress, [0, 1], [20, -20]);
  } else {
    // punch-settle
    baseScale = interpolate(progress, [0, 1], [1.07, 1.12]);
  }

  // Subtle organic camera sway + crisp beat punch
  const beatZoom = beatImpulse * 0.048 + bassEnergy * 0.025;
  const microShakeX =
    impactCut && localFrame < 8
      ? Math.sin(localFrame * 2.9 + globalFrom) * (1 - localFrame / 8) * 9
      : Math.sin(globalFrame * 0.055) * 3;
  const microShakeY =
    impactCut && localFrame < 8
      ? Math.cos(localFrame * 3.4 + globalFrom) * (1 - localFrame / 8) * 7
      : Math.cos(globalFrame * 0.042) * 2.5;
  rot =
    impactCut && localFrame < 8
      ? Math.sin(localFrame * 2.1 + globalFrom) * (1 - localFrame / 8) * 0.9
      : Math.sin(globalFrame * 0.03) * 0.25;

  const finalScale = baseScale + impactScale + beatZoom;
  const filterStr = getGradeFilter(
    grade,
    impactBrightness + beatImpulse * 0.08,
    openingBlur + impactBlur,
    freezeTension
  );

  // Subtle entrance cross-dissolve for slow Act I prologue shots
  const prologueFade =
    !impactCut && globalFrom > 0
      ? interpolate(localFrame, [0, 16], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  // Optical flash overlay on cut impact
  const flashOpacity =
    flashColor !== "none" && impactCut
      ? interpolate(localFrame, [0, 2, 11], [0.52, 0.36, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;

  // Subtle RGB chromatic ghost strictly on first 5 frames of hard impact cuts
  const chromaOffset =
    impactCut && localFrame < 6
      ? interpolate(localFrame, [0, 6], [10, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#050203",
        overflow: "hidden",
        opacity: prologueFade,
      }}
    >
      {/* Primary Graded Cinema Footage */}
      <AbsoluteFill
        style={{
          scale: `${finalScale}`,
          translate: `${tx + microShakeX}px ${ty + microShakeY}px`,
          rotate: `${rot}deg`,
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

      {/* Micro Chromatic Split Highlight on Impact Frame */}
      {chromaOffset > 0.6 && (
        <AbsoluteFill
          style={{
            scale: `${finalScale + 0.012}`,
            translate: `${tx + chromaOffset}px ${ty}px`,
            opacity: interpolate(localFrame, [0, 6], [0.28, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            mixBlendMode: "screen",
            filter: "saturate(2.2) contrast(1.3) hue-rotate(-18deg)",
            pointerEvents: "none",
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
      )}

      {/* Optical Cut Flash (Warm White-Gold or Fiery Crimson) */}
      {flashOpacity > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: flashOpacity,
            mixBlendMode: "screen",
            background:
              flashColor === "white-gold"
                ? "radial-gradient(circle at 50% 45%, rgba(255,244,220,0.95) 0%, rgba(255,90,60,0.55) 45%, rgba(160,10,24,0.0) 80%)"
                : "radial-gradient(circle at 50% 50%, rgba(255,48,68,0.85) 0%, rgba(180,8,28,0.4) 55%, rgba(0,0,0,0) 85%)",
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
