import React from "react";
import { interpolate } from "remotion";
import { FONTS } from "../fonts";
import { ANGIN, anginPulse, EASE, mix, secProg } from "../utils/motion";
import { BagasCharacter } from "./NegoroCharacters";
import {
  DutchTulipProp,
  DutchWindmillProp,
  FrostStars,
  WinterWindParticles,
} from "./NegoroProps";
import { SceneProps } from "./ScenesAct1";

/**
 * SCENE 05 (79.4s - 94.8s):
 * "Ternyata LDR pait tenan / Mboten seindah kembang tulip ning taman"
 * Frost-kissed Dutch Tulip Garden at dusk! Lush rows of crimson & amber tulips sway in the cold
 * wind as Bagas kneels gently by the snowy garden path with falling cyan tears.
 */
export const Scene05TulipGarden: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [78.6, 95.6], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const kneel = secProg(globalSec, 80.0, 86.0, EASE.smooth);
  const pulse = anginPulse(globalSec);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="na05Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#121A34" />
          <stop offset="46%" stopColor="#352B56" />
          <stop offset="80%" stopColor="#7C3C5B" />
          <stop offset="100%" stopColor="#1B1932" />
        </linearGradient>
        <radialGradient id="na05TulipGlow" cx="50%" cy="62%" r="50%">
          <stop offset="0%" stopColor="#FF7890" stopOpacity={0.28 + pulse * 0.1} />
          <stop offset="100%" stopColor="#121A34" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#na05Sky)" />
      <rect width={1080} height={1920} fill="url(#na05TulipGlow)" />
      <FrostStars globalSec={globalSec} count={46} maxY={880} seedOffset={5} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Distant windmill silhouette overlooking the tulip field */}
        <DutchWindmillProp x={865} y={1185} scale={0.62} globalSec={globalSec} spinSpeed={28} />

        {/* Rolling Frosty Tulip Field Hills */}
        <path
          d="M -60 1230 Q 280 1135 580 1190 Q 860 1140 1140 1205 L 1140 1960 L -60 1960 Z"
          fill="#1F2C3D"
          stroke={ANGIN.outline}
          strokeWidth={6.5}
        />

        {/* Rows of Iconic Dutch Crimson & Gold Tulips ("kembang tulip ning taman") */}
        {[120, 235, 345, 735, 845, 960].map((tx, idx) => (
          <DutchTulipProp
            key={tx}
            x={tx}
            y={1285 + (idx % 2) * 28}
            scale={0.95 + (idx % 3) * 0.14}
            color={idx % 3 === 0 ? ANGIN.tulipGold : ANGIN.tulipRed}
            swayOffset={idx * 0.8}
            globalSec={globalSec}
          />
        ))}

        {/* BAGAS kneeling gently amidst the frosted tulip garden */}
        <BagasCharacter
          x={540}
          y={1315}
          scale={1.2}
          globalSec={globalSec}
          kneelBlend={kneel * 0.78}
          leftArmDeg={mix(18, -36, kneel)}
          rightArmDeg={mix(-28, 36, kneel)}
          headTiltDeg={mix(-4, -10, kneel)}
          expression={{
            smile: -0.88,
            eyeOpen: mix(0.95, 0.35, kneel),
            browSad: 1,
            tearAlpha: 1,
            cryStream: 1,
            coldBreath: 0.9,
          }}
        />

        <WinterWindParticles globalSec={globalSec} snowCount={36} petalCount={28} opacity={0.94} />
      </g>
    </svg>
  );
};

/**
 * SCENE 06 (94.8s - 109.2s): EMOTIONAL PEAK
 * "Goblogku, isih sayang awakmu / Ngertia, ra sudi ngancani jaman susahmu"
 * Dramatic snow-and-amber streetlamp confrontation! Bagas stands bathed in warm lamp light
 * amidst swirling crimson tulip petals clutching his glowing cracked chest heart.
 */
export const Scene06GoblogkuSayang: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [94.0, 110.0], [1.0, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const pulse = anginPulse(globalSec);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="na06Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#12122A" />
          <stop offset="46%" stopColor="#3A2044" />
          <stop offset="80%" stopColor="#6E2846" />
          <stop offset="100%" stopColor="#181226" />
        </linearGradient>
        <linearGradient id="na06LampCone" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#FFE6A3" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#FFE6A3" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#na06Sky)" />
      <FrostStars globalSec={globalSec} count={36} maxY={850} seedOffset={6} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Classic European Streetlamp pouring golden spotlight directly over Bagas */}
        <g transform="translate(815, 1265)">
          <polygon points="-290,-620 -240,-620 20,70 -560,70" fill="url(#na06LampCone)" />
          <rect x={-10} y={-645} width={20} height={645} rx={6} fill="#38304D" stroke={ANGIN.outline} strokeWidth={6} />
          <path d="M 0 -640 Q -6 -715 -265 -690" fill="none" stroke={ANGIN.outline} strokeWidth={16} strokeLinecap="round" />
          <circle cx={-265} cy={-665} r={88} fill={ANGIN.gold} opacity={0.28 + pulse * 0.12} />
          <path d="M -292 -682 L -238 -682 L -248 -638 L -282 -638 Z" fill="#FFF3BD" stroke={ANGIN.outline} strokeWidth={5} />
        </g>

        {/* Snowy Cobblestone Boulevard */}
        <rect x={-60} y={1265} width={1200} height={680} fill="#1B172E" />
        <line x1={-60} y1={1265} x2={1140} y2={1265} stroke={ANGIN.outline} strokeWidth={7} />
        <ellipse cx={540} cy={1330} rx={290} ry={30} fill={ANGIN.gold} opacity={0.2} />

        {/* BAGAS clutching his glowing cracked chest heart under the lamp */}
        <BagasCharacter
          x={540}
          y={1315}
          scale={1.24}
          globalSec={globalSec}
          leftArmDeg={-42}
          rightArmDeg={42}
          headTiltDeg={-9}
          chestHeartAlpha={0.95}
          expression={{
            smile: -0.92,
            eyeOpen: 0.35,
            happyClosed: 0,
            browSad: 1,
            tearAlpha: 1,
            cryStream: 1,
            coldBreath: 1,
          }}
        />

        <WinterWindParticles globalSec={globalSec} snowCount={52} petalCount={26} opacity={0.95} />
      </g>
    </svg>
  );
};

/**
 * SCENE 07 (109.2s - 114.2s): HAUNTING SOLO VIOLIN INTERLUDE
 * The storm stills into a tranquil silver-blue Dutch night! The lone windmill turns slowly
 * beneath a glowing crescent moon while a single crimson tulip petal drifts across the sky.
 */
export const Scene07ViolinSigh: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [108.4, 115.0], [1.05, 0.99], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="na07Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#091224" />
          <stop offset="50%" stopColor="#192B4D" />
          <stop offset="86%" stopColor="#2A3E63" />
          <stop offset="100%" stopColor="#0E172A" />
        </linearGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#na07Sky)" />
      <FrostStars globalSec={globalSec} count={72} maxY={1180} seedOffset={7} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Quiet Silver Crescent Moon */}
        <g transform="translate(260, 520)">
          <circle cx={0} cy={0} r={96} fill="#DCEFFF" opacity={0.16} />
          <path d="M 14 -52 A 54 54 0 1 0 54 32 A 42 42 0 1 1 14 -52 Z" fill="#FFF7DF" stroke={ANGIN.outline} strokeWidth={5} />
        </g>

        {/* Quiet Spinning Windmill overlooking calm frozen canal */}
        <DutchWindmillProp x={640} y={1255} scale={1.12} globalSec={globalSec} spinSpeed={18} />

        {/* Calm Shimmering Canal Reflection */}
        <rect x={-60} y={1255} width={1200} height={680} fill="#111C33" />
        <line x1={-60} y1={1255} x2={1140} y2={1255} stroke="#5B78A6" strokeWidth={4} opacity={0.45} />

        <WinterWindParticles globalSec={globalSec} snowCount={36} petalCount={8} opacity={0.78} />
      </g>
    </svg>
  );
};

/**
 * SCENE 08 (114.2s - 124.0s): QUIET PIANO WHISPER OUTRO
 * "Goblogku... isih sayang awakmu..."
 * Intimate snowlit canal railing! Bagas rests a single glowing crimson tulip on the snowy rail,
 * closing his eyes with a bittersweet trembling smile as the final piano chord fades softly out.
 */
export const Scene08PianoOutro: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [113.4, 124.6], [1.05, 0.99], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const peaceFade = secProg(globalSec, 116.5, 121.2, EASE.smooth);
  const epilogueAlpha =
    secProg(globalSec, 121.3, 122.1, EASE.gentleOut) * (1 - secProg(globalSec, 122.9, 123.85, EASE.smooth));

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="na08Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0A1124" />
          <stop offset="48%" stopColor="#192948" />
          <stop offset="84%" stopColor="#2C3D5E" />
          <stop offset="100%" stopColor="#0C1426" />
        </linearGradient>
        <radialGradient id="na08Warm" cx="50%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#FFE49E" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#0A1124" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#na08Sky)" />
      <rect width={1080} height={1920} fill="url(#na08Warm)" />
      <FrostStars globalSec={globalSec} count={64} maxY={1080} seedOffset={8} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Distant twinkling city lights across canal */}
        <rect x={-60} y={1245} width={1200} height={700} fill="#121C33" />
        <rect x={-60} y={1155} width={1200} height={20} fill="#364666" stroke={ANGIN.outline} strokeWidth={5.5} />
        <line x1={-60} y1={1245} x2={1140} y2={1245} stroke={ANGIN.outline} strokeWidth={7} />

        {/* Lone Crimson Dutch Tulip resting peacefully on the snowy canal railing */}
        <DutchTulipProp x={735} y={1255} scale={1.15} color={ANGIN.tulipRed} swayOffset={0.4} globalSec={globalSec} />

        {/* BAGAS closing eyes with a tender tearful bittersweet smile */}
        <BagasCharacter
          x={465}
          y={1315}
          scale={1.2}
          globalSec={globalSec}
          leftArmDeg={18}
          rightArmDeg={-26}
          headTiltDeg={mix(-6, 2, peaceFade)}
          chestHeartAlpha={0.65}
          expression={{
            smile: mix(-0.45, 0.35, peaceFade),
            eyeOpen: mix(0.85, 0.0, peaceFade),
            happyClosed: mix(0.15, 0.45, peaceFade),
            browSad: mix(0.85, 0.35, peaceFade),
            tearAlpha: 0.9,
            cryStream: 0.35 * (1 - peaceFade),
            coldBreath: 0.7,
          }}
        />

        <WinterWindParticles globalSec={globalSec} snowCount={34} petalCount={6} opacity={0.78} />

        {epilogueAlpha > 0.01 && (
          <g transform="translate(540, 1480)" opacity={epilogueAlpha}>
            <text
              x={0}
              y={0}
              textAnchor="middle"
              fontFamily={FONTS.display}
              fill={ANGIN.gold}
              fontSize={34}
              fontWeight={700}
              stroke={ANGIN.outline}
              strokeWidth={7}
              paintOrder="stroke"
            >
              Denny Caknan – Negoro Angin
            </text>
          </g>
        )}
      </g>
    </svg>
  );
};
