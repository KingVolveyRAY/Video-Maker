import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FONT_CINEMA_DISPLAY, FONT_EDITORIAL_ITALIC } from "../fonts";
import { TITLE_END_FRAME, TITLE_START_FRAME } from "../timeline";

/**
 * Theatrical A24 / IMAX Prologue Opening Title:
 *   Please Welcome
 *   Arak-Arakan Wisudawan
 *
 * Appears strictly at the beginning of the film (1.47s - 7.60s), centered dead-middle
 * inside the IG Story safe zone, with zero lyrics or secondary clutter.
 */
export const OpeningTitle: React.FC = () => {
  const frame = useCurrentFrame();

  if (frame < TITLE_START_FRAME - 10 || frame > TITLE_END_FRAME + 10) {
    return null;
  }

  const local = frame - TITLE_START_FRAME;
  const totalLen = TITLE_END_FRAME - TITLE_START_FRAME;

  // Master container gentle cinema drift & optical dissolve exit
  const exitProgress = interpolate(frame, [TITLE_END_FRAME - 52, TITLE_END_FRAME], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  const masterOpacity = 1 - exitProgress;
  const exitBlur = exitProgress * 14;
  const masterScale = interpolate(local, [0, totalLen], [0.97, 1.045], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Soft dark optical scrim behind title so ivory typography stays razor-legible over red flares
  const scrimOpacity =
    interpolate(local, [-8, 38], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) * masterOpacity;

  // Line 1: "Please Welcome"
  const line1In = interpolate(local, [0, 54], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const line1Blur = interpolate(line1In, [0, 1], [12, 0]) + exitBlur;
  const line1Y = interpolate(line1In, [0, 1], [24, 0]) - exitProgress * 12;
  const line1Tracking = interpolate(local, [0, totalLen], [0.16, 0.28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Center luminous crimson-gold hairline divider
  const ruleScaleX = interpolate(local, [20, 74], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const ruleOpacity =
    interpolate(local, [20, 44], [0, 0.9], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) * masterOpacity;

  // Line 2: "Arak-Arakan Wisudawan"
  const line2In = interpolate(local, [28, 86], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const line2Blur = interpolate(line2In, [0, 1], [16, 0]) + exitBlur;
  const line2Y = interpolate(line2In, [0, 1], [34, 0]) + exitProgress * 14;
  const line2Tracking = interpolate(local, [28, totalLen], [0.02, 0.065], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Specular anamorphic light sweep gliding slowly across the title
  const sweepX = interpolate(local, [80, 260], [-140, 140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });
  const sweepOpacity =
    interpolate(local, [80, 130, 210, 260], [0, 0.65, 0.65, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) * masterOpacity;

  // Warm crimson-gold optical flare behind divider
  const flarePulse =
    (0.55 + Math.sin(local * 0.045) * 0.15) *
    interpolate(local, [10, 65], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    masterOpacity;

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
      }}
    >
      {/* Subtle radial cinema depth scrim for crystal-clear legibility */}
      <AbsoluteFill
        style={{
          opacity: scrimOpacity,
          background:
            "radial-gradient(ellipse 92% 34% at 50% 50%, rgba(8, 2, 4, 0.68) 0%, rgba(8, 2, 4, 0.32) 56%, rgba(0, 0, 0, 0) 100%)",
        }}
      />

      {/* Horizontal anamorphic optical aura behind center */}
      <div
        style={{
          position: "absolute",
          width: 960,
          height: 220,
          opacity: flarePulse,
          background:
            "radial-gradient(ellipse 50% 38% at 50% 50%, rgba(255, 72, 62, 0.34) 0%, rgba(255, 195, 130, 0.14) 36%, rgba(0, 0, 0, 0) 75%)",
          filter: "blur(24px)",
          mixBlendMode: "screen",
        }}
      />

      {/* Title Typography Stack (strictly inside IG Story safe area) */}
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: 960,
          scale: `${masterScale}`,
          textAlign: "center",
        }}
      >
        {/* Line 1: Please Welcome */}
        <div
          style={{
            fontFamily: FONT_EDITORIAL_ITALIC,
            fontStyle: "italic",
            fontWeight: 500,
            fontSize: 52,
            lineHeight: 1.15,
            letterSpacing: `${line1Tracking}em`,
            color: "#F9EFE6",
            opacity: line1In * masterOpacity,
            translate: `0px ${line1Y}px`,
            filter: line1Blur > 0.1 ? `blur(${line1Blur.toFixed(2)}px)` : undefined,
            textShadow:
              "0 4px 26px rgba(0, 0, 0, 0.85), 0 0 36px rgba(255, 95, 82, 0.45)",
            whiteSpace: "nowrap",
          }}
        >
          Please Welcome
        </div>

        {/* Hairline Cinema Divider with Central Star Glint */}
        <div
          style={{
            position: "relative",
            width: 240,
            height: 2,
            marginTop: 22,
            marginBottom: 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: ruleOpacity,
          }}
        >
          <div
            style={{
              width: "100%",
              height: 1.5,
              scale: `${ruleScaleX} 1`,
              background:
                "linear-gradient(90deg, transparent 0%, rgba(255,140,110,0.75) 28%, rgba(255,244,228,1) 50%, rgba(255,140,110,0.75) 72%, transparent 100%)",
              boxShadow: "0 0 18px rgba(255, 110, 85, 0.85)",
            }}
          />
          <div
            style={{
              position: "absolute",
              width: 7,
              height: 7,
              rotate: "45deg",
              scale: `${ruleScaleX}`,
              backgroundColor: "#FFF5E8",
              boxShadow: "0 0 16px rgba(255, 225, 190, 0.95)",
            }}
          />
        </div>

        {/* Line 2: Arak-Arakan Wisudawan (single monumental crisp line!) */}
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            padding: "8px 18px",
          }}
        >
          <div
            style={{
              fontFamily: FONT_CINEMA_DISPLAY,
              fontWeight: 700,
              fontSize: 64,
              lineHeight: 1.15,
              letterSpacing: `${line2Tracking}em`,
              color: "#FFFFFF",
              opacity: line2In * masterOpacity,
              translate: `0px ${line2Y}px`,
              filter: line2Blur > 0.1 ? `blur(${line2Blur.toFixed(2)}px)` : undefined,
              textShadow:
                "0 8px 34px rgba(0, 0, 0, 0.92), 0 0 44px rgba(255, 65, 58, 0.42)",
              whiteSpace: "nowrap",
            }}
          >
            Arak-Arakan Wisudawan
          </div>

          {/* Subtle Moving Anamorphic Light Sheen */}
          {sweepOpacity > 0.01 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: sweepOpacity,
                translate: `${sweepX}% 0px`,
                background:
                  "linear-gradient(108deg, transparent 34%, rgba(255, 240, 220, 0.55) 50%, transparent 66%)",
                mixBlendMode: "screen",
                filter: "blur(8px)",
                pointerEvents: "none",
              }}
            />
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
