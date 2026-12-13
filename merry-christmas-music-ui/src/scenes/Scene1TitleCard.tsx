import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { MONO_FONT, SANS_FONT, SERIF_FONT } from "../fonts";

/**
 * Scene 1 (0.0s - 3.0s, DARK):
 * Minimalist editorial dark title card matching Music UI Ala AE.mp4 (0:00-0:01.5).
 * Side-by-side album cover x 4-point winter star badge, HUD corner brackets,
 * live millisecond counter, and sweeping serif title reveal.
 */
export const Scene1TitleCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const introOpacity = interpolate(frame, [0, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Gentle 60fps camera drift-in
  const stageScale = interpolate(frame, [0, 198], [0.95, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  const starRotate = interpolate(frame, [0, 198], [0, 45]);

  const titleTracking = interpolate(frame, [10, 90], [0.42, 0.22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const titleOpacity = interpolate(frame, [16, 62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sec = frame / fps;
  const timeLabel = `00:${sec.toFixed(2).padStart(5, "0")} // 00:28`;

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 44%, #141219 0%, #09090c 58%, #040406 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Subtle ambient crimson-amber glow */}
      <div
        style={{
          position: "absolute",
          width: 720,
          height: 720,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(225, 29, 72, 0.13) 0%, rgba(245, 158, 11, 0.06) 45%, transparent 72%)",
          pointerEvents: "none",
        }}
      />

      {/* Main IG-Story-safe editorial frame */}
      <div
        style={{
          position: "relative",
          width: 860,
          height: 860,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity: introOpacity,
          transform: `scale(${stageScale.toFixed(5)})`,
        }}
      >
        {/* Minimal HUD corner brackets */}
        {[
          { top: 40, left: 40, bt: 2, bl: 2, br: 0, bb: 0 },
          { top: 40, right: 40, bt: 2, bl: 0, br: 2, bb: 0 },
          { bottom: 40, left: 40, bt: 0, bl: 2, br: 0, bb: 2 },
          { bottom: 40, right: 40, bt: 0, bl: 0, br: 2, bb: 2 },
        ].map((c, idx) => (
          <div
            key={idx}
            style={{
              position: "absolute",
              top: c.top,
              bottom: c.bottom,
              left: c.left,
              right: c.right,
              width: 24,
              height: 24,
              borderTop: c.bt ? "2px solid rgba(255,255,255,0.28)" : "none",
              borderLeft: c.bl ? "2px solid rgba(255,255,255,0.28)" : "none",
              borderRight: c.br ? "2px solid rgba(255,255,255,0.28)" : "none",
              borderBottom: c.bb ? "2px solid rgba(255,255,255,0.28)" : "none",
            }}
          />
        ))}

        {/* Top monospace HUD row */}
        <div
          style={{
            width: 600,
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 22,
            fontFamily: MONO_FONT,
            fontSize: 16,
            letterSpacing: "0.12em",
            color: "rgba(255, 255, 255, 0.45)",
          }}
        >
          <span>{timeLabel}</span>
          <span>DEC 25 · TRACK 01</span>
        </div>

        {/* Side-by-side Album Cover x Winter Star Emblem */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 44,
            marginBottom: 74,
          }}
        >
          <div
            style={{
              width: 224,
              height: 224,
              borderRadius: 12,
              overflow: "hidden",
              border: "1px solid rgba(255, 255, 255, 0.16)",
              boxShadow: "0 24px 60px rgba(0, 0, 0, 0.7)",
            }}
          >
            <Img
              src={staticFile("cover.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>

          <span
            style={{
              fontFamily: MONO_FONT,
              fontSize: 28,
              color: "rgba(255, 255, 255, 0.35)",
            }}
          >
            ×
          </span>

          <div
            style={{
              width: 224,
              height: 224,
              borderRadius: 12,
              backgroundColor: "#0e0e13",
              border: "1px solid rgba(255, 255, 255, 0.14)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 18,
              boxShadow: "0 24px 60px rgba(0, 0, 0, 0.65)",
            }}
          >
            <svg
              width="66"
              height="66"
              viewBox="0 0 64 64"
              style={{ transform: `rotate(${starRotate.toFixed(2)}deg)` }}
            >
              <path
                d="M32 4 C33 22 42 31 60 32 C42 33 33 42 32 60 C31 42 22 33 4 32 C22 31 31 22 32 4 Z"
                fill="#ffffff"
              />
            </svg>
            <span
              style={{
                fontFamily: MONO_FONT,
                fontSize: 13,
                letterSpacing: "0.28em",
                color: "rgba(255, 255, 255, 0.55)",
              }}
            >
              BLEACHERS
            </span>
          </div>
        </div>

        {/* Editorial Serif Main Title */}
        <div
          style={{
            opacity: titleOpacity,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: SERIF_FONT,
              fontSize: 64,
              fontWeight: 700,
              color: "#ffffff",
              letterSpacing: `${titleTracking.toFixed(3)}em`,
              lineHeight: 1.12,
              textTransform: "uppercase",
              marginLeft: `${titleTracking.toFixed(3)}em`,
            }}
          >
            MERRY CHRISTMAS
          </div>
          <div
            style={{
              marginTop: 18,
              fontFamily: SANS_FONT,
              fontSize: 18,
              fontWeight: 500,
              letterSpacing: "0.34em",
              color: "rgba(255, 255, 255, 0.52)",
              textTransform: "uppercase",
            }}
          >
            PLEASE DON&apos;T CALL · 60 FPS EDIT
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
