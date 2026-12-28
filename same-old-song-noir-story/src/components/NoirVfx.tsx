import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { FONTS } from "../fonts";
import { AudioSample60, cinematicFade, EASE, NOIR } from "../utils/motion";

interface RainProps {
  globalSec: number;
  intensity?: number;
  tint?: string;
}

const RAIN_DROPS = Array.from({ length: 42 }, (_, i) => {
  const seed = (i * 9301 + 49297) % 233280;
  const r1 = seed / 233280;
  const r2 = ((seed * 7 + 131) % 233280) / 233280;
  const r3 = ((seed * 13 + 719) % 233280) / 233280;
  return {
    x: r1 * 1180 - 50,
    y0: r2 * 1920,
    speed: 620 + r3 * 680,
    len: 38 + r3 * 64,
    alpha: 0.16 + r2 * 0.28,
    width: 1.2 + r3 * 1.4,
  };
});

/** 60 FPS Multi-Depth Diagonal Midnight Rain Streaks */
export const NoirRainLayer: React.FC<RainProps> = ({
  globalSec,
  intensity = 1,
  tint = NOIR.rainBlue,
}) => {
  if (intensity <= 0.02) return null;
  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      {RAIN_DROPS.map((d, idx) => {
        const travel = (d.y0 + globalSec * d.speed) % 2100 - 90;
        const driftX = d.x - (travel * 0.14);
        const wrappedX = ((driftX % 1180) + 1180) % 1180 - 50;
        return (
          <line
            key={idx}
            x1={wrappedX}
            y1={travel}
            x2={wrappedX - d.len * 0.14}
            y2={travel + d.len}
            stroke={tint}
            strokeWidth={d.width}
            strokeLinecap="round"
            opacity={d.alpha * intensity}
          />
        );
      })}
    </svg>
  );
};

const BOKEH_ORBS = Array.from({ length: 18 }, (_, i) => {
  const s1 = ((i * 4127 + 1013) % 9973) / 9973;
  const s2 = ((i * 7919 + 3307) % 9973) / 9973;
  const s3 = ((i * 2683 + 5501) % 9973) / 9973;
  return {
    x0: s1 * 1080,
    y0: s2 * 1920,
    r: 14 + s3 * 46,
    speedY: 16 + s1 * 28,
    ampX: 12 + s2 * 26,
    freq: 0.35 + s3 * 0.45,
    phase: s1 * Math.PI * 2,
    isAccent: i % 3 === 0,
  };
});

/** 60 FPS Floating Midnight Bokeh & Light Orbs pulsing softly with bass */
export const NoirBokehLayer: React.FC<{
  globalSec: number;
  audio: AudioSample60;
  primaryColor: string;
  accentColor: string;
  opacity?: number;
}> = ({ globalSec, audio, primaryColor, accentColor, opacity = 0.42 }) => {
  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      {BOKEH_ORBS.map((b, idx) => {
        const y = ((b.y0 - globalSec * b.speedY) % 2040 + 2040) % 2040 - 60;
        const x = b.x0 + Math.sin(globalSec * b.freq + b.phase) * b.ampX;
        const pulse = 1 + audio.bass * 0.18;
        const op =
          opacity *
          (0.45 + 0.55 * Math.sin(globalSec * 1.4 + b.phase)) *
          (0.8 + audio.rms * 0.35);
        return (
          <circle
            key={idx}
            cx={x}
            cy={y}
            r={b.r * pulse}
            fill={b.isAccent ? accentColor : primaryColor}
            opacity={Math.max(0.03, Math.min(0.45, op))}
          />
        );
      })}
    </svg>
  );
};

/** Passing Midnight Streetlight / Red Taillight Reflections for Backseat Scene */
export const CarLightSweepLayer: React.FC<{
  globalSec: number;
  audio: AudioSample60;
}> = ({ globalSec, audio }) => {
  const sweep1 = ((globalSec * 360) % 1800) - 360;
  const sweep2 = (((globalSec * 240) + 760) % 1800) - 360;

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <defs>
        <linearGradient id="car-gold-sweep" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={NOIR.champagne} stopOpacity="0" />
          <stop offset="50%" stopColor={NOIR.champagne} stopOpacity="0.22" />
          <stop offset="100%" stopColor={NOIR.champagne} stopOpacity="0" />
        </linearGradient>
        <linearGradient id="car-red-sweep" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={NOIR.crimson} stopOpacity="0" />
          <stop offset="50%" stopColor={NOIR.crimson} stopOpacity="0.26" />
          <stop offset="100%" stopColor={NOIR.crimson} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect
        x={sweep1}
        y={0}
        width={340}
        height={1920}
        fill="url(#car-gold-sweep)"
        transform="skewX(-14)"
        opacity={0.75 + audio.bass * 0.25}
      />
      <rect
        x={sweep2}
        y={0}
        width={280}
        height={1920}
        fill="url(#car-red-sweep)"
        transform="skewX(-14)"
        opacity={0.7 + audio.bass * 0.3}
      />
    </svg>
  );
};

/**
 * Diegetic Story Elements (100% Natural Cinematic Narrative)
 * All cards strictly placed inside IG Story Safe Zone (y = 340..1580)
 */
export const DiegeticStoryOverlay: React.FC<{
  globalSec: number;
  audio: AudioSample60;
}> = ({ globalSec, audio }) => {
  // 1. Minimalist Cinema Title Card during 0.15s - 3.35s beat opener
  const titleOp = cinematicFade(globalSec, 0.15, 3.35, 0.55);
  const titleY = interpolate(globalSec, [0.15, 1.0], [18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });

  // 2. Act I subtle film timestamp (3.6s - 11.4s)
  const stamp1Op = cinematicFade(globalSec, 3.6, 11.4, 0.5);

  // 3. Act II Live Vibrating Incoming Call HUD (12.6s - 20.1s: "now you ringin' up my phone")
  const callOp = cinematicFade(globalSec, 12.6, 20.1, 0.45);
  const buzzCycle = Math.sin(globalSec * 28);
  const isBuzzing = (globalSec % 2.0) < 0.72;
  const callJitterX = isBuzzing ? buzzCycle * 3.5 : 0;

  // 4. Act V & Act XI subtle live 12-band XO Equalizer
  const eqStageOp = cinematicFade(globalSec, 36.8, 43.6, 0.5);
  const eqVinylOp = cinematicFade(globalSec, 87.3, 95.1, 0.5);
  const eqOp = Math.max(eqStageOp, eqVinylOp);

  // 5. Act XII Closing Minimal Cinema Credit (101.2s - 107.6s)
  const outroOp = cinematicFade(globalSec, 101.2, 107.8, 0.75);

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Opening Cinema Title (0.15s - 3.35s) */}
      {titleOp > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 390,
            left: 80,
            right: 80,
            textAlign: "center",
            opacity: titleOp,
            transform: `translateY(${titleY}px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: "0.34em",
              color: NOIR.champagne,
              marginBottom: 12,
            }}
          >
            THE WEEKND
          </div>
          <div
            style={{
              fontFamily: FONTS.serifItalic,
              fontSize: 72,
              fontWeight: 700,
              letterSpacing: "0.02em",
              color: NOIR.white,
              textShadow: "0 10px 36px rgba(0, 0, 0, 0.85)",
              lineHeight: 1.05,
            }}
          >
            Same Old Song
          </div>
          <div
            style={{
              width: 110,
              height: 2,
              backgroundColor: NOIR.crimson,
              margin: "18px auto 0 auto",
            }}
          />
        </div>
      )}

      {/* Act I Subtle Cold Film Stamp (3.6s - 11.4s) */}
      {stamp1Op > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 344,
            left: 82,
            opacity: stamp1Op * 0.9,
            display: "flex",
            alignItems: "center",
            gap: 10,
            backgroundColor: "rgba(10, 13, 20, 0.72)",
            border: "1px solid rgba(147, 183, 216, 0.35)",
            borderRadius: 10,
            padding: "8px 16px",
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: 99,
              backgroundColor: NOIR.rainBlue,
            }}
          />
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 600,
              letterSpacing: "0.14em",
              color: NOIR.silverSoft,
            }}
          >
            8 MONTHS AGO • 02:47 AM
          </span>
        </div>
      )}

      {/* Act II Live Vibrating Incoming Call Glass Pill (12.6s - 20.1s) */}
      {callOp > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 348,
            left: 110,
            right: 110,
            opacity: callOp,
            transform: `translateX(${callJitterX}px)`,
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(11, 13, 19, 0.86)",
              border: `1.5px solid rgba(232, 201, 143, ${0.32 + audio.bass * 0.35})`,
              borderRadius: 22,
              padding: "16px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              boxShadow: "0 14px 40px rgba(0, 0, 0, 0.62)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              {/* Pulsing Crimson Call Dot */}
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 99,
                  backgroundColor: "rgba(215, 38, 61, 0.22)",
                  border: `1.5px solid ${NOIR.crimsonSoft}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: `scale(${1 + audio.bass * 0.12})`,
                }}
              >
                <div
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 99,
                    backgroundColor: NOIR.crimson,
                  }}
                />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 14,
                    fontWeight: 600,
                    letterSpacing: "0.14em",
                    color: NOIR.champagne,
                  }}
                >
                  INCOMING CALL • 02:14 AM
                </div>
                <div
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 22,
                    fontWeight: 700,
                    color: NOIR.white,
                    marginTop: 2,
                  }}
                >
                  Elena (Missed 4)
                </div>
              </div>
            </div>

            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: NOIR.crimsonSoft,
                backgroundColor: "rgba(215, 38, 61, 0.16)",
                border: `1px solid rgba(215, 38, 61, 0.45)`,
                borderRadius: 99,
                padding: "7px 14px",
              }}
            >
              RINGING...
            </div>
          </div>
        </div>
      )}

      {/* Subtle Live 12-Band XO Silver/Gold FFT Strip (Right-aligned in clean sky/mist space) */}
      {eqOp > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 336,
            right: 72,
            display: "flex",
            justifyContent: "flex-end",
            opacity: eqOp * 0.92,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              height: 40,
              padding: "7px 18px",
              borderRadius: 99,
              backgroundColor: "rgba(8, 10, 15, 0.78)",
              border: "1px solid rgba(232, 201, 143, 0.3)",
            }}
          >
            {audio.bands.map((val, idx) => (
              <div
                key={idx}
                style={{
                  width: 5,
                  height: Math.round(6 + val * 24),
                  borderRadius: 4,
                  backgroundColor:
                    eqVinylOp > eqStageOp
                      ? idx % 3 === 0
                        ? NOIR.crimsonSoft
                        : NOIR.silverSoft
                      : idx % 2 === 0
                      ? NOIR.champagne
                      : NOIR.white,
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Closing Minimal Cinema End Credit (101.2s - 107.8s) */}
      {outroOp > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 372,
            left: 80,
            right: 80,
            textAlign: "center",
            opacity: outroOp,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 15,
              fontWeight: 600,
              letterSpacing: "0.28em",
              color: NOIR.silverDim,
              marginBottom: 8,
            }}
          >
            ECHOES OF SILENCE • 2011
          </div>
          <div
            style={{
              fontFamily: FONTS.serifItalic,
              fontSize: 44,
              fontWeight: 700,
              color: NOIR.champagneBright,
              textShadow: "0 6px 24px rgba(0, 0, 0, 0.85)",
            }}
          >
            The Weeknd • Same Old Song
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
