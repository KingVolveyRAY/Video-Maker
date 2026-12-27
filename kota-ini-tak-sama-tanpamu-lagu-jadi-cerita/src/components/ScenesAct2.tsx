import React from "react";
import { interpolate } from "remotion";
import { FONTS } from "../fonts";
import { EASE, indiePulse, KOTA, secProg, seeded } from "../utils/motion";
import { AldiCharacter, LaraCharacter } from "./KotaCharacters";
import {
  FairyGarland,
  FloatingLoveSparkles,
  SunsetCitySkyline,
  SunsetStars,
} from "./KotaProps";
import { SceneProps } from "./ScenesAct1";

/**
 * SCENE 05 (50.2s - 63.0s): SOARING CHORUS 3A
 * "Genggam tanganku sayang / Kota ini tak sama tanpamu"
 * Romantic illuminated river bridge at twilight! Glowing sky lanterns ascend over the
 * twinkling city skyline as Aldi & Lara lean side-by-side holding hands by the bridge rail.
 */
export const Scene05LanternBridge: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [49.4, 63.8], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const pulse = indiePulse(globalSec);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="kt05Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#161A3D" />
          <stop offset="44%" stopColor="#3B3166" />
          <stop offset="78%" stopColor="#854E70" />
          <stop offset="100%" stopColor="#1E1838" />
        </linearGradient>
        <radialGradient id="kt05Glow" cx="50%" cy="46%" r="54%">
          <stop offset="0%" stopColor="#FFE196" stopOpacity={0.36 + pulse * 0.1} />
          <stop offset="100%" stopColor="#161A3D" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#kt05Sky)" />
      <rect width={1080} height={1920} fill="url(#kt05Glow)" />
      <SunsetStars globalSec={globalSec} count={54} maxY={960} seedOffset={5} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Rising Warm Sky Lanterns floating smoothly across the night city */}
        {Array.from({ length: 14 }).map((_, i) => {
          const s = i * 31;
          const x0 = 90 + seeded(s + 1) * 900;
          const speed = 42 + seeded(s + 2) * 34;
          const y = 1220 - (((globalSec * speed + seeded(s + 3) * 1050) % 1050));
          const x = x0 + Math.sin(globalSec * 0.9 + i) * 24;
          const sc = 0.55 + seeded(s + 4) * 0.55;
          return (
            <g key={i} transform={`translate(${x}, ${y}) scale(${sc})`} opacity={0.86}>
              <circle cx={0} cy={0} r={42} fill={KOTA.gold} opacity={0.22} />
              <rect x={-18} y={-24} width={36} height={46} rx={12} fill="#FFE6A3" stroke={KOTA.outline} strokeWidth={4} />
              <ellipse cx={0} cy={20} rx={12} ry={5} fill={KOTA.apricot} />
            </g>
          );
        })}

        {/* Distant City Skyline */}
        <SunsetCitySkyline yBase={1240} fill="#251E47" windowColor="#FFE394" />

        {/* Illuminated Bridge Deck & Arched Railings */}
        <rect x={-60} y={1245} width={1200} height={690} fill="#211A3A" />
        <path d="M -60 1125 Q 240 1055 540 1125 Q 840 1055 1140 1125" fill="none" stroke="#4D3D6E" strokeWidth={12} />
        <line x1={-60} y1={1135} x2={1140} y2={1135} stroke={KOTA.outline} strokeWidth={6} />
        <line x1={-60} y1={1245} x2={1140} y2={1245} stroke={KOTA.outline} strokeWidth={7} />

        {/* ALDI & LARA holding hands happily watching the lanterns rise */}
        <AldiCharacter
          x={442}
          y={1315}
          scale={1.14}
          globalSec={globalSec}
          facing={1}
          leftArmDeg={18}
          rightArmDeg={-42}
          headTiltDeg={6}
          expression={{ smile: 0.95, eyeOpen: 1, gazeX: 10, gazeY: -6 }}
        />
        <LaraCharacter
          x={638}
          y={1315}
          scale={1.12}
          globalSec={globalSec}
          facing={-1}
          leftArmDeg={20}
          rightArmDeg={-42}
          headTiltDeg={-6}
          expression={{ smile: 0.98, eyeOpen: 0.15, happyClosed: 1, gazeX: -10, gazeY: -6 }}
        />

        <FloatingLoveSparkles globalSec={globalSec} count={36} opacity={0.92} speed={50} />
      </g>
    </svg>
  );
};

/**
 * SCENE 06 (63.0s - 74.6s):
 * "Masih rasa ingin lagi habiskan waktu di sini / Mungkin tiga atau empat hari lagi"
 * Dreamy Crescent Moon Overlook! A glowing vintage city postcard ("+ 4 HARI LAGI")
 * floats gently beside the crescent moon while Aldi & Lara lean close smiling beneath the stars.
 */
export const Scene06FourMoreDays: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [62.2, 75.4], [1.0, 1.075], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const cardLift = secProg(globalSec, 65.5, 71.5, EASE.gentleOut);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="kt06Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#181C40" />
          <stop offset="48%" stopColor="#3B356E" />
          <stop offset="82%" stopColor="#85587B" />
          <stop offset="100%" stopColor="#201A3B" />
        </linearGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#kt06Sky)" />
      <SunsetStars globalSec={globalSec} count={58} maxY={1020} seedOffset={6} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Giant Luminous Crescent Moon */}
        <g transform="translate(260, 545)">
          <circle cx={0} cy={0} r={108} fill="#FFEAB5" opacity={0.2} />
          <path
            d="M 16 -62 A 64 64 0 1 0 64 38 A 49 49 0 1 1 16 -62 Z"
            fill="#FFF5D4"
            stroke={KOTA.outline}
            strokeWidth={5.5}
          />
        </g>

        {/* Cute Floating Vintage Postcard / Ticket ("+ 4 HARI LAGI") */}
        <g
          transform={`translate(665, ${660 + Math.sin(globalSec * 1.9) * 10}) rotate(${-7 + Math.sin(globalSec * 1.3) * 2.5}) scale(${0.86 + cardLift * 0.16})`}
          opacity={0.35 + cardLift * 0.65}
        >
          <rect x={-165} y={-92} width={330} height={184} rx={22} fill={KOTA.gold} opacity={0.22} />
          <rect x={-152} y={-80} width={304} height={160} rx={18} fill="#FFF8EB" stroke={KOTA.outline} strokeWidth={6} />
          <line x1={-128} y1={-34} x2={128} y2={-34} stroke="#E2C8AE" strokeWidth={4} strokeDasharray="8 8" />
          <text
            x={0}
            y={-46}
            textAnchor="middle"
            fontFamily={FONTS.subtitle}
            fill={KOTA.rose}
            fontSize={22}
            fontWeight={800}
            letterSpacing="0.14em"
          >
            KOTA INI BERSAMAMU
          </text>
          <text
            x={0}
            y={24}
            textAnchor="middle"
            fontFamily={FONTS.display}
            fill={KOTA.outline}
            fontSize={44}
            fontWeight={700}
          >
            + 4 HARI LAGI
          </text>
          <text
            x={0}
            y={56}
            textAnchor="middle"
            fontFamily={FONTS.subtitle}
            fill="#7D5C6E"
            fontSize={20}
            fontWeight={700}
          >
            atau mungkin selamanya ♥
          </text>
        </g>

        {/* City Park Hill Overlook */}
        <path
          d="M -60 1295 Q 320 1225 540 1255 Q 780 1225 1140 1300 L 1140 1960 L -60 1960 Z"
          fill="#221D3D"
          stroke={KOTA.outline}
          strokeWidth={7}
        />

        {/* Cozy Wooden Overlook Bench */}
        <g transform="translate(540, 1272)">
          <rect x={-215} y={-142} width={430} height={28} rx={8} fill="#7B5650" stroke={KOTA.outline} strokeWidth={5.5} />
          <rect x={-215} y={-102} width={430} height={28} rx={8} fill="#6B4944" stroke={KOTA.outline} strokeWidth={5.5} />
          <rect x={-228} y={-62} width={456} height={24} rx={8} fill="#8D655E" stroke={KOTA.outline} strokeWidth={5.5} />
        </g>

        {/* ALDI & LARA sitting happily together under the moon */}
        <AldiCharacter
          x={448}
          y={1315}
          scale={1.12}
          globalSec={globalSec}
          facing={1}
          sitBlend={0.78}
          leftArmDeg={18}
          rightArmDeg={-34}
          headTiltDeg={6}
          expression={{ smile: 0.96, eyeOpen: 1, gazeX: 12 }}
        />
        <LaraCharacter
          x={632}
          y={1315}
          scale={1.1}
          globalSec={globalSec}
          facing={-1}
          sitBlend={0.78}
          leftArmDeg={20}
          rightArmDeg={-34}
          headTiltDeg={-7}
          expression={{ smile: 1.0, eyeOpen: 0, happyClosed: 1, gazeX: -10 }}
        />

        <FloatingLoveSparkles globalSec={globalSec} count={38} opacity={0.92} speed={52} />
      </g>
    </svg>
  );
};

/**
 * SCENE 07 (74.6s - 99.8s): GRAND CHOIR CHORUS 4
 * "Genggam tanganku sayang / Kota ini tak sama tanpamu ... Mungkin tiga atau empat hari lagi oh oh"
 * Magical illuminated city festival plaza! Double fairy-light arches, glowing warm rose-gold bokeh,
 * and Aldi & Lara swaying joyfully together holding both hands at the center of the sparkling city!
 */
export const Scene07CityPlazaDance: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [73.8, 100.6], [1.0, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const swayDance = Math.sin(globalSec * 2.3) * 18;
  const pulse = indiePulse(globalSec);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="kt07Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1D1B42" />
          <stop offset="38%" stopColor="#583468" />
          <stop offset="74%" stopColor="#C96F78" />
          <stop offset="94%" stopColor="#FFCA8A" />
          <stop offset="100%" stopColor="#2B1D3D" />
        </linearGradient>
        <radialGradient id="kt07Festival" cx="50%" cy="48%" r="54%">
          <stop offset="0%" stopColor="#FFF4C2" stopOpacity={0.56 + pulse * 0.14} />
          <stop offset="55%" stopColor="#FF96A8" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#1D1B42" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#kt07Sky)" />
      <rect width={1080} height={1920} fill="url(#kt07Festival)" />
      <SunsetStars globalSec={globalSec} count={48} maxY={840} seedOffset={7} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Triple Festive City Fairy Light Canopies */}
        <FairyGarland y={450} sag={72} globalSec={globalSec} count={11} />
        <FairyGarland y={560} sag={60} globalSec={globalSec} count={11} />
        <FairyGarland y={665} sag={48} globalSec={globalSec} count={9} />

        {/* Glowing City Plaza Silhouette */}
        <SunsetCitySkyline yBase={1245} fill="#36244F" windowColor="#FFE69E" />

        {/* Sparkling Plaza Stone Floor */}
        <rect x={-60} y={1245} width={1200} height={690} fill="#261C3D" />
        <line x1={-60} y1={1245} x2={1140} y2={1245} stroke={KOTA.outline} strokeWidth={7} />
        <ellipse cx={540} cy={1330} rx={360} ry={34} fill={KOTA.gold} opacity={0.24 + pulse * 0.08} />

        {/* ALDI & LARA swaying joyfully together holding hands in the plaza light! */}
        <g transform={`translate(${swayDance}, 0)`}>
          <AldiCharacter
            x={448}
            y={1316}
            scale={1.15}
            globalSec={globalSec}
            facing={1}
            leftArmDeg={34}
            rightArmDeg={-52}
            bodyLeanDeg={Math.sin(globalSec * 2.3) * 3.5}
            headTiltDeg={6}
            expression={{ smile: 1.0, eyeOpen: 0, happyClosed: 1, blushAlpha: 0.92 }}
          />
          <LaraCharacter
            x={632}
            y={1316}
            scale={1.13}
            globalSec={globalSec}
            facing={-1}
            leftArmDeg={34}
            rightArmDeg={-52}
            bodyLeanDeg={-Math.sin(globalSec * 2.3) * 3.5}
            headTiltDeg={-6}
            expression={{ smile: 1.0, eyeOpen: 0, happyClosed: 1, blushAlpha: 0.94 }}
          />

          {/* Glowing Warm Floating Heart pulsing on beat cleanly above their heads */}
          <g transform={`translate(540, ${880 + Math.sin(globalSec * 2.8) * 8}) scale(${0.95 + pulse * 0.16})`}>
            <circle cx={0} cy={4} r={54} fill={KOTA.gold} opacity={0.28} />
            <path
              d="M 0 -10 C -8 -24 -28 -22 -28 -5 C -28 11 -10 23 0 30 C 10 23 28 11 28 -5 C 28 -22 8 -24 0 -10 Z"
              fill={KOTA.rose}
              stroke={KOTA.outline}
              strokeWidth={4.5}
            />
          </g>
        </g>

        <FloatingLoveSparkles globalSec={globalSec} count={52} opacity={0.95} speed={62} />
      </g>
    </svg>
  );
};

/**
 * SCENE 08 (99.8s - 120.0s): HEART-MELTING QUIET PIANO OUTRO
 * "Atau mungkin selamanya / Rumahku hanyalah kita / Kau dan aku sempurna di mana-mana"
 * Intimate starlit rooftop overlooking the twinkling night city! A warm glowing golden house
 * outline ("Rumahku hanyalah kita") draws gently around Aldi & Lara as they lean peacefully
 * together beneath the stars and the final grand piano chord rings out!
 */
export const Scene08ForeverHome: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [99.0, 120.6], [1.06, 0.98], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const homeDraw = secProg(globalSec, 102.0, 108.5, EASE.gentleOut);
  const epilogueAlpha =
    secProg(globalSec, 113.6, 115.2, EASE.gentleOut) * (1 - secProg(globalSec, 118.4, 119.8, EASE.smooth));

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="kt08Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#121430" />
          <stop offset="44%" stopColor="#2A2756" />
          <stop offset="78%" stopColor="#634066" />
          <stop offset="100%" stopColor="#19152E" />
        </linearGradient>
        <radialGradient id="kt08Warmth" cx="50%" cy="56%" r="50%">
          <stop offset="0%" stopColor="#FFE9A8" stopOpacity={0.34 + homeDraw * 0.2} />
          <stop offset="60%" stopColor="#F2798F" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#121430" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#kt08Sky)" />
      <rect width={1080} height={1920} fill="url(#kt08Warmth)" />
      <SunsetStars globalSec={globalSec} count={76} maxY={1180} seedOffset={8} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Twinkling Night City Horizon */}
        <SunsetCitySkyline yBase={1265} fill="#1E1B3B" windowColor="#FFE394" />

        {/* Quiet Rooftop Terrace Floor */}
        <rect x={-60} y={1265} width={1200} height={680} fill="#1A1730" />
        <line x1={-60} y1={1265} x2={1140} y2={1265} stroke={KOTA.outline} strokeWidth={7} />
        <ellipse cx={540} cy={1330} rx={320} ry={32} fill={KOTA.gold} opacity={0.18 + homeDraw * 0.14} />

        {/* Glowing Luminous Home Outline gently enveloping BOTH of them ("Rumahku hanyalah kita")! */}
        <g transform="translate(540, 1110)" opacity={homeDraw}>
          {/* Soft golden roof glow */}
          <path
            d="M -275 -135 L 0 -325 L 275 -135 L 245 -135 L 245 215 L -245 215 L -245 -135 Z"
            fill={KOTA.gold}
            opacity={0.1}
          />
          {/* Luminous glowing hand-drawn golden house frame */}
          <path
            d="M -275 -135 L 0 -325 L 275 -135 M -242 -118 L -242 212 L 242 212 L 242 -118"
            fill="none"
            stroke={KOTA.gold}
            strokeWidth={7.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="18 14"
          />
          {/* Little glowing heart at the roof gable apex */}
          <g transform="translate(0, -328)">
            <circle cx={0} cy={0} r={34} fill={KOTA.gold} opacity={0.28} />
            <path
              d="M 0 -8 C -6 -19 -22 -17 -22 -4 C -22 9 -8 18 0 24 C 8 18 22 9 22 -4 C 22 -17 6 -19 0 -8 Z"
              fill={KOTA.rose}
              stroke={KOTA.outline}
              strokeWidth={4}
            />
          </g>
        </g>

        {/* ALDI & LARA leaning peacefully together cheek-to-cheek inside their glowing Home */}
        <AldiCharacter
          x={452}
          y={1315}
          scale={1.12}
          globalSec={globalSec}
          facing={1}
          leftArmDeg={18}
          rightArmDeg={-48}
          headTiltDeg={6}
          expression={{ smile: 0.98, eyeOpen: 0, happyClosed: 1, blushAlpha: 0.9 }}
        />
        <LaraCharacter
          x={628}
          y={1315}
          scale={1.1}
          globalSec={globalSec}
          facing={-1}
          leftArmDeg={20}
          rightArmDeg={-48}
          headTiltDeg={-7}
          expression={{ smile: 1.0, eyeOpen: 0, happyClosed: 1, blushAlpha: 0.92 }}
        />

        <FloatingLoveSparkles globalSec={globalSec} count={46} opacity={0.94} speed={44} />

        {/* Poetic Closing Epilogue (113.6s - 119.8s) */}
        {epilogueAlpha > 0.01 && (
          <g transform="translate(540, 1480)" opacity={epilogueAlpha}>
            <text
              x={0}
              y={0}
              textAnchor="middle"
              fontFamily={FONTS.display}
              fill={KOTA.gold}
              fontSize={36}
              fontWeight={700}
              letterSpacing="0.05em"
              stroke={KOTA.outline}
              strokeWidth={7}
              paintOrder="stroke"
            >
              “Rumahku hanyalah kita.”
            </text>
            <text
              x={0}
              y={44}
              textAnchor="middle"
              fontFamily={FONTS.subtitle}
              fill={KOTA.cream}
              fontSize={23}
              fontWeight={700}
              letterSpacing="0.06em"
              opacity={0.9}
            >
              Nadhif Basalamah – Kota Ini Tak Sama Tanpamu
            </text>
          </g>
        )}
      </g>
    </svg>
  );
};
