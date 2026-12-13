import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { LiveEqualizer } from "../components/LiveEqualizer";
import { SANS_FONT } from "../fonts";

const SCENE_GLOBAL_START = 1416; // 23.60s at 60fps

type Snowflake = {
  readonly id: number;
  readonly x: number;
  readonly startY: number;
  readonly speed: number;
  readonly size: number;
  readonly sway: number;
  readonly phase: number;
  readonly opacity: number;
};

function makeSnow(): readonly Snowflake[] {
  const list: Snowflake[] = [];
  let s = 122500;
  const rand = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  for (let i = 0; i < 42; i++) {
    list.push({
      id: i,
      x: 2 + rand() * 96,
      startY: -10 + rand() * 110,
      speed: 0.14 + rand() * 0.22,
      size: 4 + rand() * 8,
      sway: 10 + rand() * 24,
      phase: rand() * Math.PI * 2,
      opacity: 0.22 + rand() * 0.55,
    });
  }
  return list;
}

const SNOWFLAKES = makeSnow();

/**
 * Scene 9 (23.6s - 28.0s, DARK FINALE):
 * Iconic iOS Lock Screen "Friday, December 25 · 12:00" with falling snow
 * and frosted Live Activity Now Playing widget, matching Music UI Ala AE.mp4 (0:29-0:34).
 */
export const Scene9LockScreen: React.FC<{
  readonly audioFile: string;
}> = ({ audioFile }) => {
  const frame = useCurrentFrame();
  const globalFrame = SCENE_GLOBAL_START + frame;

  const phrase1 = interpolate(frame, [16, 62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const phrase2 = interpolate(frame, [54, 108], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const playerIn = interpolate(frame, [20, 74], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Gentle closing fade out right at end of 28s
  const endFade = interpolate(frame, [230, 264], [1, 0.85], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const camScale = interpolate(frame, [0, 264], [1.03, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 26%, #171d2c 0%, #0b0e15 54%, #050609 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        paddingTop: 340,
        paddingBottom: 310,
        fontFamily: SANS_FONT,
        opacity: endFade,
      }}
    >
      {/* Subtle blurred cover wallpaper reflection at top */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.14,
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile("cover.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "blur(55px) saturate(1.2)",
            transform: "scale(1.12)",
          }}
        />
      </div>

      {/* Falling winter snow at 60 FPS */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {SNOWFLAKES.map((sf) => {
          const y = (sf.startY + frame * sf.speed) % 112;
          const xOff = Math.sin(frame * 0.025 + sf.phase) * sf.sway;
          return (
            <div
              key={sf.id}
              style={{
                position: "absolute",
                left: `${sf.x}%`,
                top: `${y - 6}%`,
                width: sf.size,
                height: sf.size,
                borderRadius: "50%",
                backgroundColor: "#ffffff",
                opacity: sf.opacity,
                transform: `translate3d(${xOff.toFixed(1)}px, 0, 0)`,
                boxShadow: "0 0 10px rgba(255,255,255,0.6)",
              }}
            />
          );
        })}
      </AbsoluteFill>

      {/* Top Lock Screen Clock + Glowing Final Lyric (well below y=250 IG Story top UI) */}
      <div
        style={{
          position: "relative",
          textAlign: "center",
          transform: `scale(${camScale.toFixed(4)})`,
          zIndex: 2,
        }}
      >
        <div
          style={{
            fontSize: 30,
            fontWeight: 500,
            color: "rgba(255, 255, 255, 0.72)",
            letterSpacing: "0.01em",
          }}
        >
          Friday, December 25
        </div>

        <div
          style={{
            fontSize: 196,
            fontWeight: 700,
            color: "#ffffff",
            lineHeight: 0.96,
            letterSpacing: "-0.04em",
            marginTop: 12,
            textShadow: "0 18px 48px rgba(0, 0, 0, 0.45)",
          }}
        >
          12:00
        </div>

        {/* Poetic glowing lyric right below clock */}
        <div
          style={{
            marginTop: 54,
            fontSize: 44,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            lineHeight: 1.32,
          }}
        >
          <span
            style={{
              color: "#93c5fd",
              opacity: phrase1,
              textShadow: "0 0 28px rgba(147, 197, 253, 0.45)",
            }}
          >
            Merry Christmas,{" "}
          </span>
          <span
            style={{
              color: "#ffffff",
              opacity: phrase2,
              textShadow: "0 0 24px rgba(251, 113, 133, 0.45)",
            }}
          >
            please don&apos;t call
          </span>
        </div>
      </div>

      {/* Bottom Frosted iOS Lock Screen Live Activity Now-Playing Bar (safely above IG Story y=1660) */}
      <div
        style={{
          position: "relative",
          width: 820,
          padding: "24px 28px",
          borderRadius: 30,
          background:
            "linear-gradient(135deg, rgba(28, 30, 42, 0.88) 0%, rgba(16, 17, 24, 0.92) 100%)",
          border: "1px solid rgba(255, 255, 255, 0.14)",
          boxShadow: "0 28px 72px rgba(0, 0, 0, 0.62)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 22,
          opacity: playerIn,
          transform: `translateY(${interpolate(playerIn, [0, 1], [34, 0]).toFixed(1)}px)`,
          zIndex: 2,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, minWidth: 0 }}>
          <div
            style={{
              width: 78,
              height: 78,
              borderRadius: 16,
              overflow: "hidden",
              flexShrink: 0,
              border: "1px solid rgba(255,255,255,0.16)",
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
                fontSize: 23,
                fontWeight: 700,
                color: "#ffffff",
                letterSpacing: "-0.015em",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              Merry Christmas, Please Don&apos;t Call
            </div>
            <div
              style={{
                fontSize: 17,
                fontWeight: 500,
                color: "rgba(255,255,255,0.52)",
                marginTop: 4,
              }}
            >
              Bleachers · Do Not Disturb
            </div>
          </div>
        </div>

        {/* Real-time 60fps FFT spectrum inside Lock Screen player */}
        <div style={{ flexShrink: 0 }}>
          <LiveEqualizer
            globalFrame={globalFrame}
            audioFile={audioFile}
            barCount={12}
            barWidth={4.5}
            barGap={4}
            maxHeight={36}
            color="#fda4af"
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
