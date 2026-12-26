import React from "react";
import { blinkScaleY, breatheY, clamp01, DUKA, mix, swayDeg } from "../utils/motion";

const STROKE = 6.2;

export interface FaceExpression {
  /** -1 = deep sorrow frown, 0 = wistful neutral, +1 = warm smile */
  smile?: number;
  /** 0 = closed eyes, 1 = fully open eyes */
  eyeOpen?: number;
  /** 0 = soft downward closed lid (peaceful/sad), 1 = cheerful ^ ^ closed arc */
  happyClosed?: number;
  /** 0 = relaxed brows, 1 = upturned aching sorrow brows */
  browSad?: number;
  /** 0 = dry, 1 = full glistening teardrops + continuous rolling tear */
  tearAlpha?: number;
  /** 0 = none, 1 = falling stream of secondary tear */
  cryStream?: number;
  /** Cheek blush opacity */
  blushAlpha?: number;
  /** Continuous eye/face look offset */
  gazeX?: number;
  gazeY?: number;
  blinkOffset?: number;
}

/**
 * 100% Continuous Morphing Face — zero boolean switches, zero frame jumps!
 * Every curve smoothly interpolates at 60fps from numeric blend values.
 */
export const ContinuousFace: React.FC<
  FaceExpression & {
    globalSec: number;
  }
> = ({
  globalSec,
  smile = -0.35,
  eyeOpen = 1,
  happyClosed = 0,
  browSad = 0.6,
  tearAlpha = 0,
  cryStream = 0,
  blushAlpha = 0.68,
  gazeX = 0,
  gazeY = 0,
  blinkOffset = 0.7,
}) => {
  const blink = blinkScaleY(globalSec, 3.8, blinkOffset);
  const openAmt = clamp01(eyeOpen);
  const closedAmt = 1 - openAmt;

  // Smooth eyebrow curves interpolating from relaxed to sorrow-upturned
  const browOuterY = mix(-22, -16, clamp01(browSad));
  const browInnerY = mix(-23, -29, clamp01(browSad));

  // Smooth mouth curve interpolating seamlessly from -1 (frown) to +1 (warm smile)
  const s = Math.max(-1, Math.min(1, smile));
  const mouthY = mix(29, 22, (s + 1) * 0.5);
  const mouthCtrlY = mix(17, 40, (s + 1) * 0.5);
  const mouthHalfW = mix(11.5, 16, Math.abs(s));

  // Closed eye arc curves smoothly from peaceful downward U to radiant ^ ^
  const closedCtrlY = mix(11, -15, clamp01(happyClosed));
  const closedEndY = mix(-2, 3, clamp01(happyClosed));

  // Continuous rolling teardrop position driven by globalSec (never resets on scene switch!)
  const tearCycle = (globalSec * 0.48) % 1;
  const tearDropY = tearCycle * 48;
  const tearDropFade =
    tearCycle < 0.12
      ? tearCycle / 0.12
      : tearCycle > 0.82
        ? (1 - tearCycle) / 0.18
        : 1;

  return (
    <g transform={`translate(${gazeX}, ${gazeY})`}>
      {/* Soft rosy oval cheeks */}
      <ellipse cx={-47} cy={18} rx={15} ry={8.5} fill={DUKA.blush} opacity={blushAlpha} />
      <ellipse cx={47} cy={18} rx={15} ry={8.5} fill={DUKA.blush} opacity={blushAlpha} />

      {/* OPEN EYES (smooth opacity & vertical blink) */}
      {openAmt > 0.01 && (
        <g opacity={openAmt}>
          <g transform={`translate(-29, -2) scale(1, ${Math.max(0.08, blink * openAmt)})`}>
            <ellipse cx={0} cy={0} rx={9.5} ry={11.5} fill={DUKA.outline} />
            <circle cx={-3.2} cy={-4} r={3.7} fill="#FFFFFF" />
            <circle
              cx={3}
              cy={4.2}
              r={2.3}
              fill={DUKA.tearHighlight}
              opacity={0.35 + clamp01(tearAlpha) * 0.65}
            />
          </g>
          <g transform={`translate(29, -2) scale(1, ${Math.max(0.08, blink * openAmt)})`}>
            <ellipse cx={0} cy={0} rx={9.5} ry={11.5} fill={DUKA.outline} />
            <circle cx={-3.2} cy={-4} r={3.7} fill="#FFFFFF" />
            <circle
              cx={3}
              cy={4.2}
              r={2.3}
              fill={DUKA.tearHighlight}
              opacity={0.35 + clamp01(tearAlpha) * 0.65}
            />
          </g>
        </g>
      )}

      {/* CLOSED EYES (smooth cross-fade with open eyes) */}
      {closedAmt > 0.01 && (
        <g
          opacity={closedAmt}
          stroke={DUKA.outline}
          strokeWidth={5.8}
          strokeLinecap="round"
          fill="none"
        >
          <path d={`M -41 ${closedEndY} Q -29 ${closedCtrlY} -17 ${closedEndY}`} />
          <path d={`M 17 ${closedEndY} Q 29 ${closedCtrlY} 41 ${closedEndY}`} />
        </g>
      )}

      {/* EYEBROWS */}
      <g stroke={DUKA.outline} strokeWidth={5.1} strokeLinecap="round" fill="none">
        <path d={`M -43 ${browOuterY} Q -31 ${(browOuterY + browInnerY) * 0.5 - 2} -18 ${browInnerY}`} />
        <path d={`M 43 ${browOuterY} Q 31 ${(browOuterY + browInnerY) * 0.5 - 2} 18 ${browInnerY}`} />
      </g>

      {/* SMOOTH MORPHING MOUTH */}
      <path
        d={`M ${-mouthHalfW} ${mouthY} Q 0 ${mouthCtrlY} ${mouthHalfW} ${mouthY}`}
        fill="none"
        stroke={DUKA.outline}
        strokeWidth={5.2}
        strokeLinecap="round"
      />

      {/* GLISTENING CYAN TEARDROPS */}
      {tearAlpha > 0.01 && (
        <g opacity={clamp01(tearAlpha)}>
          {/* Left well-up glistening teardrop */}
          <g transform={`translate(-33, ${11 + Math.sin(globalSec * 2.4) * 1.6})`}>
            <path
              d="M 0 0 C 0 0 -10 15 0 22 C 10 15 0 0 0 0 Z"
              fill={DUKA.tear}
              stroke={DUKA.outline}
              strokeWidth={3.3}
              strokeLinejoin="round"
            />
            <circle cx={-2.5} cy={13} r={2.2} fill="#FFFFFF" />
          </g>

          {/* Right continuous rolling teardrop when cryStream > 0 */}
          {cryStream > 0.01 && (
            <g
              transform={`translate(33, ${10 + tearDropY})`}
              opacity={clamp01(cryStream) * tearDropFade}
            >
              <path
                d="M 0 0 C 0 0 -8.5 13 0 19.5 C 8.5 13 0 0 0 0 Z"
                fill={DUKA.tear}
                stroke={DUKA.outline}
                strokeWidth={3}
                strokeLinejoin="round"
              />
              <circle cx={-2} cy={11} r={1.8} fill="#FFFFFF" />
            </g>
          )}
        </g>
      )}
    </g>
  );
};

/**
 * Luminous Feathered Wings attached to Arka's back.
 * Morphs continuously from glowing intact wings -> cracked golden-crimson fracture -> drooping broken wings.
 */
const LuminousWings: React.FC<{
  globalSec: number;
  alpha: number;
  spread: number; // 0..1
  crack: number; // 0..1
  droop: number; // 0..1
  brokenRightOffset?: number; // extra droop on right wing when broken
}> = ({ globalSec, alpha, spread, crack, droop, brokenRightOffset = 0 }) => {
  if (alpha <= 0.01) return null;

  const flutter = Math.sin(globalSec * 2.3) * (3.5 * (1 - droop * 0.65));
  const leftAngle = mix(-14, -26, spread) + droop * 34 + flutter;
  const rightAngle = mix(14, 26, spread) - droop * 42 - brokenRightOffset * 26 - flutter;
  const wingScale = mix(0.76, 1.08, spread);

  const renderSingleWing = (side: -1 | 1, angle: number, fractureAmt: number) => (
    <g
      transform={`translate(${side * 22}, -168) rotate(${angle}) scale(${side * wingScale}, ${wingScale})`}
    >
      {/* Soft luminous aura behind wing */}
      <path
        d="M 0 0 C 46 -78 136 -112 204 -74 C 174 -34 156 -8 176 10 C 138 14 114 30 124 52 C 82 44 46 56 12 36 Z"
        fill="#FFE8BA"
        opacity={0.24 * (1 - fractureAmt * 0.4)}
        transform="scale(1.08)"
      />
      {/* Main feathered silhouette */}
      <path
        d="M 0 0 C 44 -76 132 -108 198 -72 C 168 -36 150 -10 172 8 C 136 14 110 28 120 48 C 82 40 46 52 10 34 Z"
        fill={DUKA.wingLight}
        stroke={DUKA.outline}
        strokeWidth={5.5}
        strokeLinejoin="round"
      />
      {/* Secondary inner feathers */}
      <path
        d="M 14 6 C 58 -36 116 -52 162 -36 C 128 -8 102 10 62 22 Z"
        fill={DUKA.wingShade}
        opacity={0.7}
      />
      <path d="M 38 -22 Q 98 -44 152 -36" fill="none" stroke={DUKA.outline} strokeWidth={3.8} strokeLinecap="round" opacity={0.45} />
      <path d="M 34 4 Q 88 -6 136 6" fill="none" stroke={DUKA.outline} strokeWidth={3.8} strokeLinecap="round" opacity={0.45} />

      {/* Smoothly glowing fracture line when wing breaks */}
      {fractureAmt > 0.02 && (
        <g opacity={clamp01(fractureAmt)}>
          <path
            d="M 68 -52 L 88 -24 L 74 -2 L 96 22 L 84 42"
            fill="none"
            stroke={DUKA.crimson}
            strokeWidth={7.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.65}
          />
          <path
            d="M 68 -52 L 88 -24 L 74 -2 L 96 22 L 84 42"
            fill="none"
            stroke="#FFF3C4"
            strokeWidth={3.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}
    </g>
  );

  return (
    <g opacity={clamp01(alpha)}>
      {renderSingleWing(-1, leftAngle, crack * 0.7)}
      {renderSingleWing(1, rightAngle, crack)}
    </g>
  );
};

export interface ArkaProps {
  x: number;
  y: number;
  scale?: number;
  globalSec: number;
  facing?: 1 | -1;
  isBack?: boolean;
  opacity?: number;
  /** Continuous blend 0..1 for walking cycle (never snaps!) */
  walkBlend?: number;
  /** Continuous blend 0..1 for kneeling/sitting softly */
  kneelBlend?: number;
  /** Continuous arm angles in degrees (0 = resting slightly down-out) */
  leftArmDeg?: number;
  rightArmDeg?: number;
  headTiltDeg?: number;
  bodyLeanDeg?: number;
  expression?: FaceExpression;
  /** Luminous wings state (all continuous 0..1) */
  wingAlpha?: number;
  wingSpread?: number;
  wingCrack?: number;
  wingDroop?: number;
  wingBrokenRight?: number;
  /** Optional glowing chest heart overlay */
  chestHeartAlpha?: number;
  chestHeartCrack?: number;
  chestHeartKintsugi?: number;
  showGroundShadow?: boolean;
}

/**
 * PROTAGONIST: ARKA
 * Anchored cleanly at bottom-center feet pivot (0, 0).
 * Every movement, limb, expression, and wing morphs continuously at 60 FPS!
 */
export const ArkaCharacter: React.FC<ArkaProps> = ({
  x,
  y,
  scale = 1,
  globalSec,
  facing = 1,
  isBack = false,
  opacity = 1,
  walkBlend = 0,
  kneelBlend = 0,
  leftArmDeg = 16,
  rightArmDeg = -16,
  headTiltDeg = 0,
  bodyLeanDeg = 0,
  expression = {},
  wingAlpha = 0,
  wingSpread = 0.65,
  wingCrack = 0,
  wingDroop = 0,
  wingBrokenRight = 0,
  chestHeartAlpha = 0,
  chestHeartCrack = 0,
  chestHeartKintsugi = 0,
  showGroundShadow = true,
}) => {
  const breath = breatheY(globalSec, 3.3, 0.017);
  const sway = swayDeg(globalSec, 4.6, 1.35) + bodyLeanDeg;
  const walkOsc = Math.sin(globalSec * 5.6) * clamp01(walkBlend);
  const walkBob = Math.abs(Math.sin(globalSec * 5.6)) * -6 * clamp01(walkBlend);
  const kneelDropY = clamp01(kneelBlend) * 34;
  const coatWave = Math.sin(globalSec * 2.8) * 5.5;

  const legLRot = walkOsc * 20 + clamp01(kneelBlend) * 34;
  const legRRot = -walkOsc * 20 - clamp01(kneelBlend) * 28;
  const armLRot = leftArmDeg - walkOsc * 16;
  const armRRot = rightArmDeg + walkOsc * 16;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * facing}, ${scale})`} opacity={opacity}>
      {showGroundShadow && (
        <ellipse
          cx={0}
          cy={4}
          rx={mix(58, 72, clamp01(kneelBlend))}
          ry={13}
          fill="#0B0718"
          opacity={0.34}
        />
      )}

      <g transform={`translate(0, ${walkBob + kneelDropY}) rotate(${sway}) scale(1, ${breath})`}>
        {/* LUMINOUS WINGS behind torso */}
        <LuminousWings
          globalSec={globalSec}
          alpha={wingAlpha}
          spread={wingSpread}
          crack={wingCrack}
          droop={wingDroop}
          brokenRightOffset={wingBrokenRight}
        />

        {/* LEGS */}
        <g transform={`translate(-22, -74) rotate(${legLRot})`}>
          <rect
            x={-11}
            y={0}
            width={22}
            height={mix(64, 46, clamp01(kneelBlend))}
            rx={11}
            fill={DUKA.arkaPants}
            stroke={DUKA.outline}
            strokeWidth={STROKE}
          />
          <ellipse
            cx={-4}
            cy={mix(64, 46, clamp01(kneelBlend))}
            rx={22}
            ry={12.5}
            fill="#EDE8E2"
            stroke={DUKA.outline}
            strokeWidth={STROKE}
          />
          <path
            d={`M -20 ${mix(67, 49, clamp01(kneelBlend))} L 12 ${mix(67, 49, clamp01(kneelBlend))}`}
            stroke={DUKA.arkaCoat}
            strokeWidth={4}
            strokeLinecap="round"
          />
        </g>

        <g transform={`translate(22, -74) rotate(${legRRot})`}>
          <rect
            x={-11}
            y={0}
            width={22}
            height={mix(64, 46, clamp01(kneelBlend))}
            rx={11}
            fill={DUKA.arkaPants}
            stroke={DUKA.outline}
            strokeWidth={STROKE}
          />
          <ellipse
            cx={4}
            cy={mix(64, 46, clamp01(kneelBlend))}
            rx={22}
            ry={12.5}
            fill="#EDE8E2"
            stroke={DUKA.outline}
            strokeWidth={STROKE}
          />
          <path
            d={`M -12 ${mix(67, 49, clamp01(kneelBlend))} L 20 ${mix(67, 49, clamp01(kneelBlend))}`}
            stroke={DUKA.arkaCoat}
            strokeWidth={4}
            strokeLinecap="round"
          />
        </g>

        {/* COZY MIDNIGHT TRENCH / OVERCOAT TORSO */}
        <path
          d={`M -43 -186 C -50 -184 -60 -138 ${-64 - coatWave * 0.4} -66 C -42 -58 42 -58 ${64 + coatWave * 0.4} -66 C 60 -138 50 -184 43 -186 Z`}
          fill={DUKA.arkaCoat}
          stroke={DUKA.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        {/* Coat hem shadow */}
        <path
          d="M -60 -80 Q 0 -72 60 -80 L 62 -68 Q 0 -60 -62 -68 Z"
          fill={DUKA.arkaCoatDark}
          opacity={0.78}
        />

        {/* Cream turtleneck V-opening & coat lapels (front only) */}
        {!isBack && (
          <g>
            <path
              d="M -18 -186 L 0 -134 L 18 -186 Z"
              fill={DUKA.arkaShirt}
              stroke={DUKA.outline}
              strokeWidth={4.8}
              strokeLinejoin="round"
            />
            <path
              d="M -30 -184 L -18 -144 L -8 -150"
              fill="none"
              stroke={DUKA.outline}
              strokeWidth={4.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 30 -184 L 18 -144 L 8 -150"
              fill="none"
              stroke={DUKA.outline}
              strokeWidth={4.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Coat buttons */}
            <circle cx={-12} cy={-114} r={4.2} fill="#1B1128" />
            <circle cx={12} cy={-114} r={4.2} fill="#1B1128" />
            <circle cx={-12} cy={-92} r={4.2} fill="#1B1128" />
            <circle cx={12} cy={-92} r={4.2} fill="#1B1128" />
          </g>
        )}

        {/* LEFT ARM (always clean in front of coat with Nadia's crimson wrist ribbon!) */}
        <g transform={`translate(-46, -168) rotate(${armLRot})`}>
          <rect
            x={-11}
            y={-4}
            width={22}
            height={78}
            rx={11}
            fill={DUKA.arkaCoat}
            stroke={DUKA.outline}
            strokeWidth={STROKE}
          />
          {/* Crimson memory wrist ribbon */}
          <rect
            x={-12}
            y={56}
            width={24}
            height={9}
            rx={4.5}
            fill={DUKA.arkaRibbon}
            stroke={DUKA.outline}
            strokeWidth={3.5}
          />
          <path
            d={`M -10 64 Q ${-18 - coatWave * 0.5} 74 -15 84`}
            fill="none"
            stroke={DUKA.arkaRibbon}
            strokeWidth={4.5}
            strokeLinecap="round"
          />
          <circle cx={0} cy={77} r={12.5} fill={DUKA.skin} stroke={DUKA.outline} strokeWidth={STROKE} />
        </g>

        {/* RIGHT ARM */}
        <g transform={`translate(46, -168) rotate(${armRRot})`}>
          <rect
            x={-11}
            y={-4}
            width={22}
            height={78}
            rx={11}
            fill={DUKA.arkaCoat}
            stroke={DUKA.outline}
            strokeWidth={STROKE}
          />
          <circle cx={0} cy={77} r={12.5} fill={DUKA.skin} stroke={DUKA.outline} strokeWidth={STROKE} />
        </g>

        {/* SOFT CREAM TURTLENECK COLLAR */}
        <rect
          x={-34}
          y={-196}
          width={68}
          height={22}
          rx={11}
          fill={DUKA.arkaShirt}
          stroke={DUKA.outline}
          strokeWidth={5.5}
        />

        {/* OPTIONAL GLOWING CHEST HEART (wound -> kintsugi gold heal!) */}
        {chestHeartAlpha > 0.01 && !isBack && (
          <g transform="translate(0, -124)" opacity={clamp01(chestHeartAlpha)}>
            <circle
              cx={0}
              cy={4}
              r={36}
              fill={chestHeartKintsugi > 0.4 ? DUKA.gold : DUKA.crimson}
              opacity={0.34}
            />
            <path
              d="M 0 -10 C -8 -24 -28 -22 -28 -5 C -28 11 -10 23 0 30 C 10 23 28 11 28 -5 C 28 -22 8 -24 0 -10 Z"
              fill={DUKA.crimson}
              stroke={DUKA.outline}
              strokeWidth={4.2}
              strokeLinejoin="round"
            />
            {chestHeartCrack > 0.02 && (
              <path
                d="M 2 -11 L -6 -1 L 5 8 L -3 22"
                fill="none"
                stroke={chestHeartKintsugi > 0.25 ? DUKA.gold : "#1B1128"}
                strokeWidth={chestHeartKintsugi > 0.25 ? 4.4 : 3.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={clamp01(chestHeartCrack)}
              />
            )}
          </g>
        )}

        {/* HEAD */}
        <g transform={`translate(0, -254) rotate(${headTiltDeg + sway * 0.5})`}>
          <circle cx={-82} cy={4} r={14} fill={DUKA.skin} stroke={DUKA.outline} strokeWidth={STROKE} />
          <circle cx={82} cy={4} r={14} fill={DUKA.skin} stroke={DUKA.outline} strokeWidth={STROKE} />

          <ellipse
            cx={0}
            cy={0}
            rx={84}
            ry={76}
            fill={isBack ? DUKA.arkaHair : DUKA.skin}
            stroke={DUKA.outline}
            strokeWidth={STROKE}
          />

          {isBack ? (
            <g>
              <path
                d="M -86 -8 C -92 -66 -46 -98 0 -96 C 48 -98 92 -66 86 -8 C 88 26 70 58 46 66 Q 0 78 -46 66 C -70 58 -88 26 -86 -8 Z"
                fill={DUKA.arkaHair}
                stroke={DUKA.outline}
                strokeWidth={STROKE}
              />
              <path
                d="M -38 -56 Q 0 -72 38 -54"
                fill="none"
                stroke={DUKA.arkaHairShine}
                strokeWidth={6}
                strokeLinecap="round"
                opacity={0.65}
              />
            </g>
          ) : (
            <g>
              <path
                d="M -70 36 Q 0 74 70 36 Q 48 72 0 72 Q -48 72 -70 36 Z"
                fill={DUKA.skinShade}
                opacity={0.5}
              />

              <ContinuousFace globalSec={globalSec} {...expression} />

              {/* Windswept midnight-indigo hair cap */}
              <path
                d={`M -86 -4 C -92 -64 -52 -96 0 -94 C 52 -96 92 -64 86 -4 C 82 -24 66 -36 50 -30 C 38 -52 16 -52 2 -34 C -14 -52 -38 -54 -54 -30 C -70 -36 -82 -22 -86 -4 Z`}
                fill={DUKA.arkaHair}
                stroke={DUKA.outline}
                strokeWidth={STROKE}
                strokeLinejoin="round"
              />
              {/* Soft windswept top tuft */}
              <path
                d={`M -8 -92 Q ${6 + coatWave * 0.4} -112 ${24 + coatWave * 0.6} -98 Q 10 -92 12 -86`}
                fill={DUKA.arkaHair}
                stroke={DUKA.outline}
                strokeWidth={5.2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Subtle violet-indigo hair sheen */}
              <path
                d="M -42 -66 Q -12 -78 18 -72"
                fill="none"
                stroke={DUKA.arkaHairShine}
                strokeWidth={5.5}
                strokeLinecap="round"
                opacity={0.65}
              />
            </g>
          )}
        </g>
      </g>
    </g>
  );
};

export interface NadiaProps {
  x: number;
  y: number;
  scale?: number;
  globalSec: number;
  facing?: 1 | -1;
  opacity?: number;
  /** 0 = vivid warm memory, 1 = golden glowing translucent phantom */
  ghostBlend?: number;
  walkBlend?: number;
  leftArmDeg?: number;
  rightArmDeg?: number;
  headTiltDeg?: number;
  expression?: FaceExpression;
  showGroundShadow?: boolean;
}

/**
 * BELOVED MEMORY: NADIA
 * Signature star hairpin, warm dusk-amber dress, flowing hair, smooth ghost-shimmer blend!
 */
export const NadiaCharacter: React.FC<NadiaProps> = ({
  x,
  y,
  scale = 1,
  globalSec,
  facing = 1,
  opacity = 1,
  ghostBlend = 0,
  walkBlend = 0,
  leftArmDeg = 18,
  rightArmDeg = -18,
  headTiltDeg = 0,
  expression = { smile: 0.9, eyeOpen: 0, happyClosed: 1, browSad: 0, blushAlpha: 0.85 },
  showGroundShadow = true,
}) => {
  const breath = breatheY(globalSec, 3.0, 0.02, 1.2);
  const sway = swayDeg(globalSec, 4.1, 1.7, 0.9);
  const walkOsc = Math.sin(globalSec * 5.4 + 0.5) * clamp01(walkBlend);
  const walkBob = Math.abs(Math.sin(globalSec * 5.4 + 0.5)) * -5.5 * clamp01(walkBlend);
  const hairDrift = Math.sin(globalSec * 2.5 + 0.6) * 6;
  const g = clamp01(ghostBlend);
  const floatOffset = g * Math.sin(globalSec * 2.1) * 9;

  return (
    <g
      transform={`translate(${x}, ${y + floatOffset}) scale(${scale * facing}, ${scale})`}
      opacity={opacity * mix(1, 0.84, g)}
    >
      {/* Warm golden aura halo when in memory-phantom state */}
      {g > 0.05 && (
        <ellipse
          cx={0}
          cy={-165}
          rx={125}
          ry={195}
          fill={DUKA.gold}
          opacity={g * 0.22}
        />
      )}

      {showGroundShadow && g < 0.7 && (
        <ellipse cx={0} cy={4} rx={52} ry={11} fill="#0B0718" opacity={0.28 * (1 - g)} />
      )}

      <g transform={`translate(0, ${walkBob}) rotate(${sway}) scale(1, ${breath})`}>
        {/* Flowing back chestnut-plum hair */}
        <path
          d={`M -92 -236 C ${-118 - hairDrift} -190 ${-108 - hairDrift} -138 -78 -126 C -54 -116 54 -116 78 -126 C ${108 + hairDrift} -138 ${118 + hairDrift} -190 92 -236 C 88 -310 42 -342 0 -342 C -42 -342 -88 -310 -92 -236 Z`}
          fill={DUKA.nadiaHair}
          stroke={DUKA.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />

        {/* Legs */}
        <g transform={`translate(-18, -68) rotate(${walkOsc * 18})`}>
          <rect
            x={-9}
            y={0}
            width={18}
            height={58}
            rx={9}
            fill="#F6E0D6"
            stroke={DUKA.outline}
            strokeWidth={STROKE}
          />
          <ellipse cx={-3} cy={58} rx={19} ry={11.5} fill="#6E3B4A" stroke={DUKA.outline} strokeWidth={STROKE} />
        </g>
        <g transform={`translate(18, -68) rotate(${-walkOsc * 18})`}>
          <rect
            x={-9}
            y={0}
            width={18}
            height={58}
            rx={9}
            fill="#F6E0D6"
            stroke={DUKA.outline}
            strokeWidth={STROKE}
          />
          <ellipse cx={3} cy={58} rx={19} ry={11.5} fill="#6E3B4A" stroke={DUKA.outline} strokeWidth={STROKE} />
        </g>

        {/* Warm flowing skirt */}
        <path
          d={`M -44 -118 L 44 -118 L ${66 + hairDrift * 0.5} -52 Q 0 -42 ${-66 - hairDrift * 0.5} -52 Z`}
          fill={DUKA.nadiaDress}
          stroke={DUKA.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        <path d="M -52 -64 Q 0 -54 52 -64" fill="none" stroke={DUKA.nadiaDressDark} strokeWidth={5} opacity={0.65} />

        {/* Cozy Amber Cardigan Torso */}
        <path
          d="M -38 -180 C -46 -180 -54 -144 -52 -106 L 52 -106 C 54 -144 46 -180 38 -180 Z"
          fill={DUKA.nadiaCardigan}
          stroke={DUKA.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        <path
          d="M -16 -180 L 0 -138 L 16 -180 Z"
          fill="#FFF8EE"
          stroke={DUKA.outline}
          strokeWidth={4.5}
          strokeLinejoin="round"
        />
        {/* Ribbon waist tie */}
        <rect x={-48} y={-118} width={96} height={14} rx={7} fill={DUKA.crimson} stroke={DUKA.outline} strokeWidth={4} />

        {/* Arms */}
        <g transform={`translate(-44, -166) rotate(${leftArmDeg - walkOsc * 16})`}>
          <rect x={-10} y={-4} width={20} height={70} rx={10} fill={DUKA.nadiaCardigan} stroke={DUKA.outline} strokeWidth={STROKE} />
          <circle cx={0} cy={68} r={11.5} fill={DUKA.skin} stroke={DUKA.outline} strokeWidth={STROKE} />
        </g>
        <g transform={`translate(44, -166) rotate(${rightArmDeg + walkOsc * 16})`}>
          <rect x={-10} y={-4} width={20} height={70} rx={10} fill={DUKA.nadiaCardigan} stroke={DUKA.outline} strokeWidth={STROKE} />
          <circle cx={0} cy={68} r={11.5} fill={DUKA.skin} stroke={DUKA.outline} strokeWidth={STROKE} />
        </g>

        {/* HEAD */}
        <g transform={`translate(0, -246) rotate(${headTiltDeg + sway * 0.6})`}>
          <ellipse cx={0} cy={0} rx={80} ry={74} fill={DUKA.skin} stroke={DUKA.outline} strokeWidth={STROKE} />
          <ContinuousFace globalSec={globalSec} blinkOffset={1.9} {...expression} />

          {/* Wavy bangs */}
          <path
            d="M -82 -8 C -86 -66 -46 -92 0 -90 C 46 -92 86 -66 82 -8 C 72 -32 48 -44 26 -30 C 12 -46 -12 -46 -26 -30 C -48 -44 -72 -32 -82 -8 Z"
            fill={DUKA.nadiaHair}
            stroke={DUKA.outline}
            strokeWidth={STROKE}
            strokeLinejoin="round"
          />
          <path
            d="M -40 -66 Q -6 -76 24 -68"
            fill="none"
            stroke={DUKA.nadiaHairShine}
            strokeWidth={5}
            strokeLinecap="round"
            opacity={0.65}
          />

          {/* Signature Golden Star Hairclip (motif connecting directly to "mencari bintang") */}
          <g transform={`translate(48, -55) rotate(${12 + Math.sin(globalSec * 2) * 3})`}>
            <circle cx={0} cy={0} r={22} fill={DUKA.gold} opacity={0.32} />
            <polygon
              points="0,-18 5,-6 18,-6 8,3 11,16 0,8 -11,16 -8,3 -18,-6 -5,-6"
              fill={DUKA.gold}
              stroke={DUKA.outline}
              strokeWidth={4}
              strokeLinejoin="round"
            />
          </g>
        </g>
      </g>
    </g>
  );
};
