import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { SANS_FONT } from "../fonts";

/**
 * Scene 6 (16.0s - 18.2s, DARK MODE):
 * 3D tilted iOS Control Center / Focus Do Not Disturb widgets matching Music UI Ala AE.mp4 (0:20-0:21).
 * Lyric: "What happened to you"
 */
export const Scene6ControlCenter: React.FC = () => {
  const frame = useCurrentFrame();

  const slider1Pct = interpolate(frame, [10, 74], [22, 76], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const slider2Pct = interpolate(frame, [42, 112], [18, 92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const camScale = interpolate(frame, [0, 150], [0.96, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });
  const rotY = interpolate(frame, [0, 150], [-8, -2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rotZ = interpolate(frame, [0, 150], [-3.5, -1.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const tileStyle: React.CSSProperties = {
    background:
      "linear-gradient(145deg, rgba(36, 38, 48, 0.92) 0%, rgba(20, 21, 28, 0.94) 100%)",
    border: "1px solid rgba(255, 255, 255, 0.11)",
    borderRadius: 34,
    boxShadow: "0 26px 64px rgba(0, 0, 0, 0.58)",
  };

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 45%, #121521 0%, #07080d 62%, #030306 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        perspective: 1400,
        fontFamily: SANS_FONT,
      }}
    >
      <div
        style={{
          width: 820,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 24,
          transformStyle: "preserve-3d",
          transform: `translateY(-24px) scale(${camScale.toFixed(4)}) rotateX(5deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg)`,
        }}
      >
        {/* Left Column: Connectivity + Focus Do Not Disturb */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {/* Connectivity + Lyric Tile */}
          <div style={{ ...tileStyle, padding: 32, height: 300, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ display: "flex", gap: 18 }}>
              {/* Airplane Mode Active */}
              <div
                style={{
                  width: 66,
                  height: 66,
                  borderRadius: "50%",
                  backgroundColor: "#2563eb",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 28,
                  color: "#ffffff",
                  boxShadow: "0 0 24px rgba(37, 99, 235, 0.55)",
                }}
              >
                ✈
              </div>
              {/* Cellular */}
              <div
                style={{
                  width: 66,
                  height: 66,
                  borderRadius: "50%",
                  backgroundColor: "#22c55e",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 24,
                  color: "#ffffff",
                }}
              >
                ◉
              </div>
              {/* Wi-Fi */}
              <div
                style={{
                  width: 66,
                  height: 66,
                  borderRadius: "50%",
                  backgroundColor: "rgba(255,255,255,0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 24,
                  color: "#94a3b8",
                }}
              >
                ◌
              </div>
            </div>

            <div>
              <div
                style={{
                  fontSize: 40,
                  fontWeight: 800,
                  color: "#ffffff",
                  letterSpacing: "-0.025em",
                  lineHeight: 1.12,
                }}
              >
                What happened
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontSize: 16,
                  color: "rgba(255, 255, 255, 0.45)",
                  fontWeight: 500,
                }}
              >
                Control Center · AirDrop Off
              </div>
            </div>
          </div>

          {/* Focus: Do Not Disturb Active */}
          <div
            style={{
              ...tileStyle,
              padding: "26px 30px",
              display: "flex",
              alignItems: "center",
              gap: 20,
              border: "1px solid rgba(168, 85, 247, 0.35)",
              boxShadow:
                "0 24px 60px rgba(0,0,0,0.55), 0 0 32px rgba(139, 92, 246, 0.22)",
            }}
          >
            <div
              style={{
                width: 62,
                height: 62,
                borderRadius: "50%",
                backgroundColor: "#7c3aed",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 28,
                color: "#ffffff",
              }}
            >
              ☾
            </div>
            <div>
              <div style={{ fontSize: 24, fontWeight: 700, color: "#ffffff" }}>
                Do Not Disturb
              </div>
              <div style={{ fontSize: 16, color: "#c4b5fd", marginTop: 3 }}>
                Calls Silenced · Dec 25
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Mini Now Playing + 2 Vertical Animated Sliders */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {/* Mini Now Playing Tile */}
          <div
            style={{
              ...tileStyle,
              padding: "22px 26px",
              display: "flex",
              alignItems: "center",
              gap: 18,
            }}
          >
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: 14,
                overflow: "hidden",
                flexShrink: 0,
              }}
            >
              <Img
                src={staticFile("cover.jpg")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#ffffff",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                Merry Christmas...
              </div>
              <div style={{ fontSize: 15, color: "rgba(255,255,255,0.5)", marginTop: 3 }}>
                Bleachers
              </div>
            </div>
          </div>

          {/* Two Vertical Glowing iOS Sliders */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, height: 312 }}>
            {/* Slider 1: "what happened" */}
            <div
              style={{
                ...tileStyle,
                position: "relative",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "flex-end",
                paddingBottom: 28,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: `${slider1Pct.toFixed(1)}%`,
                  backgroundColor: "#ffffff",
                }}
              />
              <div style={{ position: "relative", textAlign: "center", zIndex: 2 }}>
                <div
                  style={{
                    fontSize: 28,
                    fontWeight: 800,
                    color: "#0f172a",
                    lineHeight: 1.15,
                  }}
                >
                  what
                  <br />
                  happened
                </div>
                <div
                  style={{
                    fontSize: 16,
                    fontWeight: 700,
                    color: "#475569",
                    marginTop: 8,
                  }}
                >
                  {Math.round(slider1Pct)}%
                </div>
              </div>
            </div>

            {/* Slider 2: "to you" */}
            <div
              style={{
                ...tileStyle,
                position: "relative",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "flex-end",
                paddingBottom: 28,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: `${slider2Pct.toFixed(1)}%`,
                  background: "linear-gradient(180deg, #3b82f6 0%, #2563eb 100%)",
                  boxShadow: "0 0 36px rgba(59, 130, 246, 0.5)",
                }}
              />
              <div style={{ position: "relative", textAlign: "center", zIndex: 2 }}>
                <div
                  style={{
                    fontSize: 34,
                    fontWeight: 800,
                    color: "#ffffff",
                    lineHeight: 1.15,
                  }}
                >
                  to
                  <br />
                  you
                </div>
                <div
                  style={{
                    fontSize: 16,
                    fontWeight: 700,
                    color: "rgba(255,255,255,0.85)",
                    marginTop: 8,
                  }}
                >
                  {Math.round(slider2Pct)}%
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
