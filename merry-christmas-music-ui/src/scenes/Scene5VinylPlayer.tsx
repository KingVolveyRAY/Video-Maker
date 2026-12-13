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
import { MONO_FONT, SANS_FONT } from "../fonts";

const SCENE_GLOBAL_START = 702; // 11.70s at 60fps

/**
 * Scene 5 (11.7s - 16.0s, DARK MODE):
 * Frosted dark Spinning Vinyl Music Player + Real-Time 60fps FFT Equalizer
 * + Apple Music synced lyrics matching Music UI Ala AE.mp4 (0:13-0:15).
 * Lyric: "And the toughest part is that we both know"
 */
export const Scene5VinylPlayer: React.FC<{
  readonly audioFile: string;
}> = ({ audioFile }) => {
  const frame = useCurrentFrame();
  const globalFrame = SCENE_GLOBAL_START + frame;

  // Smooth continuous 60fps vinyl rotation (33 RPM feel)
  const vinylAngle = frame * 1.45;

  const camScale = interpolate(frame, [0, 276], [0.97, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  // Progressive word-by-word highlight synced across 4.3s (258 frames)
  const words = [
    { text: "And", at: 8 },
    { text: "the", at: 22 },
    { text: "toughest", at: 38 },
    { text: "part", at: 74 },
    { text: "is", at: 118 },
    { text: "that", at: 138 },
    { text: "we", at: 158 },
    { text: "both", at: 180 },
    { text: "know", at: 210 },
  ];

  const progressPct = interpolate(frame, [0, 276], [23, 27.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 46% 36%, #2b1019 0%, #140a0e 52%, #080608 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Warm vinyl crimson-amber backdrop aura */}
      <div
        style={{
          position: "absolute",
          top: 260,
          left: 160,
          width: 760,
          height: 760,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(225, 29, 72, 0.2) 0%, transparent 68%)",
          pointerEvents: "none",
        }}
      />

      {/* Centered IG Story vertical stack: Spinning Vinyl Player + Synced Lyrics */}
      <div
        style={{
          width: 860,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 56,
          transform: `translateY(-24px) scale(${camScale.toFixed(4)})`,
        }}
      >
        {/* Frosted Vinyl Player Card */}
        <div
          style={{
            width: 580,
            padding: "40px 42px 34px",
            borderRadius: 34,
            background:
              "linear-gradient(160deg, rgba(255,255,255,0.085) 0%, rgba(20,14,18,0.88) 100%)",
            border: "1px solid rgba(255, 255, 255, 0.13)",
            boxShadow:
              "0 36px 96px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255,255,255,0.14)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Spinning Vinyl Record with Cover Art Center */}
          <div
            style={{
              width: 300,
              height: 300,
              borderRadius: "50%",
              background:
                "repeating-radial-gradient(circle at center, #111114 0px, #111114 4px, #1c1c22 5px, #111114 6.5px)",
              boxShadow:
                "0 22px 54px rgba(0,0,0,0.75), inset 0 0 0 2px rgba(255,255,255,0.09)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              transform: `rotate(${vinylAngle.toFixed(2)}deg)`,
            }}
          >
            {/* Vinyl sheen highlight */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "50%",
                background:
                  "conic-gradient(from 0deg, transparent 0deg, rgba(255,255,255,0.11) 35deg, transparent 80deg, transparent 180deg, rgba(255,255,255,0.09) 215deg, transparent 260deg)",
              }}
            />
            {/* Cover Art Vinyl Label */}
            <div
              style={{
                width: 146,
                height: 146,
                borderRadius: "50%",
                overflow: "hidden",
                border: "3px solid rgba(255,255,255,0.16)",
                position: "relative",
              }}
            >
              <Img
                src={staticFile("cover.jpg")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              {/* Center spindle hole */}
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  backgroundColor: "#0c0a0d",
                  border: "2px solid rgba(255,255,255,0.3)",
                  transform: "translate(-50%, -50%)",
                }}
              />
            </div>
          </div>

          {/* Song metadata */}
          <div style={{ width: "100%", marginTop: 32 }}>
            <div
              style={{
                fontFamily: SANS_FONT,
                fontSize: 25,
                fontWeight: 700,
                color: "#ffffff",
                letterSpacing: "-0.02em",
              }}
            >
              Merry Christmas, Please Don&apos;t Call
            </div>
            <div
              style={{
                fontFamily: SANS_FONT,
                fontSize: 17,
                fontWeight: 500,
                color: "rgba(255,255,255,0.52)",
                marginTop: 5,
              }}
            >
              Bleachers
            </div>

            {/* Real-time 60fps FFT Equalizer */}
            <div style={{ marginTop: 22, display: "flex", justifyContent: "center" }}>
              <LiveEqualizer
                globalFrame={globalFrame}
                audioFile={audioFile}
                barCount={34}
                barWidth={7}
                barGap={6}
                maxHeight={46}
                color="#fb7185"
              />
            </div>

            {/* Scrubber bar */}
            <div style={{ marginTop: 20 }}>
              <div
                style={{
                  height: 5,
                  borderRadius: 99,
                  backgroundColor: "rgba(255,255,255,0.14)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${progressPct.toFixed(2)}%`,
                    height: "100%",
                    borderRadius: 99,
                    background: "linear-gradient(90deg, #fb7185 0%, #f43f5e 100%)",
                  }}
                />
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: 8,
                  fontFamily: MONO_FONT,
                  fontSize: 13,
                  color: "rgba(255,255,255,0.42)",
                }}
              >
                <span>0:49</span>
                <span>3:38</span>
              </div>
            </div>
          </div>
        </div>

        {/* Apple Music Synced Lyrics Block */}
        <div
          style={{
            width: 820,
            padding: "0 20px",
            fontFamily: SANS_FONT,
            textAlign: "left",
          }}
        >
          {/* Dimmed previous line */}
          <div
            style={{
              fontSize: 28,
              fontWeight: 600,
              color: "rgba(255, 255, 255, 0.24)",
              marginBottom: 18,
              letterSpacing: "-0.015em",
            }}
          >
            Running through the halls of your haunted home
          </div>

          {/* Active illuminated karaoke lyric */}
          <div
            style={{
              fontSize: 52,
              fontWeight: 800,
              lineHeight: 1.24,
              letterSpacing: "-0.025em",
              display: "flex",
              flexWrap: "wrap",
              gap: "0 14px",
            }}
          >
            {words.map((w, idx) => {
              const p = interpolate(frame, [w.at, w.at + 18], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.22, 1, 0.36, 1),
              });
              const opacity = 0.28 + p * 0.72;
              const yShift = (1 - p) * 6;
              return (
                <span
                  key={idx}
                  style={{
                    color: "#ffffff",
                    opacity,
                    transform: `translateY(${yShift.toFixed(1)}px)`,
                    textShadow:
                      p > 0.6 ? "0 0 26px rgba(251, 113, 133, 0.45)" : "none",
                  }}
                >
                  {w.text}
                </span>
              );
            })}
          </div>

          {/* Dimmed upcoming line */}
          <div
            style={{
              fontSize: 28,
              fontWeight: 600,
              color: "rgba(255, 255, 255, 0.2)",
              marginTop: 22,
              letterSpacing: "-0.015em",
            }}
          >
            What happened to you
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
