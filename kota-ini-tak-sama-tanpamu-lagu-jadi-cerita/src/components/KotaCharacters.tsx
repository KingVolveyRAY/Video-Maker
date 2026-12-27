import React from "react";
import { blinkScaleY, breatheY, clamp01, KOTA, mix, swayDeg } from "../utils/motion";

const STROKE = 5.8;

export interface SweetFaceParams {
  smile?: number; // 0..1 warm happy spectrum
  eyeOpen?: number; // 0..1
  happyClosed?: number; // 0..1
  blushAlpha?: number;
  gazeX?: number;
  gazeY?: number;
  blinkOffset?: number;
}

export const SweetFace: React.FC<SweetFaceParams & { globalSec: number }> = ({
  globalSec,
  smile = 0.85,
  eyeOpen = 1,
  happyClosed = 1,
  blushAlpha = 0.82,
  gazeX = 0,
  gazeY = 0,
  blinkOffset = 0.7,
}) => {
  const blink = blinkScaleY(globalSec, 3.7, blinkOffset);
  const openAmt = clamp01(eyeOpen);
  const closedAmt = 1 - openAmt;
  const s = clamp01(smile);
  const mouthCtrlY = mix(26, 40, s);
  const closedCtrlY = mix(10, -15, clamp01(happyClosed));
  const closedEndY = mix(-2, 3, clamp01(happyClosed));

  return (
    <g transform={`translate(${gazeX}, ${gazeY})`}>
      <ellipse cx={-46} cy={18} rx={15.5} ry={9} fill={KOTA.blush} opacity={blushAlpha} />
      <ellipse cx={46} cy={18} rx={15.5} ry={9} fill={KOTA.blush} opacity={blushAlpha} />

      {openAmt > 0.01 && (
        <g opacity={openAmt}>
          <g transform={`translate(-28, -2) scale(1, ${Math.max(0.08, blink * openAmt)})`}>
            <ellipse cx={0} cy={0} rx={9.5} ry={11.2} fill={KOTA.outline} />
            <circle cx={-3.2} cy={-4} r={3.8} fill="#FFFFFF" />
            <circle cx={3} cy={3.5} r={1.8} fill="#FFE9B5" opacity={0.85} />
          </g>
          <g transform={`translate(28, -2) scale(1, ${Math.max(0.08, blink * openAmt)})`}>
            <ellipse cx={0} cy={0} rx={9.5} ry={11.2} fill={KOTA.outline} />
            <circle cx={-3.2} cy={-4} r={3.8} fill="#FFFFFF" />
            <circle cx={3} cy={3.5} r={1.8} fill="#FFE9B5" opacity={0.85} />
          </g>
        </g>
      )}

      {closedAmt > 0.01 && (
        <g opacity={closedAmt} stroke={KOTA.outline} strokeWidth={5.6} strokeLinecap="round" fill="none">
          <path d={`M -40 ${closedEndY} Q -28 ${closedCtrlY} -16 ${closedEndY}`} />
          <path d={`M 16 ${closedEndY} Q 28 ${closedCtrlY} 40 ${closedEndY}`} />
        </g>
      )}

      {/* Soft relaxed happy brows */}
      <g stroke={KOTA.outline} strokeWidth={4.6} strokeLinecap="round" fill="none">
        <path d="M -40 -22 Q -28 -27 -16 -22" />
        <path d="M 16 -22 Q 28 -27 40 -22" />
      </g>

      {/* Warm joyful smile */}
      <path
        d={`M -14 22 Q 0 ${mouthCtrlY} 14 22`}
        fill="none"
        stroke={KOTA.outline}
        strokeWidth={5.2}
        strokeLinecap="round"
      />
    </g>
  );
};

/**
 * ALDI — Cozy indie traveler (cream knit cardigan, sky-blue collar, vintage neck camera)
 */
export const AldiCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  globalSec: number;
  facing?: 1 | -1;
  opacity?: number;
  walkBlend?: number;
  sitBlend?: number;
  leftArmDeg?: number;
  rightArmDeg?: number;
  headTiltDeg?: number;
  bodyLeanDeg?: number;
  expression?: SweetFaceParams;
  showGroundShadow?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  globalSec,
  facing = 1,
  opacity = 1,
  walkBlend = 0,
  sitBlend = 0,
  leftArmDeg = 18,
  rightArmDeg = -28,
  headTiltDeg = 0,
  bodyLeanDeg = 0,
  expression = {},
  showGroundShadow = true,
}) => {
  const breath = breatheY(globalSec, 3.0, 0.018);
  const sway = swayDeg(globalSec, 3.8, 1.6) + bodyLeanDeg;
  const walkOsc = Math.sin(globalSec * 5.6) * clamp01(walkBlend);
  const walkBob = Math.abs(Math.sin(globalSec * 5.6)) * -6 * clamp01(walkBlend);
  const sitDrop = clamp01(sitBlend) * 30;

  const legLRot = walkOsc * 20 + clamp01(sitBlend) * 26;
  const legRRot = -walkOsc * 20 - clamp01(sitBlend) * 22;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * facing}, ${scale})`} opacity={opacity}>
      {showGroundShadow && <ellipse cx={0} cy={4} rx={54} ry={12} fill="#181026" opacity={0.28} />}

      <g transform={`translate(0, ${walkBob + sitDrop}) rotate(${sway}) scale(1, ${breath})`}>
        {/* Legs */}
        <g transform={`translate(-20, -72) rotate(${legLRot})`}>
          <rect x={-10.5} y={0} width={21} height={mix(62, 46, clamp01(sitBlend))} rx={10.5} fill={KOTA.aldiPants} stroke={KOTA.outline} strokeWidth={STROKE} />
          <ellipse cx={-3} cy={mix(62, 46, clamp01(sitBlend))} rx={21} ry={12} fill="#FFFDF8" stroke={KOTA.outline} strokeWidth={STROKE} />
        </g>
        <g transform={`translate(20, -72) rotate(${legRRot})`}>
          <rect x={-10.5} y={0} width={21} height={mix(62, 46, clamp01(sitBlend))} rx={10.5} fill={KOTA.aldiPants} stroke={KOTA.outline} strokeWidth={STROKE} />
          <ellipse cx={3} cy={mix(62, 46, clamp01(sitBlend))} rx={21} ry={12} fill="#FFFDF8" stroke={KOTA.outline} strokeWidth={STROKE} />
        </g>

        {/* Cream Knit Cardigan */}
        <path
          d="M -41 -182 C -48 -178 -57 -136 -59 -66 C -38 -58 38 -58 59 -66 C 57 -136 48 -178 41 -182 Z"
          fill={KOTA.aldiCardigan}
          stroke={KOTA.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        <path d="M -55 -80 Q 0 -72 55 -80 L 57 -68 Q 0 -60 -57 -68 Z" fill={KOTA.aldiCardiganDark} opacity={0.72} />
        {/* Sky-blue inner shirt */}
        <path d="M -18 -182 L 0 -132 L 18 -182 Z" fill={KOTA.aldiShirt} stroke={KOTA.outline} strokeWidth={4.5} strokeLinejoin="round" />

        {/* Cute Vintage Mini Camera on neck strap */}
        <path d="M -20 -180 L -10 -122 M 20 -180 L 10 -122" stroke="#5A423A" strokeWidth={3.5} />
        <rect x={-18} y={-128} width={36} height={24} rx={6} fill="#463E4D" stroke={KOTA.outline} strokeWidth={3.8} />
        <circle cx={0} cy={-116} r={7.5} fill="#88B4D4" stroke={KOTA.outline} strokeWidth={3} />

        {/* Both Arms */}
        <g transform={`translate(-44, -164) rotate(${leftArmDeg - walkOsc * 15})`}>
          <rect x={-10.5} y={-4} width={21} height={74} rx={10.5} fill={KOTA.aldiCardigan} stroke={KOTA.outline} strokeWidth={STROKE} />
          <circle cx={0} cy={72} r={11.8} fill={KOTA.skin} stroke={KOTA.outline} strokeWidth={STROKE} />
        </g>
        <g transform={`translate(44, -164) rotate(${rightArmDeg + walkOsc * 15})`}>
          <rect x={-10.5} y={-4} width={21} height={74} rx={10.5} fill={KOTA.aldiCardigan} stroke={KOTA.outline} strokeWidth={STROKE} />
          <circle cx={0} cy={72} r={11.8} fill={KOTA.skin} stroke={KOTA.outline} strokeWidth={STROKE} />
        </g>

        {/* HEAD */}
        <g transform={`translate(0, -250) rotate(${headTiltDeg + sway * 0.5})`}>
          <circle cx={-80} cy={4} r={13.5} fill={KOTA.skin} stroke={KOTA.outline} strokeWidth={STROKE} />
          <circle cx={80} cy={4} r={13.5} fill={KOTA.skin} stroke={KOTA.outline} strokeWidth={STROKE} />
          <ellipse cx={0} cy={0} rx={82} ry={74} fill={KOTA.skin} stroke={KOTA.outline} strokeWidth={STROKE} />
          <path d="M -68 35 Q 0 72 68 35 Q 46 70 0 70 Q -46 70 -68 35 Z" fill={KOTA.skinShade} opacity={0.45} />
          <SweetFace globalSec={globalSec} {...expression} />

          {/* Fluffy Indie Hair */}
          <path
            d="M -84 -4 C -90 -64 -48 -94 2 -92 C 52 -94 90 -64 84 -4 C 76 -26 56 -38 36 -28 C 20 -48 -4 -48 -20 -30 C -42 -48 -68 -36 -84 -4 Z"
            fill={KOTA.aldiHair}
            stroke={KOTA.outline}
            strokeWidth={STROKE}
            strokeLinejoin="round"
          />
          <path d="M -36 -64 Q -4 -76 26 -68" fill="none" stroke={KOTA.aldiHairShine} strokeWidth={5} strokeLinecap="round" opacity={0.62} />
        </g>
      </g>
    </g>
  );
};

/**
 * LARA — Warm blush-apricot sundress, sunny butter-yellow beret, radiant indie charm!
 */
export const LaraCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  globalSec: number;
  facing?: 1 | -1;
  opacity?: number;
  walkBlend?: number;
  sitBlend?: number;
  leftArmDeg?: number;
  rightArmDeg?: number;
  headTiltDeg?: number;
  bodyLeanDeg?: number;
  expression?: SweetFaceParams;
  showGroundShadow?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  globalSec,
  facing = -1,
  opacity = 1,
  walkBlend = 0,
  sitBlend = 0,
  leftArmDeg = 28,
  rightArmDeg = -18,
  headTiltDeg = 0,
  bodyLeanDeg = 0,
  expression = {},
  showGroundShadow = true,
}) => {
  const breath = breatheY(globalSec, 2.9, 0.019, 1.0);
  const sway = swayDeg(globalSec, 3.6, 1.7, 0.7) + bodyLeanDeg;
  const walkOsc = Math.sin(globalSec * 5.6 + 0.5) * clamp01(walkBlend);
  const walkBob = Math.abs(Math.sin(globalSec * 5.6 + 0.5)) * -5.8 * clamp01(walkBlend);
  const sitDrop = clamp01(sitBlend) * 30;
  const hairWave = Math.sin(globalSec * 2.6) * 5.5;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * facing}, ${scale})`} opacity={opacity}>
      {showGroundShadow && <ellipse cx={0} cy={4} rx={52} ry={11.5} fill="#181026" opacity={0.28} />}

      <g transform={`translate(0, ${walkBob + sitDrop}) rotate(${sway}) scale(1, ${breath})`}>
        {/* Flowing Chestnut-Berry Hair */}
        <path
          d={`M -90 -234 C ${-114 - hairWave} -188 ${-104 - hairWave} -136 -76 -122 C -52 -112 52 -112 76 -122 C ${104 + hairWave} -136 ${114 + hairWave} -188 90 -234 C 86 -306 42 -338 0 -338 C -42 -338 -86 -306 -90 -234 Z`}
          fill={KOTA.laraHair}
          stroke={KOTA.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />

        {/* Legs */}
        <g transform={`translate(-18, -68) rotate(${walkOsc * 18 + clamp01(sitBlend) * 24})`}>
          <rect x={-9} y={0} width={18} height={mix(58, 44, clamp01(sitBlend))} rx={9} fill="#F7E1D6" stroke={KOTA.outline} strokeWidth={STROKE} />
          <ellipse cx={-3} cy={mix(58, 44, clamp01(sitBlend))} rx={19} ry={11.5} fill="#B35468" stroke={KOTA.outline} strokeWidth={STROKE} />
        </g>
        <g transform={`translate(18, -68) rotate(${-walkOsc * 18 - clamp01(sitBlend) * 20})`}>
          <rect x={-9} y={0} width={18} height={mix(58, 44, clamp01(sitBlend))} rx={9} fill="#F7E1D6" stroke={KOTA.outline} strokeWidth={STROKE} />
          <ellipse cx={3} cy={mix(58, 44, clamp01(sitBlend))} rx={19} ry={11.5} fill="#B35468" stroke={KOTA.outline} strokeWidth={STROKE} />
        </g>

        {/* Blush-Apricot Sundress */}
        <path
          d={`M -40 -178 C -48 -140 -58 -92 ${-65 - hairWave * 0.35} -48 Q 0 -38 ${65 + hairWave * 0.35} -48 C 58 -92 48 -140 40 -178 Z`}
          fill={KOTA.laraDress}
          stroke={KOTA.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        {/* Cream ribbon waist & peter-pan collar */}
        <rect x={-46} y={-118} width={92} height={14} rx={7} fill={KOTA.laraBeret} stroke={KOTA.outline} strokeWidth={4} />
        <path d="M -26 -178 Q -12 -156 0 -168 Q 12 -156 26 -178 Z" fill="#FFFDF8" stroke={KOTA.outline} strokeWidth={4} strokeLinejoin="round" />

        {/* Both Arms */}
        <g transform={`translate(-42, -162) rotate(${leftArmDeg - walkOsc * 14})`}>
          <rect x={-9.5} y={-4} width={19} height={68} rx={9.5} fill={KOTA.laraDress} stroke={KOTA.outline} strokeWidth={STROKE} />
          <circle cx={0} cy={66} r={11.2} fill={KOTA.skin} stroke={KOTA.outline} strokeWidth={STROKE} />
        </g>
        <g transform={`translate(42, -162) rotate(${rightArmDeg + walkOsc * 14})`}>
          <rect x={-9.5} y={-4} width={19} height={68} rx={9.5} fill={KOTA.laraDress} stroke={KOTA.outline} strokeWidth={STROKE} />
          <circle cx={0} cy={66} r={11.2} fill={KOTA.skin} stroke={KOTA.outline} strokeWidth={STROKE} />
        </g>

        {/* HEAD */}
        <g transform={`translate(0, -246) rotate(${headTiltDeg + sway * 0.6})`}>
          <ellipse cx={0} cy={0} rx={78} ry={72} fill={KOTA.skin} stroke={KOTA.outline} strokeWidth={STROKE} />
          <SweetFace globalSec={globalSec} blinkOffset={1.6} {...expression} />

          {/* Soft Bangs */}
          <path
            d="M -80 -8 C -84 -64 -44 -90 0 -88 C 44 -90 84 -64 80 -8 C 68 -34 46 -44 24 -30 C 10 -46 -12 -46 -26 -30 C -46 -44 -68 -32 -80 -8 Z"
            fill={KOTA.laraHair}
            stroke={KOTA.outline}
            strokeWidth={STROKE}
            strokeLinejoin="round"
          />

          {/* Iconic Sunny Butter-Yellow Indie Beret! */}
          <g transform="translate(-8, -76) rotate(-10)">
            <ellipse cx={0} cy={0} rx={68} ry={26} fill={KOTA.laraBeret} stroke={KOTA.outline} strokeWidth={5.5} />
            <path d="M -2 -26 L 6 -36" stroke={KOTA.outline} strokeWidth={5} strokeLinecap="round" />
          </g>
        </g>
      </g>
    </g>
  );
};
