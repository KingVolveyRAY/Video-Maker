import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import {
  DROP_FRAME,
  OUTRO_FRAME,
  TOTAL_FRAMES,
  getBeatImpulse,
  getLetterboxHeight,
  getMajorImpact,
  getSilenceBreathIntensity,
} from "../timeline";

type CinemaAtmosphereProps = {
  readonly bassEnergy: number;
};

/**
 * Global 35mm Anamorphic Post-Processing Layer:
 * - Dynamic beat-reactive crimson/gold halation edge glow
 * - Horizontal anamorphic lens flare streaks strictly on major impact downbeats
 * - Exact 150ms silence-gap shutter punctuation
 * - Ultra-subtle 35mm animated optical film grain
 * - Dynamic cinema letterbox curtains (safe for IG Story in Act I & III, slams open on drop!)
 * - Clean fade-from-black intro & fade-to-black outro
 */
export const CinemaAtmosphere: React.FC<CinemaAtmosphereProps> = ({ bassEnergy }) => {
  const frame = useCurrentFrame();

  const letterboxH = getLetterboxHeight(frame);
  const beatImpulse = getBeatImpulse(frame, 12);
  const majorImpact = getMajorImpact(frame, 20);
  const silenceTension = getSilenceBreathIntensity(frame);

  const isDropAct = frame >= DROP_FRAME && frame < OUTRO_FRAME;

  // Dynamic anamorphic crimson halation breathing along edges during drop
  const halationOpacity = isDropAct
    ? Math.min(0.62, 0.14 + bassEnergy * 0.42 + beatImpulse * 0.24)
    : interpolate(frame, [0, 120, OUTRO_FRAME, TOTAL_FRAMES], [0.06, 0.18, 0.22, 0.08], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  // Sleek horizontal anamorphic lens flare streak ONLY on major 4-beat impacts
  const flareStreakOpacity = majorImpact * (frame === DROP_FRAME || Math.abs(frame - DROP_FRAME) < 20 ? 0.92 : 0.56);
  const flareStreakScaleX = interpolate(majorImpact, [0, 1], [0.4, 1.35]);

  // Subtle deterministic film grain shift every 2 frames (30fps organic film cadence)
  const grainSeed = Math.floor(frame / 2);
  const grainOffsetX = ((grainSeed * 37) % 120) - 60;
  const grainOffsetY = ((grainSeed * 53) % 120) - 60;

  // Opening fade-in from deep obsidian black & closing fade-out to obsidian black
  const introBlackout = interpolate(frame, [0, 38], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const outroBlackout = interpolate(frame, [TOTAL_FRAMES - 68, TOTAL_FRAMES - 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  // Split-second pre-drop breath (frames 891..895 -> crisp shutter-flash anticipation right before DROP!)
  const preDropWhiteFlare = interpolate(frame, [880, 892, 895, 896], [0, 0.72, 0.92, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* 1. Cinema Deep Edge Vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 78% 72% at 50% 50%, rgba(0,0,0,0) 44%, rgba(6,1,2,0.52) 82%, rgba(2,0,1,0.88) 100%)",
        }}
      />

      {/* 2. Beat-Reactive 35mm Crimson / Gold Halation Edge Glow */}
      <AbsoluteFill
        style={{
          opacity: halationOpacity,
          mixBlendMode: "screen",
          background:
            frame >= OUTRO_FRAME
              ? "radial-gradient(ellipse 95% 42% at 50% 100%, rgba(255,165,68,0.48) 0%, transparent 72%)"
              : "radial-gradient(ellipse 100% 30% at 50% 0%, rgba(245,30,58,0.48) 0%, transparent 72%), radial-gradient(ellipse 100% 34% at 50% 100%, rgba(255,48,38,0.55) 0%, transparent 72%)",
        }}
      />

      {/* 3. Horizontal Anamorphic Lens Flare Streak on Major Downbeats */}
      {flareStreakOpacity > 0.02 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            opacity: flareStreakOpacity,
            mixBlendMode: "screen",
          }}
        >
          <div
            style={{
              width: 1080,
              height: 16,
              scale: `${flareStreakScaleX} 1`,
              background:
                "linear-gradient(90deg, transparent 0%, rgba(255,40,68,0.55) 22%, rgba(255,245,232,0.98) 50%, rgba(255,40,68,0.55) 78%, transparent 100%)",
              filter: "blur(6px)",
            }}
          />
          <div
            style={{
              position: "absolute",
              width: 1080,
              height: 2,
              scale: `${flareStreakScaleX * 1.1} 1`,
              background:
                "linear-gradient(90deg, transparent 5%, rgba(255,220,210,0.95) 50%, transparent 95%)",
            }}
          />
        </AbsoluteFill>
      )}

      {/* 4. Exact 150ms Silence-Gap Cinema Shutter Punctuation */}
      {silenceTension > 0.05 && (
        <AbsoluteFill
          style={{
            opacity: silenceTension * 0.42,
            background:
              "radial-gradient(circle at 50% 50%, rgba(255,240,235,0.22) 0%, rgba(12,0,3,0.92) 72%)",
          }}
        />
      )}

      {/* 5. Pre-Drop Blinding Flare Build Flash */}
      {preDropWhiteFlare > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: preDropWhiteFlare,
            mixBlendMode: "screen",
            background:
              "radial-gradient(circle at 50% 48%, rgba(255,250,240,1) 0%, rgba(255,120,75,0.7) 45%, rgba(200,18,40,0.2) 85%)",
          }}
        />
      )}

      {/* 6. Subtle 35mm Organic Film Grain (pure SVG turbulence, deterministic & lightweight) */}
      <AbsoluteFill
        style={{
          opacity: 0.065,
          mixBlendMode: "overlay",
          overflow: "hidden",
        }}
      >
        <svg
          width="1240"
          height="2080"
          style={{
            position: "absolute",
            left: -80 + grainOffsetX,
            top: -80 + grainOffsetY,
          }}
        >
          <filter id="cinemaGrain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.72"
              numOctaves="2"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#cinemaGrain)" />
        </svg>
      </AbsoluteFill>

      {/* 7. Dynamic Anamorphic Cinema Letterbox Curtains */}
      {letterboxH > 0.5 && (
        <>
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: letterboxH,
              backgroundColor: "#040102",
              borderBottom: "1px solid rgba(255, 225, 215, 0.14)",
              boxShadow: "0 18px 40px rgba(0, 0, 0, 0.85)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: letterboxH,
              backgroundColor: "#040102",
              borderTop: "1px solid rgba(255, 225, 215, 0.14)",
              boxShadow: "0 -18px 40px rgba(0, 0, 0, 0.85)",
            }}
          />
        </>
      )}

      {/* 8. Opening & Closing Obsidian Cinema Blackout Fades */}
      {Math.max(introBlackout, outroBlackout) > 0.005 && (
        <AbsoluteFill
          style={{
            backgroundColor: "#030102",
            opacity: Math.max(introBlackout, outroBlackout),
          }}
        />
      )}
    </AbsoluteFill>
  );
};
