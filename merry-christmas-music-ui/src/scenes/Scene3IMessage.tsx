import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { SANS_FONT } from "../fonts";

/**
 * Scene 3 (5.2s - 7.4s, DARK):
 * Authentic iOS Dark Messages chat bubbles matching Music UI Ala AE.mp4 (0:06-0:09).
 * Lyric: "But you should know" -> glowing blue bubble "that I died slow"
 */
export const Scene3IMessage: React.FC = () => {
  const frame = useCurrentFrame();

  // Bubble 1 (incoming gray) pops smoothly
  const b1 = interpolate(frame, [4, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Bubble 2 (outgoing glowing cobalt iMessage blue) hits right on "that I died slow"
  const b2 = interpolate(frame, [46, 82], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const deliveredOpacity = interpolate(frame, [84, 108], [0, 0.72], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Smooth 60fps cinematic pan from left bubble -> right blue bubble
  const panX = interpolate(frame, [0, 52, 132], [58, 30, -56], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.37, 0, 0.63, 1),
  });
  const zoom = interpolate(frame, [0, 75, 150], [1.04, 1.12, 1.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.37, 0, 0.63, 1),
  });
  const rotZ = interpolate(frame, [0, 150], [-2.4, 1.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.37, 0, 0.63, 1),
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 60% 52%, #0c1222 0%, #050608 58%, #020203 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Subtle cobalt ambient bloom behind outgoing message */}
      <div
        style={{
          position: "absolute",
          right: 80,
          top: "44%",
          width: 560,
          height: 360,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(37, 99, 235, 0.28) 0%, transparent 70%)",
          opacity: b2,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          width: 820,
          display: "flex",
          flexDirection: "column",
          gap: 26,
          fontFamily: SANS_FONT,
          transform: `translate3d(${panX.toFixed(2)}px, -20px, 0) scale(${zoom.toFixed(4)}) rotate(${rotZ.toFixed(2)}deg)`,
        }}
      >
        {/* Timestamp */}
        <div
          style={{
            textAlign: "center",
            fontSize: 18,
            fontWeight: 500,
            color: "rgba(255, 255, 255, 0.36)",
            marginBottom: 8,
            letterSpacing: "0.02em",
          }}
        >
          Dec 25 · 11:58 PM
        </div>

        {/* Incoming dark-gray iOS bubble */}
        <div
          style={{
            alignSelf: "flex-start",
            backgroundColor: "#26262a",
            color: "#f4f4f5",
            padding: "22px 34px",
            borderRadius: "28px 28px 28px 10px",
            fontSize: 40,
            fontWeight: 500,
            letterSpacing: "-0.02em",
            boxShadow: "0 18px 44px rgba(0, 0, 0, 0.5)",
            opacity: b1,
            transform: `translateY(${interpolate(b1, [0, 1], [30, 0]).toFixed(1)}px) scale(${interpolate(b1, [0, 1], [0.9, 1]).toFixed(4)})`,
            transformOrigin: "bottom left",
          }}
        >
          But you should know
        </div>

        {/* Outgoing glowing iMessage Blue bubble */}
        <div style={{ alignSelf: "flex-end", textAlign: "right" }}>
          <div
            style={{
              background: "linear-gradient(135deg, #2563eb 0%, #0ea5e9 100%)",
              color: "#ffffff",
              padding: "24px 38px",
              borderRadius: "28px 28px 10px 28px",
              fontSize: 44,
              fontWeight: 700,
              letterSpacing: "-0.025em",
              boxShadow:
                "0 22px 58px rgba(37, 99, 235, 0.55), 0 0 36px rgba(14, 165, 233, 0.38)",
              opacity: b2,
              transform: `translateY(${interpolate(b2, [0, 1], [34, 0]).toFixed(1)}px) scale(${interpolate(b2, [0, 1], [0.88, 1]).toFixed(4)})`,
              transformOrigin: "bottom right",
            }}
          >
            that I died slow
          </div>
          <div
            style={{
              marginTop: 10,
              paddingRight: 8,
              fontSize: 17,
              fontWeight: 500,
              color: "rgba(255, 255, 255, 0.45)",
              opacity: deliveredOpacity,
            }}
          >
            Read 11:59 PM
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
