import React from "react";
import { interpolate } from "remotion";
import { FONTS } from "../fonts";
import { clamp01, EASE, mix, rockPulse, secProg, US_PALETTE } from "../utils/motion";
import { DamarCharacter, KiranaCharacter } from "./UntukSiapaCharacters";
import {
  BloomingRoseProp,
  CandleFlameProp,
  ContinuousEmbers,
  GlowingWorldOrb,
  StarryBackdrop,
  SwirlingPetals,
} from "./UntukSiapaProps";
import { SceneProps } from "./ScenesPartA";

/**
 * SCENE 07 (111.5s - 121.0s): EXPLOSIVE CHORUS PART 1
 * "Jika bisa menghilangkan lara / Kembali merekah seperti bunga"
 * Sweeping scarlet-gold sunrise burst! Giant crimson-coral rose unfolds petal-by-petal
 * as Kirana smiles radiantly healed amidst swirling rose petals.
 */
export const Scene07Bunga: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [110.8, 122.0], [1.0, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const bloomProg = secProg(globalSec, 111.5, 119.5, EASE.gentleOut);
  const pulse = rockPulse(globalSec);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="us07Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#26132E" />
          <stop offset="38%" stopColor="#6D2647" />
          <stop offset="72%" stopColor="#C95264" />
          <stop offset="94%" stopColor="#F2A477" />
          <stop offset="100%" stopColor="#3B1A33" />
        </linearGradient>
        <radialGradient id="us07Sun" cx="50%" cy="44%" r="54%">
          <stop offset="0%" stopColor="#FFF4C2" stopOpacity={0.55 + pulse * 0.14} />
          <stop offset="55%" stopColor="#FF859D" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#26132E" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#us07Sky)" />
      <rect width={1080} height={1920} fill="url(#us07Sun)" />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Giant Unfolding Scarlet-Coral Rose ("kembali merekah seperti bunga") */}
        <BloomingRoseProp x={540} y={765} scale={1.55} globalSec={globalSec} bloom={bloomProg} />

        {/* Radiant Meadow Hill */}
        <path
          d="M -60 1315 Q 540 1230 1140 1320 L 1140 1960 L -60 1960 Z"
          fill="#2E1A36"
          stroke={US_PALETTE.outline}
          strokeWidth={7}
        />

        {/* KIRANA blooming radiantly in golden light */}
        <KiranaCharacter
          x={540}
          y={1315}
          scale={1.18}
          globalSec={globalSec}
          nyalaGlow={0.95}
          roseBloom={0.45 + bloomProg * 0.55}
          leftArmDeg={mix(18, 42, bloomProg)}
          rightArmDeg={mix(-18, -42, bloomProg)}
          expression={{
            smile: 1.0,
            eyeOpen: 0,
            happyClosed: 1,
            browSad: 0,
            blushAlpha: 0.92,
          }}
        />

        <SwirlingPetals globalSec={globalSec} count={34} opacity={0.94} speedMult={1.25} direction="up" />
        <ContinuousEmbers globalSec={globalSec} count={34} opacity={0.9} speed={74} />
      </g>
    </svg>
  );
};

/**
 * SCENE 08 (121.0s - 131.0s): EXPLOSIVE CHORUS PART 2
 * "Usah mengingatku pernah ada / Karena kuyakin ku tak berharga"
 * Stormy crimson-violet cliffside! Wind sweeps petals & ash sparks past Damar standing
 * alone as his dark shadow dissolves into ember sparks behind him.
 */
export const Scene08Bayangan: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [120.2, 132.0], [1.02, 1.11], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const fadeShadow = secProg(globalSec, 121.5, 130.0, EASE.smooth);
  const pulse = rockPulse(globalSec);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="us08Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#140D24" />
          <stop offset="45%" stopColor="#3D1A3E" />
          <stop offset="78%" stopColor="#7A2444" />
          <stop offset="100%" stopColor="#1B0E24" />
        </linearGradient>
        <radialGradient id="us08Storm" cx="50%" cy="54%" r="50%">
          <stop offset="0%" stopColor="#FF6B88" stopOpacity={0.32 + pulse * 0.14} />
          <stop offset="60%" stopColor="#631C3A" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#140D24" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#us08Sky)" />
      <rect width={1080} height={1920} fill="url(#us08Storm)" />
      <StarryBackdrop globalSec={globalSec} count={36} maxY={900} opacity={0.55} seedOffset={8} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Dramatic sweeping wind streaks */}
        <g stroke="#FFB8C6" strokeLinecap="round" fill="none" opacity={0.22 + pulse * 0.1}>
          <path d={`M -60 ${760 + Math.sin(globalSec * 3) * 20} Q 480 680 1160 735`} strokeWidth={5} />
          <path d={`M -60 ${935 + Math.cos(globalSec * 2.8) * 18} Q 540 885 1160 920`} strokeWidth={4} />
        </g>

        {/* Cliff Edge Ground */}
        <path
          d="M -60 1320 Q 260 1235 560 1270 Q 840 1245 1140 1335 L 1140 1960 L -60 1960 Z"
          fill="#1B122B"
          stroke={US_PALETTE.outline}
          strokeWidth={7}
        />

        {/* Dissolving ghost-echo shadow of Damar drifting backward into sparks ("usah mengingatku") */}
        <DamarCharacter
          x={540 - fadeShadow * 115}
          y={1308 - fadeShadow * 28}
          scale={1.18}
          globalSec={globalSec}
          opacity={mix(0.42, 0.04, fadeShadow)}
          headTiltDeg={-10}
          showGroundShadow={false}
          expression={{ smile: -0.9, eyeOpen: 0.2, browSad: 1 }}
        />

        {/* Foreground DAMAR crying out into the wind ("ku tak berharga") */}
        <DamarCharacter
          x={540}
          y={1315}
          scale={1.22}
          globalSec={globalSec}
          leftArmDeg={mix(22, -40, fadeShadow)}
          rightArmDeg={mix(-22, 40, fadeShadow)}
          headTiltDeg={-11}
          bodyLeanDeg={2.5}
          expression={{
            smile: -0.95,
            eyeOpen: 0.25,
            happyClosed: 0,
            browSad: 1,
            tearAlpha: 1,
            cryStream: 1,
          }}
        />

        <SwirlingPetals globalSec={globalSec} count={32} opacity={0.88} speedMult={1.65} direction="wind" />
        <ContinuousEmbers globalSec={globalSec} count={38} opacity={0.92} speed={88} />
      </g>
    </svg>
  );
};

/**
 * SCENE 09 (131.0s - 148.5s): SOARING VOCALIZE CLIMAX
 * "Aa-aa-aa / Tak berharga / Aa-aa-aa"
 * Grand emotional tempest! Sweeping skyward camera over Damar on the cliff ridge under
 * blazing crimson-gold meteors while Kirana's peaceful smiling vision glows high above the clouds.
 */
export const Scene09Badai: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [130.2, 149.5], [1.0, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const camY = interpolate(globalSec, [130.2, 149.5], [20, -34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const pulse = rockPulse(globalSec);
  const reachSky = secProg(globalSec, 131.5, 142.0, EASE.smooth);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="us09Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#160E2C" />
          <stop offset="38%" stopColor="#4F1E46" />
          <stop offset="72%" stopColor="#A63552" />
          <stop offset="100%" stopColor="#1E102B" />
        </linearGradient>
        <radialGradient id="us09PeakGlow" cx="50%" cy="40%" r="52%">
          <stop offset="0%" stopColor="#FFE196" stopOpacity={0.36 + pulse * 0.16} />
          <stop offset="55%" stopColor="#F0546E" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#160E2C" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#us09Sky)" />
      <rect width={1080} height={1920} fill="url(#us09PeakGlow)" />
      <StarryBackdrop globalSec={globalSec} count={56} maxY={1100} seedOffset={9} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, ${-960 + camY})`}>
        {/* Blazing golden-crimson meteors streaking across the sky */}
        {[0, 1, 2, 3].map((i) => {
          const cycle = (((globalSec * 0.42 + i * 0.25) % 1) + 1) % 1;
          const mx = mix(-120, 1220, cycle);
          const my = 460 + i * 110 + cycle * 140;
          const op = Math.sin(cycle * Math.PI) * 0.85;
          return (
            <g key={i} transform={`translate(${mx}, ${my})`} opacity={op}>
              <line x1={-150} y1={-22} x2={0} y2={0} stroke={US_PALETTE.flameGold} strokeWidth={5.5} strokeLinecap="round" opacity={0.7} />
              <circle cx={0} cy={0} r={8} fill="#FFFDF0" />
            </g>
          );
        })}

        {/* High Glowing Distant Memory Vision of Kirana smiling peacefully in the sunlit clouds */}
        <g transform="translate(540, 685)" opacity={0.44 + pulse * 0.12}>
          <circle cx={0} cy={-40} r={190} fill="#FFE6A8" opacity={0.22} />
          <KiranaCharacter
            x={0}
            y={95}
            scale={0.86}
            globalSec={globalSec}
            nyalaGlow={0.95}
            roseBloom={1}
            showGroundShadow={false}
            expression={{ smile: 1, eyeOpen: 0, happyClosed: 1, browSad: 0 }}
          />
        </g>

        {/* Cliff Ridge */}
        <path
          d="M -60 1320 Q 320 1245 540 1268 Q 820 1242 1140 1328 L 1140 1980 L -60 1980 Z"
          fill="#1B122C"
          stroke={US_PALETTE.outline}
          strokeWidth={7}
        />

        {/* DAMAR gazing upward with arms opening into the cathartic storm */}
        <DamarCharacter
          x={540}
          y={1315}
          scale={1.2}
          globalSec={globalSec}
          leftArmDeg={mix(24, 58, reachSky)}
          rightArmDeg={mix(-24, -125, reachSky)}
          headTiltDeg={mix(2, 12, reachSky)}
          expression={{
            smile: -0.82,
            eyeOpen: 0.45,
            happyClosed: 0,
            browSad: 1,
            tearAlpha: 1,
            cryStream: 1,
            gazeY: -12,
          }}
        />

        <SwirlingPetals globalSec={globalSec} count={40} opacity={0.94} speedMult={1.75} direction="wind" />
        <ContinuousEmbers globalSec={globalSec} count={44} opacity={0.95} speed={96} />
      </g>
    </svg>
  );
};

/**
 * SCENE 10 (148.5s - 166.2s): FINAL CATHARSIS
 * "Pernah kau beri semua / Pernah kau ambil dunia / Tanpa pernah kubertanya"
 * Surreal cosmic stage: a glowing miniature world ("dunia") rests gently above Damar's
 * outstretched palms, then slowly rises away out of reach into the velvet cosmos!
 */
export const Scene10Dunia: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [147.8, 167.2], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  // World floats cleanly above his reach on "Pernah kau beri semua", then lifts away on "ambil dunia"!
  const takeWorld = secProg(globalSec, 153.5, 165.2, EASE.smooth);
  const worldY = mix(785, 555, takeWorld) + Math.sin(globalSec * 2.1) * 8;
  const worldScale = mix(1.18, 0.88, takeWorld);
  const pulse = rockPulse(globalSec);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="us10Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#090D22" />
          <stop offset="44%" stopColor="#211D4C" />
          <stop offset="78%" stopColor="#4E2654" />
          <stop offset="100%" stopColor="#120F24" />
        </linearGradient>
        <radialGradient id="us10WorldGlow" cx="50%" cy="42%" r="52%">
          <stop offset="0%" stopColor="#FFD684" stopOpacity={0.34 + pulse * 0.1} />
          <stop offset="55%" stopColor="#E94E6B" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#090D22" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#us10Sky)" />
      <rect width={1080} height={1920} fill="url(#us10WorldGlow)" />
      <StarryBackdrop globalSec={globalSec} count={78} maxY={1280} seedOffset={10} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Glowing Miniature World ("dunia") drifting upward out of his palms */}
        <GlowingWorldOrb
          x={540}
          y={worldY}
          scale={worldScale}
          globalSec={globalSec}
          glow={1 - takeWorld * 0.25}
        />

        {/* Glowing stardust tether stretching thinly as the world leaves */}
        <line
          x1={540}
          y1={worldY + 95 * worldScale}
          x2={540}
          y2={1060}
          stroke={US_PALETTE.flameGold}
          strokeWidth={4}
          strokeDasharray="10 12"
          opacity={clamp01(1 - takeWorld * 0.75) * 0.65}
        />

        {/* Cosmic Horizon Ground */}
        <path
          d="M -60 1320 Q 540 1245 1140 1325 L 1140 1980 L -60 1980 Z"
          fill="#15122B"
          stroke={US_PALETTE.outline}
          strokeWidth={7}
        />

        {/* DAMAR reaching both arms skyward toward the departing world */}
        <DamarCharacter
          x={540}
          y={1315}
          scale={1.2}
          globalSec={globalSec}
          leftArmDeg={mix(132, 146, takeWorld)}
          rightArmDeg={mix(-132, -146, takeWorld)}
          headTiltDeg={mix(4, 12, takeWorld)}
          expression={{
            smile: -0.78,
            eyeOpen: 1,
            browSad: 1,
            tearAlpha: 1,
            cryStream: 1,
            gazeY: -12,
          }}
        />

        <ContinuousEmbers globalSec={globalSec} count={42} opacity={0.9} speed={68} />
      </g>
    </svg>
  );
};

/**
 * SCENE 11 (166.2s - 180.8s): HUSHED PIANO CODA
 * "Untuk siapa? / Untuk siapa?"
 * Visual bookend return to Scene 01's quiet blue-black room! The storm has vanished;
 * only one fragile warm candle flickers on the desk beside a fallen crimson rose petal
 * while Damar sits quietly in blue moonlight asking the whispered question.
 */
export const Scene11UntukSiapa: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [165.4, 181.8], [1.06, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const quietDim = secProg(globalSec, 174.5, 181.2, EASE.smooth);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="us11Wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0A0D19" />
          <stop offset="50%" stopColor="#151A2E" />
          <stop offset="86%" stopColor="#1F1E34" />
          <stop offset="100%" stopColor="#0C0D18" />
        </linearGradient>
        <radialGradient id="us11CandleGlow" cx="58%" cy="62%" r="44%">
          <stop offset="0%" stopColor="#FFB84D" stopOpacity={0.3 * (1 - quietDim * 0.45)} />
          <stop offset="100%" stopColor="#0A0D19" stopOpacity="0" />
        </radialGradient>
        <clipPath id="us11WinClip">
          <rect x={-276} y={-226} width={552} height={432} rx={18} />
        </clipPath>
      </defs>

      <rect width={1080} height={1920} fill="url(#us11Wall)" />
      <rect width={1080} height={1920} fill="url(#us11CandleGlow)" />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Quiet Moonlit Window (Bookend match to Scene 01!) */}
        <g transform="translate(540, 690)">
          <rect x={-280} y={-230} width={560} height={440} rx={22} fill="#0E1328" stroke={US_PALETTE.outline} strokeWidth={8} />
          <g clipPath="url(#us11WinClip)">
            <g transform="translate(-540, -240)">
              <StarryBackdrop globalSec={globalSec} count={28} maxY={460} seedOffset={11} />
            </g>
          </g>
          <g transform="translate(155, -110)">
            <circle cx={0} cy={0} r={54} fill="#FFE9B5" opacity={0.14} />
            <path d="M 8 -34 A 36 36 0 1 0 36 22 A 28 28 0 1 1 8 -34 Z" fill="#FFF3CF" stroke={US_PALETTE.outline} strokeWidth={4} />
          </g>
          <line x1={0} y1={-230} x2={0} y2={210} stroke={US_PALETTE.outline} strokeWidth={8} />
          <line x1={-280} y1={-15} x2={280} y2={-15} stroke={US_PALETTE.outline} strokeWidth={8} />
          <path d="M -292 -236 L -222 -236 Q -246 -20 -265 220 L -292 220 Z" fill="#232742" stroke={US_PALETTE.outline} strokeWidth={5.5} />
          <path d="M 292 -236 L 222 -236 Q 246 -20 265 220 L 292 220 Z" fill="#232742" stroke={US_PALETTE.outline} strokeWidth={5.5} />
        </g>

        {/* DAMAR seated naturally behind the desk gazing at the dimming candle */}
        <DamarCharacter
          x={415}
          y={1345}
          scale={1.18}
          globalSec={globalSec}
          sitBlend={0.45}
          leftArmDeg={20}
          rightArmDeg={-22}
          headTiltDeg={-8}
          showGroundShadow={false}
          expression={{
            smile: -0.58,
            eyeOpen: mix(0.85, 0.2, quietDim),
            happyClosed: 0,
            browSad: 0.92,
            tearAlpha: 1,
            cryStream: 0.75 * (1 - quietDim * 0.4),
            gazeX: 14,
            gazeY: 6,
          }}
        />

        {/* Quiet Desk in foreground */}
        <rect x={-40} y={1205} width={1160} height={740} fill="#141222" />
        <rect x={60} y={1180} width={960} height={36} rx={10} fill="#3E2F3E" stroke={US_PALETTE.outline} strokeWidth={7} />

        {/* Lone flickering candle slowly dimming */}
        <CandleFlameProp
          x={665}
          y={1168}
          scale={1.15}
          globalSec={globalSec}
          flameStrength={mix(0.75, 0.32, quietDim)}
        />
        <path
          d="M 555 1172 C 572 1160 594 1168 584 1180 C 570 1186 552 1180 555 1172 Z"
          fill={US_PALETTE.rose}
          stroke={US_PALETTE.outline}
          strokeWidth={3.5}
        />

        <ContinuousEmbers globalSec={globalSec} count={14} opacity={0.45} speed={22} />
      </g>
    </svg>
  );
};

/**
 * SCENE 12 (180.8s - 190.0s): DYING PIANO ECHOES & EPILOGUE
 * Close-up serene frame of the single candle extinguishing gently into a drifting golden-silver
 * ribbon of smoke beside the rose petal, with the closing title fading out cleanly to silence.
 */
export const Scene12Epilogue: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [180.0, 190.6], [1.0, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const flameFade = 1 - secProg(globalSec, 181.2, 185.0, EASE.smooth);
  const outroTextAlpha =
    secProg(globalSec, 181.6, 183.4, EASE.gentleOut) * (1 - secProg(globalSec, 187.4, 189.6, EASE.smooth));

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="us12Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#090B16" />
          <stop offset="55%" stopColor="#14182C" />
          <stop offset="100%" stopColor="#090B15" />
        </linearGradient>
        <radialGradient id="us12Glow" cx="50%" cy="56%" r="44%">
          <stop offset="0%" stopColor="#FFB84D" stopOpacity={0.28 * flameFade + 0.05} />
          <stop offset="100%" stopColor="#090B16" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#us12Sky)" />
      <rect width={1080} height={1920} fill="url(#us12Glow)" />
      <StarryBackdrop globalSec={globalSec} count={52} maxY={1180} opacity={0.78} seedOffset={12} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Minimal dark wooden surface */}
        <rect x={-40} y={1205} width={1160} height={740} fill="#11101E" />
        <line x1={-40} y1={1205} x2={1120} y2={1205} stroke={US_PALETTE.outline} strokeWidth={7} />

        {/* Hero Candle softly extinguishing into rising smoke wisp */}
        <CandleFlameProp x={540} y={1188} scale={1.75} globalSec={globalSec} flameStrength={flameFade} />

        {/* Two crimson rose petals resting beside the candle */}
        <path
          d="M 412 1196 C 436 1180 468 1190 452 1206 C 434 1216 406 1208 412 1196 Z"
          fill={US_PALETTE.rose}
          stroke={US_PALETTE.outline}
          strokeWidth={4}
        />
        <path
          d="M 636 1202 C 656 1190 680 1198 668 1212 C 654 1218 632 1212 636 1202 Z"
          fill={US_PALETTE.roseBright}
          stroke={US_PALETTE.outline}
          strokeWidth={3.8}
        />

        {/* Poetic Closing Title */}
        {outroTextAlpha > 0.01 && (
          <g transform="translate(540, 1460)" opacity={outroTextAlpha}>
            <text
              x={0}
              y={0}
              textAnchor="middle"
              fontFamily={FONTS.display}
              fill={US_PALETTE.flameGold}
              fontSize={42}
              fontWeight={700}
              letterSpacing="0.08em"
              stroke={US_PALETTE.outline}
              strokeWidth={7}
              paintOrder="stroke"
            >
              “Untuk siapa?”
            </text>
            <text
              x={0}
              y={46}
              textAnchor="middle"
              fontFamily={FONTS.subtitle}
              fill={US_PALETTE.cream}
              fontSize={24}
              fontWeight={700}
              letterSpacing="0.08em"
              opacity={0.86}
            >
              For Revenge – Untuk Siapa?
            </text>
          </g>
        )}

        <ContinuousEmbers globalSec={globalSec} count={18} opacity={0.4} speed={24} />
      </g>
    </svg>
  );
};
