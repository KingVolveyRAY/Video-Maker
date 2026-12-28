import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { FONTS } from "../fonts";
import {
  cardReveal,
  dreamPulse,
  EASE,
  progressSec,
  STUCK,
} from "../utils/motion";
import {
  CoastalPalmTree,
  FallingRainSvg,
  FloatingPetalsSvg,
  GlowingCassette,
  MayaCharacter,
  RenoCharacter,
  ShimmeringOceanWaves,
} from "./StuckCharacters";
import { StuckSceneProps } from "./StuckScenesAct1";

/**
 * SCENE 08 (44.2s - 50.0s): "Even if your love runs dry / I will never say goodbye, I, I"
 * THE BRIDGE BEGINS: Animated Neon Glass Hourglass with falling glowing sand + Reno reaching out!
 */
export const Scene08LoveRunsDry: React.FC<StuckSceneProps> = ({ globalSec, audio }) => {
  const sandProg = progressSec(globalSec, 44.2, 50.0, EASE.gentle);
  const topSandH = interpolate(sandProg, [0, 1], [68, 22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const botSandH = interpolate(sandProg, [0, 1], [18, 66], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulse = 1 + audio.bass * 0.04;

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="st08-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090F29" />
            <stop offset="52%" stopColor="#2A1747" />
            <stop offset="100%" stopColor="#140C28" />
          </linearGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#st08-bg)" />

        {/* Swirling Rose Petals */}
        <FloatingPetalsSvg globalSec={globalSec} direction="down" opacity={0.72} />

        {/* Animated Neon Glass Hourglass Floating in Upper Center (y = 540, clear of TopBar) */}
        <g transform={`translate(540, 540) scale(${pulse})`}>
          <circle cx={0} cy={0} r={160} fill={STUCK.rose} opacity={0.14} />
          {/* Wooden/Neon Hourglass Caps */}
          <rect x={-96} y={-124} width={192} height={18} rx={9} fill={STUCK.indigoMid} stroke={STUCK.cyanSoft} strokeWidth={3} />
          <rect x={-96} y={106} width={192} height={18} rx={9} fill={STUCK.indigoMid} stroke={STUCK.cyanSoft} strokeWidth={3} />
          {/* Glass Bulbs */}
          <path
            d="M -78 -106 C -78 -28 -12 -14 -10 0 C -12 14 -78 28 -78 106 L 78 106 C 78 28 12 14 10 0 C 12 -14 78 -28 78 -106 Z"
            fill="rgba(56, 189, 248, 0.12)"
            stroke={STUCK.cyanSoft}
            strokeWidth={4}
          />
          {/* Shrinking Top Glowing Sand */}
          <polygon
            points={`${-topSandH * 0.85},${-topSandH - 12} ${topSandH * 0.85},${-topSandH - 12} 0,-8`}
            fill={STUCK.rose}
            opacity={0.85}
          />
          {/* Streaming Sand Line */}
          <line
            x1={0}
            y1={-6}
            x2={0}
            y2={98}
            stroke={STUCK.peach}
            strokeWidth={4}
            strokeDasharray="6 6"
            strokeDashoffset={-globalSec * 80}
          />
          {/* Rising Bottom Glowing Sand */}
          <polygon
            points={`${-botSandH * 0.95},102 ${botSandH * 0.95},102 0,${102 - botSandH}`}
            fill={STUCK.peach}
            opacity={0.9}
          />
        </g>

        {/* Reno Reaching Forward with Determined Emotion */}
        <RenoCharacter
          x={490}
          y={1075}
          scale={1.52}
          globalSec={globalSec}
          wind={1.9}
          outfit="denim"
          pose="reachOut"
          rimLight="rose"
          expr={{ eyeOpen: 0.96, smile: -0.2, browSad: 0.65, tear: 0.55, gazeX: 4 }}
        />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * SCENE 09 (50.0s - 55.6s): "I could never change my mind / I will never leave your side, I, I"
 * Reno stepping right beside Maya in softening indigo-rose rain as golden light breaks through!
 */
export const Scene09RainShield: React.FC<StuckSceneProps> = ({ globalSec, audio }) => {
  const stepCloser = progressSec(globalSec, 50.2, 52.8, EASE.smooth);
  const renoX = interpolate(stepCloser, [0, 1], [310, 415], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mayaX = interpolate(stepCloser, [0, 1], [770, 675], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const glowR = 200 + stepCloser * 160 + audio.bass * 24;

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="st09-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0C173B" />
            <stop offset="56%" stopColor="#263168" />
            <stop offset="100%" stopColor="#4B285A" />
          </linearGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#st09-sky)" />

        {/* Breaking Warm Golden Halo Behind Couple */}
        <circle cx={540} cy={920} r={glowR} fill={STUCK.peach} opacity={0.18 + stepCloser * 0.14} />
        <circle cx={540} cy={920} r={glowR * 0.65} fill={STUCK.roseSoft} opacity={0.16} />

        {/* Softening Midnight Rain */}
        <FallingRainSvg globalSec={globalSec} color={STUCK.cyanSoft} intensity={0.72} />

        {/* Reno Stepping Close Beside Maya */}
        <RenoCharacter
          x={renoX}
          y={1050}
          scale={1.42}
          globalSec={globalSec}
          wind={1.5}
          outfit="denim"
          pose="reachOut"
          rimLight="peach"
          expr={{ eyeOpen: 0.94, smile: 0.55, browSad: 0.25, gazeX: 4 }}
        />
        <MayaCharacter
          x={mayaX}
          y={1056}
          scale={1.42}
          globalSec={globalSec}
          wind={1.5}
          outfit="cardigan"
          pose="idle"
          rimLight="rose"
          expr={{ eyeOpen: 0.96, smile: 0.4, browSad: 0.35, tear: 0.45, gazeX: -4 }}
        />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * SCENE 10 (55.6s - 65.6s): Soaring Bridge Climax
 * Malibu Starlight Aurora Ribbons + Reverse-Gravity Petals + Glowing Joined Hands Spark + 12-band FFT!
 */
export const Scene10AuroraCrescendo: React.FC<StuckSceneProps> = ({ globalSec, audio }) => {
  const waveA = Math.sin(globalSec * 1.5) * 65;
  const waveB = Math.cos(globalSec * 1.9) * 55;
  const sparkScale = 0.8 + audio.bass * 0.55;

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="st10-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#08102B" />
            <stop offset="50%" stopColor="#1B2A66" />
            <stop offset="100%" stopColor="#3B1D4E" />
          </linearGradient>
          <linearGradient id="st10-aur1" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={STUCK.cyan} stopOpacity="0" />
            <stop offset="35%" stopColor={STUCK.cyan} stopOpacity="0.48" />
            <stop offset="70%" stopColor={STUCK.rose} stopOpacity="0.52" />
            <stop offset="100%" stopColor={STUCK.peach} stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#st10-sky)" />

        {/* Animated Malibu Starlight Aurora Ribbons */}
        <path
          d={`M -60 ${510 + waveA} Q 320 ${380 - waveB} 640 ${540 + waveA} T 1140 ${460 - waveB} L 1140 ${640 - waveB} Q 640 ${720 + waveA} 320 ${560 - waveB} T -60 ${690 + waveA} Z`}
          fill="url(#st10-aur1)"
          opacity={0.78}
        />

        {/* Reverse-Gravity Glowing Petals Rising Fast */}
        <FloatingPetalsSvg globalSec={globalSec} direction="up" opacity={0.92} />

        {/* Reno & Maya Reaching Together With Glowing Golden Spark Between Them */}
        <RenoCharacter
          x={335}
          y={1045}
          scale={1.38}
          globalSec={globalSec}
          wind={2.1}
          outfit="denim"
          pose="reachOut"
          rimLight="cyan"
          expr={{ eyeOpen: 0.96, smile: 0.65, browSad: 0.1, gazeX: 4 }}
        />
        <MayaCharacter
          x={745}
          y={1050}
          scale={1.38}
          globalSec={globalSec}
          wind={2.1}
          outfit="cardigan"
          pose="reachOut"
          rimLight="rose"
          expr={{ eyeOpen: 0.96, smile: 0.72, browSad: 0.1, gazeX: -4 }}
        />

        {/* Radiant Starburst Spark Where Their Hands Meet (x=540, y=1148) */}
        <g transform={`translate(540, 1148) scale(${sparkScale})`}>
          <circle cx={0} cy={0} r={54} fill={STUCK.peach} opacity={0.35} />
          <polygon
            points="0,-42 9,-11 42,0 9,11 0,42 -9,11 -42,0 -9,-11"
            fill={STUCK.cream}
          />
        </g>

        {/* Live 12-Band Aurora Equalizer Above (y = 432) */}
        <g transform="translate(274, 432)">
          {audio.bands.map((val, i) => {
            const h = 10 + val * 52;
            return (
              <rect
                key={i}
                x={i * 46}
                y={30 - h / 2}
                width={20}
                height={h}
                rx={10}
                fill={i % 2 === 0 ? STUCK.cyan : STUCK.roseSoft}
                opacity={0.85}
              />
            );
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * SCENE 11 (65.6s - 71.0s): "I'm, I'm stuck on you, wow" (BREATHLESS PIANO-ONLY DROP)
 * Quiet intimate close-up of Reno & Maya leaning close with peaceful closed eyes in soft spotlight
 */
export const Scene11PianoDropClose: React.FC<StuckSceneProps> = ({ globalSec }) => {
  const slowPush = interpolate(globalSec, [65.0, 71.6], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });
  const leanIn = progressSec(globalSec, 65.8, 69.5, EASE.smooth);
  const gap = interpolate(leanIn, [0, 1], [164, 134], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <radialGradient id="st11-spot" cx="50%" cy="48%" r="52%">
            <stop offset="0%" stopColor="#3B255E" />
            <stop offset="55%" stopColor="#121A3D" />
            <stop offset="100%" stopColor="#050918" />
          </radialGradient>
        </defs>

        <g transform={`translate(540, 960) scale(${slowPush}) translate(-540, -960)`}>
          <rect x={0} y={0} width={1080} height={1920} fill="url(#st11-spot)" />

          {/* Luminous Soft Spotlight Halo */}
          <circle cx={540} cy={950} r={340} fill={STUCK.roseSoft} opacity={0.14} />
          <circle cx={540} cy={950} r={220} fill={STUCK.cyanSoft} opacity={0.12} />

          {/* Intimate Close-Up Portrait Leaning Gently Together */}
          <RenoCharacter
            x={540 - gap}
            y={1045}
            scale={1.58}
            globalSec={globalSec}
            wind={0.4}
            outfit="denim"
            pose="idle"
            rimLight="cyan"
            expr={{ eyeOpen: 0.05, closedCurve: 0.85, smile: 0.65, blush: 0.45 }}
          />
          <MayaCharacter
            x={540 + gap}
            y={1052}
            scale={1.58}
            globalSec={globalSec}
            wind={0.4}
            outfit="cardigan"
            pose="idle"
            rimLight="rose"
            expr={{ eyeOpen: 0.05, closedCurve: 0.88, smile: 0.72, blush: 0.55 }}
          />

          {/* Slow Drifting Starlight Motes */}
          <FloatingPetalsSvg globalSec={globalSec * 0.45} direction="up" opacity={0.55} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * SCENE 12 (71.0s - 81.8s): EXPLOSIVE FINAL FULL-BAND CHORUS!
 * Spinning Glowing Neon Cassette + Starburst Bass Rings + Malibu Neon Sky + Joyful Couple!
 */
export const Scene12FinalExplosion: React.FC<StuckSceneProps> = ({ globalSec, audio }) => {
  const beatBounce = dreamPulse(globalSec, 0.5) * 7;
  const burstR = 230 + audio.bass * 120;

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="st12-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#14194A" />
            <stop offset="46%" stopColor="#6D286F" />
            <stop offset="82%" stopColor="#E15A8A" />
            <stop offset="100%" stopColor="#261742" />
          </linearGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#st12-sky)" />

        {/* Explosive Bass-Synced Starburst Rings */}
        <circle cx={540} cy={960} r={burstR} fill="none" stroke={STUCK.roseSoft} strokeWidth={4} opacity={0.35 + audio.bass * 0.35} />
        <circle cx={540} cy={960} r={burstR * 1.28} fill="none" stroke={STUCK.cyanSoft} strokeWidth={3} strokeDasharray="18 14" opacity={0.35 + audio.bass * 0.3} />

        {/* Live 60 FPS Spinning Neon Pastel Cassette Above Characters (y = 515) */}
        <GlowingCassette x={540} y={515} scale={1.12} globalSec={globalSec} bass={audio.bass} />

        {/* Rising Confetti Petals */}
        <FloatingPetalsSvg globalSec={globalSec * 1.25} direction="up" opacity={0.95} />

        {/* Joyful Reno & Maya Beaming Side-by-Side */}
        <g transform={`translate(0, ${beatBounce.toFixed(1)})`}>
          <RenoCharacter
            x={365}
            y={1065}
            scale={1.4}
            globalSec={globalSec}
            wind={2.0}
            outfit="denim"
            pose="idle"
            rimLight="cyan"
            expr={{ eyeOpen: 0.08, closedCurve: 0.95, smile: 0.95, blush: 0.55 }}
          />
          <MayaCharacter
            x={715}
            y={1070}
            scale={1.4}
            globalSec={globalSec}
            wind={2.0}
            outfit="cardigan"
            pose="idle"
            rimLight="peach"
            expr={{ eyeOpen: 0.08, closedCurve: 0.95, smile: 0.98, blush: 0.65 }}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * SCENE 13 (81.8s - 88.2s): "How could I ever go on without you now?"
 * Wide Malibu Dawn Coastal Sunrise: Golden-Pink Sun Rising Over Animated Rolling Pacific Waves!
 */
export const Scene13CoastalSunrise: React.FC<StuckSceneProps> = ({ globalSec, audio }) => {
  const sunRise = interpolate(globalSec, [81.0, 89.0], [920, 770], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="st13-dawn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B285C" />
            <stop offset="40%" stopColor="#9D4B82" />
            <stop offset="72%" stopColor="#F6899D" />
            <stop offset="100%" stopColor="#FDE0B6" />
          </linearGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#st13-dawn)" />

        {/* Rising Peach-Gold California Dawn Sun */}
        <circle cx={540} cy={sunRise} r={175 + audio.bass * 14} fill="#FFF4D4" opacity={0.94} />
        <circle cx={540} cy={sunRise} r={260 + audio.bass * 20} fill={STUCK.peach} opacity={0.28} />

        {/* Animated Shimmering Dawn Ocean Waves */}
        <ShimmeringOceanWaves yTop={1060} globalSec={globalSec} waterColor="#241E4A" shimmerColor="#FDE6B8" />

        {/* Swaying Coastal Palms Framing Horizon */}
        <CoastalPalmTree x={92} y={1450} scale={1.45} globalSec={globalSec} color="#171436" />
        <CoastalPalmTree x={988} y={1450} scale={1.45} flipX globalSec={globalSec} color="#171436" />

        {/* Reno & Maya Watching Dawn Together */}
        <RenoCharacter
          x={382}
          y={1075}
          scale={1.34}
          globalSec={globalSec}
          wind={1.5}
          outfit="denim"
          pose="idle"
          rimLight="peach"
          expr={{ eyeOpen: 0.92, smile: 0.78, browSad: 0, gazeX: 3.5 }}
        />
        <MayaCharacter
          x={698}
          y={1080}
          scale={1.34}
          globalSec={globalSec}
          wind={1.5}
          outfit="cardigan"
          pose="idle"
          rimLight="peach"
          expr={{ eyeOpen: 0.92, smile: 0.85, browSad: 0, gazeX: -3.5 }}
        />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * SCENE 14 (88.2s - 110.0s): Anthemic Outro & Natural Synth Echo Ending
 * Stage 1 (88.2s - 102.5s): Drifting Malibu Polaroid Memory Strip + Live 12-band FFT + Smiling Couple
 * Stage 2 (102.5s - 110.0s): Calm Dawn Ocean Finale + Clean Minimal Typography "LANY • STUCK"
 */
export const Scene14PolaroidOutro: React.FC<StuckSceneProps> = ({ globalSec, audio }) => {
  const memRev = cardReveal(globalSec, 88.6, 0.7);
  const memFadeOut = interpolate(globalSec, [101.2, 103.0], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });
  const endCardOp = interpolate(globalSec, [102.4, 104.2, 108.6, 110.0], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });
  const floatA = Math.sin(globalSec * 1.4) * 10;
  const floatB = Math.cos(globalSec * 1.6) * 10;

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="st14-dawn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#121D4A" />
            <stop offset="46%" stopColor="#5D2E6C" />
            <stop offset="82%" stopColor="#D6688F" />
            <stop offset="100%" stopColor="#F9B58C" />
          </linearGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#st14-dawn)" />

        {/* Glowing Dawn Sun & Shimmering Ocean */}
        <circle cx={540} cy={780} r={168} fill="#FFF2CE" opacity={0.85} />
        <ShimmeringOceanWaves yTop={1140} globalSec={globalSec} waterColor="#1C1940" shimmerColor={STUCK.roseSoft} />

        {/* Floating Drifting Polaroid Memory Cards (88.2s - 102.5s, y = 415..615) */}
        <g opacity={memRev.opacity * memFadeOut}>
          {/* Left Polaroid: 03:42 AM Call */}
          <g transform={`translate(245, ${490 + floatA}) rotate(-6)`}>
            <rect x={-110} y={-110} width={220} height={240} rx={12} fill={STUCK.cream} stroke={STUCK.ink} strokeWidth={3.5} />
            <rect x={-94} y={-94} width={188} height={162} rx={6} fill="#10204A" />
            <circle cx={0} cy={-14} r={44} fill={STUCK.cyan} opacity={0.3} />
            <rect x={-20} y={-44} width={40} height={62} rx={8} fill="#070E24" stroke={STUCK.cyanSoft} strokeWidth={3} />
            <text x={0} y={102} textAnchor="middle" fill={STUCK.ink} fontFamily={FONTS.mono} fontSize={14} fontWeight={700}>
              03:42 AM • CALL
            </text>
          </g>

          {/* Center Polaroid: Pacific Highway */}
          <g transform={`translate(540, ${465 + floatB}) rotate(1.5)`}>
            <rect x={-116} y={-114} width={232} height={248} rx={12} fill={STUCK.cream} stroke={STUCK.ink} strokeWidth={3.5} />
            <rect x={-100} y={-98} width={200} height={168} rx={6} fill="#7B3B7B" />
            <circle cx={0} cy={-4} r={42} fill={STUCK.peach} opacity={0.9} />
            <rect x={-100} y={24} width={200} height={46} fill="#1C1940" />
            <text x={0} y={104} textAnchor="middle" fill={STUCK.ink} fontFamily={FONTS.mono} fontSize={14} fontWeight={700}>
              PACIFIC HIGHWAY
            </text>
          </g>

          {/* Right Polaroid: Malibu Dawn */}
          <g transform={`translate(835, ${495 - floatA}) rotate(6)`}>
            <rect x={-110} y={-110} width={220} height={240} rx={12} fill={STUCK.cream} stroke={STUCK.ink} strokeWidth={3.5} />
            <rect x={-94} y={-94} width={188} height={162} rx={6} fill="#2A1C4C" />
            <path d="M 0 14 C 0 14 -32 -8 -32 -26 C -32 -38 -20 -46 -10 -46 C -4 -46 0 -41 0 -36 C 0 -41 4 -46 10 -46 C 20 -46 32 -38 32 -26 C 32 -8 0 14 0 14 Z" fill={STUCK.rose} />
            <text x={0} y={102} textAnchor="middle" fill={STUCK.ink} fontFamily={FONTS.mono} fontSize={14} fontWeight={700}>
              STUCK ON YOU
            </text>
          </g>
        </g>

        <FloatingPetalsSvg globalSec={globalSec} direction="up" opacity={0.65} />

        {/* Reno & Maya Smiling Warmly Together in Malibu Dawn */}
        <RenoCharacter
          x={392}
          y={1010}
          scale={1.26}
          globalSec={globalSec}
          wind={1.2}
          outfit="denim"
          pose="idle"
          rimLight="peach"
          expr={{ eyeOpen: 0.9, smile: 0.82, browSad: 0, gazeX: 3.5 }}
        />
        <MayaCharacter
          x={688}
          y={1015}
          scale={1.26}
          globalSec={globalSec}
          wind={1.2}
          outfit="cardigan"
          pose="idle"
          rimLight="rose"
          expr={{ eyeOpen: 0.9, smile: 0.88, browSad: 0, gazeX: -3.5 }}
        />

        {/* Soft 12-Band Outro Equalizer Cleanly Below Characters */}
        <g transform="translate(274, 1412)" opacity={0.88}>
          {audio.bands.map((val, i) => {
            const h = 8 + val * 44;
            return (
              <rect
                key={i}
                x={i * 46}
                y={24 - h / 2}
                width={18}
                height={h}
                rx={9}
                fill={i % 2 === 0 ? STUCK.roseSoft : STUCK.cyanSoft}
              />
            );
          })}
        </g>
      </svg>

      {/* Clean Minimal End Title Card (102.4s - 110.0s, Safe Zone top: 410px) */}
      {endCardOp > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 410,
            left: 80,
            right: 80,
            textAlign: "center",
            opacity: endCardOp,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.28em",
              color: STUCK.cyanSoft,
              marginBottom: 10,
            }}
          >
            MALIBU NIGHTS • DREAM POP
          </div>
          <div
            style={{
              fontFamily: FONTS.serifItalic,
              fontSize: 64,
              fontWeight: 700,
              color: STUCK.cream,
              textShadow: "0 10px 30px rgba(7, 14, 36, 0.72)",
            }}
          >
            LANY • Stuck
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
