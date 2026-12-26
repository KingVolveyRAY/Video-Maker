import React from "react";
import { interpolate } from "remotion";
import { EASE, mix, PULANG, pulangPulse, secProg } from "../utils/motion";
import { HomeFigureCharacter, KaiCharacter } from "./PulangCharacters";
import {
  CozyHomeCottage,
  ForestRain,
  GoldenCompassProp,
  GuidingFireflies,
  GuidingVoiceRibbons,
  PulangStars,
} from "./PulangProps";

export interface SceneProps {
  globalSec: number;
}

/**
 * SCENE 01 (0.0s - 15.4s): CHORUS 1A — "Indah suaranya memintaku pulang / memintaku kembali"
 * Stormy twilight pine forest! Rain pours over weary Kai until a sweeping warm golden voice
 * ribbon & beacon beam breaks through the trees from the right, lifting his gaze with hope.
 */
export const Scene01CallInForest: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [-0.8, 16.4], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const hopeLift = secProg(globalSec, 2.2, 13.0, EASE.smooth);
  const pulse = pulangPulse(globalSec);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="pl01Sky" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#0C1726" />
          <stop offset="50%" stopColor="#1B3249" />
          <stop offset="84%" stopColor="#2F4D5A" />
          <stop offset="100%" stopColor="#101B28" />
        </linearGradient>
        <radialGradient id="pl01Beacon" cx="85%" cy="42%" r="54%">
          <stop offset="0%" stopColor="#FFF5BE" stopOpacity={0.55 * hopeLift + pulse * 0.12} />
          <stop offset="55%" stopColor="#F59E42" stopOpacity={0.22 * hopeLift} />
          <stop offset="100%" stopColor="#0C1726" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pl01LightRay" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE8A3" stopOpacity={0.44 * hopeLift} />
          <stop offset="100%" stopColor="#FFE8A3" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#pl01Sky)" />
      <rect width={1080} height={1920} fill="url(#pl01Beacon)" />
      <PulangStars globalSec={globalSec} count={42} maxY={900} seedOffset={1} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Tall Misty Forest Pines */}
        <g fill="#122334" opacity={0.92}>
          <polygon points="85,1270 165,680 245,1270" />
          <polygon points="225,1270 290,770 355,1270" />
          <polygon points="725,1270 795,740 865,1270" />
          <polygon points="860,1270 945,650 1030,1270" />
        </g>

        {/* Diagonal Warm Guiding Sunbeam breaking through the dark forest */}
        <polygon points="810,360 1120,360 640,1320 260,1320" fill="url(#pl01LightRay)" />

        {/* Guiding Golden Voice Ribbons ("Indah suaranya memintaku pulang") */}
        <GuidingVoiceRibbons globalSec={globalSec} yCenter={855} opacity={0.35 + hopeLift * 0.65} />

        {/* Forest Trail Ground */}
        <path
          d="M -60 1280 Q 320 1235 540 1265 Q 810 1235 1140 1285 L 1140 1960 L -60 1960 Z"
          fill="#152333"
          stroke={PULANG.outline}
          strokeWidth={7}
        />
        <ellipse cx={540} cy={1330} rx={270} ry={28} fill={PULANG.gold} opacity={0.14 + hopeLift * 0.14} />

        {/* KAI looking up from exhaustion toward the warm golden voice calling him home */}
        <KaiCharacter
          x={435}
          y={1315}
          scale={1.2}
          globalSec={globalSec}
          leftArmDeg={mix(18, 26, hopeLift)}
          rightArmDeg={mix(-18, -76, hopeLift)}
          headTiltDeg={mix(-10, 8, hopeLift)}
          expression={{
            smile: mix(-0.72, 0.25, hopeLift),
            eyeOpen: 1,
            browSad: mix(0.95, 0.35, hopeLift),
            tearAlpha: 0.9,
            cryStream: 0.7 * (1 - hopeLift * 0.4),
            gazeX: 14,
            gazeY: mix(8, -8, hopeLift),
          }}
        />

        <ForestRain globalSec={globalSec} count={48} opacity={0.44 * (1 - hopeLift * 0.45)} />
        <GuidingFireflies globalSec={globalSec} count={32} opacity={0.4 + hopeLift * 0.6} speed={56} />
      </g>
    </svg>
  );
};

/**
 * SCENE 02 (15.4s - 30.1s): CHORUS 1B
 * "Tak ada tempat seindah rumah / Tak ada tempat seindah di sana / Aku mencari, terus mencari arah"
 * Kai lifts his glowing Golden Compass as a warm distant Cottage silhouette illuminates on the ridge!
 */
export const Scene02CompassHome: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [14.6, 31.0], [1.0, 1.075], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const lockBearing = secProg(globalSec, 16.0, 25.5, EASE.smooth);
  const needleAngle = mix(-145, 36, lockBearing);
  const walkStart = secProg(globalSec, 22.8, 29.8, EASE.smooth);
  const kaiX = mix(360, 465, walkStart);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="pl02Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0E1B2E" />
          <stop offset="48%" stopColor="#1E3552" />
          <stop offset="80%" stopColor="#46556B" />
          <stop offset="100%" stopColor="#152030" />
        </linearGradient>
        <radialGradient id="pl02HomeGlow" cx="76%" cy="54%" r="44%">
          <stop offset="0%" stopColor="#FFD880" stopOpacity="0.46" />
          <stop offset="60%" stopColor="#E68A5C" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#0E1B2E" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#pl02Sky)" />
      <rect width={1080} height={1920} fill="url(#pl02HomeGlow)" />
      <PulangStars globalSec={globalSec} count={52} maxY={950} seedOffset={2} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Distant Hills with Glowing Home Cottage perched peacefully on the right ridge */}
        <path
          d="M -60 1205 Q 240 1125 520 1175 Q 780 1065 1140 1150 L 1140 1320 L -60 1320 Z"
          fill="#1B2A40"
        />
        <CozyHomeCottage x={805} y={1102} scale={0.72} globalSec={globalSec} />

        {/* Foreground Hillside Path */}
        <path
          d="M -60 1285 Q 340 1235 660 1275 Q 920 1255 1140 1300 L 1140 1960 L -60 1960 Z"
          fill="#182538"
          stroke={PULANG.outline}
          strokeWidth={7}
        />

        {/* Giant Floating Symbolic Golden Compass guiding Kai ("terus mencari arah") */}
        <GoldenCompassProp
          x={520}
          y={755 + Math.sin(globalSec * 2.1) * 9}
          scale={1.38}
          globalSec={globalSec}
          needleDeg={needleAngle}
          glow={0.95}
        />

        {/* KAI beginning his journey toward Home */}
        <KaiCharacter
          x={kaiX}
          y={1315}
          scale={1.18}
          globalSec={globalSec}
          walkBlend={secProg(globalSec, 22.6, 24.0, EASE.smooth)}
          leftArmDeg={22}
          rightArmDeg={-58}
          headTiltDeg={5}
          expression={{
            smile: mix(-0.1, 0.35, lockBearing),
            eyeOpen: 1,
            browSad: mix(0.55, 0.25, lockBearing),
            tearAlpha: 0.72,
            gazeX: 14,
            gazeY: -4,
          }}
        />

        <GuidingFireflies globalSec={globalSec} count={36} opacity={0.86} speed={58} />
      </g>
    </svg>
  );
};

/**
 * SCENE 03 (30.1s - 44.8s): CHORUS 2A
 * "Indah suaranya memintaku pulang / Indah suaranya memintaku kembali"
 * Winding lantern-lit hillside road! Warm glowing hanging lanterns illuminate one by one
 * along the path as Kai walks steadily forward following the golden ribbon of voice.
 */
export const Scene03LanternRoad: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [29.3, 45.8], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const strideProg = secProg(globalSec, 30.0, 45.2, EASE.dreamy);
  const kaiX = mix(275, 675, strideProg);
  const pulse = pulangPulse(globalSec);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="pl03Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#122138" />
          <stop offset="46%" stopColor="#264060" />
          <stop offset="78%" stopColor="#6D576B" />
          <stop offset="100%" stopColor="#1A2236" />
        </linearGradient>
        <radialGradient id="pl03Glow" cx="62%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#FFE196" stopOpacity={0.38 + pulse * 0.1} />
          <stop offset="100%" stopColor="#122138" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#pl03Sky)" />
      <rect width={1080} height={1920} fill="url(#pl03Glow)" />
      <PulangStars globalSec={globalSec} count={46} maxY={900} seedOffset={3} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Distant hills */}
        <path
          d="M -60 1235 Q 280 1090 560 1175 Q 840 1080 1140 1190 L 1140 1320 L -60 1320 Z"
          fill="#222F48"
        />

        {/* Winding Country Road */}
        <rect x={-60} y={1255} width={1200} height={680} fill="#1E273B" />
        <line x1={-60} y1={1255} x2={1140} y2={1255} stroke={PULANG.outline} strokeWidth={7} />
        <ellipse cx={540} cy={1330} rx={380} ry={26} fill={PULANG.gold} opacity={0.14} />

        {/* Three Warm Guiding Wooden Lantern Posts lining the road */}
        {[225, 560, 895].map((lx, idx) => {
          const lit = secProg(globalSec, 30.5 + idx * 3.8, 32.5 + idx * 3.8, EASE.gentleOut);
          return (
            <g key={lx} transform={`translate(${lx}, 1260)`}>
              <rect x={-9} y={-500} width={18} height={500} rx={5} fill="#463844" stroke={PULANG.outline} strokeWidth={5.5} />
              <line x1={0} y1={-475} x2={46} y2={-475} stroke={PULANG.outline} strokeWidth={10} strokeLinecap="round" />
              <g transform={`translate(42, -445) rotate(${Math.sin(globalSec * 2.1 + idx) * 4})`}>
                <circle cx={0} cy={14} r={78} fill={PULANG.gold} opacity={0.28 * lit + 0.1} />
                <rect x={-20} y={0} width={40} height={46} rx={10} fill="#FFF2B8" stroke={PULANG.outline} strokeWidth={5} opacity={0.45 + lit * 0.55} />
                <path d="M -26 2 Q 0 -16 26 2 Z" fill="#463844" stroke={PULANG.outline} strokeWidth={4.5} />
              </g>
            </g>
          );
        })}

        <GuidingVoiceRibbons globalSec={globalSec} yCenter={875} opacity={0.78} />

        {/* KAI walking purposefully along the lantern road toward Home */}
        <KaiCharacter
          x={kaiX}
          y={1315}
          scale={1.18}
          globalSec={globalSec}
          walkBlend={1}
          runIntensity={0.28}
          headTiltDeg={4}
          expression={{
            smile: 0.42,
            eyeOpen: 1,
            browSad: 0.25,
            tearAlpha: 0.6,
            gazeX: 12,
          }}
        />

        <GuidingFireflies globalSec={globalSec} count={38} opacity={0.92} speed={62} />
      </g>
    </svg>
  );
};

/**
 * SCENE 04 (44.8s - 59.8s): CHORUS 2B
 * "Tak ada tempat seindah rumah / Tak ada tempat seindah di sana / Aku mencari, terus mencari arah"
 * Kai pauses on a misty high ridge looking up at a warm golden Memory Halo showing the welcoming
 * Home silhouette & glowing cottage, renewing his strength before the Light Bridge!
 */
export const Scene04WarmMemories: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [44.0, 60.8], [1.0, 1.085], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const memoryRise = secProg(globalSec, 45.2, 53.0, EASE.gentleOut);
  const pulse = pulangPulse(globalSec);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="pl04Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#16233E" />
          <stop offset="44%" stopColor="#354A6E" />
          <stop offset="78%" stopColor="#8A5F6B" />
          <stop offset="100%" stopColor="#1E2538" />
        </linearGradient>
        <radialGradient id="pl04Halo" cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#FFF2BF" stopOpacity={0.46 + pulse * 0.1} />
          <stop offset="60%" stopColor="#F09459" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#16233E" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#pl04Sky)" />
      <rect width={1080} height={1920} fill="url(#pl04Halo)" />
      <PulangStars globalSec={globalSec} count={46} maxY={850} seedOffset={4} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Radiant Golden Home Memory Medallion floating cleanly above Kai */}
        <g transform="translate(540, 690)" opacity={0.35 + memoryRise * 0.65}>
          <circle cx={0} cy={0} r={260} fill={PULANG.gold} opacity={0.16} />
          <circle cx={0} cy={0} r={215} fill="#FFEAB0" opacity={0.24} stroke="#FFF6D6" strokeWidth={4} strokeDasharray="12 10" />
          <CozyHomeCottage x={-40} y={102} scale={0.74} globalSec={globalSec} />
          <HomeFigureCharacter
            x={96}
            y={128}
            scale={0.78}
            globalSec={globalSec}
            facing={-1}
            opacity={0.94}
          />
        </g>

        {/* High Misty Hilltop */}
        <path
          d="M -60 1310 Q 280 1245 540 1270 Q 820 1240 1140 1315 L 1140 1960 L -60 1960 Z"
          fill="#1B263B"
          stroke={PULANG.outline}
          strokeWidth={7}
        />

        {/* KAI looking skyward at the memory of Home, hand over heart */}
        <KaiCharacter
          x={540}
          y={1318}
          scale={1.2}
          globalSec={globalSec}
          leftArmDeg={20}
          rightArmDeg={44}
          headTiltDeg={6}
          expression={{
            smile: 0.45,
            eyeOpen: 1,
            browSad: 0.3,
            tearAlpha: 0.85,
            cryStream: 0.45,
            gazeY: -10,
          }}
        />

        <GuidingFireflies globalSec={globalSec} count={40} opacity={0.92} speed={64} />
      </g>
    </svg>
  );
};
