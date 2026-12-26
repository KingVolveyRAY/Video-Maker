import React from "react";
import { blinkScaleY, breatheY, clamp01, mix, swayDeg, US_PALETTE } from "../utils/motion";

const STROKE = 6.0;

export interface FaceParams {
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

/**
 * 100% Continuous Morphing Face — zero boolean pose snaps!
 */
export const SmoothFace: React.FC<FaceParams & { globalSec: number }> = ({
  globalSec,
  smile = -0.3,
  eyeOpen = 1,
  happyClosed = 0,
  browSad = 0.55,
  tearAlpha = 0,
  cryStream = 0,
  blushAlpha = 0.65,
  gazeX = 0,
  gazeY = 0,
  blinkOffset = 0.7,
}) => {
  const blink = blinkScaleY(globalSec, 3.9, blinkOffset);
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

  const tearCycle = (globalSec * 0.45) % 1;
  const tearDropY = tearCycle * 46;
  const tearDropFade =
    tearCycle < 0.12 ? tearCycle / 0.12 : tearCycle > 0.82 ? (1 - tearCycle) / 0.18 : 1;

  return (
    <g transform={`translate(${gazeX}, ${gazeY})`}>
      <ellipse cx={-47} cy={18} rx={15} ry={8.5} fill={US_PALETTE.blush} opacity={blushAlpha} />
      <ellipse cx={47} cy={18} rx={15} ry={8.5} fill={US_PALETTE.blush} opacity={blushAlpha} />

      {openAmt > 0.01 && (
        <g opacity={openAmt}>
          <g transform={`translate(-29, -2) scale(1, ${Math.max(0.08, blink * openAmt)})`}>
            <ellipse cx={0} cy={0} rx={9.5} ry={11.5} fill={US_PALETTE.outline} />
            <circle cx={-3.2} cy={-4} r={3.6} fill="#FFFFFF" />
            <circle
              cx={3}
              cy={4.2}
              r={2.2}
              fill={US_PALETTE.tearHighlight}
              opacity={0.3 + clamp01(tearAlpha) * 0.7}
            />
          </g>
          <g transform={`translate(29, -2) scale(1, ${Math.max(0.08, blink * openAmt)})`}>
            <ellipse cx={0} cy={0} rx={9.5} ry={11.5} fill={US_PALETTE.outline} />
            <circle cx={-3.2} cy={-4} r={3.6} fill="#FFFFFF" />
            <circle
              cx={3}
              cy={4.2}
              r={2.2}
              fill={US_PALETTE.tearHighlight}
              opacity={0.3 + clamp01(tearAlpha) * 0.7}
            />
          </g>
        </g>
      )}

      {closedAmt > 0.01 && (
        <g
          opacity={closedAmt}
          stroke={US_PALETTE.outline}
          strokeWidth={5.6}
          strokeLinecap="round"
          fill="none"
        >
          <path d={`M -41 ${closedEndY} Q -29 ${closedCtrlY} -17 ${closedEndY}`} />
          <path d={`M 17 ${closedEndY} Q 29 ${closedCtrlY} 41 ${closedEndY}`} />
        </g>
      )}

      <g stroke={US_PALETTE.outline} strokeWidth={5} strokeLinecap="round" fill="none">
        <path d={`M -43 ${browOuterY} Q -31 ${(browOuterY + browInnerY) * 0.5 - 2} -18 ${browInnerY}`} />
        <path d={`M 43 ${browOuterY} Q 31 ${(browOuterY + browInnerY) * 0.5 - 2} 18 ${browInnerY}`} />
      </g>

      <path
        d={`M ${-mouthHalfW} ${mouthY} Q 0 ${mouthCtrlY} ${mouthHalfW} ${mouthY}`}
        fill="none"
        stroke={US_PALETTE.outline}
        strokeWidth={5.2}
        strokeLinecap="round"
      />

      {tearAlpha > 0.01 && (
        <g opacity={clamp01(tearAlpha)}>
          <g transform={`translate(-33, ${11 + Math.sin(globalSec * 2.3) * 1.5})`}>
            <path
              d="M 0 0 C 0 0 -10 15 0 22 C 10 15 0 0 0 0 Z"
              fill={US_PALETTE.tear}
              stroke={US_PALETTE.outline}
              strokeWidth={3.2}
              strokeLinejoin="round"
            />
            <circle cx={-2.5} cy={13} r={2.2} fill="#FFFFFF" />
          </g>
          {cryStream > 0.01 && (
            <g transform={`translate(33, ${10 + tearDropY})`} opacity={clamp01(cryStream) * tearDropFade}>
              <path
                d="M 0 0 C 0 0 -8.5 13 0 19.5 C 8.5 13 0 0 0 0 Z"
                fill={US_PALETTE.tear}
                stroke={US_PALETTE.outline}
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
 * PROTAGONIST: DAMAR (ash-charcoal zip jacket, ivory tee, gentle self-sacrificing soul)
 */
export const DamarCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  globalSec: number;
  facing?: 1 | -1;
  isBack?: boolean;
  opacity?: number;
  walkBlend?: number;
  sitBlend?: number;
  leftArmDeg?: number;
  rightArmDeg?: number;
  headTiltDeg?: number;
  bodyLeanDeg?: number;
  expression?: FaceParams;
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
  sitBlend = 0,
  leftArmDeg = 16,
  rightArmDeg = -16,
  headTiltDeg = 0,
  bodyLeanDeg = 0,
  expression = {},
  showGroundShadow = true,
}) => {
  const breath = breatheY(globalSec, 3.3, 0.016);
  const sway = swayDeg(globalSec, 4.6, 1.3) + bodyLeanDeg;
  const walkOsc = Math.sin(globalSec * 5.2) * clamp01(walkBlend);
  const walkBob = Math.abs(Math.sin(globalSec * 5.2)) * -5.5 * clamp01(walkBlend);
  const sitDrop = clamp01(sitBlend) * 32;
  const windShift = Math.sin(globalSec * 2.6) * 5;

  const legLRot = walkOsc * 20 + clamp01(sitBlend) * 28;
  const legRRot = -walkOsc * 20 - clamp01(sitBlend) * 24;
  const armLRot = leftArmDeg - walkOsc * 15;
  const armRRot = rightArmDeg + walkOsc * 15;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * facing}, ${scale})`} opacity={opacity}>
      {showGroundShadow && (
        <ellipse cx={0} cy={4} rx={58} ry={12.5} fill="#090814" opacity={0.34} />
      )}

      <g transform={`translate(0, ${walkBob + sitDrop}) rotate(${sway}) scale(1, ${breath})`}>
        {/* Legs */}
        <g transform={`translate(-21, -74) rotate(${legLRot})`}>
          <rect
            x={-11}
            y={0}
            width={22}
            height={mix(64, 48, clamp01(sitBlend))}
            rx={11}
            fill={US_PALETTE.damarPants}
            stroke={US_PALETTE.outline}
            strokeWidth={STROKE}
          />
          <ellipse
            cx={-4}
            cy={mix(64, 48, clamp01(sitBlend))}
            rx={21}
            ry={12.5}
            fill="#EAE4DC"
            stroke={US_PALETTE.outline}
            strokeWidth={STROKE}
          />
        </g>
        <g transform={`translate(21, -74) rotate(${legRRot})`}>
          <rect
            x={-11}
            y={0}
            width={22}
            height={mix(64, 48, clamp01(sitBlend))}
            rx={11}
            fill={US_PALETTE.damarPants}
            stroke={US_PALETTE.outline}
            strokeWidth={STROKE}
          />
          <ellipse
            cx={4}
            cy={mix(64, 48, clamp01(sitBlend))}
            rx={21}
            ry={12.5}
            fill="#EAE4DC"
            stroke={US_PALETTE.outline}
            strokeWidth={STROKE}
          />
        </g>

        {/* Torso — Ash-slate indie jacket */}
        <path
          d={`M -42 -184 C -49 -180 -59 -138 ${-61 - windShift * 0.35} -66 C -38 -58 38 -58 ${61 + windShift * 0.35} -66 C 59 -138 49 -180 42 -184 Z`}
          fill={US_PALETTE.damarJacket}
          stroke={US_PALETTE.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        <path
          d="M -58 -80 Q 0 -72 58 -80 L 60 -68 Q 0 -60 -60 -68 Z"
          fill={US_PALETTE.damarJacketDark}
          opacity={0.75}
        />

        {/* Soft Ivory Inner Tee & Jacket Hood Collar */}
        {!isBack && (
          <g>
            <path
              d="M -18 -184 L -14 -72 L 14 -72 L 18 -184 Z"
              fill={US_PALETTE.damarShirt}
              stroke={US_PALETTE.outline}
              strokeWidth={4.5}
              strokeLinejoin="round"
            />
            <line x1={-15} y1={-156} x2={-15} y2={-78} stroke={US_PALETTE.outline} strokeWidth={3.5} opacity={0.35} />
            <line x1={15} y1={-156} x2={15} y2={-78} stroke={US_PALETTE.outline} strokeWidth={3.5} opacity={0.35} />
          </g>
        )}

        {/* Both Arms rendered cleanly in front of torso */}
        <g transform={`translate(-46, -166) rotate(${armLRot})`}>
          <rect x={-11} y={-4} width={22} height={76} rx={11} fill={US_PALETTE.damarJacket} stroke={US_PALETTE.outline} strokeWidth={STROKE} />
          <circle cx={0} cy={75} r={12.2} fill={US_PALETTE.skin} stroke={US_PALETTE.outline} strokeWidth={STROKE} />
        </g>
        <g transform={`translate(46, -166) rotate(${armRRot})`}>
          <rect x={-11} y={-4} width={22} height={76} rx={11} fill={US_PALETTE.damarJacket} stroke={US_PALETTE.outline} strokeWidth={STROKE} />
          <circle cx={0} cy={75} r={12.2} fill={US_PALETTE.skin} stroke={US_PALETTE.outline} strokeWidth={STROKE} />
        </g>

        {/* Hoodie collar fold */}
        <rect x={-40} y={-194} width={80} height={22} rx={11} fill={US_PALETTE.damarJacketDark} stroke={US_PALETTE.outline} strokeWidth={5.2} />

        {/* HEAD */}
        <g transform={`translate(0, -252) rotate(${headTiltDeg + sway * 0.5})`}>
          <circle cx={-82} cy={4} r={14} fill={US_PALETTE.skin} stroke={US_PALETTE.outline} strokeWidth={STROKE} />
          <circle cx={82} cy={4} r={14} fill={US_PALETTE.skin} stroke={US_PALETTE.outline} strokeWidth={STROKE} />
          <ellipse
            cx={0}
            cy={0}
            rx={84}
            ry={76}
            fill={isBack ? US_PALETTE.damarHair : US_PALETTE.skin}
            stroke={US_PALETTE.outline}
            strokeWidth={STROKE}
          />
          {isBack ? (
            <g>
              <path
                d="M -86 -8 C -92 -66 -46 -98 0 -96 C 48 -98 92 -66 86 -8 C 88 26 70 58 46 66 Q 0 78 -46 66 C -70 58 -88 26 -86 -8 Z"
                fill={US_PALETTE.damarHair}
                stroke={US_PALETTE.outline}
                strokeWidth={STROKE}
              />
              <path d="M -38 -56 Q 0 -72 38 -54" fill="none" stroke={US_PALETTE.damarHairShine} strokeWidth={6} strokeLinecap="round" opacity={0.65} />
            </g>
          ) : (
            <g>
              <path d="M -70 36 Q 0 74 70 36 Q 48 72 0 72 Q -48 72 -70 36 Z" fill={US_PALETTE.skinShade} opacity={0.5} />
              <SmoothFace globalSec={globalSec} {...expression} />
              {/* Soft messy side-part hair */}
              <path
                d="M -86 -4 C -92 -66 -50 -96 2 -94 C 54 -96 92 -64 86 -4 C 78 -26 58 -40 34 -30 C 16 -48 -6 -52 -24 -28 C -46 -46 -74 -30 -86 -4 Z"
                fill={US_PALETTE.damarHair}
                stroke={US_PALETTE.outline}
                strokeWidth={STROKE}
                strokeLinejoin="round"
              />
              <path
                d={`M -34 -88 Q ${-42 - windShift * 0.4} -106 -16 -96`}
                fill={US_PALETTE.damarHair}
                stroke={US_PALETTE.outline}
                strokeWidth={5}
                strokeLinecap="round"
              />
              <path d="M -38 -66 Q -6 -78 24 -70" fill="none" stroke={US_PALETTE.damarHairShine} strokeWidth={5.2} strokeLinecap="round" opacity={0.62} />
            </g>
          )}
        </g>
      </g>
    </g>
  );
};

/**
 * KIRANA — With her signature inner flame aura & rose hair-blossom that blooms when healed!
 */
export const KiranaCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  globalSec: number;
  facing?: 1 | -1;
  opacity?: number;
  /** 0 = dim/heavy, 1 = glowing radiant warm inner flame ("nyalamu") */
  nyalaGlow?: number;
  /** 0 = small closed rosebud, 1 = full blooming crimson rose hair-clip */
  roseBloom?: number;
  leftArmDeg?: number;
  rightArmDeg?: number;
  headTiltDeg?: number;
  expression?: FaceParams;
  showGroundShadow?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  globalSec,
  facing = 1,
  opacity = 1,
  nyalaGlow = 0.5,
  roseBloom = 0.5,
  leftArmDeg = 16,
  rightArmDeg = -16,
  headTiltDeg = 0,
  expression = {},
  showGroundShadow = true,
}) => {
  const breath = breatheY(globalSec, 3.1, 0.019, 1.1);
  const sway = swayDeg(globalSec, 4.2, 1.5, 0.7);
  const hairDrift = Math.sin(globalSec * 2.4) * 5;
  const g = clamp01(nyalaGlow);
  const bloom = clamp01(roseBloom);

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * facing}, ${scale})`} opacity={opacity}>
      {g > 0.03 && (
        <ellipse cx={0} cy={-165} rx={125 + g * 30} ry={188 + g * 28} fill={US_PALETTE.flameGold} opacity={g * 0.24} />
      )}
      {showGroundShadow && <ellipse cx={0} cy={4} rx={52} ry={11} fill="#090814" opacity={0.28} />}

      <g transform={`rotate(${sway}) scale(1, ${breath})`}>
        {/* Flowing chestnut-plum hair */}
        <path
          d={`M -92 -236 C ${-116 - hairDrift} -190 ${-106 - hairDrift} -138 -78 -124 C -54 -114 54 -114 78 -124 C ${106 + hairDrift} -138 ${116 + hairDrift} -190 92 -236 C 88 -310 42 -342 0 -342 C -42 -342 -88 -310 -92 -236 Z`}
          fill={US_PALETTE.kiranaHair}
          stroke={US_PALETTE.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />

        {/* Legs */}
        <rect x={-26} y={-68} width={18} height={58} rx={9} fill="#F7E2D8" stroke={US_PALETTE.outline} strokeWidth={STROKE} />
        <ellipse cx={-20} cy={-10} rx={19} ry={11.5} fill="#7B394B" stroke={US_PALETTE.outline} strokeWidth={STROKE} />
        <rect x={8} y={-68} width={18} height={58} rx={9} fill="#F7E2D8" stroke={US_PALETTE.outline} strokeWidth={STROKE} />
        <ellipse cx={20} cy={-10} rx={19} ry={11.5} fill="#7B394B" stroke={US_PALETTE.outline} strokeWidth={STROKE} />

        {/* Cream Knit Dress */}
        <path
          d={`M -42 -178 C -48 -144 -58 -94 ${-64 - hairDrift * 0.4} -50 Q 0 -40 ${64 + hairDrift * 0.4} -50 C 58 -94 48 -144 42 -178 Z`}
          fill={US_PALETTE.kiranaDress}
          stroke={US_PALETTE.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />

        {/* Rose-coral soft shawl over shoulders */}
        <path
          d="M -46 -180 Q 0 -192 46 -180 L 56 -126 Q 0 -110 -56 -126 Z"
          fill={US_PALETTE.kiranaShawl}
          stroke={US_PALETTE.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        <path d="M -42 -132 Q 0 -120 42 -132" fill="none" stroke={US_PALETTE.kiranaShawlDark} strokeWidth={4.5} opacity={0.65} />

        {/* Arms */}
        <g transform={`translate(-44, -162) rotate(${leftArmDeg})`}>
          <rect x={-10} y={-4} width={20} height={68} rx={10} fill={US_PALETTE.kiranaShawl} stroke={US_PALETTE.outline} strokeWidth={STROKE} />
          <circle cx={0} cy={66} r={11.5} fill={US_PALETTE.skin} stroke={US_PALETTE.outline} strokeWidth={STROKE} />
        </g>
        <g transform={`translate(44, -162) rotate(${rightArmDeg})`}>
          <rect x={-10} y={-4} width={20} height={68} rx={10} fill={US_PALETTE.kiranaShawl} stroke={US_PALETTE.outline} strokeWidth={STROKE} />
          <circle cx={0} cy={66} r={11.5} fill={US_PALETTE.skin} stroke={US_PALETTE.outline} strokeWidth={STROKE} />
        </g>

        {/* HEAD */}
        <g transform={`translate(0, -246) rotate(${headTiltDeg + sway * 0.6})`}>
          <ellipse cx={0} cy={0} rx={80} ry={74} fill={US_PALETTE.skin} stroke={US_PALETTE.outline} strokeWidth={STROKE} />
          <SmoothFace globalSec={globalSec} blinkOffset={1.8} {...expression} />

          {/* Soft Bangs */}
          <path
            d="M -82 -8 C -86 -66 -46 -92 0 -90 C 46 -92 86 -66 82 -8 C 70 -34 46 -44 24 -30 C 10 -46 -12 -46 -26 -30 C -48 -44 -70 -32 -82 -8 Z"
            fill={US_PALETTE.kiranaHair}
            stroke={US_PALETTE.outline}
            strokeWidth={STROKE}
            strokeLinejoin="round"
          />
          <path d="M -38 -66 Q -4 -76 26 -68" fill="none" stroke={US_PALETTE.kiranaHairShine} strokeWidth={5} strokeLinecap="round" opacity={0.65} />

          {/* Signature Blooming Rose Hair-Blossom (scales & brightens continuously with roseBloom!) */}
          <g transform={`translate(50, -54) scale(${mix(0.65, 1.15, bloom)})`}>
            {bloom > 0.3 && <circle cx={0} cy={0} r={22} fill={US_PALETTE.roseBright} opacity={bloom * 0.34} />}
            <ellipse cx={-11} cy={9} rx={9} ry={5} fill={US_PALETTE.leaf} stroke={US_PALETTE.outline} strokeWidth={3} transform="rotate(-25)" />
            <ellipse cx={11} cy={9} rx={9} ry={5} fill={US_PALETTE.leaf} stroke={US_PALETTE.outline} strokeWidth={3} transform="rotate(25)" />
            {[0, 72, 144, 216, 288].map((deg) => (
              <circle
                key={deg}
                cx={Math.cos((deg * Math.PI) / 180) * mix(4, 10, bloom)}
                cy={Math.sin((deg * Math.PI) / 180) * mix(4, 10, bloom)}
                r={mix(7, 9.5, bloom)}
                fill={US_PALETTE.rose}
                stroke={US_PALETTE.outline}
                strokeWidth={3.2}
              />
            ))}
            <circle cx={0} cy={0} r={7.5} fill={US_PALETTE.roseBright} stroke={US_PALETTE.outline} strokeWidth={3} />
          </g>
        </g>
      </g>
    </g>
  );
};

/**
 * DIA — The warm new arrival she has been waiting for ("bila hadirnya yang kau nanti")
 */
export const DiaCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  globalSec: number;
  facing?: 1 | -1;
  opacity?: number;
  walkBlend?: number;
  leftArmDeg?: number;
  rightArmDeg?: number;
}> = ({
  x,
  y,
  scale = 1,
  globalSec,
  facing = -1,
  opacity = 1,
  walkBlend = 0,
  leftArmDeg = 18,
  rightArmDeg = -32,
}) => {
  const breath = breatheY(globalSec, 3.4, 0.016, 2.0);
  const sway = swayDeg(globalSec, 4.3, 1.3, 1.5);
  const walkOsc = Math.sin(globalSec * 5.2 + 0.6) * clamp01(walkBlend);
  const walkBob = Math.abs(Math.sin(globalSec * 5.2 + 0.6)) * -5 * clamp01(walkBlend);

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * facing}, ${scale})`} opacity={opacity}>
      <ellipse cx={0} cy={4} rx={54} ry={12} fill="#090814" opacity={0.28} />
      <g transform={`translate(0, ${walkBob}) rotate(${sway}) scale(1, ${breath})`}>
        {/* Legs */}
        <g transform={`translate(-20, -72) rotate(${walkOsc * 18})`}>
          <rect x={-10} y={0} width={20} height={62} rx={10} fill="#363945" stroke={US_PALETTE.outline} strokeWidth={STROKE} />
          <ellipse cx={-3} cy={62} rx={20} ry={12} fill="#5C4A40" stroke={US_PALETTE.outline} strokeWidth={STROKE} />
        </g>
        <g transform={`translate(20, -72) rotate(${-walkOsc * 18})`}>
          <rect x={-10} y={0} width={20} height={62} rx={10} fill="#363945" stroke={US_PALETTE.outline} strokeWidth={STROKE} />
          <ellipse cx={3} cy={62} rx={20} ry={12} fill="#5C4A40" stroke={US_PALETTE.outline} strokeWidth={STROKE} />
        </g>

        {/* Sage-Olive Coat */}
        <path
          d="M -42 -184 C -48 -178 -58 -134 -60 -66 C -38 -58 38 -58 60 -66 C 58 -134 48 -178 42 -184 Z"
          fill={US_PALETTE.diaCoat}
          stroke={US_PALETTE.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        <rect x={-44} y={-194} width={88} height={24} rx={12} fill={US_PALETTE.diaScarf} stroke={US_PALETTE.outline} strokeWidth={5.2} />

        {/* Arms */}
        <g transform={`translate(-44, -166) rotate(${leftArmDeg - walkOsc * 14})`}>
          <rect x={-10} y={-4} width={20} height={74} rx={10} fill={US_PALETTE.diaCoat} stroke={US_PALETTE.outline} strokeWidth={STROKE} />
          <circle cx={0} cy={72} r={11.5} fill={US_PALETTE.skin} stroke={US_PALETTE.outline} strokeWidth={STROKE} />
        </g>
        <g transform={`translate(44, -166) rotate(${rightArmDeg + walkOsc * 14})`}>
          <rect x={-10} y={-4} width={20} height={74} rx={10} fill={US_PALETTE.diaCoat} stroke={US_PALETTE.outline} strokeWidth={STROKE} />
          <circle cx={0} cy={72} r={11.5} fill={US_PALETTE.skin} stroke={US_PALETTE.outline} strokeWidth={STROKE} />
        </g>

        {/* Head */}
        <g transform={`translate(0, -250) rotate(${sway * 0.5})`}>
          <ellipse cx={0} cy={0} rx={82} ry={74} fill={US_PALETTE.skin} stroke={US_PALETTE.outline} strokeWidth={STROKE} />
          <SmoothFace
            globalSec={globalSec}
            blinkOffset={2.3}
            smile={0.85}
            eyeOpen={0.1}
            happyClosed={0.95}
            browSad={0}
            blushAlpha={0.8}
          />
          <path
            d="M -84 -6 C -88 -66 -46 -94 0 -92 C 48 -94 88 -64 84 -6 C 72 -32 48 -42 22 -32 C 0 -46 -26 -46 -46 -30 C -68 -38 -78 -22 -84 -6 Z"
            fill={US_PALETTE.diaHair}
            stroke={US_PALETTE.outline}
            strokeWidth={STROKE}
            strokeLinejoin="round"
          />
        </g>
      </g>
    </g>
  );
};
