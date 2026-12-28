import React from "react";
import { FLAME, mix } from "../utils/motion";

export interface FaceExpr {
  /** -1 sad/frown, 0 neutral, 1 warm smile */
  smile?: number;
  /** 0 closed, 1 wide open */
  eyeOpen?: number;
  /** 0..1 peaceful curved closed eyes */
  closedCurve?: number;
  /** 0..1 worried/sad angled brows */
  browSad?: number;
  /** 0..1 glistening tears / tear drop */
  tear?: number;
  /** eye pupil gaze offset X (-6..6) */
  gazeX?: number;
  /** eye pupil gaze offset Y (-4..4) */
  gazeY?: number;
  /** blush intensity 0..1 */
  blush?: number;
}

const INK = "#140D11";

/**
 * SERA — Main Protagonist (Webtoon / Lofi-Anime Editorial Proportions)
 * Long flowing espresso-chestnut hair, crimson-gold rim highlights, expressive luminous eyes.
 */
export const SeraCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  globalSec: number;
  expr?: FaceExpr;
  pose?: "idle" | "holdPhone" | "callEar" | "handChest" | "reachOut" | "hugKnees";
  outfit?: "cardigan" | "nightJacket";
  rimLight?: "warm" | "crimson" | "phoneBlue";
}> = ({
  x,
  y,
  scale = 1,
  flipX = false,
  globalSec,
  expr = {},
  pose = "idle",
  outfit = "cardigan",
  rimLight = "crimson",
}) => {
  const {
    smile = 0,
    eyeOpen = 1,
    closedCurve = 0,
    browSad = 0,
    tear = 0,
    gazeX = 0,
    gazeY = 0,
    blush = 0.35,
  } = expr;

  const breath = Math.sin(globalSec * 2.4) * 3.5;
  const hairSway = Math.sin(globalSec * 2.1 + 0.5) * 6;
  const rimCol =
    rimLight === "crimson" ? FLAME.crimson : rimLight === "phoneBlue" ? "#7DD3FC" : FLAME.gold;
  const topColor = outfit === "cardigan" ? "#EAE2D8" : "#22181E";
  const innerShirt = outfit === "cardigan" ? "#3A232C" : "#D6CFC7";

  const blinkCycle = ((globalSec * 0.28 + 0.7) % 1);
  const autoBlink = blinkCycle > 0.96 ? Math.sin(((blinkCycle - 0.96) / 0.04) * Math.PI) : 0;
  const effEyeOpen = Math.max(0, eyeOpen * (1 - autoBlink * 0.92));

  const mouthY = 26;
  const mouthCtrlY = mouthY + smile * 11;

  return (
    <g
      transform={`translate(${x}, ${(y + breath).toFixed(1)}) scale(${flipX ? -scale : scale}, ${scale})`}
    >
      {/* Back Flowing Long Hair */}
      <path
        d={`M -74 -58 C -106 10 -116 112 ${(-96 + hairSway).toFixed(1)} 218 C -40 242 44 242 ${(98 + hairSway).toFixed(1)} 214 C 116 112 104 8 74 -58 Z`}
        fill="#23161B"
        stroke={INK}
        strokeWidth={4.5}
      />
      {/* Dramatic Rim Light along hair silhouette */}
      <path
        d={`M 72 -56 C 98 8 106 102 ${(90 + hairSway).toFixed(1)} 206`}
        fill="none"
        stroke={rimCol}
        strokeWidth={5}
        strokeLinecap="round"
        opacity={0.78}
      />

      {/* Torso / Shoulders (Sleek Editorial Proportions) */}
      <path
        d="M -68 78 C -86 118 -92 195 -88 265 L 88 265 C 92 195 86 118 68 78 C 44 64 26 58 0 58 C -26 58 -44 64 -68 78 Z"
        fill={topColor}
        stroke={INK}
        strokeWidth={4.5}
      />
      {/* Inner scoop collar */}
      <path
        d="M -26 62 Q 0 112 26 62 L 18 175 L -18 175 Z"
        fill={innerShirt}
        stroke={INK}
        strokeWidth={3.2}
      />
      {/* Jacket/Cardigan lapels */}
      <path d="M -28 64 L -24 262" stroke={INK} strokeWidth={3.5} opacity={0.55} />
      <path d="M 28 64 L 24 262" stroke={INK} strokeWidth={3.5} opacity={0.55} />
      {/* Rim highlight on shoulder */}
      <path
        d="M 62 76 C 80 110 85 160 84 210"
        fill="none"
        stroke={rimCol}
        strokeWidth={4.5}
        strokeLinecap="round"
        opacity={0.65}
      />

      {/* Neck & Collarbone */}
      <path
        d="M -17 34 L -17 72 Q 0 84 17 72 L 17 34 Z"
        fill="#F4D3BF"
        stroke={INK}
        strokeWidth={3.8}
      />
      <path d="M -15 44 Q 0 56 15 44" fill="#D9AB93" opacity={0.55} />

      {/* Head — Expressive Webtoon Jawline */}
      <g transform={`rotate(${(Math.sin(globalSec * 1.4) * 1.8).toFixed(2)})`}>
        {/* Ears */}
        <ellipse cx={-63} cy={-4} rx={10} ry={16} fill="#F4D3BF" stroke={INK} strokeWidth={3.5} />
        <ellipse cx={63} cy={-4} rx={10} ry={16} fill="#F4D3BF" stroke={INK} strokeWidth={3.5} />
        {/* Delicate gold earring */}
        <circle cx={-63} cy={12} r={4.5} fill={FLAME.gold} stroke={INK} strokeWidth={1.8} />
        <circle cx={63} cy={12} r={4.5} fill={FLAME.gold} stroke={INK} strokeWidth={1.8} />

        {/* Face contour */}
        <path
          d="M -62 -36 C -64 12 -46 44 0 52 C 46 44 64 12 62 -36 C 60 -86 38 -110 0 -110 C -38 -110 -60 -86 -62 -36 Z"
          fill="#FCE0CE"
          stroke={INK}
          strokeWidth={4.2}
        />

        {/* Soft rim glow on cheek edge */}
        <path
          d="M 55 -24 C 57 10 42 36 8 46"
          fill="none"
          stroke={rimCol}
          strokeWidth={4}
          strokeLinecap="round"
          opacity={0.5}
        />

        {/* Blush */}
        <ellipse cx={-34} cy={12} rx={14} ry={7} fill="#EE6A7A" opacity={blush * 0.42} />
        <ellipse cx={34} cy={12} rx={14} ry={7} fill="#EE6A7A" opacity={blush * 0.42} />

        {/* Expressive Webtoon Eyes */}
        {[-28, 28].map((ex, i) => {
          const isLeft = i === 0;
          return (
            <g key={i} transform={`translate(${ex}, -10)`}>
              {effEyeOpen > 0.16 ? (
                <>
                  {/* Sclera */}
                  <ellipse cx={0} cy={0} rx={14.5} ry={13.5 * effEyeOpen} fill="#FFFFFF" />
                  {/* Iris */}
                  <ellipse
                    cx={gazeX}
                    cy={gazeY}
                    rx={9.5}
                    ry={10.5 * effEyeOpen}
                    fill="#3E2228"
                  />
                  {/* Warm Amber/Crimson Lower Iris Glow */}
                  <ellipse
                    cx={gazeX}
                    cy={gazeY + 3.5 * effEyeOpen}
                    rx={6.5}
                    ry={4 * effEyeOpen}
                    fill={rimCol}
                    opacity={0.65}
                  />
                  {/* Pupil */}
                  <circle cx={gazeX} cy={gazeY} r={4.2 * Math.min(1, effEyeOpen + 0.2)} fill={INK} />
                  {/* Crisp Anime Catchlights */}
                  <circle cx={gazeX - 3.8} cy={gazeY - 4 * effEyeOpen} r={3.4} fill="#FFFFFF" />
                  <circle cx={gazeX + 3.5} cy={gazeY + 2.5 * effEyeOpen} r={1.8} fill="#FFFFFF" opacity={0.85} />
                  {/* Thick Styled Upper Eyelash */}
                  <path
                    d={`M ${isLeft ? -17 : -14} ${(-7 * effEyeOpen).toFixed(1)} Q 0 ${(-18 * effEyeOpen).toFixed(1)} ${isLeft ? 14 : 17} ${(-7 * effEyeOpen).toFixed(1)}`}
                    fill="none"
                    stroke={INK}
                    strokeWidth={4.8}
                    strokeLinecap="round"
                  />
                </>
              ) : (
                /* Closed peaceful or pained eye arc */
                <path
                  d={`M -14 0 Q 0 ${mix(8, -10, closedCurve).toFixed(1)} 14 0`}
                  fill="none"
                  stroke={INK}
                  strokeWidth={4.2}
                  strokeLinecap="round"
                />
              )}

              {/* Glistening tear pool + falling teardrop */}
              {tear > 0.08 && (
                <g opacity={tear}>
                  <ellipse cx={0} cy={10} rx={10} ry={3.2} fill="#BAE6FD" opacity={0.85} />
                  <path
                    d={`M ${isLeft ? -4 : 4} 13 Q ${isLeft ? -8 : 8} ${(22 + (globalSec * 28) % 24).toFixed(1)} ${isLeft ? -3 : 3} ${(28 + (globalSec * 28) % 24).toFixed(1)}`}
                    fill="none"
                    stroke="#E0F2FE"
                    strokeWidth={3.4}
                    strokeLinecap="round"
                  />
                </g>
              )}
            </g>
          );
        })}

        {/* Delicate Nose */}
        <path d="M -2 6 Q 2 11 -1 14" fill="none" stroke="#C8957E" strokeWidth={2.5} strokeLinecap="round" />

        {/* Expressive Eyebrows */}
        <path
          d={`M -44 ${(-28 + browSad * 8).toFixed(1)} Q -28 ${(-36 - browSad * 2).toFixed(1)} -12 ${(-29 - browSad * 7).toFixed(1)}`}
          fill="none"
          stroke="#2A191E"
          strokeWidth={3.6}
          strokeLinecap="round"
        />
        <path
          d={`M 12 ${(-29 - browSad * 7).toFixed(1)} Q 28 ${(-36 - browSad * 2).toFixed(1)} 44 ${(-28 + browSad * 8).toFixed(1)}`}
          fill="none"
          stroke="#2A191E"
          strokeWidth={3.6}
          strokeLinecap="round"
        />

        {/* Expressive Lips */}
        <path
          d={`M -12 ${mouthY} Q 0 ${mouthCtrlY.toFixed(1)} 12 ${mouthY}`}
          fill="none"
          stroke="#9E4856"
          strokeWidth={3.5}
          strokeLinecap="round"
        />

        {/* Front Curtain Bangs & Side Hair Strands */}
        <path
          d="M -68 -36 C -72 -92 -38 -122 0 -122 C 38 -122 72 -92 68 -36 C 58 -54 44 -70 28 -74 C 32 -52 24 -36 10 -30 C 12 -52 6 -72 -6 -78 C -16 -54 -28 -38 -42 -32 C -46 -50 -52 -58 -68 -36 Z"
          fill="#2D1C22"
          stroke={INK}
          strokeWidth={4}
        />
        {/* Flowing side framing strands */}
        <path
          d={`M -66 -32 C -74 16 ${(-70 + hairSway * 0.4).toFixed(1)} 72 ${(-54 + hairSway * 0.6).toFixed(1)} 118 C -46 82 -52 26 -54 -14 Z`}
          fill="#2D1C22"
          stroke={INK}
          strokeWidth={3.5}
        />
        <path
          d={`M 66 -32 C 74 16 ${(70 + hairSway * 0.4).toFixed(1)} 72 ${(54 + hairSway * 0.6).toFixed(1)} 118 C 46 82 52 26 54 -14 Z`}
          fill="#2D1C22"
          stroke={INK}
          strokeWidth={3.5}
        />
        {/* Soft glossy hair highlight ribbon */}
        <path
          d="M -36 -86 Q 0 -98 38 -82"
          fill="none"
          stroke={rimCol}
          strokeWidth={4.5}
          strokeLinecap="round"
          opacity={0.48}
        />
      </g>

      {/* Pose-Specific Articulated Arms & Props */}
      {pose === "holdPhone" && (
        <g>
          {/* Arms holding glowing phone in front */}
          <path d="M -68 106 Q -56 175 -16 170" fill="none" stroke={topColor} strokeWidth={28} strokeLinecap="round" />
          <path d="M -68 106 Q -56 175 -16 170" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <path d="M 68 106 Q 56 175 18 170" fill="none" stroke={topColor} strokeWidth={28} strokeLinecap="round" />
          <path d="M 68 106 Q 56 175 18 170" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          {/* Glowing Phone */}
          <rect x={-26} y={122} width={52} height={82} rx={10} fill="#141016" stroke={FLAME.goldHot} strokeWidth={3} />
          <rect x={-20} y={130} width={40} height={64} rx={5} fill={rimCol} opacity={0.85} />
          <circle cx={0} cy={162} r={54} fill={rimCol} opacity={0.18} />
        </g>
      )}

      {pose === "callEar" && (
        <g>
          {/* Right arm raised holding phone to ear */}
          <path d="M 68 106 Q 112 86 78 16" fill="none" stroke={topColor} strokeWidth={26} strokeLinecap="round" />
          <path d="M 68 106 Q 112 86 78 16" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          {/* Phone next to cheek */}
          <g transform="translate(74, 4) rotate(14)">
            <rect x={-14} y={-34} width={28} height={64} rx={7} fill="#141016" stroke={FLAME.crimson} strokeWidth={2.8} />
            <rect x={-9} y={-26} width={18} height={46} rx={3} fill={FLAME.gold} opacity={0.7} />
          </g>
          {/* Left hand touching chest softly */}
          <path d="M -68 108 Q -50 165 -6 148" fill="none" stroke={topColor} strokeWidth={26} strokeLinecap="round" />
          <circle cx={-4} cy={148} r={13} fill="#FCE0CE" stroke={INK} strokeWidth={3.2} />
        </g>
      )}

      {pose === "handChest" && (
        <g>
          <path d="M -66 108 Q -46 168 -4 146" fill="none" stroke={topColor} strokeWidth={26} strokeLinecap="round" />
          <circle cx={-2} cy={146} r={14} fill="#FCE0CE" stroke={INK} strokeWidth={3.2} />
        </g>
      )}

      {pose === "reachOut" && (
        <g>
          <path d="M 68 102 Q 126 112 162 84" fill="none" stroke={topColor} strokeWidth={26} strokeLinecap="round" />
          <circle cx={166} cy={80} r={14} fill="#FCE0CE" stroke={INK} strokeWidth={3.2} />
        </g>
      )}
    </g>
  );
};

/**
 * BIMA — "The Good Guy / Green Flag"
 * Clean warm chestnut hair, sage-green overshirt, gentle sincere smile (or peacefully sleeping).
 */
export const BimaCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  globalSec: number;
  expr?: FaceExpr;
  holdingFlowers?: boolean;
}> = ({ x, y, scale = 1, flipX = false, globalSec, expr = {}, holdingFlowers = false }) => {
  const { smile = 0.75, eyeOpen = 1, closedCurve = 0.85, gazeX = 0 } = expr;
  const breath = Math.sin(globalSec * 2.0 + 1.1) * 3;
  const mouthCtrl = 24 + smile * 11;

  return (
    <g transform={`translate(${x}, ${(y + breath).toFixed(1)}) scale(${flipX ? -scale : scale}, ${scale})`}>
      {/* Shoulders — Clean Sage-Green Overshirt */}
      <path
        d="M -82 82 C -100 124 -106 196 -102 272 L 102 272 C 106 196 100 124 82 82 C 54 66 28 58 0 58 C -28 58 -54 66 -82 82 Z"
        fill="#2C5E44"
        stroke={INK}
        strokeWidth={4.5}
      />
      {/* Crisp White Tee Underneath */}
      <path d="M -28 60 L 0 116 L 28 60 L 22 270 L -22 270 Z" fill="#F5F2EB" stroke={INK} strokeWidth={3.5} />

      {/* Neck */}
      <path d="M -20 32 L -20 72 Q 0 84 20 72 L 20 32 Z" fill="#EFCBB4" stroke={INK} strokeWidth={3.8} />

      {/* Head */}
      <g>
        <ellipse cx={-66} cy={-4} rx={10} ry={16} fill="#EFCBB4" stroke={INK} strokeWidth={3.5} />
        <ellipse cx={66} cy={-4} rx={10} ry={16} fill="#EFCBB4" stroke={INK} strokeWidth={3.5} />
        <path
          d="M -64 -38 C -66 12 -46 46 0 54 C 46 46 66 12 64 -38 C 62 -88 38 -112 0 -112 C -38 -112 -62 -88 -64 -38 Z"
          fill="#F5D5BF"
          stroke={INK}
          strokeWidth={4.2}
        />

        {/* Eyes */}
        {[-27, 27].map((ex, i) => (
          <g key={i} transform={`translate(${ex}, -10)`}>
            {eyeOpen > 0.2 ? (
              <>
                <ellipse cx={0} cy={0} rx={12} ry={11 * eyeOpen} fill="#FFFFFF" />
                <circle cx={gazeX} cy={0} r={7} fill="#36241B" />
                <circle cx={gazeX - 2.5} cy={-2.5} r={2.6} fill="#FFFFFF" />
                <path d="M -14 -7 Q 0 -14 14 -7" fill="none" stroke={INK} strokeWidth={4.2} strokeLinecap="round" />
              </>
            ) : (
              <path
                d={`M -14 2 Q 0 ${mix(8, -8, closedCurve).toFixed(1)} 14 2`}
                fill="none"
                stroke={INK}
                strokeWidth={4}
                strokeLinecap="round"
              />
            )}
          </g>
        ))}

        {/* Brows & Nose & Smile */}
        <path d="M -42 -28 Q -27 -34 -12 -28" fill="none" stroke="#3A251B" strokeWidth={4} strokeLinecap="round" />
        <path d="M 12 -28 Q 27 -34 42 -28" fill="none" stroke="#3A251B" strokeWidth={4} strokeLinecap="round" />
        <path d="M -2 6 L 2 13" fill="none" stroke="#BA8A70" strokeWidth={2.5} strokeLinecap="round" />
        <path d={`M -14 24 Q 0 ${mouthCtrl.toFixed(1)} 14 24`} fill="none" stroke="#8C4B42" strokeWidth={3.6} strokeLinecap="round" />

        {/* Clean Neatly Parted Warm Hair */}
        <path
          d="M -68 -36 C -76 -92 -42 -128 2 -128 C 48 -128 76 -90 68 -36 C 56 -56 38 -74 14 -78 C 8 -60 -6 -48 -24 -44 C -36 -58 -52 -60 -68 -36 Z"
          fill="#4A3228"
          stroke={INK}
          strokeWidth={4}
        />
      </g>

      {/* Optional Bouquet of Warm Flowers */}
      {holdingFlowers && (
        <g transform="translate(-84, 152) rotate(-14)">
          <polygon points="-24,18 24,18 8,86 -8,86" fill="#E8D8C3" stroke={INK} strokeWidth={3.5} />
          <circle cx={-16} cy={4} r={16} fill="#FBBF24" stroke={INK} strokeWidth={3} />
          <circle cx={14} cy={0} r={16} fill="#F472B6" stroke={INK} strokeWidth={3} />
          <circle cx={0} cy={-12} r={17} fill="#FB7185" stroke={INK} strokeWidth={3} />
          <circle cx={0} cy={-12} r={5} fill="#FEF08A" />
        </g>
      )}
    </g>
  );
};

/**
 * RAKA — "The Flame / Past Love"
 * Sharp tousled obsidian hair, sleek black bomber jacket, intense crimson-gold rim light.
 */
export const RakaCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  globalSec: number;
  expr?: FaceExpr;
  pose?: "idle" | "callEar" | "reachOut";
}> = ({ x, y, scale = 1, flipX = false, globalSec, expr = {}, pose = "idle" }) => {
  const { smile = 0.25, eyeOpen = 0.9, gazeX = 0, browSad = 0.2 } = expr;
  const breath = Math.sin(globalSec * 2.2 + 2.0) * 3.5;
  const hairWave = Math.sin(globalSec * 2.6) * 4;
  const mouthCtrl = 25 + smile * 10;

  return (
    <g transform={`translate(${x}, ${(y + breath).toFixed(1)}) scale(${flipX ? -scale : scale}, ${scale})`}>
      {/* Dramatic Crimson Aura Behind Shoulders */}
      <circle cx={0} cy={40} r={155} fill={FLAME.crimson} opacity={0.14} />

      {/* Sleek Black Bomber Jacket */}
      <path
        d="M -86 82 C -106 124 -110 200 -106 278 L 106 278 C 110 200 106 124 86 82 C 56 64 28 58 0 58 C -28 58 -56 64 -86 82 Z"
        fill="#161115"
        stroke={INK}
        strokeWidth={4.5}
      />
      {/* Jacket Collar & Dark Tee */}
      <path d="M -28 60 L 0 112 L 28 60 L 22 276 L -22 276 Z" fill="#2A171E" stroke={INK} strokeWidth={3.5} />
      {/* Molten Gold-Crimson Rim Light on Jacket */}
      <path d="M -84 86 C -102 128 -104 185 -102 246" fill="none" stroke={FLAME.crimson} strokeWidth={5} strokeLinecap="round" opacity={0.85} />
      <path d="M 84 86 C 102 128 104 185 102 246" fill="none" stroke={FLAME.gold} strokeWidth={4} strokeLinecap="round" opacity={0.75} />

      {/* Neck & Silver Chain */}
      <path d="M -20 32 L -20 72 Q 0 86 20 72 L 20 32 Z" fill="#F0CDB8" stroke={INK} strokeWidth={3.8} />
      <path d="M -22 72 Q 0 104 22 72" fill="none" stroke={FLAME.goldHot} strokeWidth={3} opacity={0.85} />

      {/* Head — Sharper Charismatic Jawline */}
      <g>
        <ellipse cx={-64} cy={-4} rx={9.5} ry={15} fill="#F0CDB8" stroke={INK} strokeWidth={3.5} />
        <ellipse cx={64} cy={-4} rx={9.5} ry={15} fill="#F0CDB8" stroke={INK} strokeWidth={3.5} />
        <path
          d="M -62 -38 C -64 12 -44 48 0 56 C 44 48 64 12 62 -38 C 60 -88 36 -112 0 -112 C -36 -112 -60 -88 -62 -38 Z"
          fill="#F6D8C4"
          stroke={INK}
          strokeWidth={4.2}
        />
        {/* Rim Highlight on Cheek */}
        <path d="M -56 -22 C -58 10 -42 38 -8 48" fill="none" stroke={FLAME.crimson} strokeWidth={4} strokeLinecap="round" opacity={0.6} />

        {/* Intense Half-Lidded Webtoon Eyes */}
        {[-27, 27].map((ex, i) => (
          <g key={i} transform={`translate(${ex}, -10)`}>
            {eyeOpen > 0.2 ? (
              <>
                <ellipse cx={0} cy={0} rx={13} ry={9.5 * eyeOpen} fill="#FFFFFF" />
                <circle cx={gazeX} cy={0} r={6.8} fill="#1B1218" />
                <circle cx={gazeX} cy={2} r={3.5} fill={FLAME.gold} opacity={0.55} />
                <circle cx={gazeX - 2.6} cy={-2.5} r={2.5} fill="#FFFFFF" />
                <path d="M -15 -6 Q 0 -13 15 -6" fill="none" stroke={INK} strokeWidth={4.8} strokeLinecap="round" />
              </>
            ) : (
              <path d="M -14 0 Q 0 6 14 0" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
            )}
          </g>
        ))}

        {/* Sharp Brows */}
        <path
          d={`M -44 ${(-26 + browSad * 4).toFixed(1)} L -11 ${(-24 - browSad * 4).toFixed(1)}`}
          fill="none"
          stroke={INK}
          strokeWidth={4.4}
          strokeLinecap="round"
        />
        <path
          d={`M 11 ${(-24 - browSad * 4).toFixed(1)} L 44 ${(-26 + browSad * 4).toFixed(1)}`}
          fill="none"
          stroke={INK}
          strokeWidth={4.4}
          strokeLinecap="round"
        />
        <path d="M -1 6 L 2 14" fill="none" stroke="#BD8D74" strokeWidth={2.5} strokeLinecap="round" />
        <path d={`M -14 25 Q 0 ${mouthCtrl.toFixed(1)} 14 25`} fill="none" stroke="#854549" strokeWidth={3.5} strokeLinecap="round" />

        {/* Tousled Jet-Black Hair with Stray Forehead Strands */}
        <path
          d={`M -68 -34 C -78 -92 -42 -134 2 -134 C 48 -134 78 -92 68 -34 C 54 -54 44 -72 28 -78 C 30 -54 ${(18 + hairWave * 0.4).toFixed(1)} -32 8 -22 C 12 -48 4 -72 -8 -80 C -18 -56 ${(-28 + hairWave * 0.4).toFixed(1)} -34 -38 -24 C -44 -48 -54 -56 -68 -34 Z`}
          fill="#151016"
          stroke={INK}
          strokeWidth={4}
        />
        <path d="M -36 -96 Q 2 -112 42 -92" fill="none" stroke={FLAME.gold} strokeWidth={4} strokeLinecap="round" opacity={0.5} />
      </g>

      {pose === "callEar" && (
        <g>
          <path d="M -82 112 Q -118 82 -78 16" fill="none" stroke="#161115" strokeWidth={28} strokeLinecap="round" />
          <path d="M -82 112 Q -118 82 -78 16" fill="none" stroke={FLAME.crimson} strokeWidth={3.5} strokeLinecap="round" opacity={0.75} />
          <g transform="translate(-74, 4) rotate(-14)">
            <rect x={-14} y={-34} width={28} height={64} rx={7} fill="#0F0B0E" stroke={FLAME.gold} strokeWidth={2.8} />
            <rect x={-9} y={-26} width={18} height={46} rx={3} fill={FLAME.crimson} opacity={0.78} />
          </g>
        </g>
      )}

      {pose === "reachOut" && (
        <g>
          <path d="M -82 108 Q -138 118 -174 84" fill="none" stroke="#161115" strokeWidth={28} strokeLinecap="round" />
          <circle cx={-178} cy={80} r={15} fill="#F6D8C4" stroke={INK} strokeWidth={3.4} />
        </g>
      )}
    </g>
  );
};

/**
 * COUPLE EMBRACE ART — Dedicated Bespoke Emotional Embrace Illustration (Raka holding Sera)
 * Used in Beat 15 ("In my arms, babe"), Beat 17 Rooftop Drop, and Beat 18 Outro!
 */
export const CoupleEmbraceArt: React.FC<{
  x: number;
  y: number;
  scale?: number;
  globalSec: number;
  tightness?: number;
}> = ({ x, y, scale = 1, globalSec, tightness = 1 }) => {
  const sway = Math.sin(globalSec * 1.8) * 4;
  const hairFloat = Math.sin(globalSec * 2.5) * 8;
  const sep = mix(38, 0, tightness);

  return (
    <g transform={`translate(${x}, ${(y + Math.sin(globalSec * 2.1) * 4).toFixed(1)}) scale(${scale})`}>
      {/* Warm Crimson-Gold Backlight Halo Behind the Embracing Couple */}
      <circle cx={0} cy={-20} r={220} fill={FLAME.crimson} opacity={0.22} />
      <circle cx={0} cy={-30} r={135} fill={FLAME.gold} opacity={0.18} />

      {/* RAKA (Slightly Taller, Left-Center, Wrapping Arms Around Sera) */}
      <g transform={`translate(${(-46 - sep).toFixed(1)}, -24) rotate(${(sway * 0.4).toFixed(2)})`}>
        {/* Torso */}
        <path
          d="M -78 72 C -98 124 -102 212 -96 290 L 96 290 C 102 212 96 124 78 72 C 48 54 22 50 0 50 C -22 50 -48 54 -78 72 Z"
          fill="#161015"
          stroke={INK}
          strokeWidth={4.5}
        />
        <path d="M -76 78 C -94 124 -96 196 -92 260" fill="none" stroke={FLAME.gold} strokeWidth={5} strokeLinecap="round" opacity={0.75} />
        {/* Head leaning tenderly toward Sera */}
        <g transform="rotate(10)">
          <path
            d="M -56 -36 C -58 10 -38 44 0 52 C 38 44 58 10 56 -36 C 54 -84 34 -108 0 -108 C -34 -108 -54 -84 -56 -36 Z"
            fill="#F3D3BF"
            stroke={INK}
            strokeWidth={4}
          />
          {/* Closed peaceful eyes */}
          <path d="M -34 -10 Q -22 -4 -10 -10" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <path d="M 10 -10 Q 22 -4 34 -10" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <path d="M -10 22 Q 0 28 10 22" fill="none" stroke="#854549" strokeWidth={3.2} strokeLinecap="round" />
          <path
            d="M -62 -32 C -70 -88 -36 -126 4 -126 C 46 -126 70 -86 62 -32 C 48 -54 34 -70 16 -74 C 14 -50 4 -34 -10 -26 C -16 -50 -28 -62 -62 -32 Z"
            fill="#140F15"
            stroke={INK}
            strokeWidth={4}
          />
        </g>
      </g>

      {/* SERA (Right-Center, Resting Head Against Raka's Shoulder) */}
      <g transform={`translate(${(42 + sep).toFixed(1)}, 10) rotate(${(-sway * 0.4).toFixed(2)})`}>
        {/* Flowing Back Hair */}
        <path
          d={`M -62 -44 C -88 18 -96 116 ${(-80 + hairFloat).toFixed(1)} 214 C -24 234 42 232 ${(88 + hairFloat).toFixed(1)} 208 C 102 110 92 12 64 -44 Z`}
          fill="#24161B"
          stroke={INK}
          strokeWidth={4.2}
        />
        <path
          d={`M 62 -42 C 88 16 94 106 ${(82 + hairFloat).toFixed(1)} 198`}
          fill="none"
          stroke={FLAME.crimson}
          strokeWidth={5}
          strokeLinecap="round"
          opacity={0.85}
        />
        {/* Coat */}
        <path
          d="M -62 68 C -78 112 -82 190 -78 260 L 78 260 C 82 190 78 112 62 68 C 38 54 18 50 0 50 C -18 50 -38 54 -62 68 Z"
          fill="#261A21"
          stroke={INK}
          strokeWidth={4.2}
        />
        {/* Head leaning peacefully against Raka */}
        <g transform="rotate(-12)">
          <path
            d="M -54 -34 C -56 10 -38 42 0 50 C 38 42 56 10 54 -34 C 52 -80 32 -102 0 -102 C -32 -102 -52 -80 -54 -34 Z"
            fill="#FCE0CE"
            stroke={INK}
            strokeWidth={4}
          />
          <ellipse cx={-26} cy={10} rx={12} ry={6} fill="#EE6A7A" opacity={0.35} />
          <ellipse cx={26} cy={10} rx={12} ry={6} fill="#EE6A7A" opacity={0.35} />
          {/* Closed relieved eyes */}
          <path d="M -32 -10 Q -20 -18 -8 -10" fill="none" stroke={INK} strokeWidth={3.8} strokeLinecap="round" />
          <path d="M 8 -10 Q 20 -18 32 -10" fill="none" stroke={INK} strokeWidth={3.8} strokeLinecap="round" />
          <path d="M -9 22 Q 0 29 9 22" fill="none" stroke="#9E4856" strokeWidth={3.2} strokeLinecap="round" />
          <path
            d="M -58 -32 C -64 -84 -32 -114 0 -114 C 32 -114 64 -84 58 -32 C 46 -50 32 -66 16 -68 C 16 -46 6 -34 -8 -28 C -16 -48 -28 -60 -58 -32 Z"
            fill="#2D1C22"
            stroke={INK}
            strokeWidth={3.8}
          />
        </g>
      </g>

      {/* Raka's Foreground Arm Wrapped Protectively Around Sera's Back */}
      <path
        d={`M ${(-96 - sep).toFixed(1)} 92 C -32 162 46 164 ${(102 + sep * 0.4).toFixed(1)} 132`}
        fill="none"
        stroke="#161015"
        strokeWidth={34}
        strokeLinecap="round"
      />
      <path
        d={`M ${(-96 - sep).toFixed(1)} 92 C -32 162 46 164 ${(102 + sep * 0.4).toFixed(1)} 132`}
        fill="none"
        stroke={FLAME.gold}
        strokeWidth={3.5}
        strokeLinecap="round"
        opacity={0.7}
      />
      {/* Raka's hand resting gently on Sera's shoulder */}
      <circle cx={104 + sep * 0.4} cy={130} r={16} fill="#F3D3BF" stroke={INK} strokeWidth={3.4} />
    </g>
  );
};
