import React from "react";
import { ANGIN, blinkScaleY, breatheY, clamp01, mix, swayDeg } from "../utils/motion";

const STROKE = 6.0;

export interface WinterFaceParams {
  smile?: number; // -1..1
  eyeOpen?: number; // 0..1
  happyClosed?: number; // 0..1
  browSad?: number; // 0..1
  tearAlpha?: number; // 0..1
  cryStream?: number; // 0..1
  blushAlpha?: number;
  gazeX?: number;
  gazeY?: number;
  blinkOffset?: number;
  /** Visible -1°C winter breath mist puff! */
  coldBreath?: number;
}

export const WinterFace: React.FC<WinterFaceParams & { globalSec: number }> = ({
  globalSec,
  smile = -0.45,
  eyeOpen = 1,
  happyClosed = 0,
  browSad = 0.75,
  tearAlpha = 0,
  cryStream = 0,
  blushAlpha = 0.72,
  gazeX = 0,
  gazeY = 0,
  blinkOffset = 0.75,
  coldBreath = 0,
}) => {
  const blink = blinkScaleY(globalSec, 3.8, blinkOffset);
  const openAmt = clamp01(eyeOpen);
  const closedAmt = 1 - openAmt;
  const browOuterY = mix(-22, -16, clamp01(browSad));
  const browInnerY = mix(-23, -29, clamp01(browSad));
  const s = Math.max(-1, Math.min(1, smile));
  const mouthY = mix(29, 22, (s + 1) * 0.5);
  const mouthCtrlY = mix(17, 40, (s + 1) * 0.5);
  const mouthHalfW = mix(11.5, 16, Math.abs(s));

  const closedCtrlY = mix(11, -15, clamp01(happyClosed));
  const closedEndY = mix(-2, 3, clamp01(happyClosed));

  const tearCycle = (globalSec * 0.46) % 1;
  const tearDropY = tearCycle * 46;
  const tearDropFade =
    tearCycle < 0.12 ? tearCycle / 0.12 : tearCycle > 0.82 ? (1 - tearCycle) / 0.18 : 1;

  const breathCycle = (globalSec * 0.34) % 1;
  const breathOp = Math.sin(breathCycle * Math.PI) * 0.48 * clamp01(coldBreath);

  return (
    <g transform={`translate(${gazeX}, ${gazeY})`}>
      <ellipse cx={-47} cy={18} rx={15} ry={8.5} fill={ANGIN.blush} opacity={blushAlpha} />
      <ellipse cx={47} cy={18} rx={15} ry={8.5} fill={ANGIN.blush} opacity={blushAlpha} />

      {openAmt > 0.01 && (
        <g opacity={openAmt}>
          <g transform={`translate(-29, -2) scale(1, ${Math.max(0.08, blink * openAmt)})`}>
            <ellipse cx={0} cy={0} rx={9.5} ry={11.5} fill={ANGIN.outline} />
            <circle cx={-3.2} cy={-4} r={3.6} fill="#FFFFFF" />
            <circle cx={3} cy={4.2} r={2.2} fill={ANGIN.tearHighlight} opacity={0.35 + clamp01(tearAlpha) * 0.65} />
          </g>
          <g transform={`translate(29, -2) scale(1, ${Math.max(0.08, blink * openAmt)})`}>
            <ellipse cx={0} cy={0} rx={9.5} ry={11.5} fill={ANGIN.outline} />
            <circle cx={-3.2} cy={-4} r={3.6} fill="#FFFFFF" />
            <circle cx={3} cy={4.2} r={2.2} fill={ANGIN.tearHighlight} opacity={0.35 + clamp01(tearAlpha) * 0.65} />
          </g>
        </g>
      )}

      {closedAmt > 0.01 && (
        <g opacity={closedAmt} stroke={ANGIN.outline} strokeWidth={5.6} strokeLinecap="round" fill="none">
          <path d={`M -41 ${closedEndY} Q -29 ${closedCtrlY} -17 ${closedEndY}`} />
          <path d={`M 17 ${closedEndY} Q 29 ${closedCtrlY} 41 ${closedEndY}`} />
        </g>
      )}

      <g stroke={ANGIN.outline} strokeWidth={5} strokeLinecap="round" fill="none">
        <path d={`M -43 ${browOuterY} Q -31 ${(browOuterY + browInnerY) * 0.5 - 2} -18 ${browInnerY}`} />
        <path d={`M 43 ${browOuterY} Q 31 ${(browOuterY + browInnerY) * 0.5 - 2} 18 ${browInnerY}`} />
      </g>

      <path
        d={`M ${-mouthHalfW} ${mouthY} Q 0 ${mouthCtrlY} ${mouthHalfW} ${mouthY}`}
        fill="none"
        stroke={ANGIN.outline}
        strokeWidth={5.2}
        strokeLinecap="round"
      />

      {/* Freezing -1°C Dutch Winter Breath Cloud */}
      {breathOp > 0.02 && (
        <g transform={`translate(${16 + breathCycle * 34}, ${24 - breathCycle * 18})`} opacity={breathOp}>
          <circle cx={0} cy={0} r={10 + breathCycle * 12} fill="#E6F5FF" />
          <circle cx={12} cy={-6} r={7 + breathCycle * 9} fill="#E6F5FF" />
        </g>
      )}

      {tearAlpha > 0.01 && (
        <g opacity={clamp01(tearAlpha)}>
          <g transform={`translate(-33, ${11 + Math.sin(globalSec * 2.4) * 1.5})`}>
            <path d="M 0 0 C 0 0 -10 15 0 22 C 10 15 0 0 0 0 Z" fill={ANGIN.tear} stroke={ANGIN.outline} strokeWidth={3.2} strokeLinejoin="round" />
            <circle cx={-2.5} cy={13} r={2.2} fill="#FFFFFF" />
          </g>
          {cryStream > 0.01 && (
            <g transform={`translate(33, ${10 + tearDropY})`} opacity={clamp01(cryStream) * tearDropFade}>
              <path d="M 0 0 C 0 0 -8.5 13 0 19.5 C 8.5 13 0 0 0 0 Z" fill={ANGIN.tear} stroke={ANGIN.outline} strokeWidth={3} strokeLinejoin="round" />
              <circle cx={-2} cy={11} r={1.8} fill="#FFFFFF" />
            </g>
          )}
        </g>
      )}
    </g>
  );
};

/**
 * PROTAGONIST: BAGAS (Camel winter trench coat, deep navy scarf fluttering in Dutch wind)
 */
export const BagasCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  globalSec: number;
  facing?: 1 | -1;
  opacity?: number;
  walkBlend?: number;
  kneelBlend?: number;
  leftArmDeg?: number;
  rightArmDeg?: number;
  headTiltDeg?: number;
  holdingTulip?: number; // 0..1 continuous opacity of tulip in right hand
  chestHeartAlpha?: number;
  expression?: WinterFaceParams;
  showGroundShadow?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  globalSec,
  facing = 1,
  opacity = 1,
  walkBlend = 0,
  kneelBlend = 0,
  leftArmDeg = 16,
  rightArmDeg = -22,
  headTiltDeg = 0,
  holdingTulip = 0,
  chestHeartAlpha = 0,
  expression = {},
  showGroundShadow = true,
}) => {
  const breath = breatheY(globalSec, 3.2, 0.017);
  const sway = swayDeg(globalSec, 4.3, 1.4);
  const walkOsc = Math.sin(globalSec * 5.2) * clamp01(walkBlend);
  const walkBob = Math.abs(Math.sin(globalSec * 5.2)) * -5.5 * clamp01(walkBlend);
  const kneelDrop = clamp01(kneelBlend) * 32;
  const scarfWind = Math.sin(globalSec * 3.8) * 12;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * facing}, ${scale})`} opacity={opacity}>
      {showGroundShadow && <ellipse cx={0} cy={4} rx={58} ry={12.5} fill="#081020" opacity={0.32} />}

      <g transform={`translate(0, ${walkBob + kneelDrop}) rotate(${sway}) scale(1, ${breath})`}>
        {/* Fluttering Navy Winter Scarf Tail */}
        <path
          d={`M -26 -184 Q ${-68 - scarfWind} ${-158 + scarfWind * 0.4} ${-96 - scarfWind * 1.2} ${-116 + scarfWind * 0.5} L ${-70 - scarfWind * 1.2} ${-102 + scarfWind * 0.5} Q ${-46 - scarfWind * 0.6} -144 -14 -168 Z`}
          fill={ANGIN.bagasScarf}
          stroke={ANGIN.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />

        {/* Legs */}
        <g transform={`translate(-21, -74) rotate(${walkOsc * 20 + clamp01(kneelBlend) * 30})`}>
          <rect x={-11} y={0} width={22} height={mix(64, 46, clamp01(kneelBlend))} rx={11} fill={ANGIN.bagasPants} stroke={ANGIN.outline} strokeWidth={STROKE} />
          <ellipse cx={-4} cy={mix(64, 46, clamp01(kneelBlend))} rx={21} ry={12.5} fill="#4A342B" stroke={ANGIN.outline} strokeWidth={STROKE} />
        </g>
        <g transform={`translate(21, -74) rotate(${-walkOsc * 20 - clamp01(kneelBlend) * 26})`}>
          <rect x={-11} y={0} width={22} height={mix(64, 46, clamp01(kneelBlend))} rx={11} fill={ANGIN.bagasPants} stroke={ANGIN.outline} strokeWidth={STROKE} />
          <ellipse cx={4} cy={mix(64, 46, clamp01(kneelBlend))} rx={21} ry={12.5} fill="#4A342B" stroke={ANGIN.outline} strokeWidth={STROKE} />
        </g>

        {/* Camel Winter Trench Coat */}
        <path
          d="M -43 -184 C -50 -178 -60 -136 -64 -62 C -38 -54 38 -54 64 -62 C 60 -136 50 -178 43 -184 Z"
          fill={ANGIN.bagasCoat}
          stroke={ANGIN.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        <path d="M -60 -78 Q 0 -70 60 -78 L 62 -64 Q 0 -56 -62 -64 Z" fill={ANGIN.bagasCoatDark} opacity={0.78} />
        {/* Coat buttons */}
        <circle cx={-14} cy={-124} r={4.5} fill={ANGIN.outline} />
        <circle cx={14} cy={-124} r={4.5} fill={ANGIN.outline} />
        <circle cx={-14} cy={-96} r={4.5} fill={ANGIN.outline} />
        <circle cx={14} cy={-96} r={4.5} fill={ANGIN.outline} />

        {/* Both Arms */}
        <g transform={`translate(-46, -166) rotate(${leftArmDeg - walkOsc * 15})`}>
          <rect x={-11} y={-4} width={22} height={76} rx={11} fill={ANGIN.bagasCoat} stroke={ANGIN.outline} strokeWidth={STROKE} />
          <circle cx={0} cy={75} r={12.2} fill={ANGIN.skin} stroke={ANGIN.outline} strokeWidth={STROKE} />
        </g>
        <g transform={`translate(46, -166) rotate(${rightArmDeg + walkOsc * 15})`}>
          <rect x={-11} y={-4} width={22} height={76} rx={11} fill={ANGIN.bagasCoat} stroke={ANGIN.outline} strokeWidth={STROKE} />
          <circle cx={0} cy={75} r={12.2} fill={ANGIN.skin} stroke={ANGIN.outline} strokeWidth={STROKE} />
          {/* Optional Single Crimson Tulip held gently in hand */}
          {holdingTulip > 0.02 && (
            <g transform="translate(4, 72) rotate(52)" opacity={clamp01(holdingTulip)}>
              <line x1={0} y1={14} x2={0} y2={-48} stroke={ANGIN.tulipLeaf} strokeWidth={6} strokeLinecap="round" />
              <path d="M 0 -42 C -18 -46 -22 -72 -10 -80 C -4 -72 0 -64 0 -64 C 0 -64 4 -72 10 -80 C 22 -72 18 -46 0 -42 Z" fill={ANGIN.tulipRed} stroke={ANGIN.outline} strokeWidth={4} strokeLinejoin="round" />
            </g>
          )}
        </g>

        {/* Warm Navy Knitted Scarf Wrap */}
        <rect x={-48} y={-196} width={96} height={28} rx={14} fill={ANGIN.bagasScarf} stroke={ANGIN.outline} strokeWidth={5.5} />

        {/* Glowing Cracked Heart on Chest when "Goblogku isih sayang awakmu" */}
        {chestHeartAlpha > 0.02 && (
          <g transform="translate(0, -124)" opacity={clamp01(chestHeartAlpha)}>
            <circle cx={0} cy={4} r={34} fill={ANGIN.tulipBright} opacity={0.35} />
            <path d="M 0 -10 C -8 -24 -28 -22 -28 -5 C -28 11 -10 23 0 30 C 10 23 28 11 28 -5 C 28 -22 8 -24 0 -10 Z" fill={ANGIN.tulipRed} stroke={ANGIN.outline} strokeWidth={4} />
            <path d="M 2 -10 L -6 0 L 5 9 L -3 22" fill="none" stroke={ANGIN.gold} strokeWidth={3.8} strokeLinecap="round" />
          </g>
        )}

        {/* HEAD */}
        <g transform={`translate(0, -254) rotate(${headTiltDeg + sway * 0.5})`}>
          <circle cx={-82} cy={4} r={14} fill={ANGIN.skin} stroke={ANGIN.outline} strokeWidth={STROKE} />
          <circle cx={82} cy={4} r={14} fill={ANGIN.skin} stroke={ANGIN.outline} strokeWidth={STROKE} />
          <ellipse cx={0} cy={0} rx={84} ry={76} fill={ANGIN.skin} stroke={ANGIN.outline} strokeWidth={STROKE} />
          <path d="M -70 36 Q 0 74 70 36 Q 48 72 0 72 Q -48 72 -70 36 Z" fill={ANGIN.skinShade} opacity={0.48} />
          <WinterFace globalSec={globalSec} {...expression} />
          <path
            d="M -86 -4 C -92 -66 -50 -96 0 -94 C 52 -96 92 -64 86 -4 C 78 -26 60 -38 38 -28 C 20 -48 -4 -50 -20 -30 C -44 -48 -68 -34 -86 -4 Z"
            fill={ANGIN.bagasHair}
            stroke={ANGIN.outline}
            strokeWidth={STROKE}
            strokeLinejoin="round"
          />
          <path d="M -38 -66 Q -6 -78 24 -70" fill="none" stroke={ANGIN.bagasHairShine} strokeWidth={5.2} strokeLinecap="round" opacity={0.62} />
        </g>
      </g>
    </g>
  );
};

/**
 * RARA — Distant LDR love in the Netherlands (burgundy winter wool coat, cream scarf)
 */
export const RaraCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  globalSec: number;
  facing?: 1 | -1;
  isBack?: boolean;
  opacity?: number;
  walkBlend?: number;
  headTiltDeg?: number;
  expression?: WinterFaceParams;
  showGroundShadow?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  globalSec,
  facing = -1,
  isBack = false,
  opacity = 1,
  walkBlend = 0,
  headTiltDeg = 0,
  expression = {},
  showGroundShadow = true,
}) => {
  const breath = breatheY(globalSec, 3.0, 0.018, 1.1);
  const sway = swayDeg(globalSec, 4.0, 1.5, 0.8);
  const walkOsc = Math.sin(globalSec * 5.2 + 0.5) * clamp01(walkBlend);
  const walkBob = Math.abs(Math.sin(globalSec * 5.2 + 0.5)) * -5 * clamp01(walkBlend);
  const hairWave = Math.sin(globalSec * 3.0) * 6;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * facing}, ${scale})`} opacity={opacity}>
      {showGroundShadow && <ellipse cx={0} cy={4} rx={52} ry={11.5} fill="#081020" opacity={0.28} />}

      <g transform={`translate(0, ${walkBob}) rotate(${sway}) scale(1, ${breath})`}>
        {/* Flowing Chestnut Hair */}
        <path
          d={`M -90 -234 C ${-114 - hairWave} -188 ${-104 - hairWave} -136 -76 -122 C -52 -112 52 -112 76 -122 C ${104 + hairWave} -136 ${114 + hairWave} -188 90 -234 C 86 -306 42 -338 0 -338 C -42 -338 -86 -306 -90 -234 Z`}
          fill={ANGIN.raraHair}
          stroke={ANGIN.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />

        {/* Legs */}
        <g transform={`translate(-18, -68) rotate(${walkOsc * 18})`}>
          <rect x={-9} y={0} width={18} height={58} rx={9} fill="#2A2636" stroke={ANGIN.outline} strokeWidth={STROKE} />
          <ellipse cx={-3} cy={58} rx={19} ry={11.5} fill="#462A34" stroke={ANGIN.outline} strokeWidth={STROKE} />
        </g>
        <g transform={`translate(18, -68) rotate(${-walkOsc * 18})`}>
          <rect x={-9} y={0} width={18} height={58} rx={9} fill="#2A2636" stroke={ANGIN.outline} strokeWidth={STROKE} />
          <ellipse cx={3} cy={58} rx={19} ry={11.5} fill="#462A34" stroke={ANGIN.outline} strokeWidth={STROKE} />
        </g>

        {/* Burgundy European Wool Coat */}
        <path
          d="M -42 -180 C -49 -142 -60 -90 -64 -52 Q 0 -42 64 -52 C 60 -90 49 -142 42 -180 Z"
          fill={ANGIN.raraCoat}
          stroke={ANGIN.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        <rect x={-44} y={-194} width={88} height={26} rx={13} fill={ANGIN.raraScarf} stroke={ANGIN.outline} strokeWidth={5.2} />

        {/* Arms */}
        <g transform={`translate(-44, -162) rotate(${18 - walkOsc * 14})`}>
          <rect x={-9.5} y={-4} width={19} height={68} rx={9.5} fill={ANGIN.raraCoat} stroke={ANGIN.outline} strokeWidth={STROKE} />
          <circle cx={0} cy={66} r={11.2} fill={ANGIN.skin} stroke={ANGIN.outline} strokeWidth={STROKE} />
        </g>
        <g transform={`translate(44, -162) rotate(${-18 + walkOsc * 14})`}>
          <rect x={-9.5} y={-4} width={19} height={68} rx={9.5} fill={ANGIN.raraCoat} stroke={ANGIN.outline} strokeWidth={STROKE} />
          <circle cx={0} cy={66} r={11.2} fill={ANGIN.skin} stroke={ANGIN.outline} strokeWidth={STROKE} />
        </g>

        {/* HEAD */}
        <g transform={`translate(0, -246) rotate(${headTiltDeg + sway * 0.5})`}>
          <ellipse
            cx={0}
            cy={0}
            rx={78}
            ry={72}
            fill={isBack ? ANGIN.raraHair : ANGIN.skin}
            stroke={ANGIN.outline}
            strokeWidth={STROKE}
          />
          {!isBack && (
            <>
              <WinterFace globalSec={globalSec} blinkOffset={1.9} {...expression} />
              <path
                d="M -80 -8 C -84 -64 -44 -90 0 -88 C 44 -90 84 -64 80 -8 C 68 -34 46 -44 24 -30 C 10 -46 -12 -46 -26 -30 C -46 -44 -68 -32 -80 -8 Z"
                fill={ANGIN.raraHair}
                stroke={ANGIN.outline}
                strokeWidth={STROKE}
                strokeLinejoin="round"
              />
            </>
          )}
        </g>
      </g>
    </g>
  );
};
