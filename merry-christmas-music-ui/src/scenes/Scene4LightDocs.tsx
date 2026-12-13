import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { SANS_FONT, SERIF_FONT } from "../fonts";

type Petal = {
  readonly id: number;
  readonly x: number;
  readonly startY: number;
  readonly speed: number;
  readonly size: number;
  readonly rotStart: number;
  readonly rotSpeed: number;
  readonly sway: number;
  readonly phase: number;
  readonly isCrimson: boolean;
};

function createPetals(): readonly Petal[] {
  const out: Petal[] = [];
  let s = 25122026;
  const rand = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  for (let i = 0; i < 24; i++) {
    out.push({
      id: i,
      x: 5 + rand() * 90,
      startY: -12 - rand() * 50,
      speed: 0.36 + rand() * 0.38,
      size: 14 + rand() * 20,
      rotStart: rand() * 360,
      rotSpeed: (rand() - 0.5) * 2.2,
      sway: 18 + rand() * 34,
      phase: rand() * Math.PI * 2,
      isCrimson: i % 3 !== 0,
    });
  }
  return out;
}

const PETALS = createPetals();

/**
 * Scene 4 (7.4s - 11.7s, BRIGHT LIGHT MODE!):
 * Luminous white Word / Google Docs editorial page matching Music UI Ala AE.mp4 (0:10-0:12).
 * Lyric: "Running through the halls of your haunted home"
 */
export const Scene4LightDocs: React.FC = () => {
  const frame = useCurrentFrame();

  const part1 = "Running through the halls of your ";
  const part2 = "haunted home";
  const full = part1 + part2;

  const visibleCount = Math.floor(
    interpolate(frame, [16, 215], [0, full.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const shown1 = full.slice(0, Math.min(visibleCount, part1.length));
  const shown2 =
    visibleCount > part1.length ? full.slice(part1.length, visibleCount) : "";

  const showSquiggle = visibleCount >= full.length - 2;
  const caretOpacity = Math.sin(frame * 0.2) > -0.25 ? 1 : 0.15;

  // Silky 60fps 3D editorial camera tracking across the bright white page
  const scale = interpolate(frame, [0, 276], [1.02, 1.18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });
  const panX = interpolate(frame, [0, 276], [30, -32], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.37, 0, 0.63, 1),
  });
  const rotZ = interpolate(frame, [0, 276], [-3.2, -1.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Crimson petals & snow start gently drifting once "halls" / "haunted home" arrives
  const petalOpacity = interpolate(frame, [95, 145], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 42%, #ffffff 0%, #f1f5f9 65%, #e2e8f0 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        perspective: 1500,
      }}
    >
      {/* Tilted bright white Word / Docs page */}
      <div
        style={{
          width: 880,
          height: 1120,
          backgroundColor: "#ffffff",
          borderRadius: 20,
          border: "1px solid #cbd5e1",
          boxShadow:
            "0 35px 90px rgba(15, 23, 42, 0.14), 0 8px 24px rgba(15, 23, 42, 0.06)",
          overflow: "hidden",
          transform: `translate3d(${panX.toFixed(2)}px, -24px, 0) scale(${scale.toFixed(4)}) rotateX(3deg) rotateY(-2deg) rotateZ(${rotZ.toFixed(2)}deg)`,
        }}
      >
        {/* Classic Word blue title ribbon */}
        <div
          style={{
            height: 44,
            background: "linear-gradient(90deg, #1d4ed8 0%, #2563eb 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 24px",
            color: "#ffffff",
            fontFamily: SANS_FONT,
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          <span>Document1.docx — Saved</span>
          <span style={{ opacity: 0.85 }}>Dec 25</span>
        </div>

        {/* Light toolbar tabs */}
        <div
          style={{
            height: 46,
            backgroundColor: "#f8fafc",
            borderBottom: "1px solid #e2e8f0",
            display: "flex",
            alignItems: "center",
            gap: 28,
            padding: "0 28px",
            fontFamily: SANS_FONT,
            fontSize: 14.5,
            color: "#475569",
            fontWeight: 500,
          }}
        >
          <span
            style={{
              color: "#1d4ed8",
              fontWeight: 700,
              borderBottom: "2.5px solid #2563eb",
              paddingBottom: 11,
              marginTop: 12,
            }}
          >
            Home
          </span>
          <span>Insert</span>
          <span>Draw</span>
          <span>Design</span>
          <span>Layout</span>
        </div>

        {/* Subtle page ruler */}
        <div
          style={{
            height: 22,
            backgroundColor: "#f1f5f9",
            borderBottom: "1px solid #e2e8f0",
          }}
        />

        {/* Editorial Serif Writing Area */}
        <div
          style={{
            padding: "160px 84px",
            fontFamily: SERIF_FONT,
            fontSize: 64,
            fontWeight: 600,
            lineHeight: 1.38,
            color: "#0f172a",
            letterSpacing: "-0.015em",
          }}
        >
          <span>{shown1}</span>
          {shown2.length > 0 ? (
            <span
              style={{
                color: "#be123c",
                position: "relative",
                display: "inline-block",
              }}
            >
              {shown2}
              {showSquiggle ? (
                <svg
                  width="100%"
                  height="8"
                  viewBox="0 0 120 8"
                  preserveAspectRatio="none"
                  style={{ position: "absolute", left: 0, bottom: 2 }}
                >
                  <path
                    d="M0 5 Q 5 0, 10 5 T 20 5 T 30 5 T 40 5 T 50 5 T 60 5 T 70 5 T 80 5 T 90 5 T 100 5 T 110 5 T 120 5"
                    fill="none"
                    stroke="#e11d48"
                    strokeWidth="2.4"
                  />
                </svg>
              ) : null}
            </span>
          ) : null}
          <span
            style={{
              display: "inline-block",
              width: 3,
              height: 62,
              backgroundColor: "#0f172a",
              marginLeft: 4,
              verticalAlign: "middle",
              opacity: caretOpacity,
            }}
          />
        </div>
      </div>

      {/* Floating crimson rose petals & winter flakes across the bright white page */}
      {petalOpacity > 0.01 ? (
        <AbsoluteFill style={{ pointerEvents: "none", opacity: petalOpacity }}>
          {PETALS.map((p) => {
            const t = Math.max(0, frame - 90);
            const y = p.startY + t * p.speed;
            const xOff = Math.sin(t * 0.04 + p.phase) * p.sway;
            const rot = p.rotStart + t * p.rotSpeed;
            if (y < -15 || y > 112) return null;

            return (
              <div
                key={p.id}
                style={{
                  position: "absolute",
                  left: `${p.x}%`,
                  top: `${y}%`,
                  width: p.size,
                  height: p.isCrimson ? p.size * 0.72 : p.size * 0.65,
                  borderRadius: p.isCrimson
                    ? "65% 35% 60% 40% / 55% 45% 55% 45%"
                    : "50%",
                  background: p.isCrimson
                    ? "radial-gradient(circle at 35% 30%, #fb7185 0%, #be123c 75%, #881337 100%)"
                    : "radial-gradient(circle, rgba(148,163,184,0.55) 0%, rgba(203,213,225,0.2) 100%)",
                  transform: `translate3d(${xOff.toFixed(1)}px, 0, 0) rotate(${rot.toFixed(1)}deg)`,
                  boxShadow: p.isCrimson
                    ? "0 8px 18px rgba(190, 18, 60, 0.25)"
                    : "none",
                }}
              />
            );
          })}
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
