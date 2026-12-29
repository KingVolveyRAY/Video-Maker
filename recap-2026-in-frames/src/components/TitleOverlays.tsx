import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FONTS } from "../fonts";
import { DROP_FRAME, TOTAL_FRAMES } from "../data/montageSchedule";

/**
 * Centered title for Act 1 & Act 2 (0.00s - 13.52s):
 *   ONE YEAR
 *   COUNTLESS MEMORIES
 *   2026
 * Matches reference-2026-in-frames.mp4 exact hierarchy, crimson accent, and gentle fade before the drop.
 */
export const IntroTitleOverlay: React.FC = () => {
  const frame = useCurrentFrame();

  if (frame >= DROP_FRAME + 4) {
    return null;
  }

  const fadeIn = interpolate(frame, [2, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Reference subtly dims right as the room hits the 13.5s orchestral boom
  const fadeOut = interpolate(frame, [DROP_FRAME - 28, DROP_FRAME - 2], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  // Gentle micro-scale breath during the initial reveal, rock-steady while readable
  const scale = interpolate(frame, [0, 32], [0.94, 1], {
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
        zIndex: 40,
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
          marginTop: -12,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.sans,
            fontWeight: 500,
            fontSize: 16,
            letterSpacing: "0.42em",
            color: "rgba(255, 255, 255, 0.94)",
            textTransform: "uppercase",
            textShadow: "0 2px 14px rgba(0, 0, 0, 0.9)",
            marginBottom: 4,
          }}
        >
          ONE YEAR
        </div>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontWeight: 800,
            fontSize: 22,
            letterSpacing: "0.26em",
            color: "#e62435",
            textTransform: "uppercase",
            textShadow:
              "0 2px 18px rgba(0, 0, 0, 0.95), 0 0 24px rgba(230, 36, 53, 0.55)",
            marginBottom: -8,
          }}
        >
          COUNTLESS MEMORIES
        </div>
        <div
          style={{
            fontFamily: FONTS.display,
            fontWeight: 700,
            fontSize: 112,
            lineHeight: 0.96,
            letterSpacing: "0.02em",
            color: "#ffffff",
            textShadow:
              "0 6px 32px rgba(0, 0, 0, 0.92), 0 2px 8px rgba(0, 0, 0, 0.85)",
          }}
        >
          2026
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Centered title for Act 3 & Act 4 (13.90s - 28.10s):
 *   Thank   (delicate white cursive script)
 *      YOU  (classic uppercase serif offset slightly down-right)
 * Exact visual match to reference-2026-in-frames.mp4.
 */
export const ThankYouOverlay: React.FC = () => {
  const frame = useCurrentFrame();

  if (frame < 832) {
    return null;
  }

  const thankIn = interpolate(frame, [834, 862], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const youIn = interpolate(frame, [848, 876], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const thankY = interpolate(frame, [834, 862], [12, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const youY = interpolate(frame, [848, 876], [10, 0], {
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
        zIndex: 50,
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
            letterSpacing: "0.01em",
            opacity: thankIn,
            transform: `translate3d(-24px, ${thankY}px, 0)`,
            textShadow:
              "0 4px 28px rgba(0, 0, 0, 0.92), 0 1px 10px rgba(0, 0, 0, 0.85), 0 0 24px rgba(255, 255, 255, 0.28)",
          }}
        >
          Thank
        </div>
        <div
          style={{
            fontFamily: FONTS.serif,
            fontWeight: 500,
            fontSize: 52,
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
