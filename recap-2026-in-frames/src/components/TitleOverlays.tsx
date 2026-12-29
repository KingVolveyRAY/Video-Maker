import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FONTS } from "../fonts";
import { DROP_FRAME, TOTAL_FRAMES } from "../data/montageSchedule";

/**
 * Exact 1:1 recreation of reference-2026-in-frames.mp4 title typography:
 *   ONE YEAR            (crisp spaced bold white geometric sans)
 *   COUNTLESS MEMORIES  (bright pure crimson bold uppercase sans)
 *   2026                (wide chunky ExtraBlack Montserrat numerals with tight tracking)
 */
export const IntroTitleOverlay: React.FC = () => {
  const frame = useCurrentFrame();

  if (frame >= DROP_FRAME + 4) {
    return null;
  }

  const fadeIn = interpolate(frame, [2, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const fadeOut = interpolate(frame, [DROP_FRAME - 22, DROP_FRAME - 1], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  const scale = interpolate(frame, [0, 30], [0.95, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const opacity = fadeIn * fadeOut;

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          opacity,
          transform: `scale(${scale})`,
          marginTop: -6,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.sans,
            fontWeight: 700,
            fontSize: 18,
            letterSpacing: "0.32em",
            color: "#ffffff",
            textTransform: "uppercase",
            textShadow: "0 2px 14px rgba(0, 0, 0, 0.94)",
            marginBottom: 2,
          }}
        >
          ONE YEAR
        </div>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontWeight: 800,
            fontSize: 25,
            letterSpacing: "0.14em",
            color: "#ff1616",
            textTransform: "uppercase",
            textShadow:
              "0 2px 18px rgba(0, 0, 0, 0.98), 0 0 24px rgba(255, 22, 22, 0.55)",
            marginBottom: -12,
          }}
        >
          COUNTLESS MEMORIES
        </div>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontWeight: 900,
            fontSize: 108,
            lineHeight: 0.96,
            letterSpacing: "-0.055em",
            color: "#ffffff",
            textShadow:
              "0 6px 32px rgba(0, 0, 0, 0.95), 0 2px 10px rgba(0, 0, 0, 0.88)",
          }}
        >
          2026
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Exact 1:1 recreation of reference-2026-in-frames.mp4 montage & outro title:
 *   - "Thank" fades gently in at 14.55s (f873) matching ref_exact_13_15s.png Row 6 Col 2
 *   - "YOU" fades gently in at 15.42s (f925) matching ref_exact_13_15s.png Row 9 Col 5
 *   - Both fade gracefully to silence over the optical bokeh crowd outro (f1642 - f1682)
 */
export const ThankYouOverlay: React.FC = () => {
  const frame = useCurrentFrame();

  if (frame < 868) {
    return null;
  }

  const thankIn = interpolate(frame, [870, 898], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const youIn = interpolate(frame, [922, 952], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const thankY = interpolate(frame, [870, 898], [10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const youY = interpolate(frame, [922, 952], [8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const outroFade = interpolate(
    frame,
    [TOTAL_FRAMES - 44, TOTAL_FRAMES - 4],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    },
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
        zIndex: 55,
      }}
    >
      <div
        style={{
          position: "relative",
          width: 340,
          height: 150,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity: outroFade,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.script,
            fontWeight: 400,
            fontSize: 92,
            lineHeight: 0.9,
            color: "#ffffff",
            opacity: thankIn,
            transform: `translate3d(-24px, ${thankY}px, 0)`,
            textShadow:
              "0 4px 28px rgba(0, 0, 0, 0.94), 0 1px 10px rgba(0, 0, 0, 0.88), 0 0 24px rgba(255, 255, 255, 0.28)",
          }}
        >
          Thank
        </div>
        <div
          style={{
            fontFamily: FONTS.serif,
            fontWeight: 500,
            fontSize: 50,
            lineHeight: 0.95,
            letterSpacing: "0.14em",
            color: "#ffffff",
            textTransform: "uppercase",
            opacity: youIn,
            transform: `translate3d(44px, ${youY - 12}px, 0)`,
            textShadow:
              "0 4px 24px rgba(0, 0, 0, 0.94), 0 1px 8px rgba(0, 0, 0, 0.88), 0 0 18px rgba(255, 255, 255, 0.22)",
          }}
        >
          YOU
        </div>
      </div>
    </AbsoluteFill>
  );
};
