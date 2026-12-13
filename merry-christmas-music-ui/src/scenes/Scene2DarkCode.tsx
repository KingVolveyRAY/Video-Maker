import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { MONO_FONT, SANS_FONT } from "../fonts";

/**
 * Scene 2 (3.0s - 5.2s, DARK):
 * 3D tilted dark VS Code snippet matching Music UI Ala AE.mp4 (0:02-0:05).
 * Lyric: "But you should know"
 */
export const Scene2DarkCode: React.FC = () => {
  const frame = useCurrentFrame();

  const line2Full = "you.shouldKnow(";
  const line3Full = '"that I died slow"';

  const chars2 = Math.floor(
    interpolate(frame, [10, 56], [0, line2Full.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const chars3 = Math.floor(
    interpolate(frame, [56, 118], [0, line3Full.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  // Smooth 60fps 3D camera push-in & glide (zero jitter!)
  const camScale = interpolate(frame, [0, 150], [1.06, 1.24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });
  const camX = interpolate(frame, [0, 150], [34, -46], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.37, 0, 0.63, 1),
  });
  const camY = interpolate(frame, [0, 150], [18, -26], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.37, 0, 0.63, 1),
  });
  const rotZ = interpolate(frame, [0, 150], [-4.2, -2.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rotY = interpolate(frame, [0, 150], [-7.5, -2.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const typed2 = line2Full.slice(0, chars2);
  const typed3 = line3Full.slice(0, chars3);
  const showCaretOn3 = frame >= 56;
  const caretOpacity = Math.sin(frame * 0.22) > -0.3 ? 1 : 0.25;

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 45%, #16181f 0%, #0d0e12 60%, #07080a 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        perspective: 1400,
      }}
    >
      <div
        style={{
          width: 840,
          backgroundColor: "#14151a",
          borderRadius: 24,
          border: "1px solid rgba(255, 255, 255, 0.09)",
          boxShadow: "0 45px 120px rgba(0, 0, 0, 0.78)",
          overflow: "hidden",
          transformStyle: "preserve-3d",
          transform: `translate3d(${camX.toFixed(2)}px, ${camY.toFixed(2)}px, 0) scale(${camScale.toFixed(4)}) rotateX(4deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg)`,
        }}
      >
        {/* Minimal dark IDE tab bar */}
        <div
          style={{
            height: 46,
            backgroundColor: "#101116",
            borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 22px",
            fontFamily: MONO_FONT,
            fontSize: 13.5,
            color: "#6b7280",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 11, height: 11, borderRadius: "50%", backgroundColor: "#3f3f46" }} />
            <span style={{ width: 11, height: 11, borderRadius: "50%", backgroundColor: "#3f3f46" }} />
            <span style={{ width: 11, height: 11, borderRadius: "50%", backgroundColor: "#3f3f46" }} />
            <span style={{ marginLeft: 14, color: "#d4d4d8", fontWeight: 600 }}>
              december.ts
            </span>
          </div>
          <span>src / haunted_home.ts</span>
        </div>

        {/* Code Body */}
        <div
          style={{
            display: "flex",
            padding: "46px 34px 56px 26px",
            fontFamily: MONO_FONT,
            fontSize: 32,
            lineHeight: 1.75,
          }}
        >
          {/* Dimmed Explorer Sidebar Hint */}
          <div
            style={{
              width: 110,
              borderRight: "1px solid rgba(255, 255, 255, 0.05)",
              paddingRight: 18,
              marginRight: 24,
              fontFamily: SANS_FONT,
              fontSize: 12,
              color: "#52525b",
              lineHeight: 2.2,
              flexShrink: 0,
            }}
          >
            <div style={{ fontWeight: 700, letterSpacing: "0.1em", marginBottom: 8 }}>
              EXPLORER
            </div>
            <div style={{ color: "#a1a1aa" }}>▸ december.ts</div>
            <div>▸ halls.css</div>
            <div>▸ call.log</div>
          </div>

          {/* Monospace Lines */}
          <div style={{ flex: 1, whiteSpace: "pre" }}>
            <div style={{ display: "flex", gap: 22 }}>
              <span style={{ color: "#4b5563", width: 22 }}>1</span>
              <span>
                <span style={{ color: "#c084fc" }}>function</span>{" "}
                <span style={{ color: "#60a5fa" }}>december</span>
                <span style={{ color: "#9ca3af" }}>() {"{"}</span>
              </span>
            </div>

            <div style={{ display: "flex", gap: 22 }}>
              <span style={{ color: "#4b5563", width: 22 }}>2</span>
              <span style={{ paddingLeft: 32 }}>
                <span style={{ color: "#f8fafc" }}>{typed2.slice(0, 4)}</span>
                <span style={{ color: "#38bdf8" }}>{typed2.slice(4, 14)}</span>
                <span style={{ color: "#9ca3af" }}>{typed2.slice(14)}</span>
                {!showCaretOn3 ? (
                  <span
                    style={{
                      display: "inline-block",
                      width: 3,
                      height: 34,
                      backgroundColor: "#f43f5e",
                      verticalAlign: "middle",
                      marginLeft: 2,
                      opacity: caretOpacity,
                    }}
                  />
                ) : null}
              </span>
            </div>

            <div style={{ display: "flex", gap: 22 }}>
              <span style={{ color: "#4b5563", width: 22 }}>3</span>
              <span style={{ paddingLeft: 64 }}>
                <span style={{ color: "#fb7185", fontWeight: 600 }}>{typed3}</span>
                {showCaretOn3 ? (
                  <span
                    style={{
                      display: "inline-block",
                      width: 3,
                      height: 34,
                      backgroundColor: "#f43f5e",
                      verticalAlign: "middle",
                      marginLeft: 2,
                      opacity: caretOpacity,
                    }}
                  />
                ) : null}
              </span>
            </div>

            <div style={{ display: "flex", gap: 22 }}>
              <span style={{ color: "#4b5563", width: 22 }}>4</span>
              <span style={{ color: "#9ca3af" }}>{"  );"}</span>
            </div>

            <div style={{ display: "flex", gap: 22 }}>
              <span style={{ color: "#4b5563", width: 22 }}>5</span>
              <span style={{ color: "#9ca3af" }}>{"}"}</span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
