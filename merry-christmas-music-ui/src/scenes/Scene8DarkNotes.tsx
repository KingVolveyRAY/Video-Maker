import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { SANS_FONT } from "../fonts";

/**
 * Scene 8 (20.6s - 23.7s, DARK MODE):
 * Dark iOS < Notes app matching Music UI Ala AE.mp4 (0:26-0:28).
 * Lyric: "Merry Christmas, please don't call"
 */
export const Scene8DarkNotes: React.FC = () => {
  const frame = useCurrentFrame();

  const line1 = "Merry Christmas,";
  const line2 = "please don't call";

  const count1 = Math.floor(
    interpolate(frame, [8, 66], [0, line1.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const count2 = Math.floor(
    interpolate(frame, [74, 144], [0, line2.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const badgeIn = interpolate(frame, [132, 162], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const camScale = interpolate(frame, [0, 204], [0.98, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  const caretBlink = Math.sin(frame * 0.22) > -0.25 ? 1 : 0.2;
  const onLine2 = frame >= 84;

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 42%, #1d1a16 0%, #101012 55%, #070709 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: SANS_FONT,
      }}
    >
      {/* Dark iOS Notes Card */}
      <div
        style={{
          width: 860,
          height: 980,
          borderRadius: 34,
          backgroundColor: "#141416",
          border: "1px solid rgba(255, 255, 255, 0.09)",
          boxShadow: "0 40px 100px rgba(0, 0, 0, 0.72)",
          padding: "36px 52px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          transform: `translateY(-24px) scale(${camScale.toFixed(4)})`,
        }}
      >
        {/* Top iOS Notes Status & Navigation Bar */}
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 18,
              fontWeight: 600,
              color: "rgba(255, 255, 255, 0.65)",
              marginBottom: 16,
            }}
          >
            <span>11:59</span>
            <span>5G · 42%</span>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              paddingBottom: 22,
              borderBottom: "1px solid rgba(255, 255, 255, 0.07)",
              fontSize: 24,
              fontWeight: 600,
              color: "#f59e0b",
            }}
          >
            <span>‹ Notes</span>
            <span>Done</span>
          </div>

          <div
            style={{
              textAlign: "center",
              marginTop: 28,
              fontSize: 17,
              color: "rgba(255, 255, 255, 0.34)",
              fontWeight: 500,
            }}
          >
            December 25, 2026 at 11:59 PM
          </div>
        </div>

        {/* Typed Emotional Notes Body */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", paddingBottom: 40 }}>
          <div
            style={{
              fontSize: 66,
              fontWeight: 700,
              color: "#ffffff",
              letterSpacing: "-0.03em",
              lineHeight: 1.24,
            }}
          >
            {line1.slice(0, count1)}
            {!onLine2 ? (
              <span
                style={{
                  display: "inline-block",
                  width: 4,
                  height: 64,
                  backgroundColor: "#f59e0b",
                  borderRadius: 2,
                  marginLeft: 5,
                  verticalAlign: "middle",
                  opacity: caretBlink,
                }}
              />
            ) : null}
          </div>

          <div
            style={{
              fontSize: 70,
              fontWeight: 800,
              color: "#fb7185",
              letterSpacing: "-0.03em",
              lineHeight: 1.24,
              marginTop: 10,
              textShadow: "0 0 36px rgba(244, 63, 94, 0.42)",
            }}
          >
            {line2.slice(0, count2)}
            {onLine2 ? (
              <span
                style={{
                  display: "inline-block",
                  width: 4,
                  height: 68,
                  backgroundColor: "#f59e0b",
                  borderRadius: 2,
                  marginLeft: 5,
                  verticalAlign: "middle",
                  opacity: caretBlink,
                }}
              />
            ) : null}
          </div>

          {/* Subtle Declined Call Pill */}
          {badgeIn > 0.01 ? (
            <div
              style={{
                marginTop: 40,
                alignSelf: "flex-start",
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 24px",
                borderRadius: 999,
                backgroundColor: "rgba(244, 63, 94, 0.14)",
                border: "1px solid rgba(251, 113, 133, 0.35)",
                color: "#fda4af",
                fontSize: 21,
                fontWeight: 600,
                opacity: badgeIn,
                transform: `translateY(${interpolate(badgeIn, [0, 1], [16, 0]).toFixed(1)}px)`,
              }}
            >
              <span>📵</span>
              <span>Do Not Disturb · Calls Silenced</span>
            </div>
          ) : null}
        </div>

        {/* Bottom Notes Toolbar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            paddingTop: 20,
            borderTop: "1px solid rgba(255, 255, 255, 0.07)",
            fontSize: 22,
            color: "#f59e0b",
            opacity: 0.8,
          }}
        >
          <span>☑</span>
          <span>📷</span>
          <span>✎</span>
          <span>＋</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
