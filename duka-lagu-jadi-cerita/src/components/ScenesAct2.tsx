import React from "react";
import { interpolate } from "remotion";
import { FONTS } from "../fonts";
import { beatWave, clamp01, DUKA, EASE, mix, secProg } from "../utils/motion";
import { ArkaCharacter, NadiaCharacter } from "./DukaCharacters";
import {
  ContinuousClouds,
  ContinuousStars,
  CrescentMoon,
  DriftingFeathers,
  FloatingStardust,
  GlassHeartProp,
  MemoryFrameCard,
} from "./DukaProps";
import { SceneProps } from "./ScenesAct1";

/**
 * SCENE 06 (53.3s - 67.6s):
 * "Hingga ku takkan bisa / Tuk terbang tinggi lagi / Dan mencari bintang / Yang dapat menggantikanmu"
 * Expansive velvet cosmos above the ridge. Arka tries gently to lift off on his bruised wing,
 * settles softly back to earth, and gazes up as Nadia's starlight constellation illuminates the sky.
 */
export const Scene06SearchStars: React.FC<SceneProps> = ({ globalSec }) => {
  // Smooth continuous upward tilt into the cosmos
  const camY = interpolate(globalSec, [52.6, 68.4], [28, -42], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const camScale = interpolate(globalSec, [52.6, 68.4], [1.02, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });

  // Gentle hopeless attempt to lift off (54.2s -> 59.5s) then settle softly onto hill
  const liftUp =
    secProg(globalSec, 54.0, 56.8, EASE.gentleOut) * (1 - secProg(globalSec, 57.2, 60.4, EASE.smooth));
  const reachStar = secProg(globalSec, 60.2, 65.4, EASE.smooth);
  const constellationGlow = secProg(globalSec, 62.6, 66.8, EASE.smooth);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s06Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#090D22" />
          <stop offset="45%" stopColor="#1B1F4A" />
          <stop offset="80%" stopColor="#32285D" />
          <stop offset="100%" stopColor="#16122E" />
        </linearGradient>
        <radialGradient id="s06CosmosGlow" cx="50%" cy="34%" r="48%">
          <stop offset="0%" stopColor="#FFD26E" stopOpacity={0.14 + constellationGlow * 0.28} />
          <stop offset="55%" stopColor="#6D54A8" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#090D22" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#s06Sky)" />
      <rect width={1080} height={1920} fill="url(#s06CosmosGlow)" />
      <ContinuousStars globalSec={globalSec} count={76} maxY={1240} seedOffset={6} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, ${-960 + camY})`}>
        {/* Drifting Shooting / Passing Stars ("mencari bintang") */}
        {[0, 1, 2].map((i) => {
          const cycle = ((globalSec * 0.26 + i * 0.34) % 1 + 1) % 1;
          const sx = mix(-80, 1180, cycle);
          const sy = 500 + i * 115 + Math.sin(cycle * Math.PI) * -50;
          const op = Math.sin(cycle * Math.PI) * 0.78;
          return (
            <g key={i} transform={`translate(${sx}, ${sy})`} opacity={op}>
              <line x1={-110} y1={14} x2={0} y2={0} stroke="#CBE4FF" strokeWidth={4} strokeLinecap="round" opacity={0.55} />
              <circle cx={0} cy={0} r={6} fill="#FFFDF5" />
            </g>
          );
        })}

        {/* NADIA'S GOLDEN CONSTELLATION forming above ("yang dapat menggantikanmu") */}
        <g transform="translate(540, 620)" opacity={0.22 + constellationGlow * 0.78}>
          {/* Glowing starlight constellation lines tracing a radiant heart & 5-point star */}
          <path
            d="M 0 -55 L -95 -105 L -165 -20 L -90 85 L 0 155 L 90 85 L 165 -20 L 95 -105 Z"
            fill="none"
            stroke={DUKA.gold}
            strokeWidth={3.5}
            strokeDasharray="10 9"
            opacity={0.75}
          />
          {/* Constellation stars */}
          {[
            [0, -55, 8],
            [-95, -105, 6],
            [-165, -20, 7],
            [-90, 85, 6],
            [0, 155, 9],
            [90, 85, 6],
            [165, -20, 7],
            [95, -105, 6],
          ].map(([cx, cy, r], idx) => (
            <g key={idx} transform={`translate(${cx}, ${cy})`}>
              <circle cx={0} cy={0} r={r * 2.8} fill={DUKA.gold} opacity={0.26} />
              <circle cx={0} cy={0} r={r} fill="#FFF8DC" />
            </g>
          ))}
          {/* Center radiant signature star (matching Nadia's hairpin!) */}
          <g transform={`translate(0, 18) scale(${0.85 + constellationGlow * 0.4})`}>
            <circle cx={0} cy={0} r={58} fill={DUKA.gold} opacity={0.25} />
            <polygon
              points="0,-38 11,-12 38,-12 16,6 24,33 0,17 -24,33 -16,6 -38,-12 -11,-12"
              fill={DUKA.gold}
              stroke="#FFF9E0"
              strokeWidth={3}
              strokeLinejoin="round"
            />
          </g>
        </g>

        {/* Quiet Dark Ridge Ground */}
        <path
          d="M -60 1335 Q 290 1248 540 1278 Q 810 1245 1140 1340 L 1140 1980 L -60 1980 Z"
          fill="#181534"
          stroke={DUKA.outline}
          strokeWidth={7}
        />

        {/* ARKA gazing skyward with bruised wings, reaching toward Nadia's constellation */}
        <ArkaCharacter
          x={540}
          y={1315 - liftUp * 56}
          scale={1.16}
          globalSec={globalSec}
          wingAlpha={1}
          wingSpread={mix(0.65, 0.92, liftUp)}
          wingCrack={0.95}
          wingDroop={mix(0.85, 0.35, liftUp)}
          wingBrokenRight={0.95}
          leftArmDeg={mix(22, 34, liftUp)}
          rightArmDeg={mix(-20, -138, reachStar)}
          headTiltDeg={mix(-4, 12, reachStar)}
          showGroundShadow={liftUp < 0.8}
          expression={{
            smile: -0.58,
            eyeOpen: 1,
            browSad: 0.86,
            tearAlpha: 0.9,
            cryStream: 0.55,
            gazeX: 2,
            gazeY: mix(-6, -14, reachStar),
          }}
        />

        <DriftingFeathers globalSec={globalSec} count={14} opacity={0.65} goldenGlow={0.4} direction="down" />
      </g>
    </svg>
  );
};

/**
 * SCENE 07 (67.6s - 81.9s): CHORUS PART 1
 * "Sampai kini masih kucoba / Tuk terjaga dari mimpiku / Yang buatku tak sadar / Bahwa kau bukan lagi milikku"
 * Ethereal dreamscape of floating lavender-gold clouds! Arka walks gently toward a radiant dream
 * apparition of Nadia — right as he reaches out, she dissolves softly into swirling stardust
 * and the clouds reveal the lonely moonlit bench.
 */
export const Scene07WakingDream: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [66.9, 82.7], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });

  // Walk gently toward dream Nadia (67.6s -> 74.2s)
  const walkStep = secProg(globalSec, 67.6, 74.0, EASE.smooth);
  const walkBlend =
    secProg(globalSec, 67.4, 68.8, EASE.smooth) * (1 - secProg(globalSec, 73.0, 74.4, EASE.smooth));
  const arkaX = mix(300, 448, walkStep);
  const reachAmt = secProg(globalSec, 72.2, 75.8, EASE.smooth);

  // Dream Nadia dissolves smoothly into stardust on "tak sadar / bahwa kau bukan lagi milikku" (75.0s - 80.5s)
  const dissolve = secProg(globalSec, 74.8, 80.2, EASE.smooth);
  const nadiaOpacity = mix(0.95, 0.0, dissolve);
  const nadiaDriftX = mix(710, 795, dissolve);
  const nadiaDriftY = mix(1235, 1145, dissolve);
  const wakeBenchAlpha = secProg(globalSec, 77.2, 81.2, EASE.smooth);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s07Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1A1940" />
          <stop offset="48%" stopColor="#3B2E6E" />
          <stop offset="80%" stopColor="#65437E" />
          <stop offset="100%" stopColor="#1E183C" />
        </linearGradient>
        <radialGradient id="s07DreamGlow" cx="65%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#FFE196" stopOpacity={0.44 * (1 - dissolve * 0.8)} />
          <stop offset="65%" stopColor="#C478B8" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#1A1940" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#s07Sky)" />
      <rect width={1080} height={1920} fill="url(#s07DreamGlow)" />
      <ContinuousStars globalSec={globalSec} count={54} maxY={1100} seedOffset={7} />
      <CrescentMoon x={215} y={465} scale={1.04} globalSec={globalSec} glowOpacity={0.28} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Dream Cloud Floor slowly parting into moonlit quiet bench */}
        <g opacity={1 - wakeBenchAlpha * 0.45}>
          <path
            d="M -80 1280 Q 120 1195 310 1245 Q 520 1175 740 1240 Q 940 1185 1160 1275 L 1160 1960 L -80 1960 Z"
            fill="#473A78"
            stroke={DUKA.outline}
            strokeWidth={6}
          />
          <path
            d="M -80 1335 Q 240 1275 540 1320 Q 820 1270 1160 1345 L 1160 1960 L -80 1960 Z"
            fill="#2B224F"
          />
        </g>

        {/* Quiet Moonlit Empty Bench emerging smoothly as dream dissolves */}
        {wakeBenchAlpha > 0.02 && (
          <g transform="translate(690, 1265)" opacity={wakeBenchAlpha * 0.9}>
            <rect x={-160} y={-145} width={320} height={30} rx={8} fill="#5C445C" stroke={DUKA.outline} strokeWidth={5.5} />
            <rect x={-160} y={-104} width={320} height={30} rx={8} fill="#4D3750" stroke={DUKA.outline} strokeWidth={5.5} />
            <rect x={-172} y={-62} width={344} height={24} rx={8} fill="#6E526A" stroke={DUKA.outline} strokeWidth={5.5} />
            <rect x={-142} y={-38} width={18} height={48} rx={4} fill="#2B2244" stroke={DUKA.outline} strokeWidth={5} />
            <rect x={124} y={-38} width={18} height={48} rx={4} fill="#2B2244" stroke={DUKA.outline} strokeWidth={5} />
          </g>
        )}

        {/* ARKA walking across clouds & reaching toward fading dream Nadia */}
        <ArkaCharacter
          x={arkaX}
          y={1285}
          scale={1.16}
          globalSec={globalSec}
          walkBlend={walkBlend}
          leftArmDeg={mix(18, 28, reachAmt)}
          rightArmDeg={mix(-20, -86, reachAmt) + dissolve * 36}
          headTiltDeg={mix(4, -8, dissolve)}
          expression={{
            smile: mix(0.28, -0.82, dissolve),
            eyeOpen: 1,
            browSad: mix(0.25, 0.98, dissolve),
            tearAlpha: mix(0.2, 1.0, dissolve),
            cryStream: dissolve,
            gazeX: 12,
          }}
        />

        {/* DREAM NADIA glowing warmly then dissolving smoothly into swirling stardust */}
        {nadiaOpacity > 0.01 && (
          <NadiaCharacter
            x={nadiaDriftX}
            y={nadiaDriftY}
            scale={1.14}
            globalSec={globalSec}
            facing={-1}
            ghostBlend={mix(0.42, 1.0, dissolve)}
            opacity={nadiaOpacity}
            leftArmDeg={18}
            rightArmDeg={-76}
            expression={{
              smile: 0.9,
              eyeOpen: 0.15,
              happyClosed: 0.95,
              browSad: 0,
              blushAlpha: 0.88,
            }}
          />
        )}

        {/* Swirling Golden Stardust Burst as dream dissolves */}
        <FloatingStardust
          globalSec={globalSec}
          count={44}
          color={DUKA.gold}
          secondaryColor="#F5B8FF"
          opacity={0.45 + dissolve * 0.55}
          riseSpeed={62}
        />
      </g>
    </svg>
  );
};

/**
 * SCENE 08 (81.9s - 96.5s):
 * "Walau hati tak akan pernah / Dapat melupakan dirimu / Dan tiap tetes air mata / Yang jatuh kuatkan rinduku"
 * Serene starlit mirror lake at midnight! Arka kneels gently by the glowing water;
 * every luminous cyan teardrop creates golden ripples that bloom into floating memory orbs.
 */
export const Scene08TearsLake: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [81.2, 97.3], [1.0, 1.075], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const orbBloom = secProg(globalSec, 87.8, 94.8, EASE.gentleOut);
  const pulse = beatWave(globalSec);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s08Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0D142E" />
          <stop offset="46%" stopColor="#1D2754" />
          <stop offset="72%" stopColor="#35346D" />
          <stop offset="100%" stopColor="#111834" />
        </linearGradient>
        <linearGradient id="s08Lake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#262E63" />
          <stop offset="50%" stopColor="#192149" />
          <stop offset="100%" stopColor="#0E132D" />
        </linearGradient>
        <radialGradient id="s08LakeShimmer" cx="56%" cy="74%" r="48%">
          <stop offset="0%" stopColor="#7BE6FA" stopOpacity={0.3 + pulse * 0.1} />
          <stop offset="55%" stopColor="#FFD26E" stopOpacity={0.14 + orbBloom * 0.18} />
          <stop offset="100%" stopColor="#0E132D" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#s08Sky)" />
      <ContinuousStars globalSec={globalSec} count={58} maxY={1100} seedOffset={8} />
      <CrescentMoon x={820} y={468} scale={1.06} globalSec={globalSec} glowOpacity={0.28} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Distant misty mountains around the mirror lake */}
        <path
          d="M -60 1165 Q 190 1020 430 1130 Q 710 1015 950 1110 Q 1060 1065 1160 1140 L 1160 1245 L -60 1245 Z"
          fill="#1B214A"
        />

        {/* Starlit Mirror Lake */}
        <rect x={-60} y={1185} width={1200} height={780} fill="url(#s08Lake)" />
        <rect x={-60} y={1185} width={1200} height={780} fill="url(#s08LakeShimmer)" />
        <line x1={-60} y1={1185} x2={1140} y2={1185} stroke="#6378B8" strokeWidth={4} opacity={0.45} />

        {/* Soft moon shimmer reflected on water */}
        <g opacity={0.35}>
          {[0, 1, 2, 3, 4].map((k) => (
            <ellipse
              key={k}
              cx={820 + Math.sin(globalSec * 2 + k) * 14}
              cy={1235 + k * 28}
              rx={46 - k * 5}
              ry={5}
              fill="#FFF3C6"
            />
          ))}
        </g>

        {/* Rocky Shoreline Bank on Left (solid cozy ground beneath Arka) */}
        <path
          d="M -60 1235 Q 240 1212 435 1288 Q 495 1335 415 1410 L -60 1440 Z"
          fill="#221D42"
          stroke={DUKA.outline}
          strokeWidth={6.5}
        />

        {/* Expanding Golden-Cyan Ripples in the Mirror Lake */}
        {[0, 1, 2, 3].map((idx) => {
          const cycle = ((globalSec * 0.44 + idx * 0.25) % 1 + 1) % 1;
          const rx = 34 + cycle * 320;
          const ry = 10 + cycle * 56;
          const op = Math.sin(cycle * Math.PI) * 0.8;
          return (
            <ellipse
              key={idx}
              cx={540}
              cy={1325}
              rx={rx}
              ry={ry}
              fill="none"
              stroke={idx % 2 === 0 ? DUKA.tear : DUKA.gold}
              strokeWidth={4.2}
              opacity={op}
            />
          );
        })}

        {/* Floating Luminous Memory Orbs rising smoothly out of the tear ripples! */}
        {[
          { cx: 525, baseY: 960, variant: "umbrella" as const, delay: 0.0, rot: -7 },
          { cx: 745, baseY: 850, variant: "coffee" as const, delay: 0.2, rot: 8 },
          { cx: 390, baseY: 735, variant: "stars" as const, delay: 0.4, rot: -5 },
          { cx: 660, baseY: 620, variant: "laugh" as const, delay: 0.6, rot: 6 },
        ].map((item, idx) => {
          const itemAlpha = clamp01((orbBloom - item.delay * 0.65) / 0.35);
          const floatY = item.baseY + (1 - itemAlpha) * 140 + Math.sin(globalSec * 1.6 + idx * 1.4) * 14;
          const floatX = item.cx + Math.cos(globalSec * 1.2 + idx) * 12;
          if (itemAlpha <= 0.01) return null;
          return (
            <g key={item.variant} opacity={itemAlpha}>
              <circle cx={floatX} cy={floatY} r={108} fill={DUKA.gold} opacity={0.14} />
              <MemoryFrameCard
                x={floatX}
                y={floatY}
                rotation={item.rot + Math.sin(globalSec * 1.3 + idx) * 2.5}
                scale={0.76}
                opacity={0.94}
                variant={item.variant}
              />
            </g>
          );
        })}

        {/* ARKA kneeling gently by the mirror shoreline watching his tears bloom into memories */}
        <ArkaCharacter
          x={290}
          y={1312}
          scale={1.15}
          globalSec={globalSec}
          kneelBlend={0.78}
          leftArmDeg={22}
          rightArmDeg={-38}
          headTiltDeg={mix(-10, 4, orbBloom)}
          chestHeartAlpha={0.65}
          chestHeartCrack={0.75}
          chestHeartKintsugi={orbBloom * 0.5}
          expression={{
            smile: mix(-0.72, -0.22, orbBloom),
            eyeOpen: 1,
            browSad: mix(0.95, 0.58, orbBloom),
            tearAlpha: 1,
            cryStream: 0.9,
            gazeX: 12,
            gazeY: mix(6, -8, orbBloom),
          }}
        />

        <FloatingStardust
          globalSec={globalSec}
          count={36}
          color={DUKA.tear}
          secondaryColor={DUKA.gold}
          opacity={0.85}
          riseSpeed={46}
        />
      </g>
    </svg>
  );
};

/**
 * SCENE 09 (96.5s - 107.8s):
 * "Pada indah bayangmu / Canda tawamu / Pada indahnya duka..."
 * Warm golden-hour memory theater! Glowing fairy-light garlands sway softly above as warm
 * golden silhouettes of Arka & Nadia laughing together illuminate Arka's tear-streaked smile.
 */
export const Scene09WarmShadow: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [95.8, 108.6], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const warmSwell = secProg(globalSec, 96.5, 104.5, EASE.smooth);
  const pulse = beatWave(globalSec);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s09Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#261A42" />
          <stop offset="38%" stopColor="#5D335B" />
          <stop offset="72%" stopColor="#B8626B" />
          <stop offset="92%" stopColor="#E69E73" />
          <stop offset="100%" stopColor="#352040" />
        </linearGradient>
        <radialGradient id="s09SunAura" cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor="#FFF0B8" stopOpacity={0.48 + pulse * 0.1} />
          <stop offset="55%" stopColor="#FFB07C" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#261A42" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#s09Sky)" />
      <rect width={1080} height={1920} fill="url(#s09SunAura)" />
      <ContinuousStars globalSec={globalSec} count={32} maxY={780} opacity={0.65} seedOffset={9} />
      <ContinuousClouds globalSec={globalSec} color="#8E4E6E" opacity={0.38} yOffset={100} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Warm Swaying Fairy Light Garlands overhead */}
        {[460, 560].map((gy, row) => {
          const sag = 58 + Math.sin(globalSec * 1.3 + row) * 8;
          return (
            <g key={row}>
              <path
                d={`M -40 ${gy} Q 540 ${gy + sag} 1120 ${gy}`}
                fill="none"
                stroke="#3A223E"
                strokeWidth={4}
              />
              {Array.from({ length: 11 }).map((_, i) => {
                const u = (i + 0.5) / 11;
                const bx = mix(-40, 1120, u);
                const by = gy + 4 * u * (1 - u) * sag;
                const glow = 0.65 + 0.35 * Math.sin(globalSec * 3.1 + i * 0.9 + row);
                return (
                  <g key={i} transform={`translate(${bx}, ${by + 8})`}>
                    <circle cx={0} cy={0} r={22} fill={DUKA.gold} opacity={0.28 * glow} />
                    <circle cx={0} cy={0} r={7.5} fill="#FFF7D4" stroke={DUKA.outline} strokeWidth={2.5} />
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* Radiant Nostalgic Golden Halo Circle framing their warm flashback laughter ("canda tawamu") */}
        <g transform="translate(540, 770)">
          <circle cx={0} cy={0} r={275} fill="#FFF0C2" opacity={0.18 + pulse * 0.06} />
          <circle cx={0} cy={0} r={232} fill="#FFE2A4" opacity={0.22} stroke="#FFF3CC" strokeWidth={3.5} strokeDasharray="12 10" />

          {/* Warm Happy Flashback Silhouettes of Nadia & Arka laughing together! */}
          <g opacity={0.56 + warmSwell * 0.22}>
            <ArkaCharacter
              x={-84}
              y={135}
              scale={0.82}
              globalSec={globalSec}
              facing={1}
              leftArmDeg={18}
              rightArmDeg={-38}
              headTiltDeg={5}
              showGroundShadow={false}
              expression={{
                smile: 0.95,
                eyeOpen: 0,
                happyClosed: 1,
                browSad: 0,
                blushAlpha: 0.9,
              }}
            />
            <NadiaCharacter
              x={86}
              y={138}
              scale={0.82}
              globalSec={globalSec}
              facing={-1}
              ghostBlend={0.32}
              leftArmDeg={36}
              rightArmDeg={-22}
              headTiltDeg={-5}
              showGroundShadow={false}
              expression={{
                smile: 1.0,
                eyeOpen: 0,
                happyClosed: 1,
                browSad: 0,
                blushAlpha: 0.92,
              }}
            />
          </g>
        </g>

        {/* Orbiting Memory Polaroids framing left & right edges */}
        <MemoryFrameCard
          x={185}
          y={800 + Math.sin(globalSec * 1.5) * 16}
          rotation={-11 + Math.sin(globalSec * 1.1) * 3}
          scale={0.78}
          opacity={0.9}
          variant="laugh"
        />
        <MemoryFrameCard
          x={895}
          y={790 + Math.cos(globalSec * 1.4) * 16}
          rotation={11 + Math.cos(globalSec * 1.1) * 3}
          scale={0.78}
          opacity={0.9}
          variant="umbrella"
        />

        {/* Warm Twilight Terrace Floor */}
        <path
          d="M -60 1285 Q 540 1230 1140 1285 L 1140 1960 L -60 1960 Z"
          fill="#2D1D3D"
          stroke={DUKA.outline}
          strokeWidth={6.5}
        />

        {/* ARKA standing centered in warm sunset glow, smiling gently through his tears */}
        <ArkaCharacter
          x={540}
          y={1322}
          scale={1.18}
          globalSec={globalSec}
          leftArmDeg={mix(18, -32, warmSwell)}
          rightArmDeg={mix(-18, 32, warmSwell)}
          headTiltDeg={mix(-4, 3, warmSwell)}
          chestHeartAlpha={0.85}
          chestHeartCrack={0.9}
          chestHeartKintsugi={0.35 + warmSwell * 0.55}
          expression={{
            smile: mix(-0.28, 0.55, warmSwell),
            eyeOpen: mix(1, 0.82, warmSwell),
            happyClosed: 0.4,
            browSad: mix(0.65, 0.28, warmSwell),
            tearAlpha: 0.85,
            cryStream: 0.35,
            blushAlpha: 0.8,
          }}
        />

        <FloatingStardust
          globalSec={globalSec}
          count={42}
          color={DUKA.gold}
          secondaryColor="#FFD0D9"
          opacity={0.9}
          riseSpeed={50}
        />
      </g>
    </svg>
  );
};

/**
 * SCENE 10 (107.8s - 120.0s): GRAND FINALE & EPILOGUE
 * "...dalam kenangan kita~~~" + peaceful instrumental resolution.
 * Aurora-lit velvet night sky: broken feathers ignite into ascending kintsugi-gold feathers
 * and fireflies; Arka holds the glowing gold-mended heart close with a serene bittersweet smile.
 */
export const Scene10BeautifulSorrow: React.FC<SceneProps> = ({ globalSec }) => {
  // Slow majestic pull-out into the infinite starlit night sky (never freezes!)
  const camScale = interpolate(globalSec, [107.2, 120.5], [1.06, 0.98], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const camY = interpolate(globalSec, [107.2, 120.5], [16, -24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });

  const peaceProg = secProg(globalSec, 108.4, 114.6, EASE.smooth);
  const kintsugiHeal = secProg(globalSec, 107.8, 113.5, EASE.smooth);
  const epilogueAlpha =
    secProg(globalSec, 114.9, 116.4, EASE.gentleOut) * (1 - secProg(globalSec, 118.4, 119.8, EASE.smooth));
  const auroraWave = Math.sin(globalSec * 0.9) * 32;

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s10Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0C1029" />
          <stop offset="40%" stopColor="#1E204E" />
          <stop offset="72%" stopColor="#463063" />
          <stop offset="100%" stopColor="#16122B" />
        </linearGradient>
        <linearGradient id="s10Aurora1" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#7BE6FA" stopOpacity="0" />
          <stop offset="30%" stopColor="#7BE6FA" stopOpacity="0.28" />
          <stop offset="65%" stopColor="#FFD26E" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FF85A1" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="s10MoonGlow" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#FFE5A6" stopOpacity="0.32" />
          <stop offset="65%" stopColor="#85589E" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#0C1029" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#s10Sky)" />
      <rect width={1080} height={1920} fill="url(#s10MoonGlow)" />
      <ContinuousStars globalSec={globalSec} count={80} maxY={1220} seedOffset={10} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, ${-960 + camY})`}>
        {/* Flowing Velvet Starlight Aurora Ribbons */}
        <path
          d={`M -80 ${640 + auroraWave} Q 280 ${470 - auroraWave} 580 ${590 + auroraWave * 0.6} T 1180 ${520 - auroraWave} L 1180 ${680 - auroraWave} Q 820 ${740 + auroraWave} 520 ${685 - auroraWave * 0.5} T -80 ${755 + auroraWave} Z`}
          fill="url(#s10Aurora1)"
        />

        {/* Crescent Moon & Nadia's Peaceful Star Constellation shining together above */}
        <CrescentMoon x={245} y={480} scale={1.08} globalSec={globalSec} glowOpacity={0.34} />
        <g transform="translate(805, 515) scale(0.95)">
          <circle cx={0} cy={0} r={54} fill={DUKA.gold} opacity={0.22} />
          <polygon
            points="0,-32 9,-10 32,-10 13,5 20,28 0,14 -20,28 -13,5 -32,-10 -9,-10"
            fill={DUKA.gold}
            stroke="#FFF9E0"
            strokeWidth={2.8}
            strokeLinejoin="round"
          />
          <circle cx={-66} cy={46} r={5} fill="#FFF5D4" />
          <circle cx={58} cy={58} r={4.5} fill="#FFF5D4" />
          <path d="M -66 46 L 0 0 L 58 58" fill="none" stroke={DUKA.gold} strokeWidth={2.5} strokeDasharray="7 7" opacity={0.6} />
        </g>

        {/* Serene Starlit Hilltop Meadow */}
        <path
          d="M -80 1315 Q 280 1235 540 1268 Q 820 1232 1160 1320 L 1160 1980 L -80 1980 Z"
          fill="#1B193A"
          stroke={DUKA.outline}
          strokeWidth={7}
        />
        <ellipse cx={540} cy={1325} rx={270} ry={34} fill={DUKA.gold} opacity={0.14 + kintsugiHeal * 0.12} />

        {/* ARKA holding the kintsugi-gold mended heart, eyes gently closing in peaceful acceptance */}
        <ArkaCharacter
          x={540}
          y={1315}
          scale={1.2}
          globalSec={globalSec}
          wingAlpha={0.82}
          wingSpread={0.78}
          wingCrack={0.85}
          wingDroop={mix(0.45, 0.15, kintsugiHeal)}
          wingBrokenRight={mix(0.45, 0.12, kintsugiHeal)}
          leftArmDeg={-38}
          rightArmDeg={38}
          headTiltDeg={mix(-2, 4, peaceProg)}
          expression={{
            smile: mix(0.42, 0.72, peaceProg),
            eyeOpen: mix(0.85, 0.0, peaceProg),
            happyClosed: mix(0.25, 0.65, peaceProg),
            browSad: mix(0.32, 0.08, peaceProg),
            tearAlpha: mix(0.75, 0.28, peaceProg),
            cryStream: 0,
            blushAlpha: 0.84,
          }}
        />

        {/* Radiant Kintsugi-Gold Mended Heart floating gently in front of Arka's hands */}
        <GlassHeartProp
          x={540}
          y={1145 + Math.sin(globalSec * 2.0) * 6}
          scale={0.82}
          globalSec={globalSec}
          crack={1}
          kintsugi={0.35 + kintsugiHeal * 0.65}
          splitGap={0}
          glow={1.1}
        />

        {/* Broken Feathers transforming into Ascending Golden Starlight Feathers! */}
        <DriftingFeathers
          globalSec={globalSec}
          count={22}
          opacity={0.92}
          goldenGlow={0.55 + kintsugiHeal * 0.45}
          direction="up"
        />

        <FloatingStardust
          globalSec={globalSec}
          count={46}
          color={DUKA.gold}
          secondaryColor={DUKA.tear}
          opacity={0.92}
          riseSpeed={56}
        />

        {/* Poetic Closing Epilogue Line (114.9s - 119.8s, right after final lyric finishes!) */}
        {epilogueAlpha > 0.01 && (
          <g transform="translate(540, 1485)" opacity={epilogueAlpha}>
            <text
              x={0}
              y={0}
              textAnchor="middle"
              fontFamily={FONTS.display}
              fill={DUKA.gold}
              fontSize={34}
              fontWeight={700}
              letterSpacing="0.04em"
              stroke={DUKA.outline}
              strokeWidth={7}
              paintOrder="stroke"
            >
              “Indahnya duka dalam kenangan kita.”
            </text>
            <text
              x={0}
              y={46}
              textAnchor="middle"
              fontFamily={FONTS.subtitle}
              fill={DUKA.cream}
              fontSize={24}
              fontWeight={700}
              letterSpacing="0.08em"
              opacity={0.88}
            >
              Last Child – Duka
            </text>
          </g>
        )}
      </g>
    </svg>
  );
};
