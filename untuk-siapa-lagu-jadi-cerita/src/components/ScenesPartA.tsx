import React from "react";
import { interpolate } from "remotion";
import { FONTS } from "../fonts";
import { clamp01, EASE, mix, secProg, US_PALETTE } from "../utils/motion";
import { DamarCharacter, DiaCharacter, KiranaCharacter } from "./UntukSiapaCharacters";
import {
  CandleFlameProp,
  ContinuousEmbers,
  SlateRain,
  StarryBackdrop,
} from "./UntukSiapaProps";

export interface SceneProps {
  globalSec: number;
}

/**
 * SCENE 01 (0.0s - 19.6s): Piano Overture — "Lilin di Ruang Sunyi"
 * Quiet midnight window overlooking stars & crescent moon. A warm candle flickers beside
 * a single rose petal on a wooden desk while Damar sits watching quietly as the title fades in & out.
 */
export const Scene01Overture: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [-0.8, 20.6], [1.0, 1.075], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const camY = interpolate(globalSec, [-0.8, 20.6], [-26, 12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const titleAlpha =
    secProg(globalSec, 3.2, 5.2, EASE.gentleOut) * (1 - secProg(globalSec, 14.8, 17.5, EASE.smooth));

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="us01Wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0D101E" />
          <stop offset="48%" stopColor="#1A1F36" />
          <stop offset="84%" stopColor="#26253E" />
          <stop offset="100%" stopColor="#121222" />
        </linearGradient>
        <radialGradient id="us01CandleAura" cx="58%" cy="62%" r="48%">
          <stop offset="0%" stopColor="#FFB84D" stopOpacity="0.34" />
          <stop offset="60%" stopColor="#D67C54" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#0D101E" stopOpacity="0" />
        </radialGradient>
        <clipPath id="us01WinClip">
          <rect x={-276} y={-226} width={552} height={432} rx={18} />
        </clipPath>
      </defs>

      <rect width={1080} height={1920} fill="url(#us01Wall)" />
      <rect width={1080} height={1920} fill="url(#us01CandleAura)" />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, ${-960 + camY})`}>
        {/* Tall Midnight Bedroom Window */}
        <g transform="translate(540, 690)">
          <rect x={-280} y={-230} width={560} height={440} rx={22} fill="#111730" stroke={US_PALETTE.outline} strokeWidth={8} />
          <g clipPath="url(#us01WinClip)">
            <g transform="translate(-540, -240)">
              <StarryBackdrop globalSec={globalSec} count={28} maxY={460} seedOffset={1} />
            </g>
          </g>
          {/* Crescent moon outside window */}
          <g transform="translate(155, -110)">
            <circle cx={0} cy={0} r={54} fill="#FFE9B5" opacity={0.16} />
            <path
              d="M 8 -34 A 36 36 0 1 0 36 22 A 28 28 0 1 1 8 -34 Z"
              fill="#FFF3CF"
              stroke={US_PALETTE.outline}
              strokeWidth={4}
            />
          </g>
          {/* Window mullions */}
          <line x1={0} y1={-230} x2={0} y2={210} stroke={US_PALETTE.outline} strokeWidth={8} />
          <line x1={-280} y1={-15} x2={280} y2={-15} stroke={US_PALETTE.outline} strokeWidth={8} />
          {/* Soft curtains framing left & right */}
          <path d="M -292 -236 L -222 -236 Q -246 -20 -265 220 L -292 220 Z" fill="#2A2F4F" stroke={US_PALETTE.outline} strokeWidth={5.5} />
          <path d="M 292 -236 L 222 -236 Q 246 -20 265 220 L 292 220 Z" fill="#2A2F4F" stroke={US_PALETTE.outline} strokeWidth={5.5} />
        </g>

        {/* Damar seated naturally behind the wooden desk watching the candle */}
        <DamarCharacter
          x={415}
          y={1345}
          scale={1.18}
          globalSec={globalSec}
          sitBlend={0.45}
          leftArmDeg={22}
          rightArmDeg={-28}
          headTiltDeg={-5}
          showGroundShadow={false}
          expression={{
            smile: -0.35,
            eyeOpen: 0.9,
            browSad: 0.7,
            tearAlpha: secProg(globalSec, 9.0, 16.0, EASE.smooth) * 0.65,
            gazeX: 14,
            gazeY: 4,
          }}
        />

        {/* Quiet Wooden Desk in foreground */}
        <rect x={-40} y={1205} width={1160} height={740} fill="#191628" />
        <rect x={60} y={1180} width={960} height={36} rx={10} fill="#463544" stroke={US_PALETTE.outline} strokeWidth={7} />

        {/* Iconic Glass Candle Flame ("nyalamu") & lone crimson petal */}
        <CandleFlameProp x={665} y={1168} scale={1.15} globalSec={globalSec} flameStrength={0.95} />
        <path
          d="M 555 1172 C 572 1160 594 1168 584 1180 C 570 1186 552 1180 555 1172 Z"
          fill={US_PALETTE.rose}
          stroke={US_PALETTE.outline}
          strokeWidth={3.5}
        />

        {/* Quiet Overture Title Card inside lower-third before first vocal enters at 19.7s */}
        {titleAlpha > 0.01 && (
          <g transform="translate(540, 1465)" opacity={titleAlpha}>
            <text
              x={0}
              y={0}
              textAnchor="middle"
              fontFamily={FONTS.display}
              fill={US_PALETTE.flameGold}
              fontSize={46}
              fontWeight={700}
              letterSpacing="0.12em"
              stroke={US_PALETTE.outline}
              strokeWidth={8}
              paintOrder="stroke"
            >
              UNTUK SIAPA?
            </text>
            <text
              x={0}
              y={46}
              textAnchor="middle"
              fontFamily={FONTS.subtitle}
              fill={US_PALETTE.cream}
              fontSize={25}
              fontWeight={700}
              letterSpacing="0.04em"
              opacity={0.9}
            >
              ketika mencintai berarti tahu kapan harus pergi
            </text>
          </g>
        )}

        <ContinuousEmbers globalSec={globalSec} count={20} opacity={0.62} speed={28} />
      </g>
    </svg>
  );
};

/**
 * SCENE 02 (19.6s - 38.0s): "Menyita bahagiamu / Bukan keinginanku"
 * Rainy twilight veranda: Kirana sits downcast beside a dimming amber flame while Damar
 * gently pulls back his reaching hand, realizing his clinging hurts her happiness.
 */
export const Scene02Menyita: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [18.8, 39.0], [1.0, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const pullBack = secProg(globalSec, 24.5, 34.5, EASE.smooth);
  const damarX = mix(385, 310, pullBack);
  const flameDim = mix(0.85, 0.42, secProg(globalSec, 21.0, 32.0, EASE.smooth));

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="us02Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0E1326" />
          <stop offset="52%" stopColor="#1E2644" />
          <stop offset="84%" stopColor="#322C4A" />
          <stop offset="100%" stopColor="#151426" />
        </linearGradient>
        <radialGradient id="us02Amber" cx="64%" cy="56%" r="42%">
          <stop offset="0%" stopColor="#FFB84D" stopOpacity={0.28 * flameDim} />
          <stop offset="100%" stopColor="#0E1326" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#us02Sky)" />
      <rect width={1080} height={1920} fill="url(#us02Amber)" />
      <StarryBackdrop globalSec={globalSec} count={36} maxY={860} seedOffset={2} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Veranda Wooden Pillars & Rainy Terrace */}
        <rect x={-40} y={1260} width={1160} height={680} fill="#1B1930" />
        <line x1={-40} y1={1260} x2={1120} y2={1260} stroke={US_PALETTE.outline} strokeWidth={7} />
        <rect x={78} y={420} width={32} height={845} fill="#2A2642" stroke={US_PALETTE.outline} strokeWidth={6} />
        <rect x={970} y={420} width={32} height={845} fill="#2A2642" stroke={US_PALETTE.outline} strokeWidth={6} />

        {/* Small Veranda Table between Damar & Kirana */}
        <g transform="translate(555, 1265)">
          <rect x={-88} y={-110} width={176} height={22} rx={8} fill="#4C3B4B" stroke={US_PALETTE.outline} strokeWidth={5.5} />
          <rect x={-14} y={-88} width={28} height={92} fill="#362A3A" stroke={US_PALETTE.outline} strokeWidth={5.5} />
          <CandleFlameProp x={0} y={-122} scale={0.92} globalSec={globalSec} flameStrength={flameDim} windLean={0.35} />
        </g>

        {/* DAMAR gently stepping back & retracting hand so he doesn't steal her joy */}
        <DamarCharacter
          x={damarX}
          y={1315}
          scale={1.16}
          globalSec={globalSec}
          leftArmDeg={mix(18, 22, pullBack)}
          rightArmDeg={mix(-64, -18, pullBack)}
          headTiltDeg={mix(-3, -9, pullBack)}
          expression={{
            smile: -0.68,
            eyeOpen: 1,
            browSad: 0.92,
            tearAlpha: 0.7 + pullBack * 0.3,
            cryStream: pullBack * 0.65,
            gazeX: 12,
          }}
        />

        {/* KIRANA looking gently tired/dimmed on the right */}
        <KiranaCharacter
          x={745}
          y={1312}
          scale={1.14}
          globalSec={globalSec}
          facing={-1}
          nyalaGlow={flameDim * 0.7}
          roseBloom={0.22}
          headTiltDeg={-7}
          expression={{
            smile: -0.45,
            eyeOpen: 0.72,
            browSad: 0.75,
            tearAlpha: 0.35,
            gazeX: -6,
            gazeY: 6,
          }}
        />

        <SlateRain globalSec={globalSec} count={52} opacity={0.44} />
      </g>
    </svg>
  );
};

/**
 * SCENE 03 (38.0s - 55.2s): "Memadamkan nyalamu / Bukanlah tujuanku"
 * Close intimate rain-and-ember moment! Kirana's radiant golden candle flame floats center
 * as cool rain gusts blow; Damar shields her flame with both hands so her light brightens again!
 */
export const Scene03Nyalamu: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [37.2, 56.2], [1.0, 1.085], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  // Flame flickers low at 39-44s ("Memadamkan nyalamu"), then Damar shields it bright at 47-54s ("Bukanlah tujuanku")!
  const dimPhase = secProg(globalSec, 38.8, 43.8, EASE.smooth);
  const shieldPhase = secProg(globalSec, 46.8, 52.8, EASE.smooth);
  const flameLevel = clamp01(0.75 - dimPhase * 0.48 + shieldPhase * 0.73);
  const windForce = mix(0.9, 0.12, shieldPhase);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="us03Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0C1022" />
          <stop offset="48%" stopColor="#1D2240" />
          <stop offset="82%" stopColor="#352544" />
          <stop offset="100%" stopColor="#111022" />
        </linearGradient>
        <radialGradient id="us03FlameGlow" cx="50%" cy="54%" r="50%">
          <stop offset="0%" stopColor="#FFE196" stopOpacity={0.18 + flameLevel * 0.34} />
          <stop offset="55%" stopColor="#F07A3E" stopOpacity={0.08 + flameLevel * 0.18} />
          <stop offset="100%" stopColor="#0C1022" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#us03Sky)" />
      <rect width={1080} height={1920} fill="url(#us03FlameGlow)" />
      <StarryBackdrop globalSec={globalSec} count={42} maxY={950} seedOffset={3} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Soft rain-swept stone terrace floor */}
        <rect x={-40} y={1265} width={1160} height={660} fill="#18172C" />
        <line x1={-40} y1={1265} x2={1120} y2={1265} stroke={US_PALETTE.outline} strokeWidth={7} />
        <ellipse cx={540} cy={1335} rx={270} ry={30} fill={US_PALETTE.flameGold} opacity={0.12 + flameLevel * 0.14} />

        {/* Glowing warm silhouette of Kirana peacefully illuminated above-right */}
        <KiranaCharacter
          x={795}
          y={1210}
          scale={0.92}
          globalSec={globalSec}
          facing={-1}
          opacity={0.42 + shieldPhase * 0.38}
          nyalaGlow={flameLevel}
          roseBloom={0.35 + shieldPhase * 0.45}
          expression={{
            smile: mix(-0.15, 0.55, shieldPhase),
            eyeOpen: mix(0.8, 0.25, shieldPhase),
            happyClosed: 0.7,
            browSad: mix(0.5, 0.1, shieldPhase),
          }}
        />

        {/* DAMAR centering both hands gently around the fragile flame to protect her light */}
        <DamarCharacter
          x={455}
          y={1315}
          scale={1.24}
          globalSec={globalSec}
          leftArmDeg={mix(-28, -46, shieldPhase)}
          rightArmDeg={mix(28, 46, shieldPhase)}
          headTiltDeg={mix(-8, -3, shieldPhase)}
          expression={{
            smile: mix(-0.72, -0.25, shieldPhase),
            eyeOpen: 1,
            browSad: mix(0.95, 0.65, shieldPhase),
            tearAlpha: 0.9,
            cryStream: 0.75 * (1 - shieldPhase * 0.3),
            gazeX: 8,
            gazeY: 6,
          }}
        />

        {/* Hero Floating Candle Flame ("nyalamu") held protectively before Damar */}
        <CandleFlameProp
          x={520}
          y={1175 + Math.sin(globalSec * 2.0) * 6}
          scale={1.18}
          globalSec={globalSec}
          flameStrength={flameLevel}
          windLean={windForce}
        />

        <SlateRain globalSec={globalSec} count={56} opacity={0.46} />
        <ContinuousEmbers globalSec={globalSec} count={28} opacity={0.3 + flameLevel * 0.65} speed={52} />
      </g>
    </svg>
  );
};

/**
 * SCENE 04 (55.2s - 74.6s): "Tak mengapa kini / Aku tak berarti"
 * Quiet moonlit hallway with an arched frosted mirror! Damar gazes into his reflection
 * as his own mirrored silhouette slowly fades into translucent twilight dust.
 */
export const Scene04Cermin: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [54.4, 75.6], [1.0, 1.075], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const fadeReflection = secProg(globalSec, 63.0, 73.2, EASE.smooth);
  const reflectionOpacity = mix(0.75, 0.14, fadeReflection);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="us04Wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0E1122" />
          <stop offset="50%" stopColor="#1C213D" />
          <stop offset="86%" stopColor="#292848" />
          <stop offset="100%" stopColor="#121224" />
        </linearGradient>
        <linearGradient id="us04Glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3B4978" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#22294A" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#151932" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#us04Wall)" />
      <StarryBackdrop globalSec={globalSec} count={32} maxY={820} opacity={0.6} seedOffset={4} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Tall Arched Vintage Mirror on Right-Center */}
        <g transform="translate(650, 945)">
          {/* Outer brass-charcoal frame */}
          <path
            d="M -215 330 L -215 -140 A 215 190 0 0 1 215 -140 L 215 330 Z"
            fill="#3B354D"
            stroke={US_PALETTE.outline}
            strokeWidth={9}
          />
          {/* Frosted mirror glass */}
          <path
            d="M -185 304 L -185 -132 A 185 164 0 0 1 185 -132 L 185 304 Z"
            fill="url(#us04Glass)"
            stroke={US_PALETTE.outline}
            strokeWidth={6}
          />
          {/* Glass sheen diagonal bands */}
          <path d="M -150 -160 L -60 -240 L -10 -240 L -150 -100 Z" fill="#FFFFFF" opacity={0.08} />
          <path d="M -130 60 L 130 -180 L 160 -150 L -130 110 Z" fill="#FFFFFF" opacity={0.05} />

          {/* Fading translucent reflection of Damar inside the mirror ("aku tak berarti") */}
          <DamarCharacter
            x={8}
            y={288}
            scale={1.06}
            globalSec={globalSec}
            facing={-1}
            opacity={reflectionOpacity}
            headTiltDeg={mix(-4, -12, fadeReflection)}
            showGroundShadow={false}
            expression={{
              smile: -0.65,
              eyeOpen: mix(0.9, 0.2, fadeReflection),
              browSad: 0.95,
              tearAlpha: 0.95,
              gazeX: -10,
            }}
          />
        </g>

        {/* Hallway Floor */}
        <rect x={-40} y={1275} width={1160} height={660} fill="#18172B" />
        <line x1={-40} y1={1275} x2={1120} y2={1275} stroke={US_PALETTE.outline} strokeWidth={7} />

        {/* Real DAMAR standing left-center looking gently into his fading reflection */}
        <DamarCharacter
          x={345}
          y={1315}
          scale={1.18}
          globalSec={globalSec}
          leftArmDeg={18}
          rightArmDeg={mix(-20, -48, fadeReflection)}
          headTiltDeg={mix(-3, -10, fadeReflection)}
          expression={{
            smile: mix(-0.45, -0.78, fadeReflection),
            eyeOpen: 1,
            browSad: 0.95,
            tearAlpha: 0.95,
            cryStream: 0.85,
            gazeX: 14,
            gazeY: 2,
          }}
        />

        <ContinuousEmbers
          globalSec={globalSec}
          count={28}
          color={US_PALETTE.tear}
          secondary="#B8A9E6"
          opacity={0.45 + fadeReflection * 0.45}
          speed={34}
        />
      </g>
    </svg>
  );
};

/**
 * SCENE 05 (74.6s - 94.0s):
 * "Bila hadirnya yang kau nanti / Biarlah ku yang menukar tempat ini"
 * Warm golden streetlamp park bench! Dia enters warmly from the right while Kirana's
 * eyes light up — and Damar takes slow gentle steps backward OUT of the warm circle of light.
 */
export const Scene05Menukar: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [73.8, 95.0], [1.0, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });

  // Dia walks gently into the warm lamp circle (75.2s -> 83.2s)
  const diaEnter = secProg(globalSec, 75.0, 83.5, EASE.smooth);
  const diaX = mix(1060, 775, diaEnter);
  const diaWalk =
    secProg(globalSec, 74.8, 76.2, EASE.smooth) * (1 - secProg(globalSec, 82.2, 83.8, EASE.smooth));

  // Damar gently steps back leftward yielding his place (84.6s -> 93.4s)
  const swapStep = secProg(globalSec, 84.5, 93.4, EASE.smooth);
  const damarX = mix(385, 190, swapStep);
  const damarWalk =
    secProg(globalSec, 84.4, 85.8, EASE.smooth) * (1 - secProg(globalSec, 92.4, 93.8, EASE.smooth));

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="us05Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#12162C" />
          <stop offset="50%" stopColor="#26294C" />
          <stop offset="84%" stopColor="#3D3152" />
          <stop offset="100%" stopColor="#18162C" />
        </linearGradient>
        <linearGradient id="us05WarmCone" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#FFE5A0" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#FFE5A0" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#us05Sky)" />
      <StarryBackdrop globalSec={globalSec} count={40} maxY={860} seedOffset={5} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Park trees silhouette */}
        <path
          d="M -60 1240 Q 120 1070 290 1160 Q 480 1045 680 1150 Q 880 1055 1140 1185 L 1140 1300 L -60 1300 Z"
          fill="#1F1F3A"
        />

        {/* Park Ground */}
        <rect x={-60} y={1255} width={1200} height={680} fill="#1B1932" />
        <line x1={-60} y1={1255} x2={1140} y2={1255} stroke={US_PALETTE.outline} strokeWidth={7} />

        {/* Classic Warm Golden Streetlamp illuminating the bench on Right-Center */}
        <g transform="translate(650, 1260)">
          <polygon points="-32,-630 32,-630 315,65 -260,65" fill="url(#us05WarmCone)" />
          <rect x={-10} y={-645} width={20} height={645} rx={6} fill="#383252" stroke={US_PALETTE.outline} strokeWidth={6} />
          <circle cx={0} cy={-660} r={34} fill="#FFF3BD" stroke={US_PALETTE.outline} strokeWidth={5.5} />
          <circle cx={0} cy={-660} r={88} fill={US_PALETTE.flameGold} opacity={0.22} />
        </g>

        {/* Warm ground spotlight puddle */}
        <ellipse cx={660} cy={1325} rx={275} ry={34} fill={US_PALETTE.flameGold} opacity={0.2} />

        {/* Wooden Bench in the Warm Circle */}
        <g transform="translate(635, 1272)">
          <rect x={-165} y={-145} width={330} height={30} rx={8} fill="#6E4E4A" stroke={US_PALETTE.outline} strokeWidth={5.5} />
          <rect x={-165} y={-104} width={330} height={30} rx={8} fill="#5E423F" stroke={US_PALETTE.outline} strokeWidth={5.5} />
          <rect x={-178} y={-62} width={356} height={24} rx={8} fill="#7E5B55" stroke={US_PALETTE.outline} strokeWidth={5.5} />
          <rect x={-146} y={-38} width={18} height={48} rx={4} fill="#312942" stroke={US_PALETTE.outline} strokeWidth={5} />
          <rect x={128} y={-38} width={18} height={48} rx={4} fill="#312942" stroke={US_PALETTE.outline} strokeWidth={5} />
        </g>

        {/* KIRANA brightening softly as Dia arrives ("hadirnya yang kau nanti") */}
        <KiranaCharacter
          x={575}
          y={1314}
          scale={1.08}
          globalSec={globalSec}
          facing={1}
          nyalaGlow={0.35 + diaEnter * 0.65}
          roseBloom={0.35 + diaEnter * 0.55}
          expression={{
            smile: mix(-0.15, 0.85, diaEnter),
            eyeOpen: mix(1, 0.25, diaEnter),
            happyClosed: 0.9,
            browSad: mix(0.45, 0, diaEnter),
            gazeX: 12,
          }}
        />

        {/* DIA stepping gently into the golden light */}
        <DiaCharacter
          x={diaX}
          y={1316}
          scale={1.1}
          globalSec={globalSec}
          facing={-1}
          walkBlend={diaWalk}
        />

        {/* DAMAR quietly stepping backward out of the warm golden circle into cool shadow */}
        <DamarCharacter
          x={damarX}
          y={1318}
          scale={1.12}
          globalSec={globalSec}
          facing={1}
          walkBlend={damarWalk}
          opacity={mix(1, 0.78, swapStep)}
          headTiltDeg={mix(-2, -9, swapStep)}
          expression={{
            smile: mix(-0.4, -0.7, swapStep),
            eyeOpen: 1,
            browSad: 0.9,
            tearAlpha: 0.95,
            cryStream: 0.7,
            gazeX: 14,
          }}
        />

        <ContinuousEmbers globalSec={globalSec} count={24} opacity={0.68} speed={36} />
      </g>
    </svg>
  );
};

/**
 * SCENE 06 (94.0s - 111.5s):
 * "Dan saat dia di sini / Ku pastikan ku pergi" + massive swell into 111.6s Rock Chorus!
 * Split warm archway vs cool blue mist: Kirana & Dia stand peacefully inside golden warmth
 * while Damar turns his back and walks gently into the cool twilight rain as scarlet embers rise.
 */
export const Scene06Pergi: React.FC<SceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [93.2, 112.4], [1.0, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });

  // Damar walks steadily away leftward ("Ku pastikan ku pergi", 102.5s -> 111.5s)
  const walkAway = secProg(globalSec, 102.0, 111.5, EASE.smooth);
  const damarX = mix(415, 225, walkAway);
  const damarWalk = secProg(globalSec, 101.8, 103.2, EASE.smooth);
  // Pre-chorus orchestral surge glow right before 111.5s eruption
  const surgeGlow = secProg(globalSec, 108.5, 111.6, EASE.accelerate);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="us06Sky" x1="0" y1="0" x2="1" y2="0.8">
          <stop offset="0%" stopColor="#0E152E" />
          <stop offset="48%" stopColor="#1E2549" />
          <stop offset="82%" stopColor="#58344F" />
          <stop offset="100%" stopColor="#854B4A" />
        </linearGradient>
        <radialGradient id="us06RightWarm" cx="78%" cy="56%" r="44%">
          <stop offset="0%" stopColor="#FFE199" stopOpacity="0.52" />
          <stop offset="60%" stopColor="#E97B6C" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#0E152E" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#us06Sky)" />
      <rect width={1080} height={1920} fill="url(#us06RightWarm)" />
      <StarryBackdrop globalSec={globalSec} count={36} maxY={880} seedOffset={6} />

      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Warm Twilight Archway on Right framing Kirana & Dia */}
        <path
          d="M 570 1265 L 570 760 A 210 210 0 0 1 990 760 L 990 1265 Z"
          fill="#FFE4A8"
          opacity={0.14}
          stroke={US_PALETTE.outline}
          strokeWidth={8}
        />

        {/* Ground */}
        <rect x={-60} y={1260} width={1200} height={680} fill="#181931" />
        <line x1={-60} y1={1260} x2={1140} y2={1260} stroke={US_PALETTE.outline} strokeWidth={7} />

        {/* KIRANA & DIA glowing peacefully inside warm archway */}
        <KiranaCharacter
          x={695}
          y={1312}
          scale={1.04}
          globalSec={globalSec}
          facing={1}
          nyalaGlow={0.92}
          roseBloom={0.85}
          expression={{ smile: 0.95, eyeOpen: 0, happyClosed: 1, browSad: 0, blushAlpha: 0.88 }}
        />
        <DiaCharacter
          x={860}
          y={1314}
          scale={1.06}
          globalSec={globalSec}
          facing={-1}
        />

        {/* DAMAR turning his back and walking away into the misty blue left */}
        <DamarCharacter
          x={damarX}
          y={1318}
          scale={1.16}
          globalSec={globalSec}
          isBack
          walkBlend={damarWalk}
          opacity={mix(1, 0.72, walkAway)}
          headTiltDeg={-5}
        />

        <SlateRain globalSec={globalSec} count={46} opacity={0.38} />
        <ContinuousEmbers
          globalSec={globalSec}
          count={34}
          color={US_PALETTE.roseBright}
          secondary={US_PALETTE.flameGold}
          opacity={0.4 + surgeGlow * 0.6}
          speed={64 + surgeGlow * 55}
        />
      </g>
    </svg>
  );
};
