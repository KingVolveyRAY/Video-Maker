import React from "react";
import { blinkScaleY, breatheY, clamp01, mix, PULANG, swayDeg } from "../utils/motion";

const STROKE = 6.0;

export interface KaiFaceParams {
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
}

export const PulangFace: React.FC<KaiFaceParams & { globalSec: number }> = ({
  globalSec,
  smile = 0,
  eyeOpen = 1,
  happyClosed = 0,
  browSad = 0.4,
  tearAlpha = 0,
  cryStream = 0,
  blushAlpha = 0.72,
  gazeX = 0,
  gazeY = 0,
  blinkOffset = 0.7,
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

  const tearCycle = (globalSec * 0.48) % 1;
  const tearDropY = tearCycle * 46;
  const tearDropFade =
    tearCycle < 0.12 ? tearCycle / 0.12 : tearCycle > 0.82 ? (1 - tearCycle) / 0.18 : 1;

  return (
    <g transform={`translate(${gazeX}, ${gazeY})`}>
      <ellipse cx={-47} cy={18} rx={15} ry={8.5} fill={PULANG.blush} opacity={blushAlpha} />
      <ellipse cx={47} cy={18} rx={15} ry={8.5} fill={PULANG.blush} opacity={blushAlpha} />

      {openAmt > 0.01 && (
        <g opacity={openAmt}>
          <g transform={`translate(-29, -2) scale(1, ${Math.max(0.08, blink * openAmt)})`}>
            <ellipse cx={0} cy={0} rx={9.5} ry={11.5} fill={PULANG.outline} />
            <circle cx={-3.2} cy={-4} r={3.6} fill="#FFFFFF" />
            <circle cx={3} cy={4.2} r={2.2} fill={PULANG.tearHighlight} opacity={0.35 + clamp01(tearAlpha) * 0.65} />
          </g>
          <g transform={`translate(29, -2) scale(1, ${Math.max(0.08, blink * openAmt)})`}>
            <ellipse cx={0} cy={0} rx={9.5} ry={11.5} fill={PULANG.outline} />
            <circle cx={-3.2} cy={-4} r={3.6} fill="#FFFFFF" />
            <circle cx={3} cy={4.2} r={2.2} fill={PULANG.tearHighlight} opacity={0.35 + clamp01(tearAlpha) * 0.65} />
          </g>
        </g>
      )}

      {closedAmt > 0.01 && (
        <g opacity={closedAmt} stroke={PULANG.outline} strokeWidth={5.6} strokeLinecap="round" fill="none">
          <path d={`M -41 ${closedEndY} Q -29 ${closedCtrlY} -17 ${closedEndY}`} />
          <path d={`M 17 ${closedEndY} Q 29 ${closedCtrlY} 41 ${closedEndY}`} />
        </g>
      )}

      <g stroke={PULANG.outline} strokeWidth={5} strokeLinecap="round" fill="none">
        <path d={`M -43 ${browOuterY} Q -31 ${(browOuterY + browInnerY) * 0.5 - 2} -18 ${browInnerY}`} />
        <path d={`M 43 ${browOuterY} Q 31 ${(browOuterY + browInnerY) * 0.5 - 2} 18 ${browInnerY}`} />
      </g>

      <path
        d={`M ${-mouthHalfW} ${mouthY} Q 0 ${mouthCtrlY} ${mouthHalfW} ${mouthY}`}
        fill="none"
        stroke={PULANG.outline}
        strokeWidth={5.2}
        strokeLinecap="round"
      />

      {tearAlpha > 0.01 && (
        <g opacity={clamp01(tearAlpha)}>
          <g transform={`translate(-33, ${11 + Math.sin(globalSec * 2.4) * 1.5})`}>
            <path
              d="M 0 0 C 0 0 -10 15 0 22 C 10 15 0 0 0 0 Z"
              fill={PULANG.tear}
              stroke={PULANG.outline}
              strokeWidth={3.2}
              strokeLinejoin="round"
            />
            <circle cx={-2.5} cy={13} r={2.2} fill="#FFFFFF" />
          </g>
          {cryStream > 0.01 && (
            <g transform={`translate(33, ${10 + tearDropY})`} opacity={clamp01(cryStream) * tearDropFade}>
              <path
                d="M 0 0 C 0 0 -8.5 13 0 19.5 C 8.5 13 0 0 0 0 Z"
                fill={PULANG.tear}
                stroke={PULANG.outline}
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
 * TRAVELER PROTAGONIST: KAI (moss-teal parka, worn cream backpack, terracotta scarf)
 * Supports smooth continuous walk -> run blending (`strideSpeed`, `walkBlend`)!
 */
export const KaiCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  globalSec: number;
  facing?: 1 | -1;
  isBack?: boolean;
  opacity?: number;
  walkBlend?: number; // 0..1
  runIntensity?: number; // 0 = gentle walk, 1 = hopeful run toward light!
  leftArmDeg?: number;
  rightArmDeg?: number;
  headTiltDeg?: number;
  bodyLeanDeg?: number;
  expression?: KaiFaceParams;
  showGroundShadow?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  globalSec,
  facing = 1,
  isBack = false,
  opacity = 1,
  walkBlend = 0,
  runIntensity = 0,
  leftArmDeg = 16,
  rightArmDeg = -16,
  headTiltDeg = 0,
  bodyLeanDeg = 0,
  expression = {},
  showGroundShadow = true,
}) => {
  const breath = breatheY(globalSec, 3.2, 0.017);
  const r = clamp01(runIntensity);
  const w = clamp01(walkBlend);
  const freq = mix(5.4, 8.6, r);
  const strideOsc = Math.sin(globalSec * freq) * w;
  const strideBob = Math.abs(Math.sin(globalSec * freq)) * -mix(6, 13, r) * w;
  const sway = swayDeg(globalSec, 4.3, 1.4) + bodyLeanDeg + r * 5.5;
  const scarfWave = Math.sin(globalSec * mix(3.0, 5.5, r)) * mix(7, 14, r);

  const legLRot = strideOsc * mix(21, 34, r);
  const legRRot = -strideOsc * mix(21, 34, r);
  const armLRot = leftArmDeg - strideOsc * mix(16, 30, r);
  const armRRot = rightArmDeg + strideOsc * mix(16, 30, r);

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * facing}, ${scale})`} opacity={opacity}>
      {showGroundShadow && <ellipse cx={0} cy={4} rx={58} ry={12.5} fill="#080F1A" opacity={0.34} />}

      <g transform={`translate(0, ${strideBob}) rotate(${sway}) scale(1, ${breath})`}>
        {/* Flowing Terracotta Scarf Tail behind shoulders */}
        <path
          d={`M -26 -184 Q ${-68 - scarfWave * 0.8} ${-162 + scarfWave * 0.4} ${-92 - scarfWave} ${-124 + scarfWave * 0.6} L ${-68 - scarfWave} ${-110 + scarfWave * 0.6} Q ${-46 - scarfWave * 0.5} -144 -14 -168 Z`}
          fill={PULANG.kaiScarf}
          stroke={PULANG.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />

        {/* Worn Traveler Backpack (visible slightly behind torso, full when isBack) */}
        {!isBack && (
          <rect
            x={-68}
            y={-172}
            width={34}
            height={88}
            rx={14}
            fill={PULANG.kaiBackpack}
            stroke={PULANG.outline}
            strokeWidth={STROKE}
          />
        )}

        {/* Legs */}
        <g transform={`translate(-21, -74) rotate(${legLRot})`}>
          <rect x={-11} y={0} width={22} height={64} rx={11} fill={PULANG.kaiPants} stroke={PULANG.outline} strokeWidth={STROKE} />
          <ellipse cx={-4} cy={64} rx={22} ry={12.5} fill="#C99463" stroke={PULANG.outline} strokeWidth={STROKE} />
        </g>
        <g transform={`translate(21, -74) rotate(${legRRot})`}>
          <rect x={-11} y={0} width={22} height={64} rx={11} fill={PULANG.kaiPants} stroke={PULANG.outline} strokeWidth={STROKE} />
          <ellipse cx={4} cy={64} rx={22} ry={12.5} fill="#C99463" stroke={PULANG.outline} strokeWidth={STROKE} />
        </g>

        {/* Moss-Teal Traveler Parka */}
        <path
          d="M -42 -184 C -50 -180 -60 -138 -62 -64 C -38 -56 38 -56 62 -64 C 60 -138 50 -180 42 -184 Z"
          fill={PULANG.kaiParka}
          stroke={PULANG.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        <path d="M -58 -78 Q 0 -70 58 -78 L 60 -66 Q 0 -58 -60 -66 Z" fill={PULANG.kaiParkaDark} opacity={0.78} />

        {/* Front parka zipper + backpack straps OR full backpack when isBack */}
        {isBack ? (
          <g>
            <rect x={-42} y={-168} width={84} height={96} rx={18} fill={PULANG.kaiBackpack} stroke={PULANG.outline} strokeWidth={STROKE} />
            <path d="M -42 -136 Q 0 -116 42 -136" fill="none" stroke={PULANG.outline} strokeWidth={5} />
            <rect x={-12} y={-128} width={24} height={18} rx={5} fill="#B3804E" stroke={PULANG.outline} strokeWidth={4} />
          </g>
        ) : (
          <g>
            <line x1={0} y1={-178} x2={0} y2={-64} stroke={PULANG.outline} strokeWidth={4.5} opacity={0.45} />
            <line x1={-28} y1={-182} x2={-28} y2={-112} stroke={PULANG.kaiBackpack} strokeWidth={8} strokeLinecap="round" />
            <line x1={28} y1={-182} x2={28} y2={-112} stroke={PULANG.kaiBackpack} strokeWidth={8} strokeLinecap="round" />
          </g>
        )}

        {/* Both Arms cleanly in front */}
        <g transform={`translate(-46, -166) rotate(${armLRot})`}>
          <rect x={-11} y={-4} width={22} height={76} rx={11} fill={PULANG.kaiParka} stroke={PULANG.outline} strokeWidth={STROKE} />
          <circle cx={0} cy={75} r={12.2} fill={PULANG.skin} stroke={PULANG.outline} strokeWidth={STROKE} />
        </g>
        <g transform={`translate(46, -166) rotate(${armRRot})`}>
          <rect x={-11} y={-4} width={22} height={76} rx={11} fill={PULANG.kaiParka} stroke={PULANG.outline} strokeWidth={STROKE} />
          <circle cx={0} cy={75} r={12.2} fill={PULANG.skin} stroke={PULANG.outline} strokeWidth={STROKE} />
        </g>

        {/* Warm Terracotta Knit Scarf Wrap */}
        <rect x={-46} y={-196} width={92} height={28} rx={14} fill={PULANG.kaiScarf} stroke={PULANG.outline} strokeWidth={5.5} />

        {/* HEAD */}
        <g transform={`translate(0, -254) rotate(${headTiltDeg + sway * 0.45})`}>
          <circle cx={-82} cy={4} r={14} fill={PULANG.skin} stroke={PULANG.outline} strokeWidth={STROKE} />
          <circle cx={82} cy={4} r={14} fill={PULANG.skin} stroke={PULANG.outline} strokeWidth={STROKE} />
          <ellipse
            cx={0}
            cy={0}
            rx={84}
            ry={76}
            fill={isBack ? PULANG.kaiHair : PULANG.skin}
            stroke={PULANG.outline}
            strokeWidth={STROKE}
          />
          {isBack ? (
            <g>
              <path
                d="M -86 -8 C -92 -66 -46 -98 0 -96 C 48 -98 92 -66 86 -8 C 88 26 70 58 46 66 Q 0 78 -46 66 C -70 58 -88 26 -86 -8 Z"
                fill={PULANG.kaiHair}
                stroke={PULANG.outline}
                strokeWidth={STROKE}
              />
              <path d="M -38 -56 Q 0 -72 38 -54" fill="none" stroke={PULANG.kaiHairShine} strokeWidth={6} strokeLinecap="round" opacity={0.62} />
            </g>
          ) : (
            <g>
              <path d="M -70 36 Q 0 74 70 36 Q 48 72 0 72 Q -48 72 -70 36 Z" fill={PULANG.skinShade} opacity={0.5} />
              <PulangFace globalSec={globalSec} {...expression} />
              <path
                d="M -86 -4 C -92 -66 -52 -96 0 -94 C 52 -96 92 -64 86 -4 C 80 -26 62 -38 42 -28 C 24 -50 4 -50 -14 -32 C -34 -50 -64 -38 -86 -4 Z"
                fill={PULANG.kaiHair}
                stroke={PULANG.outline}
                strokeWidth={STROKE}
                strokeLinejoin="round"
              />
              <path d="M -38 -66 Q -6 -78 24 -70" fill="none" stroke={PULANG.kaiHairShine} strokeWidth={5.2} strokeLinecap="round" opacity={0.62} />
            </g>
          )}
        </g>
      </g>
    </g>
  );
};

/**
 * WELCOMING HOME FIGURE ("Suara yang memintaku pulang" — loving home embrace at the porch doorway!)
 */
export const HomeFigureCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  globalSec: number;
  facing?: 1 | -1;
  opacity?: number;
  leftArmDeg?: number;
  rightArmDeg?: number;
}> = ({
  x,
  y,
  scale = 1,
  globalSec,
  facing = -1,
  opacity = 1,
  leftArmDeg = 32,
  rightArmDeg = -44,
}) => {
  const breath = breatheY(globalSec, 3.1, 0.018, 1.3);
  const sway = swayDeg(globalSec, 4.2, 1.4, 0.8);

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * facing}, ${scale})`} opacity={opacity}>
      <ellipse cx={0} cy={-165} rx={140} ry={195} fill={PULANG.gold} opacity={0.22} />
      <ellipse cx={0} cy={4} rx={52} ry={11} fill="#18100C" opacity={0.28} />

      <g transform={`rotate(${sway}) scale(1, ${breath})`}>
        {/* Soft tied hair bun */}
        <circle cx={-66} cy={-264} r={30} fill={PULANG.homeHair} stroke={PULANG.outline} strokeWidth={STROKE} />
        {/* Warm flowing dress */}
        <path
          d="M -42 -178 C -48 -142 -60 -86 -66 -12 Q 0 -2 66 -12 C 60 -86 48 -142 42 -178 Z"
          fill={PULANG.homeDress}
          stroke={PULANG.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        {/* Cozy terracotta shawl */}
        <path
          d="M -48 -182 Q 0 -196 48 -182 L 58 -120 Q 0 -104 -58 -120 Z"
          fill={PULANG.homeShawl}
          stroke={PULANG.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />

        {/* Warm outstretched welcoming arms */}
        <g transform={`translate(-44, -162) rotate(${leftArmDeg})`}>
          <rect x={-10} y={-4} width={20} height={68} rx={10} fill={PULANG.homeShawl} stroke={PULANG.outline} strokeWidth={STROKE} />
          <circle cx={0} cy={66} r={11.5} fill={PULANG.skin} stroke={PULANG.outline} strokeWidth={STROKE} />
        </g>
        <g transform={`translate(44, -162) rotate(${rightArmDeg})`}>
          <rect x={-10} y={-4} width={20} height={68} rx={10} fill={PULANG.homeShawl} stroke={PULANG.outline} strokeWidth={STROKE} />
          <circle cx={0} cy={66} r={11.5} fill={PULANG.skin} stroke={PULANG.outline} strokeWidth={STROKE} />
        </g>

        {/* Head */}
        <g transform={`translate(0, -248) rotate(${sway * 0.5})`}>
          <ellipse cx={0} cy={0} rx={80} ry={74} fill={PULANG.skin} stroke={PULANG.outline} strokeWidth={STROKE} />
          <PulangFace
            globalSec={globalSec}
            blinkOffset={2.1}
            smile={0.95}
            eyeOpen={0}
            happyClosed={1}
            browSad={0}
            blushAlpha={0.86}
          />
          <path
            d="M -82 -8 C -86 -66 -46 -92 0 -90 C 46 -92 86 -66 82 -8 C 68 -36 42 -48 16 -36 C -14 -48 -48 -40 -82 -8 Z"
            fill={PULANG.homeHair}
            stroke={PULANG.outline}
            strokeWidth={STROKE}
            strokeLinejoin="round"
          />
        </g>
      </g>
    </g>
  );
};
