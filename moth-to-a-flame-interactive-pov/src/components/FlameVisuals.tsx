import React from "react";
import { FLAME, getAudioAt, seeded } from "../utils/motion";
import { FONTS } from "../fonts";

/**
 * Multi-layered audio-reactive editorial flame SVG.
 * Uses unique `idPrefix` so overlapping scene transitions never collide SVG defs.
 */
export const LivingFlameEmblem: React.FC<{
  x: number;
  y: number;
  scale?: number;
  globalSec: number;
  idPrefix: string;
  intensity?: number;
}> = ({ x, y, scale = 1, globalSec, idPrefix, intensity = 1 }) => {
  const { bass, rms } = getAudioAt(globalSec);
  const sway1 = Math.sin(globalSec * 5.8) * 10 + Math.sin(globalSec * 11.3) * 4;
  const sway2 = Math.cos(globalSec * 7.4) * 7;
  const stretch = 1 + (bass * 0.24 + rms * 0.14) * intensity;
  const glowR = 230 * (0.92 + bass * 0.28 * intensity);

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <radialGradient id={`${idPrefix}Halo`} cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor={FLAME.gold} stopOpacity={0.55 * intensity} />
          <stop offset="45%" stopColor={FLAME.crimson} stopOpacity={0.28 * intensity} />
          <stop offset="100%" stopColor={FLAME.obsidian} stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`${idPrefix}Outer`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={FLAME.crimsonDeep} />
          <stop offset="55%" stopColor={FLAME.crimson} />
          <stop offset="100%" stopColor={FLAME.ember} />
        </linearGradient>
        <linearGradient id={`${idPrefix}Mid`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={FLAME.ember} />
          <stop offset="65%" stopColor={FLAME.gold} />
          <stop offset="100%" stopColor={FLAME.goldHot} />
        </linearGradient>
      </defs>

      <circle cx={0} cy={-40} r={glowR} fill={`url(#${idPrefix}Halo)`} />

      {/* Outer crimson flame tongue */}
      <g transform={`scale(1, ${stretch.toFixed(4)})`}>
        <path
          d={`M 0 110 C -88 100 -104 16 -52 -56 C -26 -94 -8 -148 ${sway1.toFixed(1)} -212 C 34 -144 64 -92 80 -34 C 102 36 74 102 0 110 Z`}
          fill={`url(#${idPrefix}Outer)`}
        />
        {/* Middle molten gold tongue */}
        <path
          d={`M 0 98 C -56 88 -66 26 -30 -28 C -14 -56 -2 -98 ${sway2.toFixed(1)} -146 C 22 -94 42 -56 50 -14 C 62 34 46 92 0 98 Z`}
          fill={`url(#${idPrefix}Mid)`}
        />
        {/* Incandescent ivory core */}
        <path
          d={`M 0 84 C -26 78 -30 34 -12 -6 C -4 -26 2 -52 ${(sway2 * 0.5).toFixed(1)} -82 C 12 -46 22 -24 24 6 C 28 42 20 80 0 84 Z`}
          fill={FLAME.goldHot}
          opacity={0.95}
        />
      </g>
    </g>
  );
};

/**
 * Intricate geometric midnight moth with continuous wing-flap kinematics.
 */
export const ArtDecoMoth: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotationDeg?: number;
  globalSec: number;
  flapSpeed?: number;
  opacity?: number;
  glow?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  rotationDeg = 0,
  globalSec,
  flapSpeed = 14,
  opacity = 1,
  glow = true,
}) => {
  const wingFactor = 0.42 + 0.58 * Math.abs(Math.cos(globalSec * flapSpeed));

  return (
    <g
      transform={`translate(${x}, ${y}) rotate(${rotationDeg.toFixed(2)}) scale(${scale})`}
      opacity={opacity}
    >
      {glow && (
        <circle cx={0} cy={0} r={88} fill={FLAME.gold} opacity={0.14} />
      )}
      <g transform={`scale(${wingFactor.toFixed(4)}, 1)`}>
        {/* Left Upper Wing */}
        <path
          d="M -6 -10 C -38 -56 -108 -68 -124 -28 C -134 -2 -94 26 -14 14 Z"
          fill={FLAME.charcoal}
          stroke={FLAME.gold}
          strokeWidth={3.5}
        />
        <path
          d="M -18 -8 C -46 -38 -88 -42 -98 -22 C -104 -6 -76 12 -22 6 Z"
          fill={FLAME.crimson}
          opacity={0.82}
        />
        <circle cx={-66} cy={-16} r={11} fill={FLAME.goldHot} />
        <circle cx={-66} cy={-16} r={5} fill={FLAME.obsidian} />

        {/* Right Upper Wing */}
        <path
          d="M 6 -10 C 38 -56 108 -68 124 -28 C 134 -2 94 26 14 14 Z"
          fill={FLAME.charcoal}
          stroke={FLAME.gold}
          strokeWidth={3.5}
        />
        <path
          d="M 18 -8 C 46 -38 88 -42 98 -22 C 104 -6 76 12 22 6 Z"
          fill={FLAME.crimson}
          opacity={0.82}
        />
        <circle cx={66} cy={-16} r={11} fill={FLAME.goldHot} />
        <circle cx={66} cy={-16} r={5} fill={FLAME.obsidian} />

        {/* Left Lower Wing */}
        <path
          d="M -8 10 C -62 18 -84 56 -56 76 C -34 90 -10 56 -5 24 Z"
          fill={FLAME.surface}
          stroke={FLAME.ember}
          strokeWidth={3}
        />
        {/* Right Lower Wing */}
        <path
          d="M 8 10 C 62 18 84 56 56 76 C 34 90 10 56 5 24 Z"
          fill={FLAME.surface}
          stroke={FLAME.ember}
          strokeWidth={3}
        />
      </g>

      {/* Moth Body & Antennae */}
      <ellipse cx={0} cy={6} rx={7} ry={34} fill={FLAME.goldHot} stroke={FLAME.obsidian} strokeWidth={2} />
      <circle cx={0} cy={-28} r={7.5} fill={FLAME.gold} />
      <path d="M -3 -34 Q -18 -54 -28 -52" fill="none" stroke={FLAME.goldHot} strokeWidth={2.5} strokeLinecap="round" />
      <path d="M 3 -34 Q 18 -54 28 -52" fill="none" stroke={FLAME.goldHot} strokeWidth={2.5} strokeLinecap="round" />
    </g>
  );
};

/**
 * Continuous ember spark particle field drifting smoothly across globalSec.
 */
export const EmberSparkField: React.FC<{
  globalSec: number;
  count?: number;
  opacity?: number;
}> = ({ globalSec, count = 28, opacity = 0.85 }) => {
  const { bass } = getAudioAt(globalSec);
  return (
    <g opacity={opacity}>
      {Array.from({ length: count }).map((_, i) => {
        const xBase = seeded(i * 41 + 1) * 1080;
        const speedY = 55 + seeded(i * 41 + 2) * 110;
        const phase = seeded(i * 41 + 3) * 1980;
        const y = 1960 - ((globalSec * speedY + phase) % 2000);
        const driftX = Math.sin(globalSec * (1.2 + seeded(i * 41 + 4) * 1.5) + i) * 34;
        const x = ((xBase + driftX) % 1080 + 1080) % 1080;
        const r = (1.8 + seeded(i * 41 + 5) * 3.4) * (1 + bass * 0.35);
        const alpha = (0.3 + 0.7 * (0.5 + 0.5 * Math.sin(globalSec * 4.5 + i * 2))) * (y > 220 ? 1 : y / 220);
        const color = i % 3 === 0 ? FLAME.goldHot : i % 3 === 1 ? FLAME.gold : FLAME.crimson;

        return (
          <circle key={i} cx={x} cy={y} r={r} fill={color} opacity={Math.max(0, alpha)} />
        );
      })}
    </g>
  );
};

/**
 * Real-time 24-bar radial spectrum driven by actual extracted FFT BANDS_12 data.
 */
export const RadialFlameEQ: React.FC<{
  cx: number;
  cy: number;
  innerRadius: number;
  maxBarLen: number;
  globalSec: number;
  opacity?: number;
}> = ({ cx, cy, innerRadius, maxBarLen, globalSec, opacity = 1 }) => {
  const { bands, bass } = getAudioAt(globalSec);
  const totalBars = 24;
  const rotDeg = globalSec * 14;

  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${rotDeg.toFixed(2)})`} opacity={opacity}>
      <circle
        cx={0}
        cy={0}
        r={innerRadius - 10}
        fill="none"
        stroke={FLAME.borderHot}
        strokeWidth={2}
      />
      {Array.from({ length: totalBars }).map((_, i) => {
        const bandIdx = i < 12 ? i : 23 - i;
        const val = Math.max(0.08, bands[bandIdx]);
        const len = 14 + val * maxBarLen * (0.85 + bass * 0.35);
        const angleRad = (i / totalBars) * Math.PI * 2;
        const x1 = Math.cos(angleRad) * innerRadius;
        const y1 = Math.sin(angleRad) * innerRadius;
        const x2 = Math.cos(angleRad) * (innerRadius + len);
        const y2 = Math.sin(angleRad) * (innerRadius + len);
        const color = val > 0.65 ? FLAME.goldHot : val > 0.38 ? FLAME.gold : FLAME.crimson;

        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={color}
            strokeWidth={7}
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
};

/**
 * Sleek Midnight Mobile POV Container Frame (inside IG safe zone).
 */
export const PhoneStageCard: React.FC<{
  timeLabel: string;
  statusTag?: string;
  accentColor?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ timeLabel, statusTag, accentColor = FLAME.crimson, children, style }) => {
  return (
    <div
      style={{
        width: 840,
        borderRadius: 42,
        backgroundColor: "rgba(18, 13, 15, 0.94)",
        border: `1.5px solid rgba(255, 224, 194, 0.16)`,
        boxShadow: "0 28px 80px rgba(0, 0, 0, 0.72)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        ...style,
      }}
    >
      {/* Realistic Top OS Status Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "22px 34px 16px",
          borderBottom: "1px solid rgba(255, 224, 194, 0.08)",
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 23,
            fontWeight: 700,
            color: FLAME.ivory,
            letterSpacing: "0.04em",
          }}
        >
          {timeLabel}
        </div>
        {statusTag && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontFamily: FONTS.mono,
              fontSize: 19,
              fontWeight: 700,
              color: accentColor,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor: accentColor,
              }}
            />
            {statusTag}
          </div>
        )}
        {/* Minimal signal + battery glyph */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 16 }}>
            {[6, 10, 13, 16].map((h, i) => (
              <div
                key={i}
                style={{
                  width: 4,
                  height: h,
                  borderRadius: 1.5,
                  backgroundColor: FLAME.ivory,
                  opacity: 0.85,
                }}
              />
            ))}
          </div>
          <div
            style={{
              width: 34,
              height: 16,
              borderRadius: 4,
              border: `1.5px solid ${FLAME.ivory}`,
              padding: 2,
              display: "flex",
              alignItems: "center",
            }}
          >
            <div
              style={{
                width: "26%",
                height: "100%",
                borderRadius: 1.5,
                backgroundColor: FLAME.crimson,
              }}
            />
          </div>
        </div>
      </div>

      {/* Main Stage Body */}
      <div style={{ padding: "30px 36px 36px" }}>{children}</div>
    </div>
  );
};
