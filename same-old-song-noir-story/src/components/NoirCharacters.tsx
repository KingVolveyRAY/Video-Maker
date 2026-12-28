import React from "react";
import { NOIR } from "../utils/motion";

export interface NoirExpr {
  /** -1 sad/cold, 0 neutral, 1 slight smirk */
  smile?: number;
  /** 0 closed, 1 open */
  eyeOpen?: number;
  /** 0 sad/tired downward arc, 1 peaceful upward arc */
  closedCurve?: number;
  /** 0..1 intense/sad angled brows */
  browSad?: number;
  /** 0..1 glistening tears */
  tear?: number;
  /** pupil gaze offset X (-5..5) */
  gazeX?: number;
  /** pupil gaze offset Y (-3..3) */
  gazeY?: number;
  /** subtle cheek flush */
  blush?: number;
}

const INK = "#06070B";

function mixVal(a: number, b: number, t: number): number {
  return a + (b - a) * Math.max(0, Math.min(1, t));
}

/**
 * LIAM: Handcrafted XO Trilogy Noir Anime Protagonist (100% Pure SVG/React Animation)
 * Sharp sculpted jawline, messy dark wavy hair with 60fps wind sway, light stubble,
 * tailored matte-black wool overcoat over ribbed charcoal turtleneck + thin silver chain,
 * multi-layer shadowed anime eyes with auto-blink & silver/gold/crimson rim light.
 */
export const LiamCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  globalSec: number;
  wind?: number;
  expr?: NoirExpr;
  outfit?: "turtleneck" | "overcoat";
  pose?: "idle" | "deskRest" | "holdMic" | "handChest" | "walkBack";
  rimLight?: "silver" | "champagne" | "crimson";
}> = ({
  x,
  y,
  scale = 1,
  flipX = false,
  globalSec,
  wind = 1,
  expr = {},
  outfit = "overcoat",
  pose = "idle",
  rimLight = "silver",
}) => {
  const {
    smile = -0.1,
    eyeOpen = 0.9,
    closedCurve = 0.2,
    browSad = 0.25,
    tear = 0,
    gazeX = 0,
    gazeY = 0,
    blush = 0.12,
  } = expr;

  const breath = Math.sin(globalSec * 2.0) * 3.0;
  const hairWave = Math.sin(globalSec * (2.3 + wind * 0.8)) * (4.5 * wind);
  const headTilt = Math.sin(globalSec * 1.1) * 1.4;
  const rimCol =
    rimLight === "crimson"
      ? NOIR.crimsonSoft
      : rimLight === "champagne"
      ? NOIR.champagne
      : NOIR.rainBlue;

  const blinkCycle = (globalSec * 0.24 + 0.15) % 1;
  const blink = blinkCycle > 0.96 ? Math.sin(((blinkCycle - 0.96) / 0.04) * Math.PI) : 0;
  const effEye = Math.max(0, eyeOpen * (1 - blink * 0.92));

  const mouthY = 26;
  const mouthCtrlY = mouthY + smile * 8;

  // Special Rear-View Walking Silhouette Pose for Midnight Walkout Finale
  if (pose === "walkBack") {
    const stride = Math.sin(globalSec * 4.4);
    const bob = Math.abs(stride) * -6;
    const sway = stride * 2.2;
    return (
      <g transform={`translate(${x}, ${(y + bob).toFixed(2)}) scale(${scale}) rotate(${sway.toFixed(2)})`}>
        {/* Animated Walking Dark Trousers & Shoes */}
        <g transform={`translate(-22, 232) rotate(${(stride * 10).toFixed(1)})`}>
          <rect x={-18} y={0} width={36} height={112} rx={8} fill="#0D0F16" stroke={INK} strokeWidth={4} />
          <ellipse cx={0} cy={112} rx={20} ry={10} fill="#050609" />
        </g>
        <g transform={`translate(22, 232) rotate(${(-stride * 10).toFixed(1)})`}>
          <rect x={-18} y={0} width={36} height={112} rx={8} fill="#12151F" stroke={INK} strokeWidth={4} />
          <ellipse cx={0} cy={112} rx={20} ry={10} fill="#050609" />
        </g>

        {/* Tailored Matte-Black Long Wool Overcoat Back */}
        <path
          d="M -84 52 C -102 104 -108 192 -94 268 L -4 268 L 0 228 L 4 268 L 94 268 C 108 192 102 104 84 52 C 56 36 28 30 0 30 C -28 30 -56 36 -84 52 Z"
          fill="#12141C"
          stroke={INK}
          strokeWidth={4.5}
          strokeLinejoin="round"
        />
        {/* Coat Center Seam & Back Vent */}
        <line x1={0} y1={42} x2={0} y2={232} stroke={INK} strokeWidth={3} opacity={0.65} />
        {/* Upturned Coat Collar */}
        <path d="M -38 36 Q 0 10 38 36 L 30 56 Q 0 42 -30 56 Z" fill="#1A1D28" stroke={INK} strokeWidth={3.5} />
        {/* Dramatic Neon Crimson & Champagne Street Rim Lights */}
        <path d="M -82 56 C -98 110 -102 182 -90 258" fill="none" stroke={NOIR.champagne} strokeWidth={4.5} strokeLinecap="round" opacity={0.78} />
        <path d="M 82 56 C 98 110 102 182 90 258" fill="none" stroke={NOIR.crimsonSoft} strokeWidth={4.5} strokeLinecap="round" opacity={0.75} />

        {/* Back of Head with Textured Wavy Dark Hair */}
        <path
          d={`M -54 -34 C -60 -92 -32 -118 0 -118 C 32 -118 60 -92 54 -34 C 50 4 36 26 0 30 C -36 26 -50 4 -54 -34 Z`}
          fill="#101218"
          stroke={INK}
          strokeWidth={4.2}
        />
        {/* Rim Highlight Across Hair Crown */}
        <path d="M -38 -88 Q 0 -106 40 -86" fill="none" stroke={NOIR.champagne} strokeWidth={4} strokeLinecap="round" opacity={0.65} />
      </g>
    );
  }

  return (
    <g
      transform={`translate(${x}, ${(y + breath).toFixed(2)}) scale(${flipX ? -scale : scale}, ${scale})`}
    >
      {/* Subtle Noir Rim Aura */}
      <circle cx={0} cy={38} r={155} fill={rimCol} opacity={0.09} />

      {/* Torso: Tailored Matte-Black Overcoat or Ribbed Charcoal Turtleneck */}
      <path
        d="M -88 82 C -108 126 -112 204 -106 284 L 106 284 C 112 204 108 126 88 82 C 58 64 28 58 0 58 C -28 58 -58 64 -88 82 Z"
        fill={outfit === "overcoat" ? "#13161E" : "#1C202B"}
        stroke={INK}
        strokeWidth={4.5}
      />

      {outfit === "overcoat" ? (
        <g>
          {/* Inner Charcoal Ribbed Turtleneck */}
          <path d="M -30 58 L 0 132 L 30 58 L 24 282 L -24 282 Z" fill="#232733" stroke={INK} strokeWidth={3.5} />
          {/* Sharp Tailored Coat Lapels */}
          <path d="M -34 60 L -64 104 L -32 134 Z" fill="#1D212D" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
          <path d="M 34 60 L 64 104 L 32 134 Z" fill="#1D212D" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
          <line x1={-30} y1={134} x2={-28} y2={280} stroke={INK} strokeWidth={3} opacity={0.55} />
          <line x1={30} y1={134} x2={28} y2={280} stroke={INK} strokeWidth={3} opacity={0.55} />
        </g>
      ) : (
        <g>
          {/* Subtle Vertical Knit Ribbing on Turtleneck */}
          {[-60, -36, -12, 12, 36, 60].map((rx) => (
            <line key={rx} x1={rx} y1={82} x2={rx} y2={278} stroke={INK} strokeWidth={2.2} opacity={0.35} />
          ))}
        </g>
      )}

      {/* High Turtleneck Collar + Signature Thin Silver Chain */}
      <path d="M -25 36 L -28 74 Q 0 92 28 74 L 25 36 Q 0 46 -25 36 Z" fill="#1E222E" stroke={INK} strokeWidth={3.6} />
      <path d="M -24 72 Q 0 106 24 72" fill="none" stroke={NOIR.silverSoft} strokeWidth={3.2} strokeDasharray="4 2" opacity={0.9} />

      {/* Dramatic Chiaroscuro Rim Light on Shoulders */}
      <path d="M -84 86 C -102 128 -105 186 -102 250" fill="none" stroke={rimCol} strokeWidth={4.8} strokeLinecap="round" opacity={0.82} />
      <path d="M 84 86 C 102 128 105 186 102 250" fill="none" stroke={NOIR.champagne} strokeWidth={3.4} strokeLinecap="round" opacity={0.48} />

      {/* Head: Sharp Sculpted Seinen Anime Jawline */}
      <g transform={`rotate(${headTilt.toFixed(2)})`}>
        <ellipse cx={-63} cy={-4} rx={9.5} ry={15} fill="#E4BDA4" stroke={INK} strokeWidth={3.5} />
        <ellipse cx={63} cy={-4} rx={9.5} ry={15} fill="#E4BDA4" stroke={INK} strokeWidth={3.5} />

        {/* Face Contour */}
        <path
          d="M -62 -38 C -64 12 -44 48 0 56 C 44 48 64 12 62 -38 C 60 -88 36 -112 0 -112 C -36 -112 -60 -88 -62 -38 Z"
          fill="#F0CEB7"
          stroke={INK}
          strokeWidth={4.2}
        />

        {/* Subtle Chiaroscuro Cheek Shadow & Light Stubble Shading */}
        <path d="M 14 -102 C 50 -92 62 -52 60 -16 C 58 20 40 46 4 54 C 28 38 38 8 38 -36 C 38 -72 28 -90 14 -102 Z" fill="#0B0D14" opacity={0.18} />
        <path d="M -38 24 Q 0 54 38 24 Q 24 50 0 54 Q -24 50 -38 24 Z" fill="#54443E" opacity={0.22} />

        {/* Rim Light Along Left Jawline */}
        <path d="M -54 -22 C -56 12 -40 38 -8 48" fill="none" stroke={rimCol} strokeWidth={4} strokeLinecap="round" opacity={0.68} />

        {/* Subtle Flush */}
        <ellipse cx={-34} cy={12} rx={11} ry={5} fill={NOIR.crimsonSoft} opacity={blush * 0.35} />
        <ellipse cx={34} cy={12} rx={11} ry={5} fill={NOIR.crimsonSoft} opacity={blush * 0.35} />

        {/* Shadowed Expressive Seinen Anime Eyes */}
        {[-27, 27].map((ex, i) => (
          <g key={i} transform={`translate(${ex}, -10)`}>
            {effEye > 0.16 ? (
              <>
                <ellipse cx={0} cy={0} rx={13.5} ry={10.5 * effEye} fill="#F8FAFC" />
                <ellipse cx={gazeX} cy={gazeY} rx={8.4} ry={8.8 * effEye} fill="#1B1920" />
                <ellipse cx={gazeX} cy={gazeY + 3.0 * effEye} rx={5.6} ry={3.2 * effEye} fill={rimCol} opacity={0.78} />
                <circle cx={gazeX} cy={gazeY} r={3.6 * Math.min(1, effEye + 0.2)} fill={INK} />
                <circle cx={gazeX - 3.2} cy={gazeY - 3.2 * effEye} r={2.8} fill="#FFFFFF" />
                <circle cx={gazeX + 3.0} cy={gazeY + 2.0 * effEye} r={1.4} fill="#FFFFFF" opacity={0.8} />
                {/* Sharp Heavy Upper Eyelid */}
                <path
                  d={`M -16 ${(-5 * effEye).toFixed(1)} Q 0 ${(-15 * effEye).toFixed(1)} 16 ${(-5 * effEye).toFixed(1)}`}
                  fill="none"
                  stroke={INK}
                  strokeWidth={5}
                  strokeLinecap="round"
                />
              </>
            ) : (
              <path
                d={`M -14 1 Q 0 ${mixVal(8, -8, closedCurve).toFixed(1)} 14 1`}
                fill="none"
                stroke={INK}
                strokeWidth={4.2}
                strokeLinecap="round"
              />
            )}

            {tear > 0.08 && (
              <g opacity={tear}>
                <ellipse cx={0} cy={9} rx={8.5} ry={2.8} fill={NOIR.silverSoft} opacity={0.85} />
                <path
                  d={`M ${i === 0 ? -4 : 4} 12 Q ${i === 0 ? -7 : 7} ${(22 + (globalSec * 24) % 24).toFixed(1)} ${i === 0 ? -3 : 3} ${(28 + (globalSec * 24) % 24).toFixed(1)}`}
                  fill="none"
                  stroke={NOIR.white}
                  strokeWidth={3}
                  strokeLinecap="round"
                />
              </g>
            )}
          </g>
        ))}

        {/* Sharp Expressive Eyebrows */}
        <path
          d={`M -44 ${(-26 + browSad * 7).toFixed(1)} Q -27 ${(-34 - browSad * 2).toFixed(1)} -10 ${(-26 - browSad * 6).toFixed(1)}`}
          fill="none"
          stroke="#101218"
          strokeWidth={4.2}
          strokeLinecap="round"
        />
        <path
          d={`M 10 ${(-26 - browSad * 6).toFixed(1)} Q 27 ${(-34 - browSad * 2).toFixed(1)} 44 ${(-26 + browSad * 7).toFixed(1)}`}
          fill="none"
          stroke="#101218"
          strokeWidth={4.2}
          strokeLinecap="round"
        />

        {/* Nose & Composed Lips */}
        <path d="M -2 5 L 1 13" fill="none" stroke="#B68A72" strokeWidth={2.5} strokeLinecap="round" />
        <path d={`M -13 ${mouthY} Q 0 ${mouthCtrlY.toFixed(1)} 13 ${mouthY}`} fill="none" stroke="#7D4948" strokeWidth={3.5} strokeLinecap="round" />

        {/* Messy Textured Dark Wavy Hair with 60 FPS Wind Motion */}
        <path
          d={`M -68 -34 C -78 -92 -42 -128 2 -128 C 48 -128 78 -90 68 -34 C 58 -54 44 -72 26 -74 C ${(26 + hairWave * 0.5).toFixed(1)} -46 ${(14 + hairWave * 0.6).toFixed(1)} -30 2 -26 C ${(4 + hairWave * 0.3).toFixed(1)} -50 -6 -74 -18 -76 C ${(-26 + hairWave * 0.5).toFixed(1)} -48 ${(-38 + hairWave * 0.4).toFixed(1)} -32 -50 -26 C -52 -44 -58 -54 -68 -34 Z`}
          fill="#11131B"
          stroke={INK}
          strokeWidth={4.2}
          strokeLinejoin="round"
        />
        <path d="M -40 -94 Q 0 -110 42 -90" fill="none" stroke={rimCol} strokeWidth={4.2} strokeLinecap="round" opacity={0.6} />
      </g>

      {/* Articulated Pose Arms & Props */}
      {pose === "deskRest" && (
        <g>
          {/* Right arm resting chin tiredly */}
          <path d="M -78 124 Q -108 82 -44 38" fill="none" stroke="#1C202B" strokeWidth={28} strokeLinecap="round" />
          <path d="M -78 124 Q -108 82 -44 38" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <circle cx={-40} cy={36} r={14} fill="#F0CEB7" stroke={INK} strokeWidth={3.2} />
        </g>
      )}
      {pose === "holdMic" && (
        <g>
          {/* Chrome Vintage Stage Microphone Stand on Right */}
          <line x1={126} y1={-12} x2={126} y2={300} stroke="#CBD5E1" strokeWidth={9} />
          <line x1={126} y1={-12} x2={126} y2={300} stroke={INK} strokeWidth={2.5} />
          {/* Chrome Vintage Mic Head */}
          <rect x={106} y={-68} width={40} height={58} rx={18} fill="#E2E8F0" stroke={INK} strokeWidth={3.5} />
          {[-54, -44, -34, -24].map((my) => (
            <line key={my} x1={110} y1={my} x2={142} y2={my} stroke="#64748B" strokeWidth={2.5} />
          ))}
          {/* Right Arm Gripping Mic Stand */}
          <path d="M 84 112 Q 114 146 122 104" fill="none" stroke="#13161E" strokeWidth={28} strokeLinecap="round" />
          <path d="M 84 112 Q 114 146 122 104" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <circle cx={125} cy={100} r={15} fill="#F0CEB7" stroke={INK} strokeWidth={3.4} />
        </g>
      )}
      {pose === "handChest" && (
        <g>
          <path d="M -80 116 Q -54 176 -6 150" fill="none" stroke="#13161E" strokeWidth={28} strokeLinecap="round" />
          <path d="M -80 116 Q -54 176 -6 150" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <circle cx={-4} cy={150} r={14} fill="#F0CEB7" stroke={INK} strokeWidth={3.2} />
        </g>
      )}
    </g>
  );
};

/**
 * ELENA: Handcrafted XO Trilogy Noir Female Ex (100% Pure SVG/React Animation)
 * Long glossy dark-espresso wavy hair with 60fps wind sway, silver drop earrings,
 * deep burgundy velvet slip dress + draped dark trench coat, luminous hazel-crimson eyes & tears.
 */
export const ElenaCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  globalSec: number;
  wind?: number;
  expr?: NoirExpr;
  pose?: "idle" | "holdPhone" | "callEar" | "reachOut";
  rimLight?: "champagne" | "crimson" | "silver";
}> = ({
  x,
  y,
  scale = 1,
  flipX = false,
  globalSec,
  wind = 1,
  expr = {},
  pose = "idle",
  rimLight = "champagne",
}) => {
  const {
    smile = -0.2,
    eyeOpen = 0.94,
    closedCurve = 0.2,
    browSad = 0.55,
    tear = 0,
    gazeX = 0,
    gazeY = 0,
    blush = 0.35,
  } = expr;

  const breath = Math.sin(globalSec * 2.2 + 0.9) * 3.0;
  const wave1 = Math.sin(globalSec * (2.4 + wind * 1.1)) * (7 * wind);
  const wave2 = Math.cos(globalSec * (2.9 + wind * 0.9)) * (9 * wind);
  const headTilt = Math.sin(globalSec * 1.25 + 1.2) * 1.7;
  const rimCol =
    rimLight === "crimson"
      ? NOIR.crimsonSoft
      : rimLight === "silver"
      ? NOIR.rainBlue
      : NOIR.champagne;

  const blinkCycle = (globalSec * 0.25 + 0.58) % 1;
  const blink = blinkCycle > 0.96 ? Math.sin(((blinkCycle - 0.96) / 0.04) * Math.PI) : 0;
  const effEye = Math.max(0, eyeOpen * (1 - blink * 0.92));

  const mouthY = 26;
  const mouthCtrlY = mouthY + smile * 10;

  return (
    <g
      transform={`translate(${x}, ${(y + breath).toFixed(2)}) scale(${flipX ? -scale : scale}, ${scale})`}
    >
      {/* Voluminous Glossy Espresso Back Hair */}
      <path
        d={`M -78 -58 C -114 8 -124 108 ${(-104 + wave1).toFixed(1)} 218 C -44 246 ${(44 + wave2).toFixed(1)} 246 ${(106 + wave1).toFixed(1)} 216 C 122 108 112 8 78 -58 Z`}
        fill="#1D1215"
        stroke={INK}
        strokeWidth={4.5}
      />
      <path
        d={`M 74 -54 C 106 10 114 100 ${(96 + wave1).toFixed(1)} 206`}
        fill="none"
        stroke={rimCol}
        strokeWidth={5}
        strokeLinecap="round"
        opacity={0.82}
      />

      {/* Draped Dark Trench Coat Shoulders + Deep Burgundy Velvet Slip Dress */}
      <path
        d="M -76 80 C -96 122 -102 198 -96 276 L 96 276 C 102 198 96 122 76 80 C 50 64 26 58 0 58 C -26 58 -50 64 -76 80 Z"
        fill="#1C181C"
        stroke={INK}
        strokeWidth={4.5}
      />
      {/* Deep Burgundy Velvet Slip Dress Center */}
      <path
        d="M -42 98 Q 0 124 42 98 L 50 276 L -50 276 Z"
        fill="#4A1120"
        stroke={INK}
        strokeWidth={3.6}
      />
      {/* Delicate Slip Straps */}
      <line x1={-34} y1={66} x2={-36} y2={102} stroke="#6E1B31" strokeWidth={4} />
      <line x1={34} y1={66} x2={36} y2={102} stroke="#6E1B31" strokeWidth={4} />
      {/* Trench Coat Lapels */}
      <path d="M -42 64 L -62 118 L -42 276" fill="none" stroke={INK} strokeWidth={3.5} opacity={0.6} />
      <path d="M 42 64 L 62 118 L 42 276" fill="none" stroke={INK} strokeWidth={3.5} opacity={0.6} />

      {/* Neck & Collarbone */}
      <path d="M -17 34 L -17 78 Q 0 92 17 78 L 17 34 Z" fill="#F0CDB9" stroke={INK} strokeWidth={3.8} />
      <path d="M -32 82 Q 0 96 32 82" fill="none" stroke="#CFA38B" strokeWidth={2.5} opacity={0.65} />

      {/* Head */}
      <g transform={`rotate(${headTilt.toFixed(2)})`}>
        <ellipse cx={-62} cy={-4} rx={9.5} ry={15} fill="#F0CDB9" stroke={INK} strokeWidth={3.4} />
        <ellipse cx={62} cy={-4} rx={9.5} ry={15} fill="#F0CDB9" stroke={INK} strokeWidth={3.4} />
        {/* Silver Drop Earrings */}
        <ellipse cx={-62} cy={16} rx={4} ry={7.5} fill={NOIR.silverSoft} stroke={INK} strokeWidth={1.8} />
        <ellipse cx={62} cy={16} rx={4} ry={7.5} fill={NOIR.silverSoft} stroke={INK} strokeWidth={1.8} />

        {/* Delicate Face Contour */}
        <path
          d="M -61 -36 C -63 12 -45 46 0 54 C 45 46 63 12 61 -36 C 59 -86 36 -110 0 -110 C -36 -110 -59 -86 -61 -36 Z"
          fill="#FADECB"
          stroke={INK}
          strokeWidth={4.2}
        />
        <path d="M 54 -22 C 56 12 42 36 10 46" fill="none" stroke={rimCol} strokeWidth={4} strokeLinecap="round" opacity={0.58} />

        {/* Soft Flush */}
        <ellipse cx={-34} cy={12} rx={13} ry={6.5} fill="#E06377" opacity={blush * 0.42} />
        <ellipse cx={34} cy={12} rx={13} ry={6.5} fill="#E06377" opacity={blush * 0.42} />

        {/* Expressive Luminous Hazel-Crimson Anime Eyes */}
        {[-27, 27].map((ex, i) => (
          <g key={i} transform={`translate(${ex}, -10)`}>
            {effEye > 0.16 ? (
              <>
                <ellipse cx={0} cy={0} rx={14.5} ry={13.5 * effEye} fill="#FFFFFF" />
                <ellipse cx={gazeX} cy={gazeY} rx={9.5} ry={10.2 * effEye} fill="#3E2326" />
                <ellipse cx={gazeX} cy={gazeY + 3.4 * effEye} rx={6.2} ry={3.8 * effEye} fill={rimCol} opacity={0.75} />
                <circle cx={gazeX} cy={gazeY} r={4.1 * Math.min(1, effEye + 0.2)} fill={INK} />
                <circle cx={gazeX - 3.8} cy={gazeY - 4 * effEye} r={3.4} fill="#FFFFFF" />
                <circle cx={gazeX + 3.4} cy={gazeY + 2.4 * effEye} r={1.8} fill="#FFFFFF" opacity={0.85} />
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
                d={`M -14 0 Q 0 ${mixVal(9, -10, closedCurve).toFixed(1)} 14 0`}
                fill="none"
                stroke={INK}
                strokeWidth={4.2}
                strokeLinecap="round"
              />
            )}

            {/* Glistening Tears */}
            {tear > 0.08 && (
              <g opacity={tear}>
                <ellipse cx={0} cy={10} rx={10} ry={3.2} fill="#BAE6FD" opacity={0.85} />
                <path
                  d={`M ${i === 0 ? -4 : 4} 13 Q ${i === 0 ? -8 : 8} ${(24 + (globalSec * 28) % 26).toFixed(1)} ${i === 0 ? -3 : 3} ${(31 + (globalSec * 28) % 26).toFixed(1)}`}
                  fill="none"
                  stroke="#F8FAFC"
                  strokeWidth={3.4}
                  strokeLinecap="round"
                />
              </g>
            )}
          </g>
        ))}

        {/* Brows, Nose & Lips */}
        <path
          d={`M -44 ${(-28 + browSad * 8).toFixed(1)} Q -27 ${(-36 - browSad * 2).toFixed(1)} -12 ${(-29 - browSad * 7).toFixed(1)}`}
          fill="none"
          stroke="#26171B"
          strokeWidth={3.6}
          strokeLinecap="round"
        />
        <path
          d={`M 12 ${(-29 - browSad * 7).toFixed(1)} Q 27 ${(-36 - browSad * 2).toFixed(1)} 44 ${(-28 + browSad * 8).toFixed(1)}`}
          fill="none"
          stroke="#26171B"
          strokeWidth={3.6}
          strokeLinecap="round"
        />
        <path d="M -2 6 Q 2 11 -1 14" fill="none" stroke="#C5917A" strokeWidth={2.5} strokeLinecap="round" />
        <path d={`M -12 ${mouthY} Q 0 ${mouthCtrlY.toFixed(1)} 12 ${mouthY}`} fill="none" stroke="#A63A4E" strokeWidth={3.8} strokeLinecap="round" />

        {/* Glossy Side-Parted Curtain Bangs & Framing Waves */}
        <path
          d="M -68 -36 C -72 -94 -38 -124 0 -124 C 38 -124 72 -94 68 -36 C 56 -56 42 -72 24 -76 C 14 -52 -4 -36 -28 -30 C -44 -48 -56 -56 -68 -36 Z"
          fill="#26171B"
          stroke={INK}
          strokeWidth={4}
        />
        <path
          d={`M -66 -30 C -74 18 ${(-70 + wave1 * 0.4).toFixed(1)} 74 ${(-54 + wave1 * 0.6).toFixed(1)} 124 C -46 86 -52 26 -54 -14 Z`}
          fill="#26171B"
          stroke={INK}
          strokeWidth={3.4}
        />
        <path
          d={`M 66 -30 C 74 18 ${(70 + wave1 * 0.4).toFixed(1)} 74 ${(54 + wave1 * 0.6).toFixed(1)} 124 C 46 86 52 26 54 -14 Z`}
          fill="#26171B"
          stroke={INK}
          strokeWidth={3.4}
        />
        <path d="M -36 -88 Q 2 -100 40 -84" fill="none" stroke={rimCol} strokeWidth={4.2} strokeLinecap="round" opacity={0.5} />
      </g>

      {/* Pose-Specific Articulated Arms */}
      {pose === "holdPhone" && (
        <g>
          <path d="M -72 110 Q -58 178 -16 170" fill="none" stroke="#1C181C" strokeWidth={26} strokeLinecap="round" />
          <path d="M -72 110 Q -58 178 -16 170" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <path d="M 72 110 Q 58 178 16 170" fill="none" stroke="#1C181C" strokeWidth={26} strokeLinecap="round" />
          <path d="M 72 110 Q 58 178 16 170" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <rect x={-26} y={120} width={52} height={84} rx={10} fill="#080A10" stroke={NOIR.champagne} strokeWidth={3} />
          <rect x={-20} y={128} width={40} height={66} rx={5} fill="#93B7D8" opacity={0.85} />
          <circle cx={0} cy={160} r={60} fill="#93B7D8" opacity={0.18} />
        </g>
      )}
      {pose === "callEar" && (
        <g>
          <path d="M 72 108 Q 114 84 78 16" fill="none" stroke="#1C181C" strokeWidth={26} strokeLinecap="round" />
          <path d="M 72 108 Q 114 84 78 16" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <g transform="translate(76, 4) rotate(14)">
            <rect x={-14} y={-34} width={28} height={64} rx={7} fill="#080A10" stroke={NOIR.crimsonSoft} strokeWidth={2.8} />
            <rect x={-9} y={-26} width={18} height={46} rx={3} fill={NOIR.champagne} opacity={0.75} />
          </g>
        </g>
      )}
      {pose === "reachOut" && (
        <g>
          <path d="M 74 106 Q 134 114 176 80" fill="none" stroke="#1C181C" strokeWidth={26} strokeLinecap="round" />
          <path d="M 74 106 Q 134 114 176 80" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <circle cx={180} cy={76} r={14} fill="#FADECB" stroke={INK} strokeWidth={3.2} />
        </g>
      )}
    </g>
  );
};
