import React from "react";
import { interpolate } from "remotion";
import { FONTS } from "../fonts";
import { EASE, indiePulse, KOTA, mix, secProg } from "../utils/motion";
import { AldiCharacter, LaraCharacter } from "./KotaCharacters";
import {
  FairyGarland,
  FloatingLoveSparkles,
  MintVespaProp,
  PastelClouds,
  SunsetCitySkyline,
  SunsetStars,
} from "./KotaProps";

export interface SceneProps {
  globalSec: number;
}

/**
 * SCENE 01 (0.0s - 10.6s): "Genggam tanganku sayang / Kota ini tak sama tanpamu"
 * Golden-hour rooftop overlook facing an apricot-lavender sunset skyline!
 * Aldi & Lara stand hand-in-hand bathed in warm golden sun rays.
 */
export const Scene01RooftopSunset: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [-0.8, 11.4], [1.0, 1.075], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const claspProg = secProg(globalSec, 0.5, 4.5, EASE.smooth);
  const pulse = indiePulse(globalSec);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="kt01Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#262854" />
          <stop offset="36%" stopColor="#724D78" />
          <stop offset="70%" stopColor="#E68F78" />
          <stop offset="92%" stopColor="#FFE1A8" />
          <stop offset="100%" stopColor="#3B274A" />
        </linearGradient>
        <radialGradient id="kt01Sun" cx="50%" cy="54%" r="52%">
          <stop offset="0%" stopColor="#FFF7CF" stopOpacity={0.68 + pulse * 0.1} />
          <stop offset="55%" stopColor="#FFB87A" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#262854" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#kt01Sky)" />
      <rect width={1080} height={1920} fill="url(#kt01Sun)" />
      <SunsetStars globalSec={globalSec} count={28} maxY={700} opacity={0.55} seedOffset={1} />
      <PastelClouds globalSec={globalSec} color="#F7B89C" opacity={0.48} yOffset={60} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Setting Golden Sun Disc */}
        <circle cx={540} cy={920} r={145} fill="#FFF3C2" opacity={0.78} />

        {/* Romantic Sunset City Skyline */}
        <SunsetCitySkyline yBase={1240} fill="#3B2D59" windowColor="#FFE394" />

        {/* Rooftop Terrace Railing & Floor */}
        <rect x={-40} y={1245} width={1160} height={690} fill="#2A203E" />
        <rect x={-40} y={1135} width={1160} height={18} fill="#46345C" stroke={KOTA.outline} strokeWidth={5.5} />
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x={45 + i * 90} y={1153} width={12} height={92} fill="#39294E" stroke={KOTA.outline} strokeWidth={4} />
        ))}
        <line x1={-40} y1={1245} x2={1120} y2={1245} stroke={KOTA.outline} strokeWidth={7} />

        {/* ALDI & LARA holding hands warmly side-by-side */}
        <AldiCharacter
          x={432}
          y={1315}
          scale={1.14}
          globalSec={globalSec}
          facing={1}
          leftArmDeg={18}
          rightArmDeg={mix(-24, -42, claspProg)}
          headTiltDeg={4}
          expression={{ smile: 0.9, eyeOpen: 1, gazeX: 12 }}
        />
        <LaraCharacter
          x={648}
          y={1315}
          scale={1.12}
          globalSec={globalSec}
          facing={-1}
          leftArmDeg={22}
          rightArmDeg={mix(-24, -42, claspProg)}
          headTiltDeg={-4}
          expression={{ smile: 0.96, eyeOpen: 0.15, happyClosed: 1, gazeX: -12 }}
        />

        {/* Soft glowing heart pulsing gently between their joined hands! */}
        <g transform={`translate(540, ${1185 + Math.sin(globalSec * 2.5) * 5}) scale(${0.8 + pulse * 0.14})`}>
          <circle cx={0} cy={4} r={42} fill={KOTA.gold} opacity={0.34} />
          <path
            d="M 0 -8 C -7 -20 -24 -18 -24 -4 C -24 10 -8 20 0 26 C 8 20 24 10 24 -4 C 24 -18 7 -20 0 -8 Z"
            fill={KOTA.rose}
            stroke={KOTA.outline}
            strokeWidth={4}
          />
        </g>

        <FloatingLoveSparkles globalSec={globalSec} count={32} opacity={0.86} speed={44} />
      </g>
    </svg>
  );
};

/**
 * SCENE 02 (10.6s - 23.0s):
 * "Masih rasa ingin lagi habiskan waktu di sini / Mungkin tiga atau empat hari lagi"
 * Charming pastel café cobblestone street! Aldi & Lara stroll joyfully rightward hand-in-hand
 * beneath twinkling fairy-light garlands and warm bakery awnings.
 */
export const Scene02CityStroll: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [9.8, 23.8], [1.0, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const walkProg = secProg(globalSec, 10.6, 23.2, EASE.dreamy);
  const groupX = mix(-95, 115, walkProg);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="kt02Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#282B59" />
          <stop offset="44%" stopColor="#6B4D7A" />
          <stop offset="82%" stopColor="#D98A7A" />
          <stop offset="100%" stopColor="#352647" />
        </linearGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#kt02Sky)" />
      <SunsetStars globalSec={globalSec} count={26} maxY={640} opacity={0.55} seedOffset={2} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Charming Pastel Café Storefronts in Background */}
        <g transform="translate(0, 1250)">
          {/* Left Cream Bakery */}
          <rect x={40} y={-520} width={450} height={520} rx={12} fill="#F2DEC6" stroke={KOTA.outline} strokeWidth={7} />
          <rect x={92} y={-285} width={220} height={175} rx={12} fill="#FFE9A8" stroke={KOTA.outline} strokeWidth={6} />
          {/* Striped Coral Awning */}
          <path d="M 55 -305 L 475 -305 L 495 -245 L 35 -245 Z" fill={KOTA.rose} stroke={KOTA.outline} strokeWidth={6} strokeLinejoin="round" />
          <path d="M 140 -305 L 220 -305 L 225 -245 L 135 -245 Z" fill="#FFF7EB" stroke={KOTA.outline} strokeWidth={4} />
          <path d="M 310 -305 L 390 -305 L 395 -245 L 305 -245 Z" fill="#FFF7EB" stroke={KOTA.outline} strokeWidth={4} />

          {/* Right Mint Bookstore & Café */}
          <rect x={545} y={-560} width={495} height={560} rx={12} fill="#D4ECE8" stroke={KOTA.outline} strokeWidth={7} />
          <rect x={615} y={-305} width={285} height={185} rx={12} fill="#FFEAB0" stroke={KOTA.outline} strokeWidth={6} />
          <path d="M 560 -325 L 1025 -325 L 1045 -265 L 540 -265 Z" fill={KOTA.mint} stroke={KOTA.outline} strokeWidth={6} strokeLinejoin="round" />
        </g>

        {/* Hanging Warm Street Fairy Lights */}
        <FairyGarland y={510} sag={74} globalSec={globalSec} count={11} />

        {/* Cobblestone Evening Sidewalk */}
        <rect x={-60} y={1250} width={1200} height={680} fill="#302642" />
        <line x1={-60} y1={1250} x2={1140} y2={1250} stroke={KOTA.outline} strokeWidth={7} />
        <ellipse cx={540 + groupX} cy={1330} rx={270} ry={26} fill={KOTA.gold} opacity={0.18} />

        {/* ALDI & LARA strolling happily rightward hand-in-hand */}
        <g transform={`translate(${groupX}, 0)`}>
          <AldiCharacter
            x={445}
            y={1315}
            scale={1.12}
            globalSec={globalSec}
            facing={1}
            walkBlend={1}
            leftArmDeg={18}
            rightArmDeg={-38}
            expression={{ smile: 0.94, eyeOpen: 1, gazeX: 12 }}
          />
          <LaraCharacter
            x={635}
            y={1315}
            scale={1.1}
            globalSec={globalSec}
            facing={1}
            walkBlend={1}
            leftArmDeg={38}
            rightArmDeg={-18}
            expression={{ smile: 0.98, eyeOpen: 0.2, happyClosed: 1, gazeX: 10 }}
          />
        </g>

        <FloatingLoveSparkles globalSec={globalSec} count={28} opacity={0.85} speed={46} />
      </g>
    </svg>
  );
};

/**
 * SCENE 03 (23.0s - 37.5s): DREAMY GUITAR SOLO PART 1
 * Cruising along the sunset riverfront boulevard on a Pastel Mint Vespa Scooter!
 * Scrolling silhouette bridge & glowing golden reflection on the river as guitar melodies soar!
 */
export const Scene03VespaCruise: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [22.2, 38.3], [1.0, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const scrollX = ((globalSec - 22) * 145) % 540;
  const noteAlpha =
    secProg(globalSec, 24.5, 26.5, EASE.gentleOut) * (1 - secProg(globalSec, 35.0, 37.2, EASE.smooth));

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="kt03Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#262854" />
          <stop offset="38%" stopColor="#7C537C" />
          <stop offset="72%" stopColor="#F09E7A" />
          <stop offset="100%" stopColor="#3B294C" />
        </linearGradient>
        <linearGradient id="kt03River" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E6957D" />
          <stop offset="50%" stopColor="#694E78" />
          <stop offset="100%" stopColor="#252142" />
        </linearGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#kt03Sky)" />
      <PastelClouds globalSec={globalSec} color="#FFD4B2" opacity={0.48} yOffset={70} />
      <circle cx={785} cy={785} r={115} fill="#FFF4C2" opacity={0.82} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Scrolling Distant Skyline & Shimmering Sunset River */}
        <g transform={`translate(${-scrollX * 0.35}, 0)`}>
          <SunsetCitySkyline yBase={1080} fill="#463563" windowColor="#FFE394" />
        </g>
        <rect x={-60} y={1080} width={1200} height={200} fill="url(#kt03River)" />
        {/* Golden sun reflection lines on water */}
        {[0, 1, 2, 3].map((k) => (
          <ellipse key={k} cx={785} cy={1115 + k * 30} rx={85 - k * 14} ry={5} fill="#FFF3C2" opacity={0.55} />
        ))}

        {/* Scrolling Riverside Streetlamps */}
        <g transform={`translate(${-scrollX}, 0)`}>
          {[0, 540, 1080, 1620].map((px) => (
            <g key={px} transform={`translate(${px}, 1255)`}>
              <rect x={-8} y={-440} width={16} height={440} fill="#362A4C" stroke={KOTA.outline} strokeWidth={5} />
              <circle cx={0} cy={-452} r={26} fill="#FFF5C4" stroke={KOTA.outline} strokeWidth={4.5} />
              <circle cx={0} cy={-452} r={68} fill={KOTA.gold} opacity={0.22} />
            </g>
          ))}
        </g>

        {/* Riverside Promenade Road */}
        <rect x={-60} y={1255} width={1200} height={680} fill="#2A223D" />
        <line x1={-60} y1={1255} x2={1140} y2={1255} stroke={KOTA.outline} strokeWidth={7} />
        {/* Scrolling dashed road lines */}
        <g transform={`translate(${-scrollX}, 0)`}>
          {[60, 240, 420, 600, 780, 960, 1140, 1320, 1500].map((dx) => (
            <rect key={dx} x={dx} y={1345} width={88} height={12} rx={6} fill="#FFE5A8" opacity={0.45} />
          ))}
        </g>

        {/* ALDI & LARA riding the Mint Vespa Scooter together! */}
        <g transform="translate(520, 1320)">
          {/* Lara seated behind holding gently onto Aldi */}
          <LaraCharacter
            x={-72}
            y={-65}
            scale={0.96}
            globalSec={globalSec}
            facing={1}
            sitBlend={0.85}
            leftArmDeg={18}
            rightArmDeg={-48}
            headTiltDeg={6}
            showGroundShadow={false}
            expression={{ smile: 1.0, eyeOpen: 0, happyClosed: 1, blushAlpha: 0.92 }}
          />
          {/* Aldi driving up front */}
          <AldiCharacter
            x={38}
            y={-58}
            scale={0.98}
            globalSec={globalSec}
            facing={1}
            sitBlend={0.85}
            leftArmDeg={16}
            rightArmDeg={-62}
            headTiltDeg={4}
            showGroundShadow={false}
            expression={{ smile: 0.95, eyeOpen: 1, gazeX: 12 }}
          />
          {/* Mint-Teal Vespa Scooter in foreground */}
          <MintVespaProp x={0} y={0} scale={1.16} globalSec={globalSec} />
        </g>

        {/* Guitar Solo Poetic Interlude Caption */}
        {noteAlpha > 0.01 && (
          <g transform="translate(540, 1485)" opacity={noteAlpha}>
            <text
              x={0}
              y={0}
              textAnchor="middle"
              fontFamily={FONTS.display}
              fill={KOTA.gold}
              fontSize={36}
              fontWeight={700}
              letterSpacing="0.06em"
              stroke={KOTA.outline}
              strokeWidth={7}
              paintOrder="stroke"
            >
              “Dua langit, dua hari, di jalanan kotamu.”
            </text>
          </g>
        )}

        <FloatingLoveSparkles globalSec={globalSec} count={34} opacity={0.9} speed={60} />
      </g>
    </svg>
  );
};

/**
 * SCENE 04 (37.5s - 50.2s): DREAMY GUITAR SOLO PART 2
 * Cozy twilight outdoor bistro table! Two warm steaming coffee mugs, glowing golden fairy lights,
 * and floating snapshot memories while the electric guitar solo builds into Chorus 3!
 */
export const Scene04TwilightBistro: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [36.7, 51.0], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const steamRise = (globalSec * 26) % 42;
  const captionAlpha =
    secProg(globalSec, 39.2, 41.2, EASE.gentleOut) * (1 - secProg(globalSec, 47.6, 49.6, EASE.smooth));

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="kt04Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1D2047" />
          <stop offset="46%" stopColor="#4F3B6E" />
          <stop offset="82%" stopColor="#A6657A" />
          <stop offset="100%" stopColor="#261D3B" />
        </linearGradient>
        <radialGradient id="kt04TableWarm" cx="50%" cy="62%" r="46%">
          <stop offset="0%" stopColor="#FFE6A3" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#1D2047" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#kt04Sky)" />
      <rect width={1080} height={1920} fill="url(#kt04TableWarm)" />
      <SunsetStars globalSec={globalSec} count={40} maxY={780} seedOffset={4} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        <FairyGarland y={480} sag={70} globalSec={globalSec} count={11} />
        <FairyGarland y={590} sag={56} globalSec={globalSec} count={9} />

        {/* Cozy Bistro Floor */}
        <rect x={-60} y={1255} width={1200} height={680} fill="#251C38" />
        <line x1={-60} y1={1255} x2={1140} y2={1255} stroke={KOTA.outline} strokeWidth={7} />

        {/* ALDI & LARA seated happily across a warm round bistro table */}
        <AldiCharacter
          x={315}
          y={1315}
          scale={1.12}
          globalSec={globalSec}
          facing={1}
          sitBlend={0.75}
          leftArmDeg={20}
          rightArmDeg={-42}
          headTiltDeg={5}
          expression={{ smile: 0.96, eyeOpen: 0.15, happyClosed: 1, gazeX: 12 }}
        />
        <LaraCharacter
          x={765}
          y={1315}
          scale={1.1}
          globalSec={globalSec}
          facing={-1}
          sitBlend={0.75}
          leftArmDeg={22}
          rightArmDeg={-42}
          headTiltDeg={-5}
          expression={{ smile: 1.0, eyeOpen: 0, happyClosed: 1, gazeX: -12 }}
        />

        {/* Round Wooden Bistro Table with Two Steaming Coffee Cups & Warm Candle */}
        <g transform="translate(540, 1265)">
          <rect x={-165} y={-142} width={330} height={26} rx={10} fill="#7B524B" stroke={KOTA.outline} strokeWidth={6} />
          <rect x={-18} y={-116} width={36} height={120} fill="#46313E" stroke={KOTA.outline} strokeWidth={6} />
          <ellipse cx={0} cy={6} rx={86} ry={16} fill="#392836" stroke={KOTA.outline} strokeWidth={5.5} />

          {/* Two Steaming Coffee Mugs */}
          <rect x={-105} y={-186} width={44} height={44} rx={8} fill="#FFF7EB" stroke={KOTA.outline} strokeWidth={4.8} />
          <rect x={61} y={-186} width={44} height={44} rx={8} fill={KOTA.rose} stroke={KOTA.outline} strokeWidth={4.8} />
          <path d={`M -84 ${-196 - steamRise * 0.4} Q -76 ${-216 - steamRise * 0.5} -84 ${-234 - steamRise * 0.6}`} fill="none" stroke="#FFF8EB" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
          <path d={`M 84 ${-196 - steamRise * 0.4} Q 92 ${-216 - steamRise * 0.5} 84 ${-234 - steamRise * 0.6}`} fill="none" stroke="#FFF8EB" strokeWidth={4} strokeLinecap="round" opacity={0.7} />

          {/* Center tiny glowing café table lamp */}
          <circle cx={0} cy={-172} r={54} fill={KOTA.gold} opacity={0.34} />
          <path d="M -22 -142 L -14 -184 L 14 -184 L 22 -142 Z" fill="#FFF3BD" stroke={KOTA.outline} strokeWidth={4.5} />
        </g>

        {captionAlpha > 0.01 && (
          <g transform="translate(540, 1485)" opacity={captionAlpha}>
            <text
              x={0}
              y={0}
              textAnchor="middle"
              fontFamily={FONTS.display}
              fill={KOTA.gold}
              fontSize={30}
              fontWeight={700}
              letterSpacing="0.04em"
              stroke={KOTA.outline}
              strokeWidth={6.5}
              paintOrder="stroke"
            >
              “Jatuh cinta memang manis, apalagi ada kamu di sini.”
            </text>
          </g>
        )}

        <FloatingLoveSparkles globalSec={globalSec} count={36} opacity={0.9} speed={48} />
      </g>
    </svg>
  );
};
