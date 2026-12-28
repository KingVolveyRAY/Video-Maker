import React from "react";
import { mix, STUCK } from "../utils/motion";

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

const INK = "#090D1C";

/**
 * RENO: Handcrafted Anime-Editorial Protagonist (100% Pure SVG/React Animation)
 * Sculpted jawline, tousled coastal wavy hair with 60fps wind sway, multi-layer luminous eyes
 * with auto-blink & animated tears, vintage denim jacket or midnight hoodie, neon cyan/rose rim light.
 */
export const RenoCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  globalSec: number;
  wind?: number;
  expr?: AnimeExpr;
  outfit?: "hoodie" | "denim";
  pose?: "idle" | "holdPhone" | "callEar" | "handChest" | "reachOut";
  rimLight?: "cyan" | "rose" | "peach";
}> = ({
  x,
  y,
  scale = 1,
  flipX = false,
  globalSec,
  wind = 1,
  expr = {},
  outfit = "denim",
  pose = "idle",
  rimLight = "cyan",
}) => {
  const {
    smile = 0,
    eyeOpen = 0.95,
    closedCurve = 0.25,
    browSad = 0.15,
    tear = 0,
    gazeX = 0,
    gazeY = 0,
    blush = 0.25,
  } = expr;

  const breath = Math.sin(globalSec * 2.1) * 3.2;
  const hairWave = Math.sin(globalSec * (2.4 + wind * 0.9)) * (4.5 * wind);
  const headTilt = Math.sin(globalSec * 1.2) * 1.6;
  const rimCol =
    rimLight === "rose" ? STUCK.rose : rimLight === "peach" ? STUCK.peach : STUCK.cyan;

  const blinkCycle = (globalSec * 0.27 + 0.2) % 1;
  const blink = blinkCycle > 0.96 ? Math.sin(((blinkCycle - 0.96) / 0.04) * Math.PI) : 0;
  const effEye = Math.max(0, eyeOpen * (1 - blink * 0.92));

  const mouthY = 26;
  const mouthCtrlY = mouthY + smile * 10;

  const coatColor = outfit === "denim" ? "#1E3360" : "#152347";
  const innerColor = outfit === "denim" ? "#EEF4FA" : "#1E2D5A";

  return (
    <g
      transform={`translate(${x}, ${(y + breath).toFixed(2)}) scale(${flipX ? -scale : scale}, ${scale})`}
    >
      {/* Subtle colored aura behind silhouette */}
      <circle cx={0} cy={36} r={148} fill={rimCol} opacity={0.1} />

      {/* Torso & Sculpted Shoulders */}
      <path
        d="M -86 82 C -106 124 -110 202 -104 282 L 104 282 C 110 202 106 124 86 82 C 56 64 28 58 0 58 C -28 58 -56 64 -86 82 Z"
        fill={coatColor}
        stroke={INK}
        strokeWidth={4.5}
      />

      {outfit === "denim" ? (
        <g>
          {/* Crisp White Tee + Denim Lapels & Seams */}
          <path d="M -28 60 L 0 116 L 28 60 L 22 280 L -22 280 Z" fill={innerColor} stroke={INK} strokeWidth={3.5} />
          <path d="M -32 62 L -56 96 L -28 118 Z" fill="#29447A" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
          <path d="M 32 62 L 56 96 L 28 118 Z" fill="#29447A" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
          <line x1={-52} y1={122} x2={-52} y2={278} stroke={INK} strokeWidth={2.5} opacity={0.4} />
          <line x1={52} y1={122} x2={52} y2={278} stroke={INK} strokeWidth={2.5} opacity={0.4} />
          {/* Silver Chain */}
          <path d="M -22 72 Q 0 104 22 72" fill="none" stroke={STUCK.cyanSoft} strokeWidth={3} opacity={0.85} />
        </g>
      ) : (
        <g>
          {/* Cozy Midnight Hoodie Collar & Drawstrings */}
          <path d="M -46 66 Q 0 106 46 66" fill="none" stroke="#243B73" strokeWidth={18} strokeLinecap="round" />
          <path d="M -46 66 Q 0 106 46 66" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
          <path d="M -14 96 Q -18 144 -14 180" fill="none" stroke={STUCK.cream} strokeWidth={3.2} strokeLinecap="round" opacity={0.85} />
          <path d="M 14 96 Q 18 144 14 180" fill="none" stroke={STUCK.cream} strokeWidth={3.2} strokeLinecap="round" opacity={0.85} />
        </g>
      )}

      {/* Dramatic Neon Rim Light Along Coat Shoulders */}
      <path d="M -82 86 C -100 128 -103 186 -100 246" fill="none" stroke={rimCol} strokeWidth={4.8} strokeLinecap="round" opacity={0.82} />
      <path d="M 82 86 C 100 128 103 186 100 246" fill="none" stroke={STUCK.rose} strokeWidth={3.6} strokeLinecap="round" opacity={0.55} />

      {/* Neck & Collarbone Shadow */}
      <path d="M -20 32 L -20 74 Q 0 88 20 74 L 20 32 Z" fill="#ECC6AE" stroke={INK} strokeWidth={3.8} />
      <path d="M -18 46 Q 0 58 18 46" fill="#C99A7E" opacity={0.55} />

      {/* Head: Sculpted Anime-Editorial Jawline */}
      <g transform={`rotate(${headTilt.toFixed(2)})`}>
        <ellipse cx={-63} cy={-4} rx={9.5} ry={15} fill="#ECC6AE" stroke={INK} strokeWidth={3.5} />
        <ellipse cx={63} cy={-4} rx={9.5} ry={15} fill="#ECC6AE" stroke={INK} strokeWidth={3.5} />

        {/* Face Contour */}
        <path
          d="M -62 -38 C -64 12 -44 48 0 56 C 44 48 64 12 62 -38 C 60 -88 36 -112 0 -112 C -36 -112 -60 -88 -62 -38 Z"
          fill="#F7D9C4"
          stroke={INK}
          strokeWidth={4.2}
        />
        {/* Rim Light Along Cheek Edge */}
        <path d="M -54 -22 C -56 12 -40 38 -8 48" fill="none" stroke={rimCol} strokeWidth={4} strokeLinecap="round" opacity={0.62} />

        {/* Subtle Cheek Blush */}
        <ellipse cx={-34} cy={12} rx={12} ry={6} fill={STUCK.roseHot} opacity={blush * 0.34} />
        <ellipse cx={34} cy={12} rx={12} ry={6} fill={STUCK.roseHot} opacity={blush * 0.34} />

        {/* Expressive Multi-Layer Luminous Anime Eyes */}
        {[-27, 27].map((ex, i) => (
          <g key={i} transform={`translate(${ex}, -10)`}>
            {effEye > 0.16 ? (
              <>
                <ellipse cx={0} cy={0} rx={13.5} ry={11.5 * effEye} fill="#FFFFFF" />
                <ellipse cx={gazeX} cy={gazeY} rx={8.6} ry={9.2 * effEye} fill="#1E2C4F" />
                {/* Glowing Lower Iris Reflection */}
                <ellipse cx={gazeX} cy={gazeY + 3.2 * effEye} rx={5.8} ry={3.4 * effEye} fill={rimCol} opacity={0.75} />
                <circle cx={gazeX} cy={gazeY} r={3.8 * Math.min(1, effEye + 0.2)} fill={INK} />
                {/* Dual Catchlights */}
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

            {/* Glistening Tear Pool & Falling Drop */}
            {tear > 0.08 && (
              <g opacity={tear}>
                <ellipse cx={0} cy={9} rx={9} ry={3} fill={STUCK.cyanSoft} opacity={0.85} />
                <path
                  d={`M ${i === 0 ? -4 : 4} 12 Q ${i === 0 ? -8 : 8} ${(22 + (globalSec * 26) % 24).toFixed(1)} ${i === 0 ? -3 : 3} ${(28 + (globalSec * 26) % 24).toFixed(1)}`}
                  fill="none"
                  stroke="#E0F2FE"
                  strokeWidth={3.2}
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
          stroke="#181D33"
          strokeWidth={3.8}
          strokeLinecap="round"
        />
        <path
          d={`M 12 ${(-29 - browSad * 7).toFixed(1)} Q 27 ${(-36 - browSad * 2).toFixed(1)} 44 ${(-28 + browSad * 8).toFixed(1)}`}
          fill="none"
          stroke="#181D33"
          strokeWidth={3.8}
          strokeLinecap="round"
        />

        {/* Delicate Nose & Expressive Lips */}
        <path d="M -2 6 Q 2 11 -1 14" fill="none" stroke="#C59176" strokeWidth={2.5} strokeLinecap="round" />
        <path d={`M -12 ${mouthY} Q 0 ${mouthCtrlY.toFixed(1)} 12 ${mouthY}`} fill="none" stroke="#8C4B4C" strokeWidth={3.5} strokeLinecap="round" />

        {/* Tousled Dark Coastal Wavy Hair with 60 FPS Wind Sway */}
        <path
          d={`M -68 -36 C -78 -92 -42 -128 2 -128 C 48 -128 78 -90 68 -36 C 58 -56 44 -72 26 -74 C ${(26 + hairWave * 0.5).toFixed(1)} -46 ${(14 + hairWave * 0.6).toFixed(1)} -32 2 -28 C ${(4 + hairWave * 0.3).toFixed(1)} -52 -6 -74 -18 -76 C ${(-26 + hairWave * 0.5).toFixed(1)} -50 ${(-38 + hairWave * 0.4).toFixed(1)} -34 -50 -28 C -52 -46 -58 -56 -68 -36 Z`}
          fill="#161B2E"
          stroke={INK}
          strokeWidth={4.2}
          strokeLinejoin="round"
        />
        {/* Glossy Neon Rim Highlight Across Hair */}
        <path d="M -40 -94 Q -2 -110 42 -90" fill="none" stroke={rimCol} strokeWidth={4.5} strokeLinecap="round" opacity={0.62} />
      </g>

      {/* Pose-Specific Articulated Arms & Props */}
      {pose === "holdPhone" && (
        <g>
          <path d="M -78 112 Q -60 176 -16 170" fill="none" stroke={coatColor} strokeWidth={28} strokeLinecap="round" />
          <path d="M -78 112 Q -60 176 -16 170" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <path d="M 78 112 Q 60 176 16 170" fill="none" stroke={coatColor} strokeWidth={28} strokeLinecap="round" />
          <path d="M 78 112 Q 60 176 16 170" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          {/* Glowing Phone Illuminating His Face */}
          <rect x={-26} y={120} width={52} height={84} rx={10} fill="#090D1C" stroke={STUCK.cyan} strokeWidth={3} />
          <rect x={-20} y={128} width={40} height={66} rx={5} fill={STUCK.cyanSoft} opacity={0.85} />
          <circle cx={0} cy={160} r={62} fill={STUCK.cyan} opacity={0.2} />
        </g>
      )}
      {pose === "callEar" && (
        <g>
          <path d="M 80 108 Q 118 82 76 14" fill="none" stroke={coatColor} strokeWidth={26} strokeLinecap="round" />
          <path d="M 80 108 Q 118 82 76 14" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <g transform="translate(74, 2) rotate(14)">
            <rect x={-14} y={-34} width={28} height={64} rx={7} fill="#090D1C" stroke={STUCK.rose} strokeWidth={2.8} />
            <rect x={-9} y={-26} width={18} height={46} rx={3} fill={STUCK.cyanSoft} opacity={0.75} />
          </g>
        </g>
      )}
      {pose === "handChest" && (
        <g>
          <path d="M -78 114 Q -52 174 -4 148" fill="none" stroke={coatColor} strokeWidth={28} strokeLinecap="round" />
          <path d="M -78 114 Q -52 174 -4 148" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <circle cx={-2} cy={148} r={14} fill="#F7D9C4" stroke={INK} strokeWidth={3.2} />
        </g>
      )}
      {pose === "reachOut" && (
        <g>
          <path d="M 78 106 Q 134 114 174 82" fill="none" stroke={coatColor} strokeWidth={28} strokeLinecap="round" />
          <path d="M 78 106 Q 134 114 174 82" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <circle cx={178} cy={78} r={14} fill="#F7D9C4" stroke={INK} strokeWidth={3.2} />
        </g>
      )}
    </g>
  );
};

/**
 * MAYA: Handcrafted Anime-Editorial Love Interest (100% Pure SVG/React Animation)
 * Flowing wind-animated espresso hair, delicate gold star necklace, luminous amber-rose eyes
 * with auto-blink & glistening tears, coastal cardigan or midnight sleep knit.
 */
export const MayaCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  globalSec: number;
  wind?: number;
  expr?: AnimeExpr;
  outfit?: "sleepKnit" | "cardigan";
  pose?: "idle" | "holdPhone" | "callEar" | "handChest" | "reachOut";
  rimLight?: "rose" | "cyan" | "peach";
}> = ({
  x,
  y,
  scale = 1,
  flipX = false,
  globalSec,
  wind = 1,
  expr = {},
  outfit = "cardigan",
  pose = "idle",
  rimLight = "rose",
}) => {
  const {
    smile = 0.2,
    eyeOpen = 0.95,
    closedCurve = 0.65,
    browSad = 0,
    tear = 0,
    gazeX = 0,
    gazeY = 0,
    blush = 0.42,
  } = expr;

  const breath = Math.sin(globalSec * 2.3 + 0.8) * 3.0;
  const wave1 = Math.sin(globalSec * (2.5 + wind * 1.1)) * (7 * wind);
  const wave2 = Math.cos(globalSec * (3.0 + wind * 0.9)) * (9 * wind);
  const headTilt = Math.sin(globalSec * 1.35 + 1.0) * 1.8;
  const rimCol =
    rimLight === "cyan" ? STUCK.cyan : rimLight === "peach" ? STUCK.peach : STUCK.rose;

  const blinkCycle = (globalSec * 0.25 + 0.62) % 1;
  const blink = blinkCycle > 0.96 ? Math.sin(((blinkCycle - 0.96) / 0.04) * Math.PI) : 0;
  const effEye = Math.max(0, eyeOpen * (1 - blink * 0.92));

  const mouthY = 26;
  const mouthCtrlY = mouthY + smile * 11;

  const topColor = outfit === "cardigan" ? "#F7E6EE" : "#D6DDF5";
  const innerColor = outfit === "cardigan" ? "#3B2040" : "#1F2D57";

  return (
    <g
      transform={`translate(${x}, ${(y + breath).toFixed(2)}) scale(${flipX ? -scale : scale}, ${scale})`}
    >
      {/* Voluminous Flowing Back Hair with 60 FPS Wind Motion */}
      <path
        d={`M -78 -58 C -114 8 -124 106 ${(-102 + wave1).toFixed(1)} 214 C -44 242 ${(44 + wave2).toFixed(1)} 242 ${(104 + wave1).toFixed(1)} 212 C 122 106 112 8 78 -58 Z`}
        fill="#241626"
        stroke={INK}
        strokeWidth={4.5}
      />
      {/* Glowing Malibu Rim Light Along Hair Edge */}
      <path
        d={`M 74 -54 C 106 10 114 98 ${(96 + wave1).toFixed(1)} 202`}
        fill="none"
        stroke={rimCol}
        strokeWidth={5.2}
        strokeLinecap="round"
        opacity={0.85}
      />
      <path
        d={`M -74 -54 C -106 10 -114 98 ${(-96 + wave1).toFixed(1)} 202`}
        fill="none"
        stroke={STUCK.cyan}
        strokeWidth={3.6}
        strokeLinecap="round"
        opacity={0.5}
      />

      {/* Sculpted Shoulders & Coastal Cardigan / Sleep Knit */}
      <path
        d="M -70 78 C -88 120 -94 196 -88 270 L 88 270 C 94 196 88 120 70 78 C 46 64 26 58 0 58 C -26 58 -46 64 -70 78 Z"
        fill={topColor}
        stroke={INK}
        strokeWidth={4.5}
      />
      <path d="M -26 62 Q 0 114 26 62 L 18 185 L -18 185 Z" fill={innerColor} stroke={INK} strokeWidth={3.2} />
      <path d="M -28 64 L -24 268" stroke={INK} strokeWidth={3} opacity={0.45} />
      <path d="M 28 64 L 24 268" stroke={INK} strokeWidth={3} opacity={0.45} />

      {/* Neck & Gold Star Pendant */}
      <path d="M -17 34 L -17 76 Q 0 88 17 76 L 17 34 Z" fill="#F3CFBC" stroke={INK} strokeWidth={3.8} />
      <path d="M -17 72 Q 0 94 17 72" fill="none" stroke={STUCK.gold} strokeWidth={2.5} />
      <circle cx={0} cy={87} r={4} fill={STUCK.gold} stroke={INK} strokeWidth={1.5} />

      {/* Head */}
      <g transform={`rotate(${headTilt.toFixed(2)})`}>
        <ellipse cx={-62} cy={-4} rx={9.5} ry={15} fill="#F3CFBC" stroke={INK} strokeWidth={3.4} />
        <ellipse cx={62} cy={-4} rx={9.5} ry={15} fill="#F3CFBC" stroke={INK} strokeWidth={3.4} />
        <circle cx={-62} cy={12} r={4.5} fill={STUCK.roseSoft} stroke={INK} strokeWidth={1.8} />
        <circle cx={62} cy={12} r={4.5} fill={STUCK.roseSoft} stroke={INK} strokeWidth={1.8} />

        {/* Delicate Anime Face Contour */}
        <path
          d="M -61 -36 C -63 12 -45 45 0 53 C 45 45 63 12 61 -36 C 59 -86 36 -110 0 -110 C -36 -110 -59 -86 -61 -36 Z"
          fill="#FCE1D1"
          stroke={INK}
          strokeWidth={4.2}
        />
        <path d="M 54 -22 C 56 12 42 36 10 46" fill="none" stroke={rimCol} strokeWidth={4} strokeLinecap="round" opacity={0.62} />

        {/* Soft Rosy Blush */}
        <ellipse cx={-34} cy={12} rx={14} ry={7} fill={STUCK.roseHot} opacity={blush * 0.42} />
        <ellipse cx={34} cy={12} rx={14} ry={7} fill={STUCK.roseHot} opacity={blush * 0.42} />

        {/* Luminous Expressive Eyes */}
        {[-27, 27].map((ex, i) => (
          <g key={i} transform={`translate(${ex}, -10)`}>
            {effEye > 0.16 ? (
              <>
                <ellipse cx={0} cy={0} rx={14.5} ry={13.5 * effEye} fill="#FFFFFF" />
                <ellipse cx={gazeX} cy={gazeY} rx={9.5} ry={10.4 * effEye} fill="#442235" />
                <ellipse cx={gazeX} cy={gazeY + 3.5 * effEye} rx={6.4} ry={4 * effEye} fill={rimCol} opacity={0.78} />
                <circle cx={gazeX} cy={gazeY} r={4.2 * Math.min(1, effEye + 0.2)} fill={INK} />
                <circle cx={gazeX - 3.8} cy={gazeY - 4 * effEye} r={3.5} fill="#FFFFFF" />
                <circle cx={gazeX + 3.5} cy={gazeY + 2.5 * effEye} r={1.8} fill="#FFFFFF" opacity={0.9} />
                <path
                  d={`M -16 ${(-7 * effEye).toFixed(1)} Q 0 ${(-18 * effEye).toFixed(1)} 16 ${(-7 * effEye).toFixed(1)}`}
                  fill="none"
                  stroke={INK}
                  strokeWidth={4.8}
                  strokeLinecap="round"
                />
              </>
            ) : (
              <path
                d={`M -14 0 Q 0 ${mix(9, -11, closedCurve).toFixed(1)} 14 0`}
                fill="none"
                stroke={INK}
                strokeWidth={4.2}
                strokeLinecap="round"
              />
            )}

            {tear > 0.08 && (
              <g opacity={tear}>
                <ellipse cx={0} cy={10} rx={10} ry={3.2} fill={STUCK.cyanSoft} opacity={0.85} />
                <path
                  d={`M ${i === 0 ? -4 : 4} 13 Q ${i === 0 ? -8 : 8} ${(22 + (globalSec * 28) % 24).toFixed(1)} ${i === 0 ? -3 : 3} ${(28 + (globalSec * 28) % 24).toFixed(1)}`}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth={3.4}
                  strokeLinecap="round"
                />
              </g>
            )}
          </g>
        ))}

        {/* Brows, Nose, Soft Lips */}
        <path
          d={`M -44 ${(-28 + browSad * 8).toFixed(1)} Q -27 ${(-36 - browSad * 2).toFixed(1)} -12 ${(-29 - browSad * 7).toFixed(1)}`}
          fill="none"
          stroke="#2E1B2E"
          strokeWidth={3.5}
          strokeLinecap="round"
        />
        <path
          d={`M 12 ${(-29 - browSad * 7).toFixed(1)} Q 27 ${(-36 - browSad * 2).toFixed(1)} 44 ${(-28 + browSad * 8).toFixed(1)}`}
          fill="none"
          stroke="#2E1B2E"
          strokeWidth={3.5}
          strokeLinecap="round"
        />
        <path d="M -2 6 Q 2 11 -1 14" fill="none" stroke="#C5917A" strokeWidth={2.5} strokeLinecap="round" />
        <path d={`M -12 ${mouthY} Q 0 ${mouthCtrlY.toFixed(1)} 12 ${mouthY}`} fill="none" stroke="#C24C6B" strokeWidth={3.8} strokeLinecap="round" />

        {/* Layered Curtain Bangs & Flowing Framing Strands */}
        <path
          d="M -68 -36 C -72 -94 -38 -124 0 -124 C 38 -124 72 -94 68 -36 C 56 -56 42 -70 26 -72 C 28 -48 20 -34 8 -28 C 10 -52 4 -72 -8 -78 C -18 -52 -30 -36 -44 -30 C -48 -48 -54 -56 -68 -36 Z"
          fill="#321F33"
          stroke={INK}
          strokeWidth={4}
        />
        <path
          d={`M -66 -30 C -74 18 ${(-70 + wave1 * 0.4).toFixed(1)} 74 ${(-54 + wave1 * 0.6).toFixed(1)} 122 C -46 84 -52 26 -54 -14 Z`}
          fill="#321F33"
          stroke={INK}
          strokeWidth={3.4}
        />
        <path
          d={`M 66 -30 C 74 18 ${(70 + wave1 * 0.4).toFixed(1)} 74 ${(54 + wave1 * 0.6).toFixed(1)} 122 C 46 84 52 26 54 -14 Z`}
          fill="#321F33"
          stroke={INK}
          strokeWidth={3.4}
        />
        <path d="M -38 -88 Q 0 -100 40 -84" fill="none" stroke={rimCol} strokeWidth={4.5} strokeLinecap="round" opacity={0.55} />
      </g>

      {/* Pose-Specific Articulated Arms */}
      {pose === "callEar" && (
        <g>
          <path d="M -68 106 Q -112 86 -76 16" fill="none" stroke={topColor} strokeWidth={26} strokeLinecap="round" />
          <path d="M -68 106 Q -112 86 -76 16" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <g transform="translate(-74, 4) rotate(-14)">
            <rect x={-14} y={-34} width={28} height={64} rx={7} fill="#090D1C" stroke={STUCK.rose} strokeWidth={2.8} />
            <rect x={-9} y={-26} width={18} height={46} rx={3} fill={STUCK.roseSoft} opacity={0.8} />
          </g>
        </g>
      )}
      {pose === "holdPhone" && (
        <g>
          <path d="M -68 106 Q -56 174 -16 168" fill="none" stroke={topColor} strokeWidth={26} strokeLinecap="round" />
          <path d="M 68 106 Q 56 174 16 168" fill="none" stroke={topColor} strokeWidth={26} strokeLinecap="round" />
          <rect x={-24} y={122} width={48} height={78} rx={10} fill="#090D1C" stroke={STUCK.rose} strokeWidth={3} />
          <rect x={-18} y={130} width={36} height={60} rx={5} fill={STUCK.roseSoft} opacity={0.85} />
        </g>
      )}
      {pose === "reachOut" && (
        <g>
          <path d="M -68 104 Q -126 114 -166 82" fill="none" stroke={topColor} strokeWidth={26} strokeLinecap="round" />
          <path d="M -68 104 Q -126 114 -166 82" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <circle cx={-170} cy={78} r={14} fill="#FCE1D1" stroke={INK} strokeWidth={3.2} />
        </g>
      )}
    </g>
  );
};

/** Handcrafted Coastal Palm Tree swaying organically in 60 FPS Pacific breeze */
export const CoastalPalmTree: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  globalSec: number;
  color?: string;
}> = ({ x, y, scale = 1, flipX = false, globalSec, color = "#091026" }) => {
  const sway = Math.sin(globalSec * 1.4 + x * 0.01) * 3.5;
  return (
    <g transform={`translate(${x}, ${y}) scale(${flipX ? -scale : scale}, ${scale})`}>
      <path d="M -14 0 Q -4 -170 28 -340 L 42 -338 Q 16 -170 12 0 Z" fill={color} />
      <g transform={`translate(35, -338) rotate(${sway.toFixed(2)})`}>
        {[-145, -102, -55, -12, 28, 72, 122].map((ang, i) => (
          <path
            key={i}
            d="M 0 0 Q 64 -44 138 14 Q 68 -14 0 8 Z"
            fill={color}
            transform={`rotate(${ang})`}
          />
        ))}
      </g>
    </g>
  );
};

/** Animated Multi-Layer Pacific Ocean Waves & Shimmering Moonlight/Dawn Column */
export const ShimmeringOceanWaves: React.FC<{
  yTop: number;
  globalSec: number;
  waterColor?: string;
  shimmerColor?: string;
}> = ({ yTop, globalSec, waterColor = "#0C1A3D", shimmerColor = STUCK.roseSoft }) => {
  const shift1 = Math.sin(globalSec * 1.3) * 34;
  const shift2 = Math.cos(globalSec * 1.8) * 42;
  return (
    <g>
      <rect x={0} y={yTop} width={1080} height={1920 - yTop} fill={waterColor} />
      <path
        d={`M -120 ${yTop + 26} Q ${180 + shift1} ${yTop + 2} ${480 + shift1} ${yTop + 26} T ${1180 + shift1} ${yTop + 26} L 1200 1920 L -120 1920 Z`}
        fill="#132554"
        opacity={0.75}
      />
      <path
        d={`M -120 ${yTop + 82} Q ${220 + shift2} ${yTop + 58} ${560 + shift2} ${yTop + 82} T ${1220 + shift2} ${yTop + 82} L 1220 1920 L -120 1920 Z`}
        fill="#0A1430"
        opacity={0.82}
      />
      {/* Shimmering reflection bars dancing across the water */}
      {Array.from({ length: 14 }, (_, i) => {
        const wy = yTop + 18 + i * 24;
        const w = 190 - i * 8 + Math.sin(globalSec * 3.2 + i * 0.9) * 28;
        const ox = Math.sin(globalSec * 2.1 + i * 1.4) * 18;
        return (
          <rect
            key={i}
            x={540 - w / 2 + ox}
            y={wy}
            width={Math.max(24, w)}
            height={5}
            rx={3}
            fill={shimmerColor}
            opacity={0.58 - i * 0.03}
          />
        );
      })}
    </g>
  );
};

/** Animated Vintage Neon Pastel Cassette Tape with 60 FPS Spinning Reels */
export const GlowingCassette: React.FC<{
  x: number;
  y: number;
  scale?: number;
  globalSec: number;
  bass?: number;
}> = ({ x, y, scale = 1, globalSec, bass = 0 }) => {
  const spin = (globalSec * 135) % 360;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * (1 + bass * 0.03)})`}>
      <rect x={-160} y={-95} width={320} height={190} rx={20} fill="rgba(14, 27, 61, 0.9)" stroke={STUCK.rose} strokeWidth={4} />
      <rect x={-136} y={-74} width={272} height={92} rx={10} fill="rgba(248, 250, 252, 0.92)" stroke={INK} strokeWidth={2.5} />
      <rect x={-136} y={-74} width={272} height={24} rx={8} fill={STUCK.rose} />
      {/* Center Window */}
      <rect x={-86} y={-24} width={172} height={46} rx={23} fill="#090D1C" stroke={STUCK.cyan} strokeWidth={2.5} />
      {/* Left Spinning Reel */}
      <g transform={`translate(-46, -1) rotate(${spin})`}>
        <circle cx={0} cy={0} r={17} fill="none" stroke={STUCK.cream} strokeWidth={3.5} />
        <line x1={-15} y1={0} x2={15} y2={0} stroke={STUCK.cyan} strokeWidth={3} />
        <line x1={0} y1={-15} x2={0} y2={15} stroke={STUCK.cyan} strokeWidth={3} />
      </g>
      {/* Right Spinning Reel */}
      <g transform={`translate(46, -1) rotate(${spin})`}>
        <circle cx={0} cy={0} r={17} fill="none" stroke={STUCK.cream} strokeWidth={3.5} />
        <line x1={-15} y1={0} x2={15} y2={0} stroke={STUCK.rose} strokeWidth={3} />
        <line x1={0} y1={-15} x2={0} y2={15} stroke={STUCK.rose} strokeWidth={3} />
      </g>
      {/* Bottom Cassette Trapezoid */}
      <polygon points="-98,95 -80,46 80,46 98,95" fill="#0B1530" stroke={STUCK.cyanSoft} strokeWidth={2.5} />
      <circle cx={-56} cy={72} r={7} fill={STUCK.cyan} />
      <circle cx={56} cy={72} r={7} fill={STUCK.rose} />
    </g>
  );
};

const DREAM_PETALS = Array.from({ length: 24 }, (_, i) => {
  const s1 = ((i * 5113 + 701) % 9973) / 9973;
  const s2 = ((i * 3319 + 1907) % 9973) / 9973;
  const s3 = ((i * 8117 + 443) % 9973) / 9973;
  return {
    x0: s1 * 1080,
    y0: s2 * 1920,
    size: 7 + s3 * 12,
    speed: 45 + s2 * 85,
    amp: 24 + s1 * 38,
    phase: s3 * Math.PI * 2,
    isRose: i % 2 === 0,
  };
});

/** 60 FPS Floating Malibu Rose Petals & Starlight Sparks */
export const FloatingPetalsSvg: React.FC<{
  globalSec: number;
  direction?: "down" | "up";
  opacity?: number;
}> = ({ globalSec, direction = "up", opacity = 0.8 }) => {
  const dir = direction === "up" ? -1 : 1;
  return (
    <g opacity={opacity}>
      {DREAM_PETALS.map((p, idx) => {
        const y = (((p.y0 + dir * globalSec * p.speed) % 2020) + 2020) % 2020 - 50;
        const x = p.x0 + Math.sin(globalSec * 1.4 + p.phase) * p.amp;
        const rot = (globalSec * 48 + idx * 32) % 360;
        return (
          <ellipse
            key={idx}
            cx={x}
            cy={y}
            rx={p.size}
            ry={p.size * 0.52}
            fill={p.isRose ? STUCK.rose : idx % 3 === 0 ? STUCK.peach : STUCK.cyanSoft}
            opacity={0.45 + 0.35 * Math.sin(globalSec * 2 + p.phase)}
            transform={`rotate(${rot.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})`}
          />
        );
      })}
    </g>
  );
};

const DREAM_RAIN = Array.from({ length: 38 }, (_, i) => {
  const s1 = ((i * 7331 + 1231) % 9973) / 9973;
  const s2 = ((i * 4447 + 2909) % 9973) / 9973;
  const s3 = ((i * 2113 + 811) % 9973) / 9973;
  return {
    x0: s1 * 1160 - 40,
    y0: s2 * 1920,
    speed: 620 + s3 * 540,
    len: 32 + s3 * 52,
    alpha: 0.22 + s2 * 0.34,
  };
});

export const FallingRainSvg: React.FC<{ globalSec: number; color?: string; intensity?: number }> = ({
  globalSec,
  color = STUCK.cyanSoft,
  intensity = 1,
}) => (
  <g>
    {DREAM_RAIN.map((r, i) => {
      const y = ((r.y0 + globalSec * r.speed) % 2060) - 70;
      const x = (((r.x0 - y * 0.14) % 1160) + 1160) % 1160 - 40;
      return (
        <line
          key={i}
          x1={x}
          y1={y}
          x2={x - r.len * 0.14}
          y2={y + r.len}
          stroke={color}
          strokeWidth={2.2}
          strokeLinecap="round"
          opacity={r.alpha * intensity}
        />
      );
    })}
  </g>
);
