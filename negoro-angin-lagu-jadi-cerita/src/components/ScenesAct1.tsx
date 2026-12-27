import React from "react";
import { interpolate } from "remotion";
import { FONTS } from "../fonts";
import { ANGIN, anginPulse, EASE, mix, secProg } from "../utils/motion";
import { BagasCharacter, RaraCharacter } from "./NegoroCharacters";
import {
  AirplaneProp,
  DutchWindmillProp,
  FrostStars,
  WinterWindParticles,
} from "./NegoroProps";

export interface SceneProps {
  globalSec: number;
}

/**
 * SCENE 01 (0.0s - 27.6s):
 * "Isih tak kangeni / Isih tak tunggoni / Isih tak tangisi kenangan sing wingi"
 * Freezing -1°C Dutch train station bench at midnight! Bagas sits shivering with visible cold breath
 * beside his traveler suitcase while a warm amber memory halo of happier days glows above him.
 */
export const Scene01Kenangan: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [-0.8, 28.4], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const memoryGlow = secProg(globalSec, 2.0, 11.0, EASE.gentleOut);
  const pulse = anginPulse(globalSec);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="na01Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0C172B" />
          <stop offset="48%" stopColor="#1D3254" />
          <stop offset="82%" stopColor="#354B6E" />
          <stop offset="100%" stopColor="#111C30" />
        </linearGradient>
        <radialGradient id="na01MemAura" cx="50%" cy="38%" r="48%">
          <stop offset="0%" stopColor="#FFE196" stopOpacity={0.34 * memoryGlow + pulse * 0.08} />
          <stop offset="100%" stopColor="#0C172B" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#na01Sky)" />
      <rect width={1080} height={1920} fill="url(#na01MemAura)" />
      <FrostStars globalSec={globalSec} count={52} maxY={940} seedOffset={1} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Warm Nostalgic Memory Halo of Bagas & Rara smiling together in Indonesia ("kenangan sing wingi") */}
        <g transform="translate(540, 695)" opacity={0.35 + memoryGlow * 0.58}>
          <circle cx={0} cy={0} r={248} fill={ANGIN.gold} opacity={0.14} />
          <circle cx={0} cy={0} r={206} fill="#FFE5A6" opacity={0.2} stroke="#FFF4CE" strokeWidth={3.8} strokeDasharray="12 10" />
          <BagasCharacter
            x={-76}
            y={128}
            scale={0.78}
            globalSec={globalSec}
            facing={1}
            showGroundShadow={false}
            expression={{ smile: 0.92, eyeOpen: 0, happyClosed: 1, browSad: 0, blushAlpha: 0.88 }}
          />
          <RaraCharacter
            x={78}
            y={128}
            scale={0.78}
            globalSec={globalSec}
            facing={-1}
            showGroundShadow={false}
            expression={{ smile: 0.96, eyeOpen: 0, happyClosed: 1, browSad: 0, blushAlpha: 0.9 }}
          />
        </g>

        {/* Freezing -1°C Station Temperature Signpost on Left */}
        <g transform="translate(175, 1140)">
          <rect x={-7} y={-240} width={14} height={360} fill="#31415C" stroke={ANGIN.outline} strokeWidth={5} />
          <rect x={-74} y={-278} width={148} height={68} rx={14} fill="#16263E" stroke={ANGIN.frost} strokeWidth={4.5} />
          <text
            x={0}
            y={-233}
            textAnchor="middle"
            fontFamily={FONTS.display}
            fill={ANGIN.frost}
            fontSize={34}
            fontWeight={700}
          >
            -1°C
          </text>
        </g>

        {/* Snowy European Platform Ground */}
        <rect x={-60} y={1265} width={1200} height={680} fill="#162238" />
        <path d="M -60 1272 Q 260 1246 540 1268 Q 820 1246 1140 1272 L 1140 1320 L -60 1320 Z" fill="#D5E8F7" stroke={ANGIN.outline} strokeWidth={6} />

        {/* Leather Travel Suitcase beside Bagas */}
        <g transform="translate(745, 1265)">
          <rect x={-52} y={-110} width={104} height={110} rx={14} fill="#7A4C3E" stroke={ANGIN.outline} strokeWidth={6} />
          <path d="M -22 -110 L -22 -134 L 22 -134 L 22 -110" fill="none" stroke={ANGIN.outline} strokeWidth={6} />
          <line x1={-26} y1={-110} x2={-26} y2={0} stroke={ANGIN.gold} strokeWidth={7} />
          <line x1={26} y1={-110} x2={26} y2={0} stroke={ANGIN.gold} strokeWidth={7} />
        </g>

        {/* BAGAS crying in the -1°C Dutch frost holding a single crimson tulip */}
        <BagasCharacter
          x={520}
          y={1315}
          scale={1.18}
          globalSec={globalSec}
          leftArmDeg={22}
          rightArmDeg={-48}
          headTiltDeg={-6}
          holdingTulip={1}
          expression={{
            smile: -0.78,
            eyeOpen: 1,
            browSad: 0.96,
            tearAlpha: 1,
            cryStream: 0.9,
            coldBreath: 1,
            gazeY: -6,
          }}
        />

        <WinterWindParticles globalSec={globalSec} snowCount={48} petalCount={10} opacity={0.85} />
      </g>
    </svg>
  );
};

/**
 * SCENE 02 (27.6s - 48.6s):
 * "Mabur dhuwur melayang-layang / Terbang di atas awan / Ingin melepas rindu, Sayang"
 * High-altitude golden-violet cloud sea! An illustrated airplane glides smoothly rightward
 * tracing the 11,000 KM dotted arc across continents carrying his longing heart!
 */
export const Scene02AboveClouds: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [26.8, 49.4], [1.0, 1.075], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const flightProg = secProg(globalSec, 27.6, 48.6, EASE.dreamy);
  const planeX = mix(240, 815, flightProg);
  const planeY = mix(850, 680, flightProg);
  const cloudDrift = ((globalSec - 26) * 52) % 1200;

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="na02Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#121E3E" />
          <stop offset="44%" stopColor="#3B497A" />
          <stop offset="76%" stopColor="#B8767A" />
          <stop offset="96%" stopColor="#FFE0A6" />
          <stop offset="100%" stopColor="#26284A" />
        </linearGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#na02Sky)" />
      <FrostStars globalSec={globalSec} count={58} maxY={860} seedOffset={2} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Glowing Dotted Intercontinental Flight Arc ("11.000 KM") */}
        <path
          d="M 110 1055 Q 520 550 970 760"
          fill="none"
          stroke={ANGIN.gold}
          strokeWidth={5}
          strokeDasharray="14 14"
          opacity={0.72}
        />
        {/* Distance badge floating gently along flight path */}
        <g transform="translate(540, 565)">
          <rect x={-132} y={-28} width={264} height={54} rx={27} fill="rgba(18, 30, 62, 0.72)" stroke={ANGIN.gold} strokeWidth={3.5} />
          <text
            x={0}
            y={8}
            textAnchor="middle"
            fontFamily={FONTS.display}
            fill={ANGIN.gold}
            fontSize={28}
            fontWeight={700}
            letterSpacing="0.06em"
          >
            11.000 KM ✈ NL
          </text>
        </g>

        {/* Airplane soaring smoothly across the golden dusk sky */}
        <AirplaneProp x={planeX} y={planeY} scale={1.16} rotation={-10} globalSec={globalSec} />

        {/* Layered Luminous Sea of Sunset Clouds drifting smoothly below */}
        <g transform={`translate(${-cloudDrift * 0.4}, 0)`}>
          <path
            d="M -200 1185 Q 20 1075 240 1150 Q 480 1045 720 1135 Q 960 1055 1220 1140 Q 1460 1065 1700 1165 L 1700 1980 L -200 1980 Z"
            fill="#F4C7B2"
            opacity={0.82}
          />
        </g>
        <g transform={`translate(${-cloudDrift * 0.7}, 0)`}>
          <path
            d="M -180 1265 Q 80 1170 340 1235 Q 600 1145 860 1235 Q 1120 1155 1380 1245 Q 1620 1175 1860 1265 L 1860 1980 L -180 1980 Z"
            fill="#3B3A66"
            stroke={ANGIN.outline}
            strokeWidth={6}
          />
        </g>

        {/* Dreaming foreground Bagas gazing longingly up at the soaring plane */}
        <BagasCharacter
          x={260}
          y={1318}
          scale={1.06}
          globalSec={globalSec}
          facing={1}
          leftArmDeg={18}
          rightArmDeg={-96}
          headTiltDeg={10}
          expression={{
            smile: -0.35,
            eyeOpen: 1,
            browSad: 0.72,
            tearAlpha: 0.85,
            gazeX: 12,
            gazeY: -12,
          }}
        />
      </g>
    </svg>
  );
};

/**
 * SCENE 03 (48.6s - 64.2s): FINAL CHORUS PART 1
 * "Kepisah benua Negara Angin / Nggayuh tresnamu, rasane wis ra mungkin"
 * ICONIC SPINNING DUTCH WINDMILLS silhouetted against a stormy cobalt-gold sky!
 * Fierce golden-frost wind ribbons sweep around Bagas standing beneath the giant turning blades.
 */
export const Scene03Windmills: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [47.8, 65.0], [1.0, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const pulse = anginPulse(globalSec);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="na03Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0E1B36" />
          <stop offset="46%" stopColor="#263F6B" />
          <stop offset="80%" stopColor="#6D5C78" />
          <stop offset="100%" stopColor="#17233B" />
        </linearGradient>
        <radialGradient id="na03Halo" cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor="#FFE196" stopOpacity={0.34 + pulse * 0.12} />
          <stop offset="100%" stopColor="#0E1B36" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#na03Sky)" />
      <rect width={1080} height={1920} fill="url(#na03Halo)" />
      <FrostStars globalSec={globalSec} count={44} maxY={880} seedOffset={3} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Distant smaller spinning Dutch windmill on the left horizon */}
        <DutchWindmillProp x={210} y={1225} scale={0.58} globalSec={globalSec} spinSpeed={26} />

        {/* HERO GIANT SPINNING DUTCH WINDMILL centered right ("Negara Angin")! */}
        <DutchWindmillProp x={690} y={1265} scale={1.16} globalSec={globalSec} spinSpeed={38} />

        {/* Sweeping Frost-Gold Wind Ribbons */}
        <g stroke="#D9F0FF" fill="none" strokeLinecap="round" opacity={0.28}>
          <path d={`M -60 ${840 + Math.sin(globalSec * 2.4) * 28} Q 420 770 1160 820`} strokeWidth={5} />
          <path d={`M -60 ${990 + Math.cos(globalSec * 2.1) * 24} Q 520 930 1160 970`} strokeWidth={4} />
        </g>

        {/* Frosty Meadow Dike Ground */}
        <path
          d="M -60 1270 Q 280 1235 540 1265 Q 820 1235 1140 1275 L 1140 1960 L -60 1960 Z"
          fill="#1B2A42"
          stroke={ANGIN.outline}
          strokeWidth={7}
        />

        {/* BAGAS standing small against the freezing gale of Negara Angin */}
        <BagasCharacter
          x={375}
          y={1315}
          scale={1.16}
          globalSec={globalSec}
          leftArmDeg={-38}
          rightArmDeg={-24}
          headTiltDeg={-6}
          expression={{
            smile: -0.78,
            eyeOpen: 1,
            browSad: 0.96,
            tearAlpha: 1,
            cryStream: 0.85,
            coldBreath: 1,
            gazeX: 12,
          }}
        />

        <WinterWindParticles globalSec={globalSec} snowCount={54} petalCount={14} opacity={0.9} />
      </g>
    </svg>
  );
};

/**
 * SCENE 04 (64.2s - 79.4s):
 * "Wis beda semenjak jarak teka / Tiyang sing mbiyen tak kenal, dadi wong liya"
 * Frosty Amsterdam Canal Bridge & Narrow Gabled Canal Houses!
 * Bagas reaches forward with a crimson tulip while Rara turns her back and walks steadily away
 * into icy blue mist across the canal bridge ("dadi wong liya").
 */
export const Scene04CanalStranger: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [63.4, 80.2], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const walkAway = secProg(globalSec, 66.0, 78.5, EASE.smooth);
  const raraX = mix(690, 935, walkAway);
  const raraWalk = secProg(globalSec, 65.8, 67.2, EASE.smooth) * (1 - secProg(globalSec, 77.8, 79.0, EASE.smooth));

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="na04Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0D192E" />
          <stop offset="48%" stopColor="#1F3659" />
          <stop offset="84%" stopColor="#3E5475" />
          <stop offset="100%" stopColor="#121E33" />
        </linearGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#na04Sky)" />
      <FrostStars globalSec={globalSec} count={42} maxY={820} seedOffset={4} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Classic Narrow Dutch Gabled Canal Houses lined along the far bank */}
        <g transform="translate(0, 1170)">
          {[
            { x: 20, w: 155, h: 360, fill: "#3A314A" },
            { x: 180, w: 150, h: 410, fill: "#4D3746" },
            { x: 335, w: 165, h: 350, fill: "#2E3F54" },
            { x: 505, w: 160, h: 420, fill: "#46384B" },
            { x: 670, w: 155, h: 375, fill: "#32435C" },
            { x: 830, w: 165, h: 395, fill: "#4E3A47" },
          ].map((h, i) => (
            <g key={i}>
              <rect x={h.x} y={-h.h} width={h.w} height={h.h + 40} fill={h.fill} stroke={ANGIN.outline} strokeWidth={5.5} />
              {/* Stepped Dutch gable peak */}
              <polygon
                points={`${h.x},${-h.h} ${h.x + h.w / 2},${-h.h - 68} ${h.x + h.w},${-h.h}`}
                fill={h.fill}
                stroke={ANGIN.outline}
                strokeWidth={5.5}
                strokeLinejoin="round"
              />
              {/* Warm glowing tall windows */}
              {[0, 1].map((row) =>
                [0, 1].map((col) => (
                  <rect
                    key={`${row}-${col}`}
                    x={h.x + 28 + col * 62}
                    y={-h.h + 42 + row * 85}
                    width={34}
                    height={54}
                    rx={4}
                    fill="#FFE394"
                    opacity={(i + row + col) % 3 === 0 ? 0.25 : 0.72}
                  />
                ))
              )}
            </g>
          ))}
        </g>

        {/* Shimmering Dark Canal Water below bridge */}
        <rect x={-60} y={1170} width={1200} height={760} fill="#14223B" />

        {/* Arched Amsterdam Iron Canal Bridge Deck */}
        <path
          d="M -60 1295 Q 540 1200 1140 1295 L 1140 1375 Q 540 1280 -60 1375 Z"
          fill="#2B3752"
          stroke={ANGIN.outline}
          strokeWidth={7}
        />
        <path d="M -60 1195 Q 540 1105 1140 1195" fill="none" stroke="#4D6085" strokeWidth={8} />

        {/* BAGAS stepping forward left holding out his crimson tulip */}
        <BagasCharacter
          x={315}
          y={1315}
          scale={1.14}
          globalSec={globalSec}
          facing={1}
          leftArmDeg={18}
          rightArmDeg={-68}
          holdingTulip={1}
          headTiltDeg={-5}
          expression={{
            smile: -0.85,
            eyeOpen: 1,
            browSad: 1,
            tearAlpha: 1,
            cryStream: 0.9,
            coldBreath: 1,
            gazeX: 14,
          }}
        />

        {/* RARA turning away rightward into icy mist ("dadi wong liya") */}
        <RaraCharacter
          x={raraX}
          y={1315}
          scale={1.12}
          globalSec={globalSec}
          facing={1}
          isBack
          walkBlend={raraWalk}
          opacity={mix(0.95, 0.22, walkAway)}
        />

        <WinterWindParticles globalSec={globalSec} snowCount={48} petalCount={12} opacity={0.88} />
      </g>
    </svg>
  );
};
