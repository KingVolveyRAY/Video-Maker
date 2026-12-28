import React from "react";
import { AKAD, mix } from "../utils/motion";

export interface FolkExpr {
  smile?: number; // -1..1
  openLaugh?: number; // 0..1 joyful open laughing smile!
  eyeOpen?: number; // 0..1
  happyClosed?: number; // 0..1 joyful curved eyes ^_^
  browSad?: number; // 0..1
  gazeX?: number;
  blush?: number;
}

const INK = AKAD.espresso;

/**
 * ARYA — Sunlit Indie-Folk Illustrated Character
 * Tousled warm walnut hair, cream linen shirt with rolled sleeves + olive sage vest.
 */
export const AryaCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  globalSec: number;
  expr?: FolkExpr;
  running?: boolean;
  holdingUmbrella?: boolean;
  holdingBouquet?: boolean;
  holdingRingBox?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  flipX = false,
  globalSec,
  expr = {},
  running = false,
  holdingUmbrella = false,
  holdingBouquet = false,
  holdingRingBox = false,
}) => {
  const {
    smile = 0.65,
    openLaugh = 0,
    eyeOpen = 1,
    happyClosed = 0,
    browSad = 0,
    gazeX = 0,
    blush = 0.35,
  } = expr;

  const runBounce = running ? Math.abs(Math.sin(globalSec * 9.5)) * -24 : Math.sin(globalSec * 2.2) * 3;
  const runLean = running ? 7 + Math.sin(globalSec * 9.5) * 4 : 0;
  const armSwing = running ? Math.sin(globalSec * 9.5) * 34 : 0;
  const legSwing = running ? Math.sin(globalSec * 9.5) * 28 : 0;

  const blinkCycle = (globalSec * 0.25 + 0.15) % 1;
  const blink = blinkCycle > 0.96 ? Math.sin(((blinkCycle - 0.96) / 0.04) * Math.PI) : 0;
  const effEye = happyClosed > 0.5 ? 0 : Math.max(0, eyeOpen * (1 - blink * 0.92));

  return (
    <g
      transform={`translate(${x}, ${(y + runBounce).toFixed(2)}) rotate(${runLean.toFixed(2)}) scale(${flipX ? -scale : scale}, ${scale})`}
    >
      {/* Animated Running Legs when running in the sunlit meadow! */}
      {running && (
        <g>
          <g transform={`translate(-22, 240) rotate(${legSwing.toFixed(1)})`}>
            <rect x={-16} y={0} width={32} height={86} rx={14} fill="#5C4435" stroke={INK} strokeWidth={4} />
            <ellipse cx={6} cy={90} rx={22} ry={11} fill="#FAF4E8" stroke={INK} strokeWidth={3.5} />
          </g>
          <g transform={`translate(22, 240) rotate(${(-legSwing).toFixed(1)})`}>
            <rect x={-16} y={0} width={32} height={86} rx={14} fill="#4D372B" stroke={INK} strokeWidth={4} />
            <ellipse cx={6} cy={90} rx={22} ry={11} fill="#FAF4E8" stroke={INK} strokeWidth={3.5} />
          </g>
        </g>
      )}

      {/* Back Swing Arm (Running) */}
      {running && (
        <g transform={`translate(-66, 98) rotate(${(-armSwing).toFixed(1)})`}>
          <path d="M 0 0 Q -26 52 -10 102" fill="none" stroke="#F8F0E2" strokeWidth={24} strokeLinecap="round" />
          <path d="M 0 0 Q -26 52 -10 102" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <circle cx={-10} cy={104} r={13} fill="#F2C8AC" stroke={INK} strokeWidth={3.2} />
        </g>
      )}

      {/* Torso: Cream Linen Shirt + Sage Olive Vest */}
      <path
        d="M -78 80 C -96 122 -100 194 -94 264 L 94 264 C 100 194 96 122 78 80 C 52 64 26 58 0 58 C -26 58 -52 64 -78 80 Z"
        fill="#F8F0E2"
        stroke={INK}
        strokeWidth={4.5}
      />
      {/* Sage Olive Folk Vest Overlay */}
      <path
        d="M -56 66 L -60 264 L 60 264 L 56 66 L 26 60 L 0 116 L -26 60 Z"
        fill={AKAD.olive}
        stroke={INK}
        strokeWidth={4}
      />
      {/* Wooden Vest Buttons */}
      <circle cx={0} cy={154} r={5} fill={AKAD.paperWarm} stroke={INK} strokeWidth={2} />
      <circle cx={0} cy={196} r={5} fill={AKAD.paperWarm} stroke={INK} strokeWidth={2} />

      {/* Neck */}
      <path d="M -18 32 L -18 72 Q 0 84 18 72 L 18 32 Z" fill="#E8BA9C" stroke={INK} strokeWidth={3.8} />

      {/* Head */}
      <g>
        <ellipse cx={-63} cy={-4} rx={10} ry={16} fill="#E8BA9C" stroke={INK} strokeWidth={3.4} />
        <ellipse cx={63} cy={-4} rx={10} ry={16} fill="#E8BA9C" stroke={INK} strokeWidth={3.4} />
        <path
          d="M -61 -38 C -63 12 -44 46 0 54 C 44 46 63 12 61 -38 C 59 -88 36 -110 0 -110 C -36 -110 -59 -88 -61 -38 Z"
          fill="#F4CCB1"
          stroke={INK}
          strokeWidth={4.2}
        />

        {/* Warm Sunlit Blush */}
        <ellipse cx={-34} cy={13} rx={13} ry={6.5} fill={AKAD.terracotta} opacity={blush * 0.34} />
        <ellipse cx={34} cy={13} rx={13} ry={6.5} fill={AKAD.terracotta} opacity={blush * 0.34} />

        {/* Eyes */}
        {[-26, 26].map((ex, i) => (
          <g key={i} transform={`translate(${ex}, -10)`}>
            {effEye > 0.18 ? (
              <>
                <ellipse cx={0} cy={0} rx={12.5} ry={11.5 * effEye} fill="#FFFDF9" />
                <circle cx={gazeX} cy={0} r={7} fill="#3C251B" />
                <circle cx={gazeX - 2.4} cy={-2.5} r={2.6} fill="#FFFFFF" />
                <path d="M -14 -7 Q 0 -14 14 -7" fill="none" stroke={INK} strokeWidth={4.2} strokeLinecap="round" />
              </>
            ) : (
              <path
                d={`M -14 2 Q 0 ${mix(8, -14, happyClosed).toFixed(1)} 14 2`}
                fill="none"
                stroke={INK}
                strokeWidth={4.2}
                strokeLinecap="round"
              />
            )}
          </g>
        ))}

        {/* Brows & Nose */}
        <path
          d={`M -41 ${(-28 + browSad * 6).toFixed(1)} Q -26 -35 -11 ${(-27 - browSad * 6).toFixed(1)}`}
          fill="none"
          stroke="#4A3024"
          strokeWidth={4}
          strokeLinecap="round"
        />
        <path
          d={`M 11 ${(-27 - browSad * 6).toFixed(1)} Q 26 -35 41 ${(-28 + browSad * 6).toFixed(1)}`}
          fill="none"
          stroke="#4A3024"
          strokeWidth={4}
          strokeLinecap="round"
        />
        <path d="M -2 6 L 2 13" fill="none" stroke="#B68367" strokeWidth={2.5} strokeLinecap="round" />

        {/* Joyful Open Laugh or Gentle Smile */}
        {openLaugh > 0.3 ? (
          <path
            d="M -18 20 Q 0 22 18 20 C 16 42 -16 42 -18 20 Z"
            fill="#C86258"
            stroke={INK}
            strokeWidth={3.4}
          />
        ) : (
          <path
            d={`M -14 24 Q 0 ${(24 + smile * 11).toFixed(1)} 14 24`}
            fill="none"
            stroke="#82463A"
            strokeWidth={3.8}
            strokeLinecap="round"
          />
        )}

        {/* Warm Walnut Tousled Hair */}
        <path
          d="M -67 -34 C -75 -92 -40 -128 2 -128 C 46 -128 75 -90 67 -34 C 55 -54 38 -72 14 -76 C 8 -58 -6 -46 -24 -42 C -36 -56 -52 -58 -67 -34 Z"
          fill="#4E3325"
          stroke={INK}
          strokeWidth={4}
        />
        <path d="M -32 -96 Q 4 -110 38 -92" fill="none" stroke={AKAD.honeyBright} strokeWidth={4} strokeLinecap="round" opacity={0.48} />
      </g>

      {/* Front Running Arm reaching out toward Kina */}
      {running && (
        <g transform={`translate(66, 98) rotate(${armSwing.toFixed(1)})`}>
          <path d="M 0 0 Q 34 38 56 62" fill="none" stroke="#F8F0E2" strokeWidth={24} strokeLinecap="round" />
          <path d="M 0 0 Q 34 38 56 62" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <circle cx={58} cy={64} r={13} fill="#F4CCB1" stroke={INK} strokeWidth={3.2} />
        </g>
      )}

      {/* Honey-Yellow "Payung Teduh" Umbrella Held Overhead */}
      {holdingUmbrella && (
        <g transform="translate(82, 48)">
          <line x1={0} y1={110} x2={0} y2={-235} stroke="#593B2B" strokeWidth={7} strokeLinecap="round" />
          <path d="M 0 110 Q 0 132 -18 130" fill="none" stroke="#593B2B" strokeWidth={7} strokeLinecap="round" />
          {/* Big Warm Honey-Yellow Dome */}
          <path
            d="M -215 -140 C -195 -270 195 -270 215 -140 Q 145 -162 105 -140 Q 52 -162 0 -140 Q -52 -162 -105 -140 Q -145 -162 -215 -140 Z"
            fill={AKAD.honeyBright}
            stroke={INK}
            strokeWidth={5}
          />
          <path d="M 0 -240 C -75 -215 -105 -170 -105 -140" fill="none" stroke={AKAD.honey} strokeWidth={4} />
          <path d="M 0 -240 C 75 -215 105 -170 105 -140" fill="none" stroke={AKAD.honey} strokeWidth={4} />
          <circle cx={0} cy={-246} r={7} fill={AKAD.terracotta} stroke={INK} strokeWidth={3} />
          <circle cx={0} cy={92} r={14} fill="#F4CCB1" stroke={INK} strokeWidth={3.2} />
        </g>
      )}

      {/* White Jasmine & Eucalyptus Bouquet */}
      {holdingBouquet && (
        <g transform="translate(88, 150) rotate(12)">
          <polygon points="-24,18 24,18 8,92 -8,92" fill="#E6D2B5" stroke={INK} strokeWidth={3.5} />
          <ellipse cx={-22} cy={4} rx={12} ry={22} fill={AKAD.sage} stroke={INK} strokeWidth={3} transform="rotate(-24 -22 4)" />
          <ellipse cx={22} cy={4} rx={12} ry={22} fill={AKAD.sage} stroke={INK} strokeWidth={3} transform="rotate(24 22 4)" />
          <circle cx={-12} cy={-4} r={15} fill={AKAD.white} stroke={INK} strokeWidth={3} />
          <circle cx={14} cy={-2} r={15} fill={AKAD.white} stroke={INK} strokeWidth={3} />
          <circle cx={0} cy={-16} r={16} fill={AKAD.white} stroke={INK} strokeWidth={3} />
          <circle cx={0} cy={-16} r={5} fill={AKAD.honeyBright} />
        </g>
      )}

      {/* Open Velvet Proposal Ring Box with Sparkling Golden Ring! */}
      {holdingRingBox && (
        <g transform="translate(94, 134)">
          <path d="M -42 18 L -14 4" fill="none" stroke="#F8F0E2" strokeWidth={24} strokeLinecap="round" />
          <path d="M -42 18 L -14 4" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          {/* Velvet Lid Open */}
          <rect x={-26} y={-56} width={56} height={38} rx={9} fill="#7B3538" stroke={INK} strokeWidth={3.5} />
          {/* Box Base */}
          <rect x={-28} y={-20} width={60} height={34} rx={8} fill="#5E2427" stroke={INK} strokeWidth={3.5} />
          {/* Gleaming Gold Ring + Diamond Sparkle */}
          <circle cx={2} cy={-28} r={14} fill="none" stroke={AKAD.honeyBright} strokeWidth={5} />
          <polygon points="2,-50 10,-40 2,-33 -6,-40" fill="#FFFDF9" stroke={INK} strokeWidth={2} />
          <circle cx={2} cy={-42} r={26} fill={AKAD.honeyBright} opacity={0.32} />
        </g>
      )}
    </g>
  );
};

/**
 * KINA — Sunlit Botanical Illustrated Character
 * Flowing chestnut hair with sage ribbon & white jasmine blossom, ivory-peach sundress.
 */
export const KinaCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  globalSec: number;
  expr?: FolkExpr;
  running?: boolean;
  handsToMouth?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  flipX = false,
  globalSec,
  expr = {},
  running = false,
  handsToMouth = false,
}) => {
  const {
    smile = 0.7,
    openLaugh = 0,
    eyeOpen = 1,
    happyClosed = 0,
    browSad = 0,
    gazeX = 0,
    blush = 0.45,
  } = expr;

  const runBounce = running ? Math.abs(Math.sin(globalSec * 9.5 + 1.2)) * -24 : Math.sin(globalSec * 2.4 + 0.6) * 3;
  const runLean = running ? 6 + Math.sin(globalSec * 9.5 + 1.2) * 4 : 0;
  const hairFloat = Math.sin(globalSec * (running ? 8.5 : 2.3)) * (running ? 16 : 6);
  const legSwing = running ? Math.sin(globalSec * 9.5 + 1.2) * 26 : 0;

  const blinkCycle = (globalSec * 0.27 + 0.55) % 1;
  const blink = blinkCycle > 0.96 ? Math.sin(((blinkCycle - 0.96) / 0.04) * Math.PI) : 0;
  const effEye = happyClosed > 0.5 ? 0 : Math.max(0, eyeOpen * (1 - blink * 0.92));

  return (
    <g
      transform={`translate(${x}, ${(y + runBounce).toFixed(2)}) rotate(${runLean.toFixed(2)}) scale(${flipX ? -scale : scale}, ${scale})`}
    >
      {/* Animated Running Legs when running in the sunlit meadow! */}
      {running && (
        <g>
          <g transform={`translate(-20, 240) rotate(${legSwing.toFixed(1)})`}>
            <rect x={-13} y={0} width={26} height={82} rx={12} fill="#F2C9AE" stroke={INK} strokeWidth={3.8} />
            <ellipse cx={6} cy={86} rx={20} ry={10} fill={AKAD.terracotta} stroke={INK} strokeWidth={3.5} />
          </g>
          <g transform={`translate(20, 240) rotate(${(-legSwing).toFixed(1)})`}>
            <rect x={-13} y={0} width={26} height={82} rx={12} fill="#E7B99C" stroke={INK} strokeWidth={3.8} />
            <ellipse cx={6} cy={86} rx={20} ry={10} fill={AKAD.terracotta} stroke={INK} strokeWidth={3.5} />
          </g>
        </g>
      )}

      {/* Flowing Sunlit Back Hair + Fluttering Sage Ribbon Tails */}
      <path
        d={`M -74 -54 C -106 12 -114 110 ${(-94 + hairFloat).toFixed(1)} 214 C -36 236 42 236 ${(98 + hairFloat).toFixed(1)} 210 C 114 108 104 10 74 -54 Z`}
        fill="#4A2F24"
        stroke={INK}
        strokeWidth={4.5}
      />
      <path
        d={`M -54 -62 Q ${(-94 - hairFloat * 0.8).toFixed(1)} -10 ${(-106 - hairFloat).toFixed(1)} 48`}
        fill="none"
        stroke={AKAD.sage}
        strokeWidth={11}
        strokeLinecap="round"
      />

      {/* Flowy Ivory-Peach Botanical Sundress */}
      <path
        d="M -66 78 C -86 124 -94 196 -92 264 L 92 264 C 94 196 86 124 66 78 C 44 64 24 58 0 58 C -24 58 -44 64 -66 78 Z"
        fill="#FFF6E8"
        stroke={INK}
        strokeWidth={4.5}
      />
      {/* Delicate Terracotta-Rose Waist Sash */}
      <rect x={-76} y={168} width={152} height={24} rx={8} fill={AKAD.rose} stroke={INK} strokeWidth={3.5} />

      {/* Neck */}
      <path d="M -16 34 L -16 74 Q 0 86 16 74 L 16 34 Z" fill="#F2C8AE" stroke={INK} strokeWidth={3.6} />

      {/* Head */}
      <g>
        <ellipse cx={-60} cy={-4} rx={10} ry={15} fill="#F2C8AE" stroke={INK} strokeWidth={3.4} />
        <ellipse cx={60} cy={-4} rx={10} ry={15} fill="#F2C8AE" stroke={INK} strokeWidth={3.4} />
        <path
          d="M -59 -36 C -61 12 -44 45 0 53 C 44 45 61 12 59 -36 C 57 -84 35 -108 0 -108 C -35 -108 -57 -84 -59 -36 Z"
          fill="#FAD8C2"
          stroke={INK}
          strokeWidth={4.2}
        />

        {/* Warm Rosy Blush */}
        <ellipse cx={-34} cy={13} rx={15} ry={7.5} fill={AKAD.rose} opacity={blush * 0.44} />
        <ellipse cx={34} cy={13} rx={15} ry={7.5} fill={AKAD.rose} opacity={blush * 0.44} />

        {/* Expressive Sparkling Eyes */}
        {[-26, 26].map((ex, i) => (
          <g key={i} transform={`translate(${ex}, -10)`}>
            {effEye > 0.18 ? (
              <>
                <ellipse cx={0} cy={0} rx={14} ry={13 * effEye} fill="#FFFDF9" />
                <ellipse cx={gazeX} cy={0} rx={9} ry={10 * effEye} fill="#4E2D1E" />
                <circle cx={gazeX} cy={0} r={4} fill={INK} />
                <circle cx={gazeX - 3.6} cy={-3.8 * effEye} r={3.4} fill="#FFFFFF" />
                <circle cx={gazeX + 3.2} cy={2.6 * effEye} r={1.8} fill="#FFFFFF" />
                <path
                  d={`M -16 ${(-6 * effEye).toFixed(1)} Q 0 ${(-17 * effEye).toFixed(1)} 16 ${(-6 * effEye).toFixed(1)}`}
                  fill="none"
                  stroke={INK}
                  strokeWidth={4.5}
                  strokeLinecap="round"
                />
              </>
            ) : (
              <path
                d={`M -14 2 Q 0 ${mix(8, -15, happyClosed).toFixed(1)} 14 2`}
                fill="none"
                stroke={INK}
                strokeWidth={4.2}
                strokeLinecap="round"
              />
            )}
          </g>
        ))}

        {/* Brows & Nose */}
        <path
          d={`M -41 ${(-28 + browSad * 7).toFixed(1)} Q -26 -35 -11 ${(-27 - browSad * 6).toFixed(1)}`}
          fill="none"
          stroke="#4A2F24"
          strokeWidth={3.6}
          strokeLinecap="round"
        />
        <path
          d={`M 11 ${(-27 - browSad * 6).toFixed(1)} Q 26 -35 41 ${(-28 + browSad * 7).toFixed(1)}`}
          fill="none"
          stroke="#4A2F24"
          strokeWidth={3.6}
          strokeLinecap="round"
        />
        <path d="M -2 6 Q 2 11 -1 14" fill="none" stroke="#C59277" strokeWidth={2.4} strokeLinecap="round" />

        {/* Laughing Open Smile or Soft Smile */}
        {openLaugh > 0.3 ? (
          <path
            d="M -17 19 Q 0 21 17 19 C 15 41 -15 41 -17 19 Z"
            fill="#D96B6B"
            stroke={INK}
            strokeWidth={3.4}
          />
        ) : (
          <path
            d={`M -13 24 Q 0 ${(24 + smile * 11).toFixed(1)} 13 24`}
            fill="none"
            stroke="#A65252"
            strokeWidth={3.6}
            strokeLinecap="round"
          />
        )}

        {/* Front Curtain Bangs + White Jasmine Blossom Behind Ear */}
        <path
          d="M -66 -36 C -70 -92 -36 -120 0 -120 C 36 -120 70 -92 66 -36 C 54 -54 40 -68 24 -70 C 26 -46 16 -32 4 -28 C 6 -50 -2 -70 -14 -74 C -24 -50 -36 -36 -48 -30 C -50 -48 -56 -56 -66 -36 Z"
          fill="#593A2C"
          stroke={INK}
          strokeWidth={4}
        />
        {/* Delicate White Jasmine (Melati) Hairpin */}
        <g transform="translate(54, -42)">
          <circle cx={0} cy={-9} r={8} fill={AKAD.white} stroke={INK} strokeWidth={2.5} />
          <circle cx={9} cy={0} r={8} fill={AKAD.white} stroke={INK} strokeWidth={2.5} />
          <circle cx={0} cy={9} r={8} fill={AKAD.white} stroke={INK} strokeWidth={2.5} />
          <circle cx={-9} cy={0} r={8} fill={AKAD.white} stroke={INK} strokeWidth={2.5} />
          <circle cx={0} cy={0} r={5} fill={AKAD.honeyBright} />
        </g>
      </g>

      {/* Joyful Gasping Hands to Mouth During Proposal! */}
      {handsToMouth && (
        <g>
          <path d="M -64 112 Q -52 68 -18 42" fill="none" stroke="#FFF6E8" strokeWidth={22} strokeLinecap="round" />
          <path d="M 64 112 Q 52 68 18 42" fill="none" stroke="#FFF6E8" strokeWidth={22} strokeLinecap="round" />
          <circle cx={-16} cy={38} r={14} fill="#FAD8C2" stroke={INK} strokeWidth={3.2} />
          <circle cx={16} cy={38} r={14} fill="#FAD8C2" stroke={INK} strokeWidth={3.2} />
        </g>
      )}
    </g>
  );
};

/**
 * BOTANICAL EMBRACE ART — Arya & Kina Embracing Under Warm Sunlight
 */
export const BotanicalEmbraceArt: React.FC<{
  x: number;
  y: number;
  scale?: number;
  globalSec: number;
}> = ({ x, y, scale = 1, globalSec }) => {
  const sway = Math.sin(globalSec * 1.7) * 4;
  const hairWave = Math.sin(globalSec * 2.4) * 7;

  return (
    <g transform={`translate(${x}, ${(y + Math.sin(globalSec * 2.0) * 3.5).toFixed(2)}) scale(${scale})`}>
      <circle cx={0} cy={-24} r={210} fill={AKAD.honeyBright} opacity={0.28} />
      <circle cx={0} cy={-24} r={135} fill={AKAD.white} opacity={0.35} />

      {/* ARYA (Left-Center) */}
      <g transform={`translate(-45, -20) rotate(${(sway * 0.4).toFixed(2)})`}>
        <path
          d="M -78 72 C -96 122 -100 206 -94 284 L 94 284 C 100 206 96 122 78 72 C 48 54 22 50 0 50 C -22 50 -48 54 -78 72 Z"
          fill={AKAD.olive}
          stroke={INK}
          strokeWidth={4.5}
        />
        <g transform="rotate(10)">
          <path
            d="M -56 -36 C -58 10 -38 44 0 52 C 38 44 58 10 56 -36 C 54 -84 34 -108 0 -108 C -34 -108 -54 -84 -56 -36 Z"
            fill="#F4CCB1"
            stroke={INK}
            strokeWidth={4}
          />
          <path d="M -34 -10 Q -22 -19 -10 -10" fill="none" stroke={INK} strokeWidth={3.8} strokeLinecap="round" />
          <path d="M 10 -10 Q 22 -19 34 -10" fill="none" stroke={INK} strokeWidth={3.8} strokeLinecap="round" />
          <path d="M -11 22 Q 0 30 11 22" fill="none" stroke="#82463A" strokeWidth={3.4} strokeLinecap="round" />
          <path
            d="M -62 -32 C -70 -88 -36 -124 4 -124 C 46 -124 70 -86 62 -32 C 48 -54 34 -68 16 -72 C 12 -50 2 -36 -12 -32 C -22 -52 -36 -60 -62 -32 Z"
            fill="#4E3325"
            stroke={INK}
            strokeWidth={4}
          />
        </g>
      </g>

      {/* KINA (Right-Center) */}
      <g transform={`translate(44, 12) rotate(${(-sway * 0.4).toFixed(2)})`}>
        <path
          d={`M -62 -44 C -90 18 -96 116 ${(-80 + hairWave).toFixed(1)} 210 C -24 230 42 228 ${(86 + hairWave).toFixed(1)} 204 C 102 108 92 12 64 -44 Z`}
          fill="#4A2F24"
          stroke={INK}
          strokeWidth={4.2}
        />
        <path
          d="M -62 68 C -78 112 -82 188 -78 258 L 78 258 C 82 188 78 112 62 68 C 38 54 18 50 0 50 C -18 50 -38 54 -62 68 Z"
          fill="#FFF6E8"
          stroke={INK}
          strokeWidth={4.2}
        />
        <g transform="rotate(-12)">
          <path
            d="M -54 -34 C -56 10 -38 42 0 50 C 38 42 56 10 54 -34 C 52 -80 32 -102 0 -102 C -32 -102 -52 -80 -54 -34 Z"
            fill="#FAD8C2"
            stroke={INK}
            strokeWidth={4}
          />
          <ellipse cx={-26} cy={10} rx={12} ry={6} fill={AKAD.rose} opacity={0.38} />
          <ellipse cx={26} cy={10} rx={12} ry={6} fill={AKAD.rose} opacity={0.38} />
          <path d="M -32 -10 Q -20 -19 -8 -10" fill="none" stroke={INK} strokeWidth={3.8} strokeLinecap="round" />
          <path d="M 8 -10 Q 20 -19 32 -10" fill="none" stroke={INK} strokeWidth={3.8} strokeLinecap="round" />
          <path d="M -10 22 Q 0 30 10 22" fill="none" stroke="#A65252" strokeWidth={3.4} strokeLinecap="round" />
          <path
            d="M -58 -32 C -64 -84 -32 -114 0 -114 C 32 -114 64 -84 58 -32 C 46 -50 32 -66 16 -68 C 16 -46 6 -34 -8 -28 C -16 -48 -28 -60 -58 -32 Z"
            fill="#593A2C"
            stroke={INK}
            strokeWidth={3.8}
          />
          {/* White Jasmine Blossom */}
          <circle cx={46} cy={-38} r={9} fill={AKAD.white} stroke={INK} strokeWidth={2.5} />
          <circle cx={46} cy={-38} r={3.5} fill={AKAD.honeyBright} />
        </g>
      </g>

      {/* Arya's Linen Arm Wrapped Warmly Around Kina */}
      <path
        d="M -94 92 C -32 162 46 164 104 130"
        fill="none"
        stroke="#F8F0E2"
        strokeWidth={34}
        strokeLinecap="round"
      />
      <path
        d="M -94 92 C -32 162 46 164 104 130"
        fill="none"
        stroke={INK}
        strokeWidth={4}
        strokeLinecap="round"
      />
      <circle cx={106} cy={128} r={16} fill="#F4CCB1" stroke={INK} strokeWidth={3.4} />
    </g>
  );
};
