import React from "react";
import { interpolate } from "remotion";
import { FONTS } from "../fonts";
import { beatWave, clamp01, DUKA, EASE, mix, secProg, seeded } from "../utils/motion";
import { ArkaCharacter, NadiaCharacter } from "./DukaCharacters";
import {
  ContinuousClouds,
  ContinuousRain,
  ContinuousStars,
  CrescentMoon,
  DriftingFeathers,
  FloatingStardust,
  GlassHeartProp,
} from "./DukaProps";

export interface SceneProps {
  globalSec: number;
}

/**
 * SCENE 01 (0.0s - 14.0s): Overture & "Kau membunuhku dengan kepedihan ini"
 * Rain-kissed twilight balcony overlooking distant glowing city lights.
 * Arka holds a warm glowing glass heart lantern that slowly develops a crimson fracture
 * right as the first vocal line enters at 7.4s.
 */
export const Scene01BalconyGrief: React.FC<SceneProps> = ({ globalSec }) => {
  // Continuous camera push across full extended lifespan (never freezes during dissolve!)
  const camScale = interpolate(globalSec, [-0.6, 14.8], [1.0, 1.075], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const camY = interpolate(globalSec, [-0.6, 14.8], [-24, 14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });

  // Heart lantern slowly cracks when vocals enter ("membunuhku dengan kepedihan ini")
  const crackAmt = secProg(globalSec, 7.6, 12.8, EASE.smooth);
  const tearAmt = secProg(globalSec, 8.2, 12.2, EASE.smooth);
  const cryFlow = secProg(globalSec, 10.2, 13.4, EASE.smooth);
  const heartBeat = beatWave(globalSec) * 0.14;
  const introTitleAlpha =
    secProg(globalSec, 0.8, 2.2, EASE.gentleOut) * (1 - secProg(globalSec, 5.4, 6.9, EASE.smooth));

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s01Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#120F26" />
          <stop offset="44%" stopColor="#261D48" />
          <stop offset="76%" stopColor="#4A2E5C" />
          <stop offset="100%" stopColor="#1B1330" />
        </linearGradient>
        <radialGradient id="s01CityGlow" cx="50%" cy="62%" r="55%">
          <stop offset="0%" stopColor="#F25A7A" stopOpacity={0.22 + heartBeat * 0.4} />
          <stop offset="60%" stopColor="#6D4378" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#120F26" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="s01Balcony" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#231B3D" />
          <stop offset="100%" stopColor="#140E26" />
        </linearGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#s01Sky)" />
      <rect width={1080} height={1920} fill="url(#s01CityGlow)" />
      <ContinuousStars globalSec={globalSec} count={48} maxY={920} seedOffset={1} />
      <ContinuousClouds globalSec={globalSec} color="#3A285B" opacity={0.44} yOffset={80} />
      <CrescentMoon x={210} y={475} scale={1.0} globalSec={globalSec} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, ${-960 + camY})`}>
        {/* Distant midnight skyline silhouette */}
        <path
          d="M -40 1120 L -40 970 L 75 970 L 75 1030 L 145 1030 L 145 920 L 245 920 L 245 1040 L 360 1040 L 360 950 L 465 950 L 465 1055 L 620 1055 L 620 935 L 735 935 L 735 1020 L 820 1020 L 820 895 L 930 895 L 930 1015 L 1120 1015 L 1120 1320 L -40 1320 Z"
          fill="#1B1534"
        />
        {/* Warm twinkling distant windows */}
        <g fill="#FFD584" opacity={0.58}>
          <rect x={168} y={950} width={16} height={22} rx={3} />
          <rect x={202} y={950} width={16} height={22} rx={3} />
          <rect x={168} y={988} width={16} height={22} rx={3} />
          <rect x={385} y={982} width={16} height={22} rx={3} />
          <rect x={420} y={982} width={16} height={22} rx={3} />
          <rect x={648} y={968} width={18} height={22} rx={3} />
          <rect x={685} y={1006} width={18} height={22} rx={3} />
          <rect x={848} y={928} width={18} height={24} rx={3} />
          <rect x={884} y={968} width={18} height={24} rx={3} />
        </g>

        {/* Balcony stone railing & iron balusters */}
        <g transform="translate(0, 1110)">
          <rect x={-40} y={145} width={1160} height={680} fill="url(#s01Balcony)" />
          <rect x={-40} y={0} width={1160} height={24} rx={6} fill="#352954" stroke={DUKA.outline} strokeWidth={6} />
          {Array.from({ length: 13 }).map((_, i) => (
            <rect
              key={i}
              x={38 + i * 84}
              y={24}
              width={14}
              height={122}
              fill="#2B2147"
              stroke={DUKA.outline}
              strokeWidth={4.5}
            />
          ))}
          <line x1={-40} y1={146} x2={1120} y2={146} stroke={DUKA.outline} strokeWidth={7} />
          {/* Soft crimson reflection puddle on wet balcony tiles */}
          <ellipse cx={540} cy={220} rx={260} ry={28} fill={DUKA.crimson} opacity={0.14 + heartBeat * 0.12} />
        </g>

        {/* ARKA holding glowing Glass Heart Lantern */}
        <ArkaCharacter
          x={520}
          y={1315}
          scale={1.2}
          globalSec={globalSec}
          leftArmDeg={mix(24, 34, crackAmt)}
          rightArmDeg={mix(-42, -56, crackAmt)}
          headTiltDeg={mix(-2, -9, crackAmt)}
          chestHeartAlpha={0.35 + crackAmt * 0.4}
          chestHeartCrack={crackAmt}
          expression={{
            smile: mix(-0.18, -0.78, crackAmt),
            eyeOpen: 1,
            browSad: mix(0.45, 0.95, crackAmt),
            tearAlpha: tearAmt,
            cryStream: cryFlow,
            gazeX: 6,
            gazeY: mix(2, 8, crackAmt),
          }}
        />

        {/* Floating Glowing Glass Heart Lantern held slightly forward right */}
        <GlassHeartProp
          x={648}
          y={1148 + Math.sin(globalSec * 2.2) * 7}
          scale={0.72}
          globalSec={globalSec}
          crack={crackAmt}
          splitGap={secProg(globalSec, 10.6, 13.8, EASE.smooth) * 0.55}
          glow={0.95}
        />

        {/* Subtle Poetic Overture Chapter Title (fades gently before first lyric line at 7.25s!) */}
        {introTitleAlpha > 0.01 && (
          <g transform={`translate(540, 1480)`} opacity={introTitleAlpha}>
            <text
              x={0}
              y={0}
              textAnchor="middle"
              fontFamily={FONTS.display}
              fill={DUKA.gold}
              fontSize={44}
              fontWeight={700}
              letterSpacing="0.16em"
              stroke={DUKA.outline}
              strokeWidth={8}
              paintOrder="stroke"
            >
              DUKA
            </text>
            <text
              x={0}
              y={46}
              textAnchor="middle"
              fontFamily={FONTS.subtitle}
              fill={DUKA.cream}
              fontSize={25}
              fontWeight={700}
              letterSpacing="0.06em"
              opacity={0.92}
            >
              sebuah cerita tentang kehilangan &amp; kenangan
            </text>
          </g>
        )}

        <ContinuousRain globalSec={globalSec} count={54} opacity={0.5} />
      </g>
    </svg>
  );
};

/**
 * SCENE 02 (14.0s - 21.5s): "Kau hempaskanku ke dalam retaknya hati"
 * Surreal crystalline dusk chamber: a giant crimson glass heart floor radiates expanding
 * fracture lines as Arka gently lowers into a kneel while glowing rose shards float upward.
 */
export const Scene02CrackedHeart: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [13.4, 22.3], [1.02, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const kneel = secProg(globalSec, 14.3, 18.8, EASE.smooth);
  const shatter = secProg(globalSec, 15.2, 20.8, EASE.gentleOut);
  const pulse = beatWave(globalSec);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s02Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#160E27" />
          <stop offset="48%" stopColor="#341B46" />
          <stop offset="82%" stopColor="#582348" />
          <stop offset="100%" stopColor="#1D0E29" />
        </linearGradient>
        <radialGradient id="s02CoreGlow" cx="50%" cy="64%" r="48%">
          <stop offset="0%" stopColor="#FF5D7E" stopOpacity={0.36 + pulse * 0.14} />
          <stop offset="65%" stopColor="#8A244A" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#160E27" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#s02Sky)" />
      <rect width={1080} height={1920} fill="url(#s02CoreGlow)" />
      <ContinuousStars globalSec={globalSec} count={42} maxY={1050} seedOffset={2} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Giant looming fractured glass heart backdrop floating behind Arka */}
        <GlassHeartProp
          x={540}
          y={775}
          scale={2.9}
          globalSec={globalSec}
          crack={0.55 + shatter * 0.45}
          splitGap={0.18 + shatter * 0.72}
          glow={0.9 + pulse * 0.2}
        />

        {/* Cracked Crystalline Glass Floor Platform */}
        <g transform="translate(540, 1295)">
          <ellipse cx={0} cy={12} rx={470} ry={82} fill="#2A1438" stroke={DUKA.outline} strokeWidth={7} />
          <ellipse cx={0} cy={4} rx={430} ry={66} fill="#3E1B49" stroke={DUKA.crimson} strokeWidth={3.5} opacity={0.85} />

          {/* Expanding radiant floor fracture lines */}
          <g stroke={DUKA.crimsonGlow} strokeWidth={4.5} strokeLinecap="round" opacity={0.35 + shatter * 0.65}>
            <path d={`M 0 0 L ${-140 * shatter} ${-24 * shatter} L ${-290 * shatter} ${8 * shatter}`} fill="none" />
            <path d={`M 0 0 L ${155 * shatter} ${-18 * shatter} L ${310 * shatter} ${12 * shatter}`} fill="none" />
            <path d={`M 0 0 L ${-95 * shatter} ${32 * shatter} L ${-210 * shatter} ${46 * shatter}`} fill="none" />
            <path d={`M 0 0 L ${115 * shatter} ${28 * shatter} L ${235 * shatter} ${44 * shatter}`} fill="none" />
            <path d={`M 0 0 L ${-22 * shatter} ${-48 * shatter}`} fill="none" />
          </g>
        </g>

        {/* Rising Crimson Glass Shards drifting continuously upward in 60fps gravity */}
        <g>
          {Array.from({ length: 20 }).map((_, i) => {
            const x0 = 150 + seeded(i * 31 + 1) * 780;
            const speed = 58 + seeded(i * 31 + 2) * 72;
            const phase = seeded(i * 31 + 3) * 1150;
            const y = 1360 - ((globalSec * speed + phase) % 1080);
            const rot = globalSec * (18 + seeded(i * 31 + 4) * 32) * (i % 2 === 0 ? 1 : -1);
            const sc = 0.55 + seeded(i * 31 + 5) * 0.7;
            const alpha = clamp01((1360 - y) / 140) * clamp01((y - 320) / 180) * 0.85;

            return (
              <g key={i} transform={`translate(${x0}, ${y}) rotate(${rot}) scale(${sc})`} opacity={alpha}>
                <polygon
                  points="0,-24 18,4 4,22 -16,8"
                  fill={i % 2 === 0 ? DUKA.crimson : "#FF96B0"}
                  stroke={DUKA.outline}
                  strokeWidth={3.5}
                  strokeLinejoin="round"
                />
              </g>
            );
          })}
        </g>

        {/* ARKA sinking gently to his knees, clutching his wounded chest */}
        <ArkaCharacter
          x={540}
          y={1312}
          scale={1.2}
          globalSec={globalSec}
          kneelBlend={kneel}
          leftArmDeg={mix(22, -46, kneel)}
          rightArmDeg={mix(-22, 46, kneel)}
          headTiltDeg={mix(-4, -12, kneel)}
          bodyLeanDeg={mix(0, 3, kneel)}
          chestHeartAlpha={0.85}
          chestHeartCrack={0.6 + shatter * 0.4}
          expression={{
            smile: -0.88,
            eyeOpen: mix(0.85, 0.25, kneel),
            happyClosed: 0,
            browSad: 1,
            tearAlpha: 1,
            cryStream: 0.9,
            gazeY: 10,
          }}
        />
      </g>
    </svg>
  );
};

/**
 * SCENE 03 (21.5s - 35.8s):
 * "Hingga air mata tak mampu / Tuk melukiskan perih / Yang kau ukir dalam hati ini"
 * Intimate rain-soaked indigo pool: glowing cyan teardrops drip into dark reflective water,
 * blooming into watercolor ripples while Nadia's faint silhouette lingers behind the mist.
 */
export const Scene03TearsCarved: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [20.8, 36.6], [1.0, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const camPanX = interpolate(globalSec, [20.8, 36.6], [-18, 18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });

  // Scar carve illuminates on "Yang kau ukir dalam hati ini" (28.6s - 35.6s)
  const carveGlow = secProg(globalSec, 28.4, 32.8, EASE.smooth);
  const memorySilhouetteAlpha =
    secProg(globalSec, 24.0, 28.0, EASE.smooth) * (1 - secProg(globalSec, 33.8, 36.2, EASE.smooth));

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s03Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0F1530" />
          <stop offset="50%" stopColor="#1E2852" />
          <stop offset="80%" stopColor="#352B5C" />
          <stop offset="100%" stopColor="#131630" />
        </linearGradient>
        <radialGradient id="s03WaterGlow" cx="50%" cy="70%" r="48%">
          <stop offset="0%" stopColor="#7BE6FA" stopOpacity="0.26" />
          <stop offset="55%" stopColor="#F25A7A" stopOpacity={0.14 + carveGlow * 0.16} />
          <stop offset="100%" stopColor="#0F1530" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#s03Sky)" />
      <rect width={1080} height={1920} fill="url(#s03WaterGlow)" />
      <ContinuousStars globalSec={globalSec} count={44} maxY={900} seedOffset={3} />
      <ContinuousClouds globalSec={globalSec} color="#283260" opacity={0.45} yOffset={120} />

      <g transform={`translate(${540 + camPanX}, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Distant fading warm memory silhouette of Nadia behind rain mist */}
        {memorySilhouetteAlpha > 0.01 && (
          <NadiaCharacter
            x={755}
            y={1215}
            scale={0.96}
            globalSec={globalSec}
            facing={-1}
            ghostBlend={0.88}
            opacity={memorySilhouetteAlpha * 0.56}
            expression={{ smile: 0.65, eyeOpen: 0.2, happyClosed: 0.75, browSad: 0.1 }}
          />
        )}

        {/* Shimmering dark reflective puddle / painterly canvas ground */}
        <rect x={-40} y={1240} width={1160} height={680} fill="#151936" />
        <line x1={-40} y1={1240} x2={1120} y2={1240} stroke={DUKA.outline} strokeWidth={6.5} />

        {/* Continuous concentric glowing cyan & crimson watercolor ripples in the puddle */}
        {[0, 1, 2, 3].map((idx) => {
          const cycle = ((globalSec * 0.42 + idx * 0.25) % 1 + 1) % 1;
          const rx = 40 + cycle * 330;
          const ry = 10 + cycle * 58;
          const op = Math.sin(cycle * Math.PI) * 0.75;
          const isCarveColor = idx % 2 === 1 && carveGlow > 0.25;
          return (
            <ellipse
              key={idx}
              cx={460}
              cy={1335}
              rx={rx}
              ry={ry}
              fill="none"
              stroke={isCarveColor ? DUKA.crimsonGlow : DUKA.tear}
              strokeWidth={4.2 * (1 - cycle * 0.4)}
              opacity={op}
            />
          );
        })}

        {/* Falling Luminous Giant Cyan Teardrops descending smoothly into the puddle */}
        {[0, 1, 2].map((idx) => {
          const cycle = ((globalSec * 0.52 + idx * 0.33) % 1 + 1) % 1;
          const dropY = 980 + cycle * 345;
          const dropX = 438 + idx * 24 + Math.sin(globalSec * 1.6 + idx) * 6;
          const alpha = clamp01(cycle * 5) * clamp01((1 - cycle) * 6);
          return (
            <g key={idx} transform={`translate(${dropX}, ${dropY})`} opacity={alpha}>
              <circle cx={0} cy={12} r={18} fill={DUKA.tear} opacity={0.25} />
              <path
                d="M 0 0 C 0 0 -10 15 0 22 C 10 15 0 0 0 0 Z"
                fill={DUKA.tear}
                stroke={DUKA.outline}
                strokeWidth={3.2}
              />
              <circle cx={-2.5} cy={13} r={2.2} fill="#FFFFFF" />
            </g>
          );
        })}

        {/* ARKA close-medium hero frame with glowing carved heart */}
        <ArkaCharacter
          x={460}
          y={1315}
          scale={1.26}
          globalSec={globalSec}
          leftArmDeg={mix(18, -38, carveGlow)}
          rightArmDeg={mix(-18, 12, carveGlow)}
          headTiltDeg={mix(-5, -10, carveGlow)}
          chestHeartAlpha={0.3 + carveGlow * 0.7}
          chestHeartCrack={0.2 + carveGlow * 0.8}
          expression={{
            smile: -0.76,
            eyeOpen: 1,
            browSad: 0.96,
            tearAlpha: 1,
            cryStream: 1,
            gazeX: 10,
            gazeY: 6,
          }}
        />

        {/* Carved glowing crimson heart-etching floating above Arka during "Yang kau ukir dalam hati ini" */}
        {carveGlow > 0.02 && (
          <g transform="translate(540, 625)" opacity={carveGlow * 0.92}>
            <GlassHeartProp
              x={0}
              y={0}
              scale={1.08}
              globalSec={globalSec}
              crack={carveGlow}
              splitGap={0}
              glow={0.95}
            />
          </g>
        )}

        <ContinuousRain globalSec={globalSec} count={62} opacity={0.56} speedMult={1.05} />
      </g>
    </svg>
  );
};

/**
 * SCENE 04 (35.8s - 46.1s):
 * Piano Chime Interlude (35.8s - 39.3s) + "Kau hancurkan diriku saat engkau pergi" (39.4s - 46.0s)
 * Autumn-dusk boulevard under two warm streetlamps: shimmering chime motes swirl as Nadia
 * looks back with a gentle bittersweet smile and walks away into glowing golden mist.
 */
export const Scene04PartingChimes: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [35.2, 46.9], [1.0, 1.065], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const camPanX = interpolate(globalSec, [35.2, 46.9], [-20, 26], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });

  // Shimmering piano chime bell motes peak during 35.8 - 39.4s
  const chimeGlow =
    secProg(globalSec, 35.6, 37.2, EASE.gentleOut) * (1 - secProg(globalSec, 39.0, 41.5, EASE.smooth));

  // Nadia gently walks away rightward starting at 39.2s ("saat engkau pergi")
  const leaveProg = secProg(globalSec, 39.0, 45.8, EASE.smooth);
  const nadiaX = mix(690, 965, leaveProg);
  const nadiaOpacity = mix(1.0, 0.14, secProg(globalSec, 41.4, 45.9, EASE.smooth));
  const nadiaWalk =
    secProg(globalSec, 39.0, 40.0, EASE.smooth) * (1 - secProg(globalSec, 45.4, 46.4, EASE.smooth));
  const arkaReach = secProg(globalSec, 39.6, 43.2, EASE.smooth);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s04Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B1536" />
          <stop offset="48%" stopColor="#3B2552" />
          <stop offset="80%" stopColor="#6E3B56" />
          <stop offset="100%" stopColor="#231633" />
        </linearGradient>
        <linearGradient id="s04LampCone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE5A0" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#FFE5A0" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="s04MistRight" cx="88%" cy="62%" r="45%">
          <stop offset="0%" stopColor="#FFD28E" stopOpacity="0.48" />
          <stop offset="65%" stopColor="#E68A73" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#231633" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#s04Sky)" />
      <rect width={1080} height={1920} fill="url(#s04MistRight)" />
      <ContinuousStars globalSec={globalSec} count={40} maxY={850} seedOffset={4} />
      <ContinuousClouds globalSec={globalSec} color="#532E59" opacity={0.4} yOffset={90} />

      <g transform={`translate(${540 + camPanX}, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Distant autumn dusk trees silhouette */}
        <path
          d="M -60 1245 Q 90 1060 220 1160 Q 370 1030 510 1170 Q 680 1050 850 1155 Q 990 1065 1140 1200 L 1140 1300 L -60 1300 Z"
          fill="#2B1B40"
        />

        {/* Twilight Boulevard Sidewalk */}
        <rect x={-60} y={1250} width={1200} height={680} fill="#241838" />
        <line x1={-60} y1={1250} x2={1140} y2={1250} stroke={DUKA.outline} strokeWidth={7} />
        <ellipse cx={225} cy={1335} rx={190} ry={22} fill="#FFE29A" opacity={0.14} />
        <ellipse cx={865} cy={1335} rx={220} ry={24} fill="#FFD696" opacity={0.22} />

        {/* Left Streetlamp */}
        <g transform="translate(180, 1256)">
          <polygon points="-12,-620 40,-620 245,40 -150,40" fill="url(#s04LampCone)" />
          <rect x={-10} y={-640} width={20} height={640} rx={6} fill="#3B2F52" stroke={DUKA.outline} strokeWidth={6} />
          <path d="M 0 -635 Q 6 -705 72 -695" fill="none" stroke={DUKA.outline} strokeWidth={16} strokeLinecap="round" />
          <path d="M 48 -685 L 98 -685 L 88 -640 L 58 -640 Z" fill="#FFF2B8" stroke={DUKA.outline} strokeWidth={5} />
        </g>

        {/* Right Streetlamp dissolving into warm golden mist */}
        <g transform="translate(885, 1256)" opacity={0.85}>
          <polygon points="-40,-620 12,-620 150,40 -245,40" fill="url(#s04LampCone)" />
          <rect x={-10} y={-640} width={20} height={640} rx={6} fill="#4A3459" stroke={DUKA.outline} strokeWidth={6} />
          <path d="M 0 -635 Q -6 -705 -72 -695" fill="none" stroke={DUKA.outline} strokeWidth={16} strokeLinecap="round" />
          <path d="M -98 -685 L -48 -685 L -58 -640 L -88 -640 Z" fill="#FFF2B8" stroke={DUKA.outline} strokeWidth={5} />
        </g>

        {/* Shimmering Piano Chime Light Orbs floating during 35.8s - 39.4s */}
        {chimeGlow > 0.02 && (
          <g opacity={chimeGlow}>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const cx = 240 + i * 120;
              const cy = 620 + Math.sin(globalSec * 3.8 + i * 1.1) * 45;
              const r = 10 + (i % 3) * 5;
              return (
                <g key={i} transform={`translate(${cx}, ${cy})`}>
                  <circle cx={0} cy={0} r={r * 3.4} fill={DUKA.gold} opacity={0.22} />
                  <path
                    d={`M 0 ${-r * 1.8} Q 0 0 ${r * 1.8} 0 Q 0 0 0 ${r * 1.8} Q 0 0 ${-r * 1.8} 0 Z`}
                    fill="#FFF7D6"
                  />
                </g>
              );
            })}
          </g>
        )}

        {/* ARKA standing left, slowly reaching out as Nadia walks away */}
        <ArkaCharacter
          x={325}
          y={1315}
          scale={1.16}
          globalSec={globalSec}
          leftArmDeg={mix(16, 26, arkaReach)}
          rightArmDeg={mix(-18, -74, arkaReach)}
          headTiltDeg={mix(0, -6, arkaReach)}
          bodyLeanDeg={mix(0, 3.5, arkaReach)}
          expression={{
            smile: mix(-0.4, -0.85, leaveProg),
            eyeOpen: 1,
            browSad: mix(0.65, 1, leaveProg),
            tearAlpha: mix(0.55, 1, leaveProg),
            cryStream: leaveProg,
            gazeX: 12,
            gazeY: 0,
          }}
        />

        {/* NADIA walking smoothly rightward into glowing golden mist */}
        <NadiaCharacter
          x={nadiaX}
          y={1312}
          scale={1.13}
          globalSec={globalSec}
          facing={1}
          walkBlend={nadiaWalk}
          ghostBlend={mix(0.08, 0.85, leaveProg)}
          opacity={nadiaOpacity}
          leftArmDeg={mix(24, 14, leaveProg)}
          rightArmDeg={mix(-20, -14, leaveProg)}
          headTiltDeg={mix(-6, 4, leaveProg)}
          expression={{
            smile: mix(0.35, 0.1, leaveProg),
            eyeOpen: 1,
            browSad: 0.45,
            tearAlpha: 0.45,
            gazeX: mix(-12, 6, leaveProg),
          }}
        />

        {/* Warm golden dusk leaves & stardust drifting continuously */}
        <FloatingStardust
          globalSec={globalSec}
          count={30}
          color={DUKA.gold}
          secondaryColor="#F6A28B"
          opacity={0.82}
          riseSpeed={38}
        />
      </g>
    </svg>
  );
};

/**
 * SCENE 05 (46.1s - 53.3s): "Setelah kau patahkan sayap ini"
 * Windswept twilight ridge! Arka's luminous feathered wings spread wide, then fracture
 * gracefully along glowing golden-crimson seams as feathers detach across the 60fps wind.
 */
export const Scene05BrokenWings: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [45.5, 54.1], [1.0, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });

  const spread = secProg(globalSec, 46.0, 48.2, EASE.gentleOut);
  const breakProg = secProg(globalSec, 47.9, 51.8, EASE.smooth);
  const pulse = beatWave(globalSec);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s05Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#14112A" />
          <stop offset="46%" stopColor="#2E204E" />
          <stop offset="78%" stopColor="#5C2A52" />
          <stop offset="100%" stopColor="#1B1330" />
        </linearGradient>
        <radialGradient id="s05WingHalo" cx="50%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#FFE5A8" stopOpacity={0.34 * (1 - breakProg * 0.4)} />
          <stop offset="55%" stopColor="#F25A7A" stopOpacity={0.18 + breakProg * 0.16 + pulse * 0.08} />
          <stop offset="100%" stopColor="#14112A" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#s05Sky)" />
      <rect width={1080} height={1920} fill="url(#s05WingHalo)" />
      <ContinuousStars globalSec={globalSec} count={52} maxY={1050} seedOffset={5} />
      <ContinuousClouds globalSec={globalSec} color="#412B61" opacity={0.45} yOffset={60} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Windswept Twilight Hilltop Silhouette */}
        <path
          d="M -60 1320 Q 260 1230 540 1265 Q 820 1235 1140 1325 L 1140 1960 L -60 1960 Z"
          fill="#1D1636"
          stroke={DUKA.outline}
          strokeWidth={7}
        />
        <path
          d="M -60 1365 Q 320 1295 620 1335 Q 880 1310 1140 1375 L 1140 1960 L -60 1960 Z"
          fill="#151029"
        />

        {/* Luminous Wind Ribbons sweeping softly behind Arka */}
        <g stroke="#FFE8C2" strokeLinecap="round" fill="none" opacity={0.22}>
          <path
            d={`M -60 ${960 + Math.sin(globalSec * 1.4) * 28} Q 380 ${890 + Math.cos(globalSec * 1.2) * 34} 1140 ${940 + Math.sin(globalSec * 1.5) * 24}`}
            strokeWidth={5}
          />
          <path
            d={`M -60 ${1065 + Math.cos(globalSec * 1.3) * 22} Q 520 ${1010 + Math.sin(globalSec * 1.1) * 30} 1140 ${1050 + Math.cos(globalSec * 1.4) * 24}`}
            strokeWidth={3.5}
          />
        </g>

        {/* ARKA with Luminous Feathered Wings breaking & drooping smoothly */}
        <ArkaCharacter
          x={540}
          y={1308}
          scale={1.2}
          globalSec={globalSec}
          wingAlpha={1}
          wingSpread={mix(0.45, 1.0, spread)}
          wingCrack={breakProg}
          wingDroop={breakProg * 0.92}
          wingBrokenRight={breakProg * 0.95}
          leftArmDeg={mix(34, 18, breakProg)}
          rightArmDeg={mix(-34, -14, breakProg)}
          headTiltDeg={mix(3, -11, breakProg)}
          bodyLeanDeg={mix(0, 2.5, breakProg)}
          expression={{
            smile: mix(-0.45, -0.92, breakProg),
            eyeOpen: mix(1, 0.35, breakProg),
            happyClosed: 0,
            browSad: 1,
            tearAlpha: 1,
            cryStream: 0.65 + breakProg * 0.35,
            gazeY: mix(-4, 10, breakProg),
          }}
        />

        {/* Dozens of Feathers detaching and drifting continuously across the wind */}
        <DriftingFeathers
          globalSec={globalSec}
          count={26}
          opacity={0.3 + breakProg * 0.7}
          goldenGlow={0.22}
          direction="down"
        />
      </g>
    </svg>
  );
};
