import React from "react";
import { DAHLIA, mix } from "../utils/motion";

export interface AnimeExpr {
  /** -1 sad, 0 neutral, 1 warm smile */
  smile?: number;
  /** 0 closed, 1 open */
  eyeOpen?: number;
  /** 0 downward peaceful/sleepy, 1 happy upward curve */
  closedCurve?: number;
  /** 0..1 worried/longing angled brows */
  browSad?: number;
  /** 0..1 glistening tears */
  tear?: number;
  /** pupil gaze offset X (-5..5) */
  gazeX?: number;
  /** pupil gaze offset Y (-3..3) */
  gazeY?: number;
  /** cheek blush 0..1 */
  blush?: number;
}

const INK = DAHLIA.ink;

/**
 * Handcrafted Multi-Layer Botanical Crimson Dahlia Blossom
 * Three concentric sculpted petal rings + golden stamen + veined emerald leaves.
 */
export const DahliaFlower: React.FC<{
  x: number;
  y: number;
  scale?: number;
  bloom?: number;
  globalSec: number;
  withStem?: boolean;
  stemHeight?: number;
  hueVariant?: "crimson" | "marigold" | "rose";
  rotation?: number;
}> = ({
  x,
  y,
  scale = 1,
  bloom = 1,
  globalSec,
  withStem = false,
  stemHeight = 140,
  hueVariant = "crimson",
  rotation = 0,
}) => {
  const breathe = 1 + Math.sin(globalSec * 2.2 + x * 0.01) * 0.028;
  const sway = Math.sin(globalSec * 1.65 + y * 0.01) * 3.5;

  const outerColor =
    hueVariant === "marigold"
      ? "#C96A14"
      : hueVariant === "rose"
        ? "#A8244B"
        : DAHLIA.crimsonDeep;
  const midColor =
    hueVariant === "marigold"
      ? DAHLIA.marigold
      : hueVariant === "rose"
        ? "#E64974"
        : DAHLIA.crimson;
  const innerColor =
    hueVariant === "marigold"
      ? DAHLIA.amberWarm
      : hueVariant === "rose"
        ? DAHLIA.roseSoft
        : DAHLIA.crimsonHot;

  const outerCount = 12;
  const midCount = 10;
  const innerCount = 8;

  const outerSpread = mix(0.28, 1.0, bloom);
  const midSpread = mix(0.22, 1.0, bloom);
  const innerSpread = mix(0.18, 1.0, bloom);

  return (
    <g
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${(rotation + sway).toFixed(2)}) scale(${(scale * breathe).toFixed(3)})`}
    >
      {withStem && (
        <g>
          <path
            d={`M 0 12 Q -10 ${(stemHeight * 0.5).toFixed(1)} 4 ${stemHeight.toFixed(1)}`}
            fill="none"
            stroke="#1F503C"
            strokeWidth={7}
            strokeLinecap="round"
          />
          <path
            d={`M 0 12 Q -10 ${(stemHeight * 0.5).toFixed(1)} 4 ${stemHeight.toFixed(1)}`}
            fill="none"
            stroke={INK}
            strokeWidth={2.2}
            strokeLinecap="round"
            opacity={0.45}
          />
          {/* Veined Emerald Botanical Leaves */}
          <path
            d={`M -4 ${(stemHeight * 0.48).toFixed(1)} C -44 ${(stemHeight * 0.34).toFixed(1)} -66 ${(stemHeight * 0.44).toFixed(1)} -72 ${(stemHeight * 0.62).toFixed(1)} C -46 ${(stemHeight * 0.68).toFixed(1)} -18 ${(stemHeight * 0.62).toFixed(1)} -4 ${(stemHeight * 0.48).toFixed(1)} Z`}
            fill="#1D4B38"
            stroke={INK}
            strokeWidth={2.6}
          />
          <path
            d={`M -8 ${(stemHeight * 0.5).toFixed(1)} Q -38 ${(stemHeight * 0.52).toFixed(1)} -64 ${(stemHeight * 0.59).toFixed(1)}`}
            fill="none"
            stroke="#4F8A6E"
            strokeWidth={2}
            strokeLinecap="round"
          />
          <path
            d={`M 1 ${(stemHeight * 0.66).toFixed(1)} C 38 ${(stemHeight * 0.54).toFixed(1)} 62 ${(stemHeight * 0.62).toFixed(1)} 66 ${(stemHeight * 0.8).toFixed(1)} C 40 ${(stemHeight * 0.85).toFixed(1)} 16 ${(stemHeight * 0.78).toFixed(1)} 1 ${(stemHeight * 0.66).toFixed(1)} Z`}
            fill="#173D2D"
            stroke={INK}
            strokeWidth={2.6}
          />
          <path
            d={`M 6 ${(stemHeight * 0.68).toFixed(1)} Q 34 ${(stemHeight * 0.7).toFixed(1)} 58 ${(stemHeight * 0.77).toFixed(1)}`}
            fill="none"
            stroke="#4F8A6E"
            strokeWidth={2}
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Warm Soft Halo */}
      <circle cx={0} cy={0} r={54 * outerSpread} fill={innerColor} opacity={0.18} />

      {/* Outer Ring of Pointed Dahlia Petals */}
      {Array.from({ length: outerCount }).map((_, i) => {
        const deg = (i * 360) / outerCount;
        return (
          <g key={`o-${i}`} transform={`rotate(${deg.toFixed(1)}) scale(${outerSpread.toFixed(3)})`}>
            <path
              d="M 0 0 C -11 -16 -14 -40 0 -54 C 14 -40 11 -16 0 0 Z"
              fill={outerColor}
              stroke={INK}
              strokeWidth={2.2}
            />
          </g>
        );
      })}

      {/* Middle Velvet Ring */}
      {Array.from({ length: midCount }).map((_, i) => {
        const deg = (i * 360) / midCount + 18;
        return (
          <g key={`m-${i}`} transform={`rotate(${deg.toFixed(1)}) scale(${midSpread.toFixed(3)})`}>
            <path
              d="M 0 0 C -10 -12 -12 -32 0 -42 C 12 -32 10 -12 0 0 Z"
              fill={midColor}
              stroke={INK}
              strokeWidth={2}
            />
            <path
              d="M 0 -8 L 0 -34"
              stroke={innerColor}
              strokeWidth={1.6}
              strokeLinecap="round"
              opacity={0.55}
            />
          </g>
        );
      })}

      {/* Inner Luminous Petals */}
      {Array.from({ length: innerCount }).map((_, i) => {
        const deg = (i * 360) / innerCount + 9;
        return (
          <g key={`in-${i}`} transform={`rotate(${deg.toFixed(1)}) scale(${innerSpread.toFixed(3)})`}>
            <path
              d="M 0 0 C -7 -9 -8 -22 0 -28 C 8 -22 7 -9 0 0 Z"
              fill={innerColor}
              stroke={INK}
              strokeWidth={1.6}
            />
          </g>
        );
      })}

      {/* Golden Stamen Heart */}
      <circle cx={0} cy={0} r={10.5 * innerSpread} fill={DAHLIA.marigold} stroke={INK} strokeWidth={2} />
      <circle cx={-2} cy={-2} r={5 * innerSpread} fill={DAHLIA.amberWarm} />
      <circle cx={3} cy={2} r={2.2 * innerSpread} fill={DAHLIA.cream} opacity={0.9} />
    </g>
  );
};

/**
 * Hanging Carved Javanese Joglo Brass Lantern
 */
export const JogloLantern: React.FC<{
  x: number;
  y: number;
  cordLength?: number;
  scale?: number;
  globalSec: number;
  phase?: number;
  glowBoost?: number;
}> = ({ x, y, cordLength = 90, scale = 1, globalSec, phase = 0, glowBoost = 0 }) => {
  const swing = Math.sin(globalSec * 1.45 + phase) * 4.5;
  const glowR = 76 + glowBoost * 28 + Math.sin(globalSec * 3.1 + phase) * 5;

  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${swing.toFixed(2)}) scale(${scale})`}>
      <line x1={0} y1={0} x2={0} y2={cordLength} stroke="#3D291C" strokeWidth={3.5} />
      <g transform={`translate(0, ${cordLength})`}>
        {/* Ambient Marigold Aura */}
        <circle cx={0} cy={38} r={glowR} fill={DAHLIA.marigold} opacity={0.22 + glowBoost * 0.16} />
        <circle cx={0} cy={38} r={glowR * 0.52} fill={DAHLIA.amberWarm} opacity={0.35 + glowBoost * 0.2} />
        {/* Brass Roof Cap */}
        <path d="M -28 8 Q 0 -10 28 8 L 22 14 L -22 14 Z" fill="#5C3A21" stroke={INK} strokeWidth={3} />
        <circle cx={0} cy={-3} r={5} fill={DAHLIA.marigold} stroke={INK} strokeWidth={2} />
        {/* Glowing Amber Lantern Body */}
        <path
          d="M -22 14 L -27 56 Q 0 66 27 56 L 22 14 Z"
          fill="#FFBE42"
          stroke={INK}
          strokeWidth={3.2}
        />
        <path d="M -13 16 L -16 56 L 16 56 L 13 16 Z" fill="#FFF3C4" opacity={0.78} />
        {/* Decorative Javanese Lattice Bars */}
        <line x1={-10} y1={14} x2={-12} y2={58} stroke="#5C3A21" strokeWidth={2.5} />
        <line x1={10} y1={14} x2={12} y2={58} stroke="#5C3A21" strokeWidth={2.5} />
        <path d="M -24 35 Q 0 42 24 35" fill="none" stroke="#5C3A21" strokeWidth={2.2} />
        {/* Bottom Tassel & Finial */}
        <path d="M -16 58 L 16 58 L 8 67 L -8 67 Z" fill="#5C3A21" stroke={INK} strokeWidth={2.6} />
        <path d="M 0 67 L 0 88" stroke={DAHLIA.crimson} strokeWidth={4} strokeLinecap="round" />
      </g>
    </g>
  );
};

/**
 * BANYU: Handcrafted Sculpted Anime-Editorial Male Protagonist
 * Warm sculpted jawline, wind-animated dark-espresso hair, luminous amber eyes with auto-blink,
 * Javanese cream-linen overshirt or emerald batik kemeja, and expressive poses.
 */
export const BanyuCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  globalSec: number;
  wind?: number;
  expr?: AnimeExpr;
  outfit?: "linen" | "batik";
  pose?: "idle" | "holdDahlia" | "handChest" | "reachOut" | "lanternRelease";
  rimLight?: "marigold" | "crimson" | "sage";
}> = ({
  x,
  y,
  scale = 1,
  flipX = false,
  globalSec,
  wind = 1,
  expr = {},
  outfit = "linen",
  pose = "idle",
  rimLight = "marigold",
}) => {
  const {
    smile = 0.1,
    eyeOpen = 0.96,
    closedCurve = 0.3,
    browSad = 0.1,
    tear = 0,
    gazeX = 0,
    gazeY = 0,
    blush = 0.22,
  } = expr;

  const breath = Math.sin(globalSec * 2.05) * 3.0;
  const hairWave = Math.sin(globalSec * (2.3 + wind * 0.85)) * (4.2 * wind);
  const headTilt = Math.sin(globalSec * 1.15) * 1.7;

  const rimCol =
    rimLight === "crimson"
      ? DAHLIA.crimsonHot
      : rimLight === "sage"
        ? DAHLIA.sageSoft
        : DAHLIA.amberWarm;

  const blinkCycle = (globalSec * 0.26 + 0.15) % 1;
  const blink = blinkCycle > 0.962 ? Math.sin(((blinkCycle - 0.962) / 0.038) * Math.PI) : 0;
  const effEye = Math.max(0, eyeOpen * (1 - blink * 0.93));

  const mouthY = 27;
  const mouthCtrlY = mouthY + smile * 10;

  const outerShirt = outfit === "batik" ? "#163B2C" : "#EFE3CE";
  const innerTee = outfit === "batik" ? "#261B16" : "#B84C29";
  const sleeveColor = outfit === "batik" ? "#163B2C" : "#EFE3CE";
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const maskId = `banyu-fade-${uid}`;

  return (
    <g
      transform={`translate(${x.toFixed(1)}, ${(y + breath).toFixed(2)}) scale(${flipX ? -scale : scale}, ${scale})`}
    >
      <defs>
        <linearGradient id={maskId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={1} />
          <stop offset="82%" stopColor="#FFFFFF" stopOpacity={1} />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
        </linearGradient>
        <mask id={`${maskId}-m`}>
          <rect x={-260} y={-240} width={520} height={630} fill={`url(#${maskId})`} />
        </mask>
      </defs>

      <g mask={`url(#${maskId}-m)`}>
      {/* Warm Atmospheric Aura Behind Silhouette */}
      <circle cx={0} cy={38} r={152} fill={rimCol} opacity={0.11} />

      {/* Lower Waist & Tailored Dark Javanese Trousers (No Hard Floating Cutoff!) */}
      <path
        d="M -94 268 L -90 385 L 90 385 L 94 268 Z"
        fill="#16151C"
        stroke={INK}
        strokeWidth={4}
      />
      <line x1={0} y1={288} x2={0} y2={385} stroke={INK} strokeWidth={3} opacity={0.65} />

      {/* Torso & Sculpted Shoulders */}
      <path
        d="M -88 82 C -108 124 -112 204 -102 284 L 102 284 C 112 204 108 124 88 82 C 58 64 28 58 0 58 C -28 58 -58 64 -88 82 Z"
        fill={outerShirt}
        stroke={INK}
        strokeWidth={4.4}
      />

      {outfit === "linen" ? (
        <g>
          {/* Terracotta Inner Tee + Linen Overshirt Lapels */}
          <path d="M -29 60 L 0 120 L 29 60 L 23 284 L -23 284 Z" fill={innerTee} stroke={INK} strokeWidth={3.4} />
          <path d="M -32 62 L -56 96 L -28 120 Z" fill="#DFCEB3" stroke={INK} strokeWidth={3.1} strokeLinejoin="round" />
          <path d="M 32 62 L 56 96 L 28 120 Z" fill="#DFCEB3" stroke={INK} strokeWidth={3.1} strokeLinejoin="round" />
          {/* Pocket with Subtle Marigold Batik Trim */}
          <rect x={36} y={136} width={38} height={42} rx={6} fill="#E4D4BA" stroke={INK} strokeWidth={2.6} />
          <line x1={38} y1={146} x2={72} y2={146} stroke={DAHLIA.terracotta} strokeWidth={3} />
          <circle cx={55} cy={156} r={3} fill={DAHLIA.marigold} />
        </g>
      ) : (
        <g>
          {/* Modern Forest-Emerald Javanese Batik Kemeja */}
          <path d="M -18 62 L -18 284 L 18 284 L 18 62 Z" fill="#1F4F3B" stroke={INK} strokeWidth={2.8} />
          {/* Subtle Kawung Diamond Motif Down Center Placket */}
          {[92, 134, 176, 218, 258].map((py, idx) => (
            <g key={idx} transform={`translate(0, ${py})`}>
              <path d="M 0 -10 L 9 0 L 0 10 L -9 0 Z" fill={DAHLIA.marigold} opacity={0.78} />
              <circle cx={0} cy={0} r={2.4} fill={DAHLIA.crimsonHot} />
            </g>
          ))}
          <path d="M -36 62 L 0 96 L 36 62" fill="none" stroke={DAHLIA.marigold} strokeWidth={3.4} opacity={0.85} />
        </g>
      )}

      {/* Warm Rim Light Along Shoulders */}
      <path d="M -84 86 C -102 128 -105 188 -101 250" fill="none" stroke={rimCol} strokeWidth={4.8} strokeLinecap="round" opacity={0.82} />
      <path d="M 84 86 C 102 128 105 188 101 250" fill="none" stroke={DAHLIA.crimsonHot} strokeWidth={3.4} strokeLinecap="round" opacity={0.48} />

      {/* Neck & Collarbone Shadow */}
      <path d="M -21 32 L -21 74 Q 0 88 21 74 L 21 32 Z" fill={DAHLIA.skinShadow} stroke={INK} strokeWidth={3.8} />
      <path d="M -19 46 Q 0 58 19 46" fill="#B9845E" opacity={0.55} />

      {/* Sculpted Head */}
      <g transform={`rotate(${headTilt.toFixed(2)})`}>
        <ellipse cx={-63} cy={-4} rx={9.5} ry={15} fill={DAHLIA.skinShadow} stroke={INK} strokeWidth={3.5} />
        <ellipse cx={63} cy={-4} rx={9.5} ry={15} fill={DAHLIA.skinShadow} stroke={INK} strokeWidth={3.5} />

        {/* Crisp Masculine Tapered Nape Hair (Clean Short Male Cut Behind Ears) */}
        <path
          d="M -64 -52 C -68 -24 -64 -8 -58 4 L 58 4 C 64 -8 68 -24 64 -52 C 60 -114 36 -132 0 -132 C -36 -132 -60 -114 -64 -52 Z"
          fill="#201412"
          stroke={INK}
          strokeWidth={4}
        />

        {/* Sculpted Anime Face Contour */}
        <path
          d="M -62 -38 C -64 12 -44 48 0 56 C 44 48 64 12 62 -38 C 60 -88 36 -112 0 -112 C -36 -112 -60 -88 -62 -38 Z"
          fill={DAHLIA.skinMain}
          stroke={INK}
          strokeWidth={4.2}
        />
        {/* Luminous Rim Light Along Jawline */}
        <path d="M -54 -22 C -56 12 -40 38 -8 48" fill="none" stroke={rimCol} strokeWidth={4} strokeLinecap="round" opacity={0.62} />

        {/* Warm Cheek Blush */}
        <ellipse cx={-34} cy={13} rx={12} ry={5.8} fill={DAHLIA.crimsonHot} opacity={blush * 0.34} />
        <ellipse cx={34} cy={13} rx={12} ry={5.8} fill={DAHLIA.crimsonHot} opacity={blush * 0.34} />

        {/* Multi-Layer Luminous Anime Eyes */}
        {[-27, 27].map((ex, i) => (
          <g key={i} transform={`translate(${ex}, -10)`}>
            {effEye > 0.16 ? (
              <>
                <ellipse cx={0} cy={0} rx={13.5} ry={11.5 * effEye} fill="#FFFDF9" />
                <ellipse cx={gazeX} cy={gazeY} rx={8.6} ry={9.2 * effEye} fill="#2E1A14" />
                {/* Glowing Warm Amber Lower Iris Reflection */}
                <ellipse cx={gazeX} cy={gazeY + 3.2 * effEye} rx={5.8} ry={3.4 * effEye} fill={DAHLIA.marigold} opacity={0.82} />
                <circle cx={gazeX} cy={gazeY} r={3.8 * Math.min(1, effEye + 0.2)} fill={INK} />
                {/* Dual Crisp Specular Catchlights */}
                <circle cx={gazeX - 3.4} cy={gazeY - 3.5 * effEye} r={3.0} fill="#FFFFFF" />
                <circle cx={gazeX + 3.2} cy={gazeY + 2.2 * effEye} r={1.6} fill="#FFFFFF" opacity={0.85} />
                {/* Styled Upper Eyelash */}
                <path
                  d={`M -15 ${(-6 * effEye).toFixed(1)} Q 0 ${(-16 * effEye).toFixed(1)} 15 ${(-6 * effEye).toFixed(1)}`}
                  fill="none"
                  stroke={INK}
                  strokeWidth={4.6}
                  strokeLinecap="round"
                />
              </>
            ) : (
              <path
                d={`M -14 1 Q 0 ${mix(8, -9, closedCurve).toFixed(1)} 14 1`}
                fill="none"
                stroke={INK}
                strokeWidth={4.2}
                strokeLinecap="round"
              />
            )}

            {/* Optional Glistening Tear */}
            {tear > 0.08 && (
              <g opacity={tear}>
                <ellipse cx={0} cy={9} rx={8.5} ry={2.8} fill="#D8F3FF" opacity={0.85} />
                <path
                  d={`M ${i === 0 ? -4 : 4} 12 Q ${i === 0 ? -7 : 7} ${(21 + (globalSec * 24) % 22).toFixed(1)} ${i === 0 ? -3 : 3} ${(27 + (globalSec * 24) % 22).toFixed(1)}`}
                  fill="none"
                  stroke="#E8F8FF"
                  strokeWidth={3.1}
                  strokeLinecap="round"
                />
              </g>
            )}
          </g>
        ))}

        {/* Expressive Angled Eyebrows */}
        <path
          d={`M -44 ${(-28 + browSad * 8).toFixed(1)} Q -27 ${(-36 - browSad * 2).toFixed(1)} -12 ${(-29 - browSad * 7).toFixed(1)}`}
          fill="none"
          stroke="#211411"
          strokeWidth={3.9}
          strokeLinecap="round"
        />
        <path
          d={`M 12 ${(-29 - browSad * 7).toFixed(1)} Q 27 ${(-36 - browSad * 2).toFixed(1)} 44 ${(-28 + browSad * 8).toFixed(1)}`}
          fill="none"
          stroke="#211411"
          strokeWidth={3.9}
          strokeLinecap="round"
        />

        {/* Subtle Anime Nose Bridge & Shadow */}
        <path d="M -2 -2 L -5 10 L 2 11" fill="none" stroke="#BA825B" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />

        {/* Expressive Mouth */}
        <path
          d={`M -15 ${mouthY} Q 0 ${mouthCtrlY.toFixed(1)} 15 ${mouthY}`}
          fill="none"
          stroke="#592A22"
          strokeWidth={3.6}
          strokeLinecap="round"
        />
        {smile > 0.45 && (
          <path
            d={`M -11 ${(mouthY + 1).toFixed(1)} Q 0 ${(mouthCtrlY + 3).toFixed(1)} 11 ${(mouthY + 1).toFixed(1)}`}
            fill="#FFFDF9"
            opacity={0.75}
          />
        )}

        {/* Tousled Handsome Layered Masculine Hair with 60 FPS Wind Motion */}
        <path
          d={`M -66 -32 C -74 -84 -54 -128 -6 -136 C 24 -140 62 -118 70 -72 C 74 -54 70 -34 62 -24 C 58 -54 44 -74 26 -80 C 32 -56 24 -34 ${(14 + hairWave * 0.4).toFixed(1)} -22 C 12 -48 2 -68 -10 -76 C -4 -48 -12 -26 ${(-20 + hairWave * 0.55).toFixed(1)} -18 C -24 -46 -38 -64 -48 -70 C -50 -48 -56 -32 ${(-62 + hairWave * 0.4).toFixed(1)} -18 Z`}
          fill="#261816"
          stroke={INK}
          strokeWidth={4.1}
          strokeLinejoin="round"
        />
        {/* Crisp Masculine Sideburns & Tousled Crown Tufts */}
        <path
          d={`M -62 -34 L ${(-60 + hairWave * 0.25).toFixed(1)} -4 L -52 -16`}
          fill="#261816"
          stroke={INK}
          strokeWidth={3}
          strokeLinejoin="round"
        />
        <path
          d={`M 62 -34 L ${(60 + hairWave * 0.25).toFixed(1)} -4 L 52 -16`}
          fill="#261816"
          stroke={INK}
          strokeWidth={3}
          strokeLinejoin="round"
        />
        <path
          d={`M -28 -128 Q ${(-10 + hairWave * 0.6).toFixed(1)} -144 12 -134`}
          fill="none"
          stroke="#261816"
          strokeWidth={8}
          strokeLinecap="round"
        />
        {/* Silky Sunlit Hair Sheen */}
        <path
          d="M -38 -106 Q -8 -118 28 -104"
          fill="none"
          stroke={rimCol}
          strokeWidth={4.4}
          strokeLinecap="round"
          opacity={0.65}
        />
      </g>

      {/* Expressive Character Poses with Connected Sleeves */}
      {pose === "holdDahlia" && (
        <g transform={`translate(56, ${(152 + Math.sin(globalSec * 2.1) * 4).toFixed(1)})`}>
          {/* Foreground Crimson Dahlia Held Carefully */}
          <DahliaFlower x={26} y={-86} scale={0.92} bloom={1} globalSec={globalSec} withStem stemHeight={116} />
          {/* Sleeve & Forearm Connecting Naturally from Right Shoulder */}
          <path
            d="M 42 -48 C 52 -12 52 24 38 46 L -12 50 L -16 24 L 18 18 C 22 -4 18 -26 10 -46 Z"
            fill={sleeveColor}
            stroke={INK}
            strokeWidth={3.6}
            strokeLinejoin="round"
          />
          {/* Hand Clasping Stem */}
          <path
            d="M -18 26 C 2 14 26 12 36 22 C 42 32 34 46 18 50 L -22 52 Z"
            fill={DAHLIA.skinMain}
            stroke={INK}
            strokeWidth={3.5}
          />
          <path d="M 6 24 Q 20 26 30 22" fill="none" stroke={INK} strokeWidth={2.2} opacity={0.55} />
        </g>
      )}

      {pose === "handChest" && (
        <g transform={`translate(-14, ${(138 + Math.sin(globalSec * 2.8) * 3).toFixed(1)})`}>
          {/* Connected Sleeve from Left Shoulder */}
          <path
            d="M -76 -26 C -84 22 -74 62 -46 82 L -14 66 L -34 32 C -46 14 -50 -6 -48 -28 Z"
            fill={sleeveColor}
            stroke={INK}
            strokeWidth={3.6}
            strokeLinejoin="round"
          />
          <path
            d="M -46 52 C -30 18 -6 4 18 8 C 32 12 34 28 22 38 C 4 46 -18 58 -34 74 Z"
            fill={DAHLIA.skinMain}
            stroke={INK}
            strokeWidth={3.6}
          />
          <path d="M 6 16 L 22 20" stroke={INK} strokeWidth={2.2} strokeLinecap="round" opacity={0.55} />
          <path d="M 2 26 L 18 29" stroke={INK} strokeWidth={2.2} strokeLinecap="round" opacity={0.55} />
        </g>
      )}

      {pose === "reachOut" && (
        <g transform={`translate(78, ${(142 + Math.sin(globalSec * 1.9) * 5).toFixed(1)})`}>
          <path
            d="M -16 -36 L 44 10 L 30 42 L -30 26 Z"
            fill={sleeveColor}
            stroke={INK}
            strokeWidth={3.6}
            strokeLinejoin="round"
          />
          <path
            d="M 20 12 C 46 2 72 -4 94 2 C 106 6 102 22 88 26 C 62 34 36 38 14 44 Z"
            fill={DAHLIA.skinMain}
            stroke={INK}
            strokeWidth={3.6}
          />
        </g>
      )}

      {pose === "lanternRelease" && (
        <g transform={`translate(62, ${(124 + Math.sin(globalSec * 1.7) * 5).toFixed(1)})`}>
          {/* Glowing Dahlia River Lantern Held in Palms */}
          <circle cx={22} cy={-20} r={54} fill={DAHLIA.marigold} opacity={0.28} />
          <path d="M -8 6 L 52 6 L 44 24 L 0 24 Z" fill="#8E3B2E" stroke={INK} strokeWidth={3} />
          <path d="M 0 -30 L 44 -30 L 50 6 L -6 6 Z" fill="#FFE6A3" stroke={INK} strokeWidth={3} opacity={0.92} />
          <DahliaFlower x={22} y={-14} scale={0.44} bloom={1} globalSec={globalSec} />
          {/* Sleeve & Gentle Cupping Hand */}
          <path d="M -32 10 L 14 22 L 10 46 L -38 42 Z" fill={sleeveColor} stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
          <path d="M -6 24 C 8 18 32 20 46 26 C 44 40 20 46 -6 44 Z" fill={DAHLIA.skinMain} stroke={INK} strokeWidth={3.4} />
        </g>
      )}
      </g>
    </g>
  );
};

/**
 * DAHLIA: Handcrafted Sculpted Anime-Editorial Female Protagonist
 * Flowing wind-animated dark chestnut hair, signature crimson Dahlia tucked behind ear,
 * sparkling multi-layer anime eyes, modern botanical kebaya/cardigan or crimson garden dress.
 */
export const DahliaCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  globalSec: number;
  wind?: number;
  expr?: AnimeExpr;
  outfit?: "kebayaModern" | "gardenDress";
  pose?: "idle" | "smileGarden" | "turnBack" | "reachHand" | "umbrellaWalk";
  rimLight?: "marigold" | "crimson" | "sage";
}> = ({
  x,
  y,
  scale = 1,
  flipX = false,
  globalSec,
  wind = 1,
  expr = {},
  outfit = "kebayaModern",
  pose = "idle",
  rimLight = "marigold",
}) => {
  const {
    smile = 0.55,
    eyeOpen = 0.96,
    closedCurve = 0.72,
    browSad = 0.05,
    tear = 0,
    gazeX = 0,
    gazeY = 0,
    blush = 0.42,
  } = expr;

  const breath = Math.sin(globalSec * 2.15 + 1.1) * 2.8;
  const hairWave = Math.sin(globalSec * (2.2 + wind * 0.9) + 0.6) * (7.5 * wind);
  const headTilt = Math.sin(globalSec * 1.25 + 0.8) * 2.2;

  const rimCol =
    rimLight === "crimson"
      ? DAHLIA.crimsonHot
      : rimLight === "sage"
        ? DAHLIA.sageSoft
        : DAHLIA.amberWarm;

  const blinkCycle = (globalSec * 0.29 + 0.52) % 1;
  const blink = blinkCycle > 0.96 ? Math.sin(((blinkCycle - 0.96) / 0.04) * Math.PI) : 0;
  const effEye = Math.max(0, eyeOpen * (1 - blink * 0.93));

  const mouthY = 25;
  const mouthCtrlY = mouthY + smile * 10;
  const sleeveColor = outfit === "kebayaModern" ? "#F6ECDC" : "#B83249";
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const maskId = `dahlia-fade-${uid}`;

  return (
    <g
      transform={`translate(${x.toFixed(1)}, ${(y + breath).toFixed(2)}) scale(${flipX ? -scale : scale}, ${scale})`}
    >
      <defs>
        <linearGradient id={maskId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={1} />
          <stop offset="82%" stopColor="#FFFFFF" stopOpacity={1} />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
        </linearGradient>
        <mask id={`${maskId}-m`}>
          <rect x={-260} y={-240} width={520} height={630} fill={`url(#${maskId})`} />
        </mask>
      </defs>

      <g mask={`url(#${maskId}-m)`}>
      {/* Radiant Backlight Aura */}
      <circle cx={0} cy={30} r={156} fill={rimCol} opacity={0.14} />

      {/* Flowing Long Back Hair Waves (Animated with Wind!) */}
      <path
        d={`M -74 -58 C -98 16 ${(-104 + hairWave * 1.3).toFixed(1)} 124 ${(-84 + hairWave * 1.8).toFixed(1)} 234 C -40 248 40 248 ${(84 + hairWave * 1.5).toFixed(1)} 234 C ${(104 + hairWave * 1.1).toFixed(1)} 124 98 16 74 -58 C 62 -118 36 -132 0 -132 C -36 -132 -62 -118 -74 -58 Z`}
        fill="#2B1815"
        stroke={INK}
        strokeWidth={4.2}
      />
      {/* Warm Chestnut Hair Highlights */}
      <path
        d={`M -68 24 Q ${(-82 + hairWave).toFixed(1)} 110 ${(-64 + hairWave * 1.4).toFixed(1)} 198`}
        fill="none"
        stroke="#5A332B"
        strokeWidth={6}
        strokeLinecap="round"
        opacity={0.7}
      />
      <path
        d={`M 68 24 Q ${(82 + hairWave * 0.9).toFixed(1)} 110 ${(64 + hairWave * 1.2).toFixed(1)} 198`}
        fill="none"
        stroke={rimCol}
        strokeWidth={4}
        strokeLinecap="round"
        opacity={0.45}
      />

      {/* Umbrella Behind Head When Walking in Rain */}
      {pose === "umbrellaWalk" && (
        <g transform="translate(20, -142)">
          <line x1={0} y1={0} x2={0} y2={245} stroke="#3B2E36" strokeWidth={5} />
          <path
            d="M -154 24 C -118 -68 118 -68 154 24 Q 112 8 76 22 Q 38 6 0 22 Q -38 6 -76 22 Q -112 8 -154 24 Z"
            fill="rgba(229, 238, 250, 0.34)"
            stroke={DAHLIA.cream}
            strokeWidth={3.5}
          />
          <path d="M 0 -46 Q -56 -22 -76 22" fill="none" stroke={DAHLIA.cream} strokeWidth={2.2} opacity={0.65} />
          <path d="M 0 -46 Q 56 -22 76 22" fill="none" stroke={DAHLIA.cream} strokeWidth={2.2} opacity={0.65} />
        </g>
      )}

      {/* Flowing Lower Skirt / Batik Kain Extension (No Floating Half-Body Cutoff!) */}
      <path
        d="M -88 272 C -104 316 -110 356 -114 390 L 114 390 C 110 356 104 316 88 272 Z"
        fill={outfit === "kebayaModern" ? "#5E3228" : "#9E263D"}
        stroke={INK}
        strokeWidth={4}
      />
      {outfit === "kebayaModern" && (
        <path d="M -88 286 Q 0 302 88 286" fill="none" stroke={DAHLIA.marigold} strokeWidth={4} opacity={0.85} />
      )}

      {/* Torso & Graceful Shoulders */}
      {outfit === "kebayaModern" ? (
        <g>
          <path
            d="M -76 80 C -94 124 -96 202 -90 282 L 90 282 C 96 202 94 124 76 80 C 48 64 24 58 0 58 C -24 58 -48 64 -76 80 Z"
            fill="#F6ECDC"
            stroke={INK}
            strokeWidth={4.2}
          />
          {/* Delicate Sage Botanical V-Neck Trim */}
          <path d="M -30 60 L 0 132 L 30 60 L 22 280 L -22 280 Z" fill="#D9E4DA" stroke={INK} strokeWidth={3} />
          <path d="M -30 60 L 0 132 L 30 60" fill="none" stroke={DAHLIA.marigold} strokeWidth={4.5} strokeLinejoin="round" />
          {/* Crimson Dahlia Brooch at Collar */}
          <circle cx={0} cy={132} r={10} fill={DAHLIA.crimson} stroke={INK} strokeWidth={2.4} />
          <circle cx={0} cy={132} r={4} fill={DAHLIA.amberWarm} />
        </g>
      ) : (
        <g>
          {/* Velvet Crimson-Terracotta Garden Dress + Soft Cream Shawl */}
          <path
            d="M -76 80 C -94 126 -98 204 -92 282 L 92 282 C 98 204 94 126 76 80 C 48 64 24 58 0 58 C -24 58 -48 64 -76 80 Z"
            fill="#B83249"
            stroke={INK}
            strokeWidth={4.2}
          />
          {/* Flowing Cream Selendang / Shawl */}
          <path
            d="M -74 84 Q 0 136 74 84 L 84 124 Q 0 174 -84 124 Z"
            fill="#F8EEDB"
            stroke={INK}
            strokeWidth={3.2}
          />
          <path d="M -76 106 Q 0 152 76 106" fill="none" stroke={DAHLIA.marigold} strokeWidth={3} opacity={0.85} />
        </g>
      )}

      {/* Rim Light on Shoulders */}
      <path d="M -72 84 C -88 126 -90 184 -86 244" fill="none" stroke={rimCol} strokeWidth={4.2} strokeLinecap="round" opacity={0.78} />

      {/* Slender Neck */}
      <path d="M -17 34 L -17 72 Q 0 84 17 72 L 17 34 Z" fill={DAHLIA.skinShadow} stroke={INK} strokeWidth={3.6} />

      {/* Sculpted Head */}
      <g transform={`rotate(${headTilt.toFixed(2)})`}>
        {/* Face Contour (Soft Refined Anime Oval) */}
        <path
          d="M -57 -36 C -59 10 -41 45 0 53 C 41 45 59 10 57 -36 C 55 -84 34 -108 0 -108 C -34 -108 -55 -84 -57 -36 Z"
          fill={DAHLIA.skinLight}
          stroke={INK}
          strokeWidth={4.0}
        />

        {/* Soft Sunlit Cheek Rim */}
        <path d="M -50 -20 C -52 10 -36 34 -6 45" fill="none" stroke={rimCol} strokeWidth={3.6} strokeLinecap="round" opacity={0.58} />

        {/* Rosy Cheek Blush */}
        <ellipse cx={-32} cy={12} rx={12.5} ry={6} fill={DAHLIA.crimsonHot} opacity={blush * 0.38} />
        <ellipse cx={32} cy={12} rx={12.5} ry={6} fill={DAHLIA.crimsonHot} opacity={blush * 0.38} />

        {/* Multi-Layer Sparkling Anime Eyes with Sweeping Eyelashes */}
        {[-25, 25].map((ex, i) => (
          <g key={i} transform={`translate(${ex}, -10)`}>
            {effEye > 0.16 ? (
              <>
                <ellipse cx={0} cy={0} rx={14} ry={12.6 * effEye} fill="#FFFFFF" />
                <ellipse cx={gazeX} cy={gazeY} rx={9.2} ry={10.2 * effEye} fill="#36191D" />
                {/* Luminous Warm Rose-Amber Lower Iris Glow */}
                <ellipse cx={gazeX} cy={gazeY + 3.6 * effEye} rx={6.4} ry={3.9 * effEye} fill={DAHLIA.crimsonHot} opacity={0.78} />
                <ellipse cx={gazeX} cy={gazeY + 4.4 * effEye} rx={4.2} ry={2.2 * effEye} fill={DAHLIA.amberWarm} opacity={0.85} />
                <circle cx={gazeX} cy={gazeY} r={3.9 * Math.min(1, effEye + 0.2)} fill={INK} />
                {/* Dual Crisp Catchlights */}
                <circle cx={gazeX - 3.6} cy={gazeY - 4.0 * effEye} r={3.4} fill="#FFFFFF" />
                <circle cx={gazeX + 3.4} cy={gazeY + 2.4 * effEye} r={1.8} fill="#FFFFFF" opacity={0.9} />
                {/* Sweeping Curved Upper Eyelash with Outer Wing */}
                <path
                  d={`M -16 ${(-5 * effEye).toFixed(1)} Q 0 ${(-18 * effEye).toFixed(1)} 16 ${(-5 * effEye).toFixed(1)} L ${(i === 0 ? -19 : 19)} ${(-9 * effEye).toFixed(1)}`}
                  fill="none"
                  stroke={INK}
                  strokeWidth={4.6}
                  strokeLinecap="round"
                />
              </>
            ) : (
              <path
                d={`M -14 1 Q 0 ${mix(8, -10, closedCurve).toFixed(1)} 14 1`}
                fill="none"
                stroke={INK}
                strokeWidth={4.2}
                strokeLinecap="round"
              />
            )}

            {tear > 0.08 && (
              <ellipse cx={0} cy={10} rx={8} ry={2.6} fill="#E0F2FE" opacity={tear * 0.85} />
            )}
          </g>
        ))}

        {/* Graceful Delicate Eyebrows */}
        <path
          d={`M -41 ${(-29 + browSad * 7).toFixed(1)} Q -25 ${(-36 - browSad * 2).toFixed(1)} -11 ${(-30 - browSad * 6).toFixed(1)}`}
          fill="none"
          stroke="#2A1714"
          strokeWidth={3.1}
          strokeLinecap="round"
        />
        <path
          d={`M 11 ${(-30 - browSad * 6).toFixed(1)} Q 25 ${(-36 - browSad * 2).toFixed(1)} 41 ${(-29 + browSad * 7).toFixed(1)}`}
          fill="none"
          stroke="#2A1714"
          strokeWidth={3.1}
          strokeLinecap="round"
        />

        {/* Delicate Nose Dot */}
        <path d="M -1 1 L -3 9 L 2 10" fill="none" stroke="#C79272" strokeWidth={2.2} strokeLinecap="round" />

        {/* Warm Expressive Smile */}
        <path
          d={`M -13 ${mouthY} Q 0 ${mouthCtrlY.toFixed(1)} 13 ${mouthY}`}
          fill="none"
          stroke="#7A2D34"
          strokeWidth={3.4}
          strokeLinecap="round"
        />
        {smile > 0.4 && (
          <path
            d={`M -9 ${(mouthY + 1).toFixed(1)} Q 0 ${(mouthCtrlY + 2.5).toFixed(1)} 9 ${(mouthY + 1).toFixed(1)}`}
            fill="#FFFDF9"
            opacity={0.8}
          />
        )}

        {/* Silky Front Bangs & Side Framing Locks */}
        <path
          d={`M -66 -40 C -68 -96 -36 -126 0 -126 C 36 -126 68 -96 66 -40 C 56 -66 40 -78 24 -80 C 26 -56 18 -38 ${(10 + hairWave * 0.25).toFixed(1)} -30 C 8 -54 -2 -70 -12 -74 C -10 -50 -18 -34 ${(-26 + hairWave * 0.3).toFixed(1)} -26 C -34 -50 -46 -66 -54 -72 Z`}
          fill="#2B1815"
          stroke={INK}
          strokeWidth={3.8}
          strokeLinejoin="round"
        />
        {/* Animated Side Hair Strands Framing Cheeks */}
        <path
          d={`M -58 -42 C -68 6 ${(-64 + hairWave * 0.6).toFixed(1)} 54 ${(-50 + hairWave * 0.9).toFixed(1)} 92`}
          fill="none"
          stroke="#2B1815"
          strokeWidth={11}
          strokeLinecap="round"
        />
        <path
          d={`M 58 -42 C 68 6 ${(64 + hairWave * 0.6).toFixed(1)} 54 ${(50 + hairWave * 0.9).toFixed(1)} 92`}
          fill="none"
          stroke="#2B1815"
          strokeWidth={11}
          strokeLinecap="round"
        />
        {/* Luminous Crown Sheen */}
        <path d="M -36 -102 Q 0 -114 36 -100" fill="none" stroke={rimCol} strokeWidth={4.2} strokeLinecap="round" opacity={0.72} />

        {/* Signature Crimson Dahlia Flower Tucked Behind Her Ear! */}
        <DahliaFlower x={52} y={-46} scale={0.58} bloom={1} globalSec={globalSec} rotation={18} />
      </g>

      {/* Expressive Poses with Connected Sleeves */}
      {pose === "smileGarden" && (
        <g transform={`translate(-56, ${(102 + Math.sin(globalSec * 2.1) * 4).toFixed(1)})`}>
          {/* Connected Flowing Sleeve Folded Gracefully Upward */}
          <path
            d="M -24 22 C -32 58 -24 92 -4 96 L 14 78 L 2 44 L -6 16 Z"
            fill={sleeveColor}
            stroke={INK}
            strokeWidth={3.4}
            strokeLinejoin="round"
          />
          {/* Delicate Hand Resting Gently Near Collar */}
          <path
            d="M -6 56 C -4 26 2 6 14 -2 C 24 -4 28 8 22 22 C 16 38 12 52 8 68 Z"
            fill={DAHLIA.skinLight}
            stroke={INK}
            strokeWidth={3.3}
          />
        </g>
      )}

      {pose === "reachHand" && (
        <g transform={`translate(-78, ${(138 + Math.sin(globalSec * 1.9) * 5).toFixed(1)})`}>
          {/* Connected Sleeve Extending Gracefully Toward Banyu */}
          <path
            d="M 16 -24 C 0 -10 -24 4 -48 10 L -42 36 C -16 36 8 38 26 42 Z"
            fill={sleeveColor}
            stroke={INK}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          {/* Cream Selendang Cuff Detail */}
          <line x1={-40} y1={10} x2={-36} y2={36} stroke={DAHLIA.cream} strokeWidth={6} />
          {/* Delicate Reaching Hand */}
          <path
            d="M -42 12 C -62 6 -82 6 -94 12 C -100 18 -94 28 -80 30 C -66 32 -52 34 -38 35 Z"
            fill={DAHLIA.skinLight}
            stroke={INK}
            strokeWidth={3.3}
          />
        </g>
      )}
      </g>
    </g>
  );
};

/**
 * Atmospheric Soft Silhouette of "Dekne" (the other person in Scene 3 "Mergo Dekne")
 */
export const DekneSilhouette: React.FC<{
  x: number;
  y: number;
  scale?: number;
  globalSec: number;
}> = ({ x, y, scale = 1, globalSec }) => {
  const sway = Math.sin(globalSec * 1.8) * 2.5;
  return (
    <g transform={`translate(${x.toFixed(1)}, ${(y + sway).toFixed(2)}) scale(${scale})`} opacity={0.9}>
      <path
        d="M -78 78 C -96 122 -98 202 -92 310 L 92 310 C 98 202 96 122 78 78 C 52 60 26 54 0 54 C -26 54 -52 60 -78 78 Z"
        fill="#2A2447"
        stroke="#0F0B1E"
        strokeWidth={3.5}
      />
      <path
        d="M -54 -36 C -56 12 -38 46 0 54 C 38 46 56 12 54 -36 C 52 -88 30 -114 0 -114 C -30 -114 -52 -88 -54 -36 Z"
        fill="#322B54"
        stroke="#0F0B1E"
        strokeWidth={3.2}
      />
      <path
        d="M -60 -46 C -64 -98 -34 -126 0 -126 C 38 -126 64 -98 60 -46 C 44 -68 -44 -68 -60 -46 Z"
        fill="#1E1836"
      />
      {/* Crisp Silver-Blue Rain Rim Light So Audience Instantly Sees "Dekne" */}
      <path d="M 48 -72 C 58 -24 56 26 82 84 C 94 128 96 196 92 260" fill="none" stroke="#A8D0FF" strokeWidth={4.5} opacity={0.72} strokeLinecap="round" />
      <path d="M -28 62 L 0 112 L 28 62" fill="none" stroke="#89B4E8" strokeWidth={3} opacity={0.5} />
    </g>
  );
};
