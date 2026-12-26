import React from "react";
import { interpolate } from "remotion";
import { FONTS } from "../fonts";
import { EASE, mix, PULANG, pulangPulse, secProg } from "../utils/motion";
import { HomeFigureCharacter, KaiCharacter } from "./PulangCharacters";
import {
  CozyHomeCottage,
  GlowingHomeDoorway,
  GuidingFireflies,
  GuidingVoiceRibbons,
  PulangStars,
} from "./PulangProps";
import { SceneProps } from "./ScenesAct1";

/**
 * SCENE 05 (59.8s - 74.5s): SOARING LIGHT BRIDGE 1
 * "Dengarkan suaranya, lihatlah terang / Dengarkan bisikannya, lihat cahaya"
 * Cathedral of golden sky beams! Ahead on the hilltop stands the giant Glowing Open Doorway
 * pouring golden dawn brightness into the sky as Kai lifts his face into the warmth.
 */
export const Scene05LightDoor: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [59.0, 75.5], [1.0, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const doorOpen = secProg(globalSec, 60.2, 70.5, EASE.gentleOut);
  const pulse = pulangPulse(globalSec);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="pl05Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#16294A" />
          <stop offset="42%" stopColor="#3C5E85" />
          <stop offset="76%" stopColor="#C48668" />
          <stop offset="100%" stopColor="#262840" />
        </linearGradient>
        <radialGradient id="pl05Sunburst" cx="50%" cy="46%" r="55%">
          <stop offset="0%" stopColor="#FFFCE0" stopOpacity={0.62 + pulse * 0.14} />
          <stop offset="55%" stopColor="#FFD06B" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#16294A" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#pl05Sky)" />
      <rect width={1080} height={1920} fill="url(#pl05Sunburst)" />
      <PulangStars globalSec={globalSec} count={36} maxY={780} opacity={0.65} seedOffset={5} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Expanding Radiant Sound Rings echoing out of the Glowing Doorway ("Dengarkan suaranya") */}
        {[0, 1, 2].map((idx) => {
          const cycle = (((globalSec * 0.45 + idx * 0.33) % 1) + 1) % 1;
          const r = 130 + cycle * 420;
          const op = Math.sin(cycle * Math.PI) * 0.45;
          return (
            <circle
              key={idx}
              cx={540}
              cy={870}
              r={r}
              fill="none"
              stroke={PULANG.beaconCore}
              strokeWidth={5}
              opacity={op}
            />
          );
        })}

        {/* Hilltop Path Leading Straight into the Open Glowing Doorway */}
        <path
          d="M -60 1280 Q 280 1190 540 1215 Q 800 1190 1140 1285 L 1140 1960 L -60 1960 Z"
          fill="#262942"
          stroke={PULANG.outline}
          strokeWidth={7}
        />

        {/* Giant Radiant Open Doorway perched on the crest */}
        <GlowingHomeDoorway x={540} y={1155} scale={1.16} globalSec={globalSec} openness={0.35 + doorOpen * 0.65} />

        {/* KAI seen from behind stepping eagerly toward the glowing open door */}
        <KaiCharacter
          x={540}
          y={1345 - doorOpen * 30}
          scale={1.14 - doorOpen * 0.08}
          globalSec={globalSec}
          isBack
          walkBlend={0.85}
          runIntensity={0.35}
        />

        <GuidingVoiceRibbons globalSec={globalSec} yCenter={760} opacity={0.85} />
        <GuidingFireflies globalSec={globalSec} count={44} opacity={0.95} speed={74} />
      </g>
    </svg>
  );
};

/**
 * SCENE 06 (74.5s - 89.8s): SOARING LIGHT BRIDGE 2 — RUNNING TOWARD THE LIGHT!
 * "Dengarkan suaranya, lihatlah terang / Dengarkan bisikannya, lihat cahaya"
 * Dramatic side-tracking shot! Golden sunrise sky bursts wide open as Kai breaks into a full
 * joyous tear-streaked run rightward across the sunlit meadow toward the bright rays of Home!
 */
export const Scene06RunToLight: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [73.7, 90.8], [1.0, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const runProg = secProg(globalSec, 74.5, 89.8, EASE.dreamy);
  const kaiX = mix(245, 755, runProg);
  const pulse = pulangPulse(globalSec);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="pl06Sky" x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0%" stopColor="#1D365A" />
          <stop offset="46%" stopColor="#5D6F8A" />
          <stop offset="80%" stopColor="#E6A16E" />
          <stop offset="100%" stopColor="#FFF0B8" />
        </linearGradient>
        <radialGradient id="pl06Sunrise" cx="92%" cy="46%" r="58%">
          <stop offset="0%" stopColor="#FFFCE0" stopOpacity={0.78 + pulse * 0.14} />
          <stop offset="55%" stopColor="#FFD06B" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#1D365A" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#pl06Sky)" />
      <rect width={1080} height={1920} fill="url(#pl06Sunrise)" />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Golden Horizon Sunbeams radiating from the right */}
        {[0, 1, 2, 3].map((i) => (
          <polygon
            key={i}
            points={`1120,760 ${240 + i * 140},${300 + i * 130} ${120 + i * 140},${420 + i * 150}`}
            fill={PULANG.beaconCore}
            opacity={0.14 + pulse * 0.05}
          />
        ))}

        {/* Sweeping sunlit meadow hills */}
        <path
          d="M -60 1230 Q 280 1135 580 1190 Q 860 1140 1140 1205 L 1140 1340 L -60 1340 Z"
          fill="#3E4E5E"
        />
        <path
          d="M -60 1280 Q 340 1245 700 1280 Q 940 1265 1140 1295 L 1140 1960 L -60 1960 Z"
          fill="#263345"
          stroke={PULANG.outline}
          strokeWidth={7}
        />

        {/* Swirling golden speed wind-streaks */}
        <GuidingVoiceRibbons globalSec={globalSec} yCenter={930} opacity={0.9} />

        {/* KAI running joyfully rightward into the blinding golden light! */}
        <KaiCharacter
          x={kaiX}
          y={1315}
          scale={1.2}
          globalSec={globalSec}
          facing={1}
          walkBlend={1}
          runIntensity={1}
          headTiltDeg={4}
          expression={{
            smile: 0.78,
            eyeOpen: 1,
            browSad: 0.1,
            tearAlpha: 0.75,
            blushAlpha: 0.85,
            gazeX: 14,
          }}
        />

        <GuidingFireflies globalSec={globalSec} count={48} opacity={0.95} speed={88} />
      </g>
    </svg>
  );
};

/**
 * SCENE 07 (89.8s - 104.1s): SHIMMERING CLEAN GUITAR ARPEGGIO (14.3s Pure Emotional Arrival!)
 * The roaring storm drops cleanly into sparkling acoustic/electric arpeggio!
 * Kai slows to a breathless walk onto the warm stone steps of Home as the cozy front door
 * stands wide open and the welcoming Home figure steps out onto the glowing porch!
 */
export const Scene07Threshold: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [89.0, 105.0], [1.0, 1.075], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const approach = secProg(globalSec, 90.2, 102.8, EASE.gentleOut);
  const kaiX = mix(220, 445, approach);
  const kaiWalk = secProg(globalSec, 90.0, 91.5, EASE.smooth) * (1 - secProg(globalSec, 101.6, 103.2, EASE.smooth));
  const titleAlpha =
    secProg(globalSec, 93.2, 95.2, EASE.gentleOut) * (1 - secProg(globalSec, 100.8, 103.0, EASE.smooth));

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="pl07Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B2A48" />
          <stop offset="46%" stopColor="#4F5A7A" />
          <stop offset="80%" stopColor="#D6946C" />
          <stop offset="100%" stopColor="#2E2638" />
        </linearGradient>
        <radialGradient id="pl07PorchLight" cx="72%" cy="54%" r="50%">
          <stop offset="0%" stopColor="#FFF5C4" stopOpacity="0.68" />
          <stop offset="55%" stopColor="#F5A65B" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#1B2A48" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#pl07Sky)" />
      <rect width={1080} height={1920} fill="url(#pl07PorchLight)" />
      <PulangStars globalSec={globalSec} count={36} maxY={820} opacity={0.7} seedOffset={7} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Cozy Home Porch Wall & Glowing Open Front Door on Right */}
        <g transform="translate(780, 1265)">
          <rect x={-230} y={-520} width={520} height={520} fill="#EED7BD" stroke={PULANG.outline} strokeWidth={8} />
          <polygon points="-270,-510 30,-650 320,-510" fill={PULANG.terracotta} stroke={PULANG.outline} strokeWidth={8} strokeLinejoin="round" />
          <GlowingHomeDoorway x={-35} y={0} scale={1.15} globalSec={globalSec} openness={1} />
          {/* Warm porch lantern hanging above doorway */}
          <g transform={`translate(-155, -390) rotate(${Math.sin(globalSec * 1.8) * 3})`}>
            <circle cx={0} cy={18} r={75} fill={PULANG.gold} opacity={0.34} />
            <rect x={-18} y={0} width={36} height={42} rx={9} fill="#FFF5C4" stroke={PULANG.outline} strokeWidth={4.5} />
          </g>
        </g>

        {/* Warm Stone Porch Steps & Garden Ground */}
        <rect x={-60} y={1265} width={1200} height={680} fill="#2B2436" />
        <line x1={-60} y1={1265} x2={1140} y2={1265} stroke={PULANG.outline} strokeWidth={7} />
        <ellipse cx={640} cy={1330} rx={360} ry={34} fill={PULANG.gold} opacity={0.24} />

        {/* WELCOMING HOME FIGURE stepping out with open arms at the glowing threshold */}
        <HomeFigureCharacter
          x={745}
          y={1315}
          scale={1.15}
          globalSec={globalSec}
          facing={-1}
          leftArmDeg={22}
          rightArmDeg={-64}
        />

        {/* KAI slowing to a relieved tearful smile as he finally reaches Home! */}
        <KaiCharacter
          x={kaiX}
          y={1318}
          scale={1.16}
          globalSec={globalSec}
          walkBlend={kaiWalk}
          runIntensity={0}
          leftArmDeg={18}
          rightArmDeg={mix(-18, -56, approach)}
          headTiltDeg={3}
          expression={{
            smile: mix(0.45, 0.92, approach),
            eyeOpen: mix(1, 0.35, approach),
            happyClosed: 0.95,
            browSad: 0.1,
            tearAlpha: 0.85,
            blushAlpha: 0.88,
            gazeX: 14,
          }}
        />

        {/* Quiet poetic bridge interlude caption during pure guitar arpeggio (93.2s-103.0s) */}
        {titleAlpha > 0.01 && (
          <g transform="translate(540, 1475)" opacity={titleAlpha}>
            <text
              x={0}
              y={0}
              textAnchor="middle"
              fontFamily={FONTS.display}
              fill={PULANG.gold}
              fontSize={36}
              fontWeight={700}
              letterSpacing="0.06em"
              stroke={PULANG.outline}
              strokeWidth={7}
              paintOrder="stroke"
            >
              “Pintu ini ’kan s’lalu terbuka.”
            </text>
          </g>
        )}

        <GuidingFireflies globalSec={globalSec} count={36} opacity={0.9} speed={44} />
      </g>
    </svg>
  );
};

/**
 * SCENE 08 (104.1s - 120.0s): HUSHED ACOUSTIC FINALE & DAWN EPILOGUE
 * "Tak ada tempat seindah rumah / Tak ada tempat seindah di sana / Aku mencari, terus mencari arah"
 * Golden-peach dawn breaks peacefully over the glowing cottage on the hill as Kai & Home embrace
 * warmly beneath rising golden fireflies, ending on "Selamat datang kembali di rumah."
 */
export const Scene08Homecoming: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [103.3, 120.6], [1.06, 0.98], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const embraceProg = secProg(globalSec, 104.2, 111.5, EASE.smooth);
  const kaiX = mix(425, 456, embraceProg);
  const homeX = mix(655, 624, embraceProg);
  const epilogueAlpha =
    secProg(globalSec, 116.6, 118.0, EASE.gentleOut) * (1 - secProg(globalSec, 118.9, 119.9, EASE.smooth));

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="pl08Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B2A4A" />
          <stop offset="36%" stopColor="#4D5F82" />
          <stop offset="68%" stopColor="#D68E6F" />
          <stop offset="90%" stopColor="#FFE1A6" />
          <stop offset="100%" stopColor="#352B40" />
        </linearGradient>
        <radialGradient id="pl08Dawn" cx="50%" cy="54%" r="54%">
          <stop offset="0%" stopColor="#FFF8D4" stopOpacity="0.58" />
          <stop offset="55%" stopColor="#FFB86B" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#1B2A4A" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#pl08Sky)" />
      <rect width={1080} height={1920} fill="url(#pl08Dawn)" />
      <PulangStars globalSec={globalSec} count={34} maxY={780} opacity={0.62} seedOffset={8} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Cozy Illuminated Home Cottage centered behind them on the golden dawn meadow */}
        <CozyHomeCottage x={540} y={1145} scale={1.18} globalSec={globalSec} />

        {/* Tranquil Dawn Meadow */}
        <path
          d="M -60 1280 Q 320 1235 540 1255 Q 780 1235 1140 1285 L 1140 1960 L -60 1960 Z"
          fill="#2B273E"
          stroke={PULANG.outline}
          strokeWidth={7}
        />
        <ellipse cx={540} cy={1330} rx={320} ry={32} fill={PULANG.gold} opacity={0.24} />

        {/* KAI & HOME FIGURE warmly holding hands / embracing cheek-to-cheek in golden dawn peace */}
        <KaiCharacter
          x={kaiX}
          y={1318}
          scale={1.12}
          globalSec={globalSec}
          facing={1}
          leftArmDeg={20}
          rightArmDeg={mix(-34, -58, embraceProg)}
          headTiltDeg={5}
          expression={{
            smile: 0.96,
            eyeOpen: 0,
            happyClosed: 1,
            browSad: 0,
            tearAlpha: 0.45,
            blushAlpha: 0.9,
          }}
        />
        <HomeFigureCharacter
          x={homeX}
          y={1318}
          scale={1.12}
          globalSec={globalSec}
          facing={-1}
          leftArmDeg={22}
          rightArmDeg={mix(-36, -58, embraceProg)}
        />

        {/* Floating warm golden heart glowing cleanly above both heads */}
        <g transform={`translate(540, ${870 + Math.sin(globalSec * 2.1) * 7}) scale(${0.75 + embraceProg * 0.28})`} opacity={0.6 + embraceProg * 0.4}>
          <circle cx={0} cy={4} r={44} fill={PULANG.gold} opacity={0.28} />
          <path
            d="M 0 -10 C -8 -24 -28 -22 -28 -5 C -28 11 -10 23 0 30 C 10 23 28 11 28 -5 C 28 -22 8 -24 0 -10 Z"
            fill={PULANG.gold}
            stroke={PULANG.outline}
            strokeWidth={4.5}
          />
        </g>

        <GuidingFireflies globalSec={globalSec} count={48} opacity={0.95} speed={48} />

        {/* Closing Epilogue Line right on final chord (116.6s - 119.9s) */}
        {epilogueAlpha > 0.01 && (
          <g transform="translate(540, 1480)" opacity={epilogueAlpha}>
            <text
              x={0}
              y={0}
              textAnchor="middle"
              fontFamily={FONTS.display}
              fill={PULANG.gold}
              fontSize={36}
              fontWeight={700}
              letterSpacing="0.05em"
              stroke={PULANG.outline}
              strokeWidth={7}
              paintOrder="stroke"
            >
              “Tak ada tempat seindah rumah.”
            </text>
            <text
              x={0}
              y={44}
              textAnchor="middle"
              fontFamily={FONTS.subtitle}
              fill={PULANG.cream}
              fontSize={24}
              fontWeight={700}
              letterSpacing="0.08em"
              opacity={0.9}
            >
              For Revenge – Pulang
            </text>
          </g>
        )}
      </g>
    </svg>
  );
};
