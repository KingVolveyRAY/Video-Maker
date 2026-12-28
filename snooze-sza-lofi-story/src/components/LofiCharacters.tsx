import React from "react";
import { mix, SNOOZE } from "../utils/motion";

export interface LofiExpr {
  smile?: number; // -1..1
  eyeOpen?: number; // 0..1
  closedCurve?: number; // 0 downward sad, 1 happy arc
  browSad?: number; // 0..1
  tear?: number; // 0..1
  gazeX?: number;
  gazeY?: number;
  blush?: number;
}

const LINE = "#241129";

/**
 * NADIA — 90s Lofi Golden-Hour R&B Anime Character
 * Flowing wavy chestnut-honey hair with 60fps wind motion, large gold hoop earrings,
 * cozy lilac-cream sweater, warm sunset-peach rim lighting.
 */
export const NadiaCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  globalSec: number;
  windStrength?: number;
  expr?: LofiExpr;
  pose?: "idle" | "armsCrossed" | "wipeTear" | "reach" | "holdHands";
}> = ({
  x,
  y,
  scale = 1,
  flipX = false,
  globalSec,
  windStrength = 1,
  expr = {},
  pose = "idle",
}) => {
  const {
    smile = 0.2,
    eyeOpen = 0.95,
    closedCurve = 0.7,
    browSad = 0,
    tear = 0,
    gazeX = 0,
    gazeY = 0,
    blush = 0.45,
  } = expr;

  const breath = Math.sin(globalSec * 2.2) * 3.2;
  const wave1 = Math.sin(globalSec * (2.6 + windStrength * 1.4)) * (7 * windStrength);
  const wave2 = Math.cos(globalSec * (3.1 + windStrength * 1.2)) * (9 * windStrength);
  const blinkCycle = (globalSec * 0.26 + 0.35) % 1;
  const blink = blinkCycle > 0.96 ? Math.sin(((blinkCycle - 0.96) / 0.04) * Math.PI) : 0;
  const effEye = Math.max(0, eyeOpen * (1 - blink * 0.92));

  const mouthY = 26;
  const mouthCtrl = mouthY + smile * 11;

  return (
    <g transform={`translate(${x}, ${(y + breath).toFixed(2)}) scale(${flipX ? -scale : scale}, ${scale})`}>
      {/* Lush Voluminous Wavy 90s R&B Back Hair */}
      <path
        d={`M -80 -56 C -122 -10 -128 90 ${(-108 + wave1).toFixed(1)} 178 C -118 214 ${(-72 + wave2).toFixed(1)} 238 0 232 C ${(74 + wave2).toFixed(1)} 238 118 214 ${(110 + wave1).toFixed(1)} 178 C 128 90 122 -10 80 -56 Z`}
        fill="#3B2029"
        stroke={LINE}
        strokeWidth={4.5}
      />
      {/* Sunset Peach Rim Light Along Wavy Hair */}
      <path
        d={`M 78 -54 C 114 -8 120 82 ${(104 + wave1).toFixed(1)} 168`}
        fill="none"
        stroke={SNOOZE.peach}
        strokeWidth={5.5}
        strokeLinecap="round"
        opacity={0.85}
      />
      <path
        d={`M -78 -52 C -112 -8 -118 82 ${(-102 + wave1).toFixed(1)} 168`}
        fill="none"
        stroke={SNOOZE.gold}
        strokeWidth={4}
        strokeLinecap="round"
        opacity={0.55}
      />

      {/* Cozy Lilac-Cream Knit Off-Shoulder Sweater */}
      <path
        d="M -72 80 C -92 122 -96 196 -90 272 L 90 272 C 96 196 92 122 72 80 C 48 64 24 62 0 62 C -24 62 -48 64 -72 80 Z"
        fill="#E9D8F4"
        stroke={LINE}
        strokeWidth={4.5}
      />
      {/* Warm Golden Ribbed Collar Band */}
      <path d="M -56 76 Q 0 112 56 76" fill="none" stroke={SNOOZE.peach} strokeWidth={8} strokeLinecap="round" />
      <path d="M -56 76 Q 0 112 56 76" fill="none" stroke={LINE} strokeWidth={3.5} strokeLinecap="round" />

      {/* Neck & Delicate Gold Pendant */}
      <path d="M -17 34 L -17 78 Q 0 92 17 78 L 17 34 Z" fill="#E6B293" stroke={LINE} strokeWidth={3.8} />
      <path d="M -18 76 Q 0 98 18 76" fill="none" stroke={SNOOZE.gold} strokeWidth={2.8} />
      <circle cx={0} cy={91} r={4.2} fill={SNOOZE.goldGlow} stroke={LINE} strokeWidth={1.6} />

      {/* Head */}
      <g transform={`rotate(${(Math.sin(globalSec * 1.3) * 1.8).toFixed(2)})`}>
        {/* Ears + Signature 90s Gold Hoop Earrings */}
        <ellipse cx={-62} cy={-4} rx={10} ry={16} fill="#E6B293" stroke={LINE} strokeWidth={3.4} />
        <ellipse cx={62} cy={-4} rx={10} ry={16} fill="#E6B293" stroke={LINE} strokeWidth={3.4} />
        <circle cx={-64} cy={22} r={14} fill="none" stroke={SNOOZE.gold} strokeWidth={4.2} />
        <circle cx={64} cy={22} r={14} fill="none" stroke={SNOOZE.gold} strokeWidth={4.2} />

        {/* Warm Sun-Kissed Face */}
        <path
          d="M -61 -36 C -63 14 -45 46 0 54 C 45 46 63 14 61 -36 C 59 -86 36 -110 0 -110 C -36 -110 -59 -86 -61 -36 Z"
          fill="#F0C1A3"
          stroke={LINE}
          strokeWidth={4.2}
        />
        {/* Golden Sunset Cheek Rim */}
        <path d="M 54 -22 C 56 12 42 38 10 47" fill="none" stroke={SNOOZE.goldGlow} strokeWidth={4} strokeLinecap="round" opacity={0.62} />

        {/* Warm Peach Blush */}
        <ellipse cx={-34} cy={13} rx={15} ry={7.5} fill={SNOOZE.terracotta} opacity={blush * 0.36} />
        <ellipse cx={34} cy={13} rx={15} ry={7.5} fill={SNOOZE.terracotta} opacity={blush * 0.36} />

        {/* Expressive Soulful Eyes */}
        {[-27, 27].map((ex, i) => (
          <g key={i} transform={`translate(${ex}, -10)`}>
            {effEye > 0.16 ? (
              <>
                <ellipse cx={0} cy={0} rx={14.5} ry={13 * effEye} fill="#FFFBF5" />
                <ellipse cx={gazeX} cy={gazeY} rx={9.5} ry={10.2 * effEye} fill="#5C3224" />
                <ellipse cx={gazeX} cy={gazeY + 3.5 * effEye} rx={6.5} ry={4 * effEye} fill={SNOOZE.gold} opacity={0.75} />
                <circle cx={gazeX} cy={gazeY} r={4.2 * Math.min(1, effEye + 0.2)} fill={LINE} />
                <circle cx={gazeX - 3.8} cy={gazeY - 4 * effEye} r={3.5} fill="#FFFFFF" />
                <circle cx={gazeX + 3.5} cy={gazeY + 2.5 * effEye} r={1.8} fill="#FFFFFF" opacity={0.9} />
                <path
                  d={`M -16 ${(-6 * effEye).toFixed(1)} Q 0 ${(-18 * effEye).toFixed(1)} 16 ${(-6 * effEye).toFixed(1)}`}
                  fill="none"
                  stroke={LINE}
                  strokeWidth={4.6}
                  strokeLinecap="round"
                />
              </>
            ) : (
              <path
                d={`M -14 0 Q 0 ${mix(9, -11, closedCurve).toFixed(1)} 14 0`}
                fill="none"
                stroke={LINE}
                strokeWidth={4.2}
                strokeLinecap="round"
              />
            )}

            {/* Shimmering Teardrops */}
            {tear > 0.08 && (
              <g opacity={tear}>
                <ellipse cx={0} cy={10} rx={10} ry={3.2} fill="#FFF0C8" opacity={0.85} />
                <path
                  d={`M ${i === 0 ? -4 : 4} 13 Q ${i === 0 ? -8 : 8} ${(22 + (globalSec * 30) % 24).toFixed(1)} ${i === 0 ? -3 : 3} ${(28 + (globalSec * 30) % 24).toFixed(1)}`}
                  fill="none"
                  stroke="#FFF7E2"
                  strokeWidth={3.5}
                  strokeLinecap="round"
                />
              </g>
            )}
          </g>
        ))}

        {/* Brows, Nose & Soft Full Lips */}
        <path
          d={`M -44 ${(-28 + browSad * 8).toFixed(1)} Q -27 ${(-36 - browSad * 2).toFixed(1)} -12 ${(-29 - browSad * 7).toFixed(1)}`}
          fill="none"
          stroke="#3B2029"
          strokeWidth={3.6}
          strokeLinecap="round"
        />
        <path
          d={`M 12 ${(-29 - browSad * 7).toFixed(1)} Q 27 ${(-36 - browSad * 2).toFixed(1)} 44 ${(-28 + browSad * 8).toFixed(1)}`}
          fill="none"
          stroke="#3B2029"
          strokeWidth={3.6}
          strokeLinecap="round"
        />
        <path d="M -2 6 Q 2 11 -1 14" fill="none" stroke="#B88266" strokeWidth={2.5} strokeLinecap="round" />
        <path d={`M -13 ${mouthY} Q 0 ${mouthCtrl.toFixed(1)} 13 ${mouthY}`} fill="none" stroke="#B64B5F" strokeWidth={4} strokeLinecap="round" />

        {/* Flowing 90s Layered Bangs & Hair Highlights */}
        <path
          d="M -68 -38 C -74 -96 -38 -126 0 -126 C 38 -126 74 -96 68 -38 C 56 -56 42 -70 26 -72 C 28 -46 18 -32 6 -28 C 8 -52 0 -74 -12 -78 C -22 -52 -34 -38 -48 -30 C -50 -48 -56 -56 -68 -38 Z"
          fill="#4A2832"
          stroke={LINE}
          strokeWidth={4}
        />
        <path d="M -38 -92 Q 0 -106 42 -88" fill="none" stroke={SNOOZE.peachSoft} strokeWidth={4.5} strokeLinecap="round" opacity={0.55} />
      </g>

      {/* Pose-specific arms */}
      {pose === "armsCrossed" && (
        <g>
          <path d="M -72 118 Q -18 164 46 146" fill="none" stroke="#E9D8F4" strokeWidth={28} strokeLinecap="round" />
          <path d="M -72 118 Q -18 164 46 146" fill="none" stroke={LINE} strokeWidth={4} strokeLinecap="round" />
          <path d="M 72 118 Q 18 174 -46 154" fill="none" stroke="#DFC8EE" strokeWidth={28} strokeLinecap="round" />
          <path d="M 72 118 Q 18 174 -46 154" fill="none" stroke={LINE} strokeWidth={4} strokeLinecap="round" />
        </g>
      )}
      {pose === "wipeTear" && (
        <g>
          <path d="M 70 112 Q 106 72 52 16" fill="none" stroke="#E9D8F4" strokeWidth={26} strokeLinecap="round" />
          <path d="M 70 112 Q 106 72 52 16" fill="none" stroke={LINE} strokeWidth={4} strokeLinecap="round" />
          <circle cx={46} cy={14} r={14} fill="#F0C1A3" stroke={LINE} strokeWidth={3.2} />
        </g>
      )}
      {pose === "reach" && (
        <g>
          <path d="M 70 108 Q 128 118 166 86" fill="none" stroke="#E9D8F4" strokeWidth={26} strokeLinecap="round" />
          <circle cx={170} cy={82} r={14} fill="#F0C1A3" stroke={LINE} strokeWidth={3.2} />
        </g>
      )}
    </g>
  );
};

/**
 * DION — 90s Lofi R&B Anime Love Interest
 * Soft curly dark hair, vintage terracotta-and-cream varsity jacket, gold chain.
 */
export const DionCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  globalSec: number;
  expr?: LofiExpr;
  pose?: "idle" | "reach" | "handNeck";
}> = ({ x, y, scale = 1, flipX = false, globalSec, expr = {}, pose = "idle" }) => {
  const { smile = 0.25, eyeOpen = 0.92, closedCurve = 0.75, browSad = 0, gazeX = 0 } = expr;
  const breath = Math.sin(globalSec * 2.0 + 1.4) * 3.2;
  const mouthCtrl = 25 + smile * 10;

  return (
    <g transform={`translate(${x}, ${(y + breath).toFixed(2)}) scale(${flipX ? -scale : scale}, ${scale})`}>
      {/* Vintage Terracotta & Cream Varsity Jacket */}
      <path
        d="M -86 82 C -106 124 -110 200 -104 278 L 104 278 C 110 200 106 124 86 82 C 56 64 28 58 0 58 C -28 58 -56 64 -86 82 Z"
        fill="#C65543"
        stroke={LINE}
        strokeWidth={4.5}
      />
      {/* Cream Varsity Sleeves */}
      <path d="M -86 82 C -106 124 -110 200 -104 278 L -58 278 L -54 84 Z" fill="#F5E9DC" stroke={LINE} strokeWidth={4} />
      <path d="M 86 82 C 106 124 110 200 104 278 L 58 278 L 54 84 Z" fill="#F5E9DC" stroke={LINE} strokeWidth={4} />
      {/* Inner Warm Cream Tee & Gold Chain */}
      <path d="M -26 60 L 0 118 L 26 60 L 22 276 L -22 276 Z" fill="#2A182D" stroke={LINE} strokeWidth={3.5} />
      <path d="M -22 72 Q 0 106 22 72" fill="none" stroke={SNOOZE.gold} strokeWidth={3.5} />

      {/* Neck */}
      <path d="M -20 32 L -20 74 Q 0 88 20 74 L 20 32 Z" fill="#D59A78" stroke={LINE} strokeWidth={3.8} />

      {/* Head */}
      <g>
        <ellipse cx={-64} cy={-4} rx={10} ry={16} fill="#D59A78" stroke={LINE} strokeWidth={3.5} />
        <ellipse cx={64} cy={-4} rx={10} ry={16} fill="#D59A78" stroke={LINE} strokeWidth={3.5} />
        <path
          d="M -62 -38 C -64 12 -44 48 0 56 C 44 48 64 12 62 -38 C 60 -88 36 -112 0 -112 C -36 -112 -60 -88 -62 -38 Z"
          fill="#E1A886"
          stroke={LINE}
          strokeWidth={4.2}
        />
        <path d="M -56 -22 C -58 10 -42 38 -8 48" fill="none" stroke={SNOOZE.goldGlow} strokeWidth={4} strokeLinecap="round" opacity={0.55} />

        {/* Eyes */}
        {[-27, 27].map((ex, i) => (
          <g key={i} transform={`translate(${ex}, -10)`}>
            {eyeOpen > 0.2 ? (
              <>
                <ellipse cx={0} cy={0} rx={13} ry={10 * eyeOpen} fill="#FFFBF5" />
                <circle cx={gazeX} cy={0} r={6.8} fill="#2A1816" />
                <circle cx={gazeX - 2.4} cy={-2.5} r={2.6} fill="#FFFFFF" />
                <path d="M -15 -6 Q 0 -13 15 -6" fill="none" stroke={LINE} strokeWidth={4.5} strokeLinecap="round" />
              </>
            ) : (
              <path
                d={`M -14 0 Q 0 ${mix(8, -10, closedCurve).toFixed(1)} 14 0`}
                fill="none"
                stroke={LINE}
                strokeWidth={4}
                strokeLinecap="round"
              />
            )}
          </g>
        ))}

        {/* Expressive Brows & Smile */}
        <path
          d={`M -44 ${(-26 + browSad * 6).toFixed(1)} Q -27 -33 -11 ${(-25 - browSad * 6).toFixed(1)}`}
          fill="none"
          stroke={LINE}
          strokeWidth={4.4}
          strokeLinecap="round"
        />
        <path
          d={`M 11 ${(-25 - browSad * 6).toFixed(1)} Q 27 -33 44 ${(-26 + browSad * 6).toFixed(1)}`}
          fill="none"
          stroke={LINE}
          strokeWidth={4.4}
          strokeLinecap="round"
        />
        <path d="M -1 6 L 2 14" fill="none" stroke="#9F6A4F" strokeWidth={2.5} strokeLinecap="round" />
        <path d={`M -14 25 Q 0 ${mouthCtrl.toFixed(1)} 14 25`} fill="none" stroke="#7A3C3A" strokeWidth={3.8} strokeLinecap="round" />

        {/* Soft Textured Curly 90s Hair */}
        <path
          d="M -68 -36 C -80 -64 -72 -106 -44 -120 C -26 -138 14 -140 38 -124 C 68 -116 82 -76 68 -36 C 58 -54 46 -68 28 -68 C 16 -52 -4 -50 -20 -60 C -36 -48 -54 -52 -68 -36 Z"
          fill="#26171F"
          stroke={LINE}
          strokeWidth={4.2}
        />
        <path d="M -38 -104 Q 0 -122 38 -102" fill="none" stroke={SNOOZE.peach} strokeWidth={4} strokeLinecap="round" opacity={0.5} />
      </g>

      {pose === "reach" && (
        <g>
          <path d="M -84 108 Q -138 118 -174 84" fill="none" stroke="#F5E9DC" strokeWidth={28} strokeLinecap="round" />
          <path d="M -84 108 Q -138 118 -174 84" fill="none" stroke={LINE} strokeWidth={4} strokeLinecap="round" />
          <circle cx={-178} cy={80} r={15} fill="#E1A886" stroke={LINE} strokeWidth={3.4} />
        </g>
      )}
    </g>
  );
};

/**
 * GOLDEN-HOUR EMBRACE ART — Dion holding Nadia forehead-to-forehead in warm sunset glow
 */
export const GoldenEmbraceArt: React.FC<{
  x: number;
  y: number;
  scale?: number;
  globalSec: number;
}> = ({ x, y, scale = 1, globalSec }) => {
  const sway = Math.sin(globalSec * 1.6) * 4;
  const hairWave = Math.sin(globalSec * 2.4) * 9;

  return (
    <g transform={`translate(${x}, ${(y + Math.sin(globalSec * 1.9) * 4).toFixed(2)}) scale(${scale})`}>
      <circle cx={0} cy={-24} r={220} fill={SNOOZE.peach} opacity={0.22} />
      <circle cx={0} cy={-30} r={140} fill={SNOOZE.gold} opacity={0.22} />

      {/* DION (Left-Center) leaning forehead softly against Nadia */}
      <g transform={`translate(-46, -20) rotate(${(sway * 0.4).toFixed(2)})`}>
        <path
          d="M -78 72 C -98 124 -102 212 -96 290 L 96 290 C 102 212 96 124 78 72 C 48 54 22 50 0 50 C -22 50 -48 54 -78 72 Z"
          fill="#C65543"
          stroke={LINE}
          strokeWidth={4.5}
        />
        <g transform="rotate(11)">
          <path
            d="M -56 -36 C -58 10 -38 44 0 52 C 38 44 58 10 56 -36 C 54 -84 34 -108 0 -108 C -34 -108 -54 -84 -56 -36 Z"
            fill="#E1A886"
            stroke={LINE}
            strokeWidth={4}
          />
          <path d="M -34 -10 Q -22 -18 -10 -10" fill="none" stroke={LINE} strokeWidth={3.8} strokeLinecap="round" />
          <path d="M 10 -10 Q 22 -18 34 -10" fill="none" stroke={LINE} strokeWidth={3.8} strokeLinecap="round" />
          <path d="M -11 22 Q 0 30 11 22" fill="none" stroke="#7A3C3A" strokeWidth={3.4} strokeLinecap="round" />
          <path
            d="M -62 -32 C -74 -64 -66 -104 -38 -118 C -20 -134 14 -136 36 -120 C 64 -112 76 -74 62 -32 C 48 -54 34 -66 16 -66 C 4 -50 -14 -48 -28 -58 C -42 -48 -52 -52 -62 -32 Z"
            fill="#26171F"
            stroke={LINE}
            strokeWidth={4}
          />
        </g>
      </g>

      {/* NADIA (Right-Center) resting peacefully with happy closed eyes */}
      <g transform={`translate(44, 12) rotate(${(-sway * 0.4).toFixed(2)})`}>
        <path
          d={`M -64 -44 C -94 18 -100 116 ${(-82 + hairWave).toFixed(1)} 214 C -24 234 44 232 ${(90 + hairWave).toFixed(1)} 208 C 106 110 96 12 66 -44 Z`}
          fill="#3B2029"
          stroke={LINE}
          strokeWidth={4.2}
        />
        <path
          d={`M 64 -42 C 94 16 100 106 ${(84 + hairWave).toFixed(1)} 198`}
          fill="none"
          stroke={SNOOZE.gold}
          strokeWidth={5}
          strokeLinecap="round"
          opacity={0.82}
        />
        <path
          d="M -62 68 C -78 112 -82 190 -78 260 L 78 260 C 82 190 78 112 62 68 C 38 54 18 50 0 50 C -18 50 -38 54 -62 68 Z"
          fill="#E9D8F4"
          stroke={LINE}
          strokeWidth={4.2}
        />
        <g transform="rotate(-12)">
          <path
            d="M -54 -34 C -56 10 -38 42 0 50 C 38 42 56 10 54 -34 C 52 -80 32 -102 0 -102 C -32 -102 -52 -80 -54 -34 Z"
            fill="#F0C1A3"
            stroke={LINE}
            strokeWidth={4}
          />
          <circle cx={56} cy={18} r={12} fill="none" stroke={SNOOZE.gold} strokeWidth={3.8} />
          <ellipse cx={-26} cy={10} rx={12} ry={6} fill={SNOOZE.terracotta} opacity={0.32} />
          <ellipse cx={26} cy={10} rx={12} ry={6} fill={SNOOZE.terracotta} opacity={0.32} />
          <path d="M -32 -10 Q -20 -19 -8 -10" fill="none" stroke={LINE} strokeWidth={3.8} strokeLinecap="round" />
          <path d="M 8 -10 Q 20 -19 32 -10" fill="none" stroke={LINE} strokeWidth={3.8} strokeLinecap="round" />
          <path d="M -10 22 Q 0 30 10 22" fill="none" stroke="#B64B5F" strokeWidth={3.5} strokeLinecap="round" />
          <path
            d="M -58 -32 C -64 -84 -32 -114 0 -114 C 32 -114 64 -84 58 -32 C 46 -50 32 -66 16 -68 C 16 -46 6 -34 -8 -28 C -16 -48 -28 -60 -58 -32 Z"
            fill="#4A2832"
            stroke={LINE}
            strokeWidth={3.8}
          />
        </g>
      </g>

      {/* Dion's Cream Varsity Arm Wrapped Warmly Around Nadia */}
      <path
        d="M -96 92 C -32 162 46 164 104 130"
        fill="none"
        stroke="#F5E9DC"
        strokeWidth={34}
        strokeLinecap="round"
      />
      <path
        d="M -96 92 C -32 162 46 164 104 130"
        fill="none"
        stroke={LINE}
        strokeWidth={4}
        strokeLinecap="round"
      />
      <circle cx={106} cy={128} r={16} fill="#E1A886" stroke={LINE} strokeWidth={3.4} />
    </g>
  );
};
