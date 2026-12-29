import React from "react";
import { interpolate } from "remotion";
import {
  AudioSample60,
  DAHLIA,
  EASE,
  mix,
  sceneProgress,
} from "../utils/motion";
import {
  BanyuCharacter,
  DahliaCharacter,
  DahliaFlower,
  JogloLantern,
} from "./DahliaCharacters";

interface SceneProps {
  globalSec: number;
  audio: AudioSample60;
}

const INK = DAHLIA.ink;

/**
 * ACT VIII (66.4s - 76.2s): Golden Sunset Highland Ridge ("Hey ya a a" Guitar Solo!)
 * Dramatic terracotta sunset ridge with FFT soundwave halos & rushing wind-swept petals.
 */
export const Scene08GoldenGuitarRidge: React.FC<SceneProps> = ({ globalSec, audio }) => {
  const p = sceneProgress(globalSec, 66.4, 76.2);
  const camScale = mix(1.0, 1.09, p);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s08-sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2A0F24" />
          <stop offset="34%" stopColor="#8F2836" />
          <stop offset="65%" stopColor="#E37C35" />
          <stop offset="100%" stopColor="#1B1316" />
        </linearGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#s08-sky)" />

      {/* Giant Blazing Sunset Orb + Rhythmic Soundwave Rings */}
      <g transform="translate(540, 740)">
        <circle cx={0} cy={0} r={210} fill={DAHLIA.amberWarm} opacity={0.86} />
        <circle cx={0} cy={0} r={275} fill={DAHLIA.marigold} opacity={0.28} />
        {[0, 1, 2].map((ri) => {
          const waveP = (globalSec * 0.95 + ri * 0.33) % 1;
          const r = 200 + waveP * 340 + audio.energy * 36;
          return (
            <circle
              key={ri}
              cx={0}
              cy={0}
              r={r.toFixed(1)}
              fill="none"
              stroke={ri % 2 === 0 ? DAHLIA.amberWarm : DAHLIA.crimsonHot}
              strokeWidth={4.5}
              opacity={((1 - waveP) * (0.45 + audio.energy * 0.45)).toFixed(3)}
            />
          );
        })}
      </g>

      <g transform={`translate(540, 960) scale(${camScale.toFixed(4)}) translate(-540, -960)`}>
        {/* Distant Javanese Volcanic Mountain Silhouettes */}
        <path d="M 0 1120 L 240 840 L 450 1040 L 760 790 L 1080 1090 L 1080 1920 L 0 1920 Z" fill="#3B1822" opacity={0.78} />
        <path d="M 0 1240 Q 340 1120 680 1200 T 1080 1160 L 1080 1920 L 0 1920 Z" fill="#1E1216" />

        {/* Wind-Swept Highland Grass Blades */}
        {Array.from({ length: 24 }).map((_, i) => {
          const gx = i * 48 + 10;
          const bend = 34 + Math.sin(globalSec * 4.5 + i * 0.6) * 24;
          return (
            <path
              key={i}
              d={`M ${gx} 1380 Q ${(gx + bend * 0.6).toFixed(1)} 1270 ${(gx + bend).toFixed(1)} ${(1190 + (i % 4) * 28).toFixed(1)}`}
              fill="none"
              stroke="#2C1A1C"
              strokeWidth={5.5}
              strokeLinecap="round"
            />
          );
        })}

        {/* Dramatic Wind-Swept Banyu Holding Crimson Dahlia Against Sunset */}
        <BanyuCharacter
          x={540}
          y={915}
          scale={1.24}
          globalSec={globalSec}
          wind={2.2}
          outfit="linen"
          pose="holdDahlia"
          rimLight="crimson"
          expr={{ smile: 0.58, browSad: 0.08, gazeX: 2, blush: 0.3 }}
        />

        {/* Fast Sweeping Sunset Petals */}
        {Array.from({ length: 10 }).map((_, i) => {
          const px = ((globalSec * (260 + i * 24) + i * 130) % 1240) - 80;
          const py = 540 + (i * 84) % 700 + Math.sin(globalSec * 3.4 + i) * 32;
          return (
            <ellipse
              key={i}
              cx={px.toFixed(1)}
              cy={py.toFixed(1)}
              rx={16}
              ry={7}
              fill={i % 2 === 0 ? DAHLIA.crimsonHot : DAHLIA.amberWarm}
              transform={`rotate(${(-24 + i * 9).toFixed(1)}, ${px.toFixed(1)}, ${py.toFixed(1)})`}
              opacity={0.78}
            />
          );
        })}
      </g>
    </svg>
  );
};

/**
 * ACT IX (76.2s - 84.8s): Festive Koplo Pendopo Groove ("Sikat bro! Ih!")
 * High-energy Javanese Joglo courtyard pulsing hard to 156 BPM bass + 12-band marigold-crimson FFT!
 */
export const Scene09KoploPendopoGroove: React.FC<SceneProps> = ({ globalSec, audio }) => {
  const beatBounce = audio.bass * 18;
  const mandalaRot = globalSec * 22;

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s09-bg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1A0C22" />
          <stop offset="48%" stopColor="#461829" />
          <stop offset="100%" stopColor="#12271E" />
        </linearGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#s09-bg)" />

      {/* Festive Rotating Batik-Lotus Mandala Pulsing to Kendang Bass */}
      <g transform={`translate(540, 820) rotate(${mandalaRot.toFixed(2)}) scale(${(1 + audio.bass * 0.14).toFixed(3)})`} opacity={0.28 + audio.bass * 0.22}>
        <circle cx={0} cy={0} r={340} fill="none" stroke={DAHLIA.marigold} strokeWidth={5} strokeDasharray="16 12" />
        {Array.from({ length: 12 }).map((_, i) => (
          <path
            key={i}
            d="M 0 -90 C -42 -180 -36 -280 0 -330 C 36 -280 42 -180 0 -90 Z"
            fill={i % 2 === 0 ? DAHLIA.crimson : DAHLIA.marigold}
            opacity={0.62}
            transform={`rotate(${i * 30})`}
          />
        ))}
      </g>

      {/* Crisscrossing Javanese Festival String Lights */}
      <g>
        <path d="M 0 380 Q 540 500 1080 380" fill="none" stroke="#362219" strokeWidth={4} />
        <path d="M 0 470 Q 540 580 1080 470" fill="none" stroke="#362219" strokeWidth={3.5} />
        {Array.from({ length: 11 }).map((_, i) => {
          const t = i / 10;
          const bx = t * 1080;
          const by = 380 + Math.sin(t * Math.PI) * 62;
          const bandVal = audio.bands[i % 12] ?? 0.3;
          const col = i % 2 === 0 ? DAHLIA.amberWarm : DAHLIA.crimsonHot;
          return (
            <g key={i} transform={`translate(${bx.toFixed(1)}, ${by.toFixed(1)})`}>
              <circle cx={0} cy={14} r={(24 + bandVal * 26).toFixed(1)} fill={col} opacity={0.34} />
              <circle cx={0} cy={14} r={10} fill={col} stroke={INK} strokeWidth={2} />
            </g>
          );
        })}
      </g>

      {/* Flanking Swinging Joglo Lanterns */}
      <JogloLantern x={175} y={360} cordLength={85} scale={0.96} globalSec={globalSec} phase={0.4} glowBoost={audio.bass} />
      <JogloLantern x={905} y={360} cordLength={85} scale={0.96} globalSec={globalSec} phase={1.9} glowBoost={audio.bass} />

      {/* Joyful Banyu in Emerald-Gold Batik Kemeja Grooving on Beat */}
      <BanyuCharacter
        x={540}
        y={895 - beatBounce}
        scale={1.26}
        globalSec={globalSec}
        wind={1.5}
        outfit="batik"
        pose="holdDahlia"
        rimLight="marigold"
        expr={{ smile: 0.94, blush: 0.45, gazeX: Math.sin(globalSec * 4.2) * 3 }}
      />

      {/* Live 12-Band Marigold-Crimson Botanical Equalizer Along Pendopo Stage */}
      <g transform="translate(156, 1372)">
        {audio.bands.map((val, i) => {
          const h = 22 + val * 118;
          const bx = i * 66;
          return (
            <g key={i} transform={`translate(${bx}, 0)`}>
              <rect
                x={0}
                y={(-h).toFixed(1)}
                width={42}
                height={h.toFixed(1)}
                rx={14}
                fill={i % 2 === 0 ? DAHLIA.crimsonHot : DAHLIA.marigold}
                stroke={INK}
                strokeWidth={2.5}
                opacity={0.92}
              />
              <circle cx={21} cy={(-h - 14).toFixed(1)} r={6} fill={DAHLIA.amberWarm} opacity={0.85} />
            </g>
          );
        })}
      </g>
    </svg>
  );
};

/**
 * ACT X (84.8s - 96.4s): Carved Javanese Gebyok Heart Door ("Aku nunggu / Mbukak lawang atimu / Kanggo aku")
 * Ornate teak double wooden doors swing smoothly open releasing golden light onto patient Banyu!
 */
export const Scene10GebyokHeartDoor: React.FC<SceneProps> = ({ globalSec, audio }) => {
  const p = sceneProgress(globalSec, 84.8, 96.4);
  const doorOpen = interpolate(p, [0.06, 0.88], [0.05, 0.92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  // Door panel compression mimics 3D outward swing
  const panelScaleX = mix(1.0, 0.24, doorOpen);
  const lightWidth = mix(36, 560, doorOpen);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s10-wall" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1B1012" />
          <stop offset="50%" stopColor="#2B1914" />
          <stop offset="100%" stopColor="#120B0A" />
        </linearGradient>
        <radialGradient id="s10-inner-glow" cx="50%" cy="46%" r="60%">
          <stop offset="0%" stopColor="#FFF4CC" stopOpacity={0.95} />
          <stop offset="48%" stopColor={DAHLIA.marigold} stopOpacity={0.62} />
          <stop offset="100%" stopColor={DAHLIA.crimson} stopOpacity={0.08} />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#s10-wall)" />

      {/* Carved Javanese Gebyok Outer Wooden Frame */}
      <rect x={160} y={405} width={760} height={955} rx={18} fill="#3E2318" stroke={INK} strokeWidth={5} />
      {/* Top Carved Crown Arch */}
      <path d="M 140 420 Q 540 325 940 420 L 920 458 Q 540 378 160 458 Z" fill="#522E1E" stroke={INK} strokeWidth={4.5} />
      <DahliaFlower x={540} y={392} scale={0.72} bloom={1} globalSec={globalSec} hueVariant="marigold" />

      {/* Warm Radiant Inner Courtyard Revealed Behind Opening Doors */}
      <rect x={210} y={465} width={660} height={875} fill="url(#s10-inner-glow)" />

      {/* Spill of Golden Sunbeams Streaming Outward Through Crack */}
      <polygon
        points={`${(540 - lightWidth * 0.45).toFixed(1)},465 ${(540 + lightWidth * 0.45).toFixed(1)},465 ${(540 + lightWidth * 0.92).toFixed(1)},1680 ${(540 - lightWidth * 0.92).toFixed(1)},1680`}
        fill={DAHLIA.amberWarm}
        opacity={(0.22 + doorOpen * 0.25 + audio.mid * 0.08).toFixed(3)}
      />

      {/* Glimpse of Radiant Dahlia Blooms Inside the Open Heart Courtyard */}
      <g opacity={doorOpen.toFixed(3)}>
        <DahliaFlower x={440} y={670} scale={0.95} bloom={1} globalSec={globalSec} hueVariant="crimson" />
        <DahliaFlower x={645} y={655} scale={0.9} bloom={1} globalSec={globalSec} hueVariant="rose" />
      </g>

      {/* Left Swinging Carved Teak Gebyok Panel */}
      <g transform={`translate(210, 465) scale(${panelScaleX.toFixed(3)}, 1)`}>
        <rect x={0} y={0} width={330} height={875} fill="#5C3422" stroke={INK} strokeWidth={4.5} />
        <rect x={34} y={42} width={262} height={360} rx={12} fill="#472618" stroke={DAHLIA.marigold} strokeWidth={3} />
        <rect x={34} y={448} width={262} height={375} rx={12} fill="#472618" stroke={DAHLIA.marigold} strokeWidth={3} />
        <circle cx={292} cy={435} r={14} fill={DAHLIA.marigold} stroke={INK} strokeWidth={3} />
      </g>

      {/* Right Swinging Carved Teak Gebyok Panel */}
      <g transform={`translate(870, 465) scale(${(-panelScaleX).toFixed(3)}, 1)`}>
        <rect x={0} y={0} width={330} height={875} fill="#5C3422" stroke={INK} strokeWidth={4.5} />
        <rect x={34} y={42} width={262} height={360} rx={12} fill="#472618" stroke={DAHLIA.marigold} strokeWidth={3} />
        <rect x={34} y={448} width={262} height={375} rx={12} fill="#472618" stroke={DAHLIA.marigold} strokeWidth={3} />
        <circle cx={292} cy={435} r={14} fill={DAHLIA.marigold} stroke={INK} strokeWidth={3} />
      </g>

      {/* Warm Stone Threshold Step Grounding Banyu Solidly in the Open Doorway */}
      <rect x={160} y={1332} width={760} height={38} rx={6} fill="#5C3B28" stroke={INK} strokeWidth={4} />
      <rect x={120} y={1366} width={840} height={54} rx={8} fill="#3B2318" stroke={INK} strokeWidth={4} />

      {/* Foreground Patient Banyu Holding Fresh Crimson Dahlia Bathed in Warm Light */}
      <BanyuCharacter
        x={540}
        y={962}
        scale={1.18}
        globalSec={globalSec}
        wind={0.85}
        outfit="batik"
        pose="holdDahlia"
        rimLight="marigold"
        expr={{ smile: mix(0.28, 0.78, doorOpen), browSad: mix(0.25, 0.0, doorOpen), blush: 0.35 }}
      />
    </svg>
  );
};

/**
 * ACT XI (96.4s - 109.0s): Stepping-Stone Courage Walk ("Maju wedi... Rasane ra penak")
 * Banyu leaves twilight shadow behind and steps courageously across water stones toward golden warmth!
 */
export const Scene11SteppingStoneCourage: React.FC<SceneProps> = ({ globalSec, audio }) => {
  const p = sceneProgress(globalSec, 96.4, 109.0);
  const walkX = mix(335, 650, p);
  const walkScale = mix(1.1, 1.24, p);
  const stepBounce = Math.abs(Math.sin(globalSec * 3.8)) * 12;
  const resolveSmile = mix(-0.22, 0.72, p);
  const resolveBrow = mix(0.65, 0.05, p);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s11-grad" x1="0%" y1="30%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#1A122C" />
          <stop offset="52%" stopColor="#263B32" />
          <stop offset="100%" stopColor="#C85A32" />
        </linearGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#s11-grad)" />

      {/* Warm Destination Beacon Glowing on Right Horizon */}
      <circle cx={960} cy={780} r={(260 + audio.energy * 48).toFixed(1)} fill={DAHLIA.amberWarm} opacity={0.28} />
      <circle cx={960} cy={780} r={140} fill={DAHLIA.crimsonHot} opacity={0.22} />

      {/* Reflective Garden Pond */}
      <rect x={0} y={1140} width={1080} height={780} fill="#0D2220" opacity={0.92} />

      {/* Glowing Stepping Stones Across the Pond with Ripples */}
      {[210, 390, 570, 750, 930].map((sx, idx) => {
        const isLit = walkX + 80 >= sx;
        const rip = (globalSec * 1.1 + idx * 0.25) % 1;
        return (
          <g key={sx} transform={`translate(${sx}, ${1265 - idx * 14})`}>
            {isLit && (
              <ellipse
                cx={0}
                cy={0}
                rx={(74 + rip * 48).toFixed(1)}
                ry={(22 + rip * 14).toFixed(1)}
                fill="none"
                stroke={DAHLIA.amberWarm}
                strokeWidth={2.4}
                opacity={(1 - rip).toFixed(2)}
              />
            )}
            <ellipse
              cx={0}
              cy={0}
              rx={68}
              ry={20}
              fill={isLit ? "#5C4332" : "#222933"}
              stroke={isLit ? DAHLIA.marigold : INK}
              strokeWidth={3.2}
            />
          </g>
        );
      })}

      {/* Floating Pond Dahlia Blossoms */}
      <DahliaFlower x={175} y={1360} scale={0.72} bloom={1} globalSec={globalSec} hueVariant="crimson" />
      <DahliaFlower x={885} y={1345} scale={0.86} bloom={1} globalSec={globalSec} hueVariant="marigold" />

      {/* Banyu Stepping Forward Courageously Into the Warm Light */}
      <BanyuCharacter
        x={walkX}
        y={925 - stepBounce}
        scale={walkScale}
        globalSec={globalSec}
        wind={1.35}
        outfit="batik"
        pose="holdDahlia"
        rimLight={p > 0.45 ? "marigold" : "crimson"}
        expr={{ smile: resolveSmile, browSad: resolveBrow, gazeX: 4, blush: 0.34 }}
      />
    </svg>
  );
};

/**
 * ACT XII (109.0s - 121.6s): Crimson Dahlia Garden Reunion ("Rino wengi... Kembangku Dahlia")
 * Dahlia turns joyfully amid golden lanterns & blooms as Banyu arrives offering the glowing Dahlia!
 */
export const Scene12DahliaGardenReunion: React.FC<SceneProps> = ({ globalSec, audio }) => {
  const p = sceneProgress(globalSec, 109.0, 121.6);
  const banyuX = mix(285, 392, p);
  const dahliaX = mix(795, 692, p);
  const camScale = mix(1.0, 1.07, p);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s12-sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#24102E" />
          <stop offset="42%" stopColor="#6D2039" />
          <stop offset="76%" stopColor="#1D4735" />
          <stop offset="100%" stopColor="#0C2118" />
        </linearGradient>
        <radialGradient id="s12-glow" cx="50%" cy="48%" r="55%">
          <stop offset="0%" stopColor={DAHLIA.amberWarm} stopOpacity={0.5} />
          <stop offset="55%" stopColor={DAHLIA.crimsonHot} stopOpacity={0.22} />
          <stop offset="100%" stopColor={DAHLIA.forestDeep} stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#s12-sky)" />
      <rect width={1080} height={1920} fill="url(#s12-glow)" />

      <g transform={`translate(540, 960) scale(${camScale.toFixed(4)}) translate(-540, -960)`}>
        {/* Botanical Floral Arch Lit with Joglo Lanterns */}
        <path
          d="M 110 1460 L 110 700 C 110 380 300 280 540 280 C 780 280 970 380 970 700 L 970 1460"
          fill="none"
          stroke={DAHLIA.marigold}
          strokeWidth={7}
          opacity={0.55}
        />
        <JogloLantern x={260} y={330} cordLength={88} scale={0.95} globalSec={globalSec} phase={0.3} glowBoost={audio.bass} />
        <JogloLantern x={820} y={330} cordLength={88} scale={0.95} globalSec={globalSec} phase={2.2} glowBoost={audio.bass} />

        {/* Lush Dahlia Garden Backdrop */}
        <DahliaFlower x={175} y={760} scale={1.15} bloom={1} globalSec={globalSec} hueVariant="crimson" />
        <DahliaFlower x={905} y={740} scale={1.15} bloom={1} globalSec={globalSec} hueVariant="marigold" />

        {/* Banyu Arriving Warmly Offering the Crimson Dahlia */}
        <BanyuCharacter
          x={banyuX}
          y={920}
          scale={1.14}
          globalSec={globalSec}
          wind={1.15}
          outfit="batik"
          pose="holdDahlia"
          rimLight="marigold"
          expr={{ smile: 0.9, blush: 0.48, gazeX: 4 }}
        />

        {/* Dahlia Turning Joyfully with Radiant Sparkling Eyes */}
        <DahliaCharacter
          x={dahliaX}
          y={905}
          scale={1.14}
          globalSec={globalSec}
          wind={1.25}
          outfit="gardenDress"
          pose="reachHand"
          rimLight="crimson"
          expr={{ smile: 0.95, blush: 0.56, gazeX: -4 }}
        />

        {/* Radiant Sparkle Between Them */}
        <circle cx={540} cy={870} r={(36 + audio.energy * 26).toFixed(1)} fill={DAHLIA.amberWarm} opacity={0.32} />

        {/* Lush Emerald Garden Foliage Mound Grounding Both Characters */}
        <path
          d="M 0 1270 Q 190 1205 380 1265 Q 540 1230 700 1265 Q 890 1205 1080 1270 L 1080 1920 L 0 1920 Z"
          fill="#0F2D21"
          stroke={INK}
          strokeWidth={3.5}
        />
        <DahliaFlower x={155} y={1295} scale={1.32} bloom={1} globalSec={globalSec} hueVariant="rose" />
        <DahliaFlower x={540} y={1340} scale={1.08} bloom={1} globalSec={globalSec} hueVariant="crimson" />
        <DahliaFlower x={920} y={1290} scale={1.32} bloom={1} globalSec={globalSec} hueVariant="crimson" />
      </g>
    </svg>
  );
};

/**
 * ACT XIII (121.6s - 130.2s): Intertwined Hands Macro Close-Up ("Panyuwunku mugo gandeng tanganmu / Nganti tekane matiku")
 * Intimate sculpted close-up of Banyu & Dahlia's hands clasping gently around a glowing crimson Dahlia!
 */
export const Scene13IntertwinedHands: React.FC<SceneProps> = ({ globalSec, audio }) => {
  const p = sceneProgress(globalSec, 121.6, 130.2);
  const sep = interpolate(p, [0, 0.44], [116, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const claspGlow = interpolate(p, [0.32, 0.65], [0.25, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const floatY = Math.sin(globalSec * 1.9) * 8;

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s13-bg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#170E24" />
          <stop offset="50%" stopColor="#3D172B" />
          <stop offset="100%" stopColor="#0E231A" />
        </linearGradient>
        <radialGradient id="s13-heartglow" cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor={DAHLIA.amberWarm} stopOpacity={0.72} />
          <stop offset="45%" stopColor={DAHLIA.crimsonHot} stopOpacity={0.32} />
          <stop offset="100%" stopColor="#170E24" stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#s13-bg)" />
      <rect width={1080} height={1920} fill="url(#s13-heartglow)" opacity={claspGlow.toFixed(3)} />

      {/* Dreamy Golden Lantern Bokeh Behind Hands */}
      {[
        { cx: 190, cy: 520, r: 86 },
        { cx: 880, cy: 580, r: 102 },
        { cx: 240, cy: 1180, r: 90 },
        { cx: 840, cy: 1140, r: 82 },
      ].map((b, i) => (
        <circle
          key={i}
          cx={(b.cx + Math.sin(globalSec * 0.8 + i) * 18).toFixed(1)}
          cy={(b.cy + Math.cos(globalSec * 0.7 + i) * 16).toFixed(1)}
          r={(b.r + audio.bass * 18).toFixed(1)}
          fill={i % 2 === 0 ? DAHLIA.marigold : DAHLIA.crimsonHot}
          opacity={0.18}
        />
      ))}

      {/* Expanding Luminous Clasp Halo */}
      <g transform={`translate(540, ${(885 + floatY).toFixed(1)})`}>
        <circle cx={0} cy={0} r={(170 + audio.energy * 48).toFixed(1)} fill={DAHLIA.amberWarm} opacity={(0.24 * claspGlow).toFixed(3)} />
        <circle cx={0} cy={0} r={(245 + audio.bass * 36).toFixed(1)} fill="none" stroke={DAHLIA.amberWarm} strokeWidth={3} strokeDasharray="10 12" opacity={(0.48 * claspGlow).toFixed(3)} />

        {/* BANYU'S LEFT HAND (Emerald Batik Sleeve + Warm Sculpted Hand) */}
        <g transform={`translate(${(-sep).toFixed(1)}, 0)`}>
          {/* Emerald-Gold Batik Sleeve Cuff */}
          <path d="M -560 95 L -165 25 L -145 145 L -560 235 Z" fill="#163B2C" stroke={INK} strokeWidth={5} />
          <path d="M -210 34 L -190 152" stroke={DAHLIA.marigold} strokeWidth={8} />
          {/* Hand & Sculpted Fingers Reaching Right */}
          <path
            d="M -168 38 C -112 2 -52 -16 8 -14 C 34 -12 46 8 34 26 C 54 32 58 54 40 68 C 52 80 46 102 26 110 C 30 128 14 146 -12 146 C -64 146 -116 142 -152 134 Z"
            fill={DAHLIA.skinMain}
            stroke={INK}
            strokeWidth={4.6}
            strokeLinejoin="round"
          />
          {/* Subtle Warm Knuckle Rim Light */}
          <path d="M -112 12 Q -46 -10 12 -6" fill="none" stroke={DAHLIA.amberWarm} strokeWidth={4} strokeLinecap="round" opacity={0.75} />
        </g>

        {/* DAHLIA'S RIGHT HAND (Cream Selendang Cuff + Delicate Sculpted Hand) */}
        <g transform={`translate(${sep.toFixed(1)}, 0)`}>
          {/* Cream Selendang + Crimson Dress Cuff */}
          <path d="M 560 95 L 165 25 L 145 145 L 560 235 Z" fill="#F8EEDB" stroke={INK} strokeWidth={5} />
          <path d="M 210 34 L 190 152" stroke={DAHLIA.crimson} strokeWidth={8} />
          {/* Graceful Hand & Fingers Interlocking Left */}
          <path
            d="M 168 34 C 110 -4 52 -20 -6 -16 C -34 -14 -44 6 -30 24 C -50 32 -54 54 -36 68 C -46 82 -40 104 -20 112 C -24 128 -8 146 16 144 C 66 144 114 140 152 132 Z"
            fill={DAHLIA.skinLight}
            stroke={INK}
            strokeWidth={4.6}
            strokeLinejoin="round"
          />
          {/* Interlocking Finger Accent Lines */}
          <path d="M -28 24 Q 14 20 44 26" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" opacity={0.65} />
          <path d="M -34 68 Q 10 64 38 68" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" opacity={0.65} />
          <path d="M -20 110 Q 12 106 32 108" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" opacity={0.65} />
        </g>

        {/* Radiant Crimson Dahlia Blossom Glowing Right Above Their Clasped Hands! */}
        <DahliaFlower
          x={0}
          y={-72}
          scale={1.48 + claspGlow * 0.2}
          bloom={1}
          globalSec={globalSec}
          hueVariant="crimson"
        />
      </g>
    </svg>
  );
};

/**
 * ACT XIV (130.2s - 134.5s): Eternal Blossom Finale ("Dahlia Sayangku")
 * Banyu & Dahlia side-by-side under starry glowing Joglo lantern arch as petals rise warmly.
 */
export const Scene14EternalBlossomFinale: React.FC<SceneProps> = ({ globalSec, audio }) => {
  const p = sceneProgress(globalSec, 130.2, 134.5);
  const camScale = mix(1.0, 1.06, p);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s14-sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#180D24" />
          <stop offset="44%" stopColor="#4F1B33" />
          <stop offset="78%" stopColor="#1B3F30" />
          <stop offset="100%" stopColor="#0A1B14" />
        </linearGradient>
        <radialGradient id="s14-warm" cx="50%" cy="46%" r="55%">
          <stop offset="0%" stopColor={DAHLIA.amberWarm} stopOpacity={0.56} />
          <stop offset="56%" stopColor={DAHLIA.crimsonHot} stopOpacity={0.22} />
          <stop offset="100%" stopColor="#0A1B14" stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#s14-sky)" />
      <rect width={1080} height={1920} fill="url(#s14-warm)" />

      {/* Starry Night Crown */}
      {Array.from({ length: 24 }).map((_, i) => {
        const sx = ((i * 167) % 980) + 50;
        const sy = ((i * 73) % 520) + 270;
        const tw = 0.4 + 0.6 * Math.abs(Math.sin(globalSec * 2.2 + i));
        return <circle key={i} cx={sx} cy={sy} r={2.2 + (i % 3)} fill={DAHLIA.cream} opacity={tw.toFixed(2)} />;
      })}

      <g transform={`translate(540, 960) scale(${camScale.toFixed(4)}) translate(-540, -960)`}>
        {/* Grand Carved Botanical Joglo Archway */}
        <path
          d="M 105 1480 L 105 700 C 105 380 300 285 540 285 C 780 285 975 380 975 700 L 975 1480"
          fill="none"
          stroke={DAHLIA.amberWarm}
          strokeWidth={8}
          opacity={0.62}
        />
        <JogloLantern x={245} y={335} cordLength={84} scale={0.96} globalSec={globalSec} phase={0.5} glowBoost={audio.energy} />
        <JogloLantern x={835} y={335} cordLength={84} scale={0.96} globalSec={globalSec} phase={2.1} glowBoost={audio.energy} />

        {/* Banyu & Dahlia Standing Close Together in Serene Joy */}
        <BanyuCharacter
          x={435}
          y={920}
          scale={1.12}
          globalSec={globalSec}
          wind={0.85}
          outfit="batik"
          pose="idle"
          rimLight="marigold"
          expr={{ smile: 0.92, eyeOpen: 0.12, closedCurve: 0.85, blush: 0.48 }}
        />
        <DahliaCharacter
          x={652}
          y={908}
          scale={1.12}
          globalSec={globalSec}
          wind={0.95}
          outfit="gardenDress"
          pose="idle"
          rimLight="crimson"
          expr={{ smile: 0.95, eyeOpen: 0.12, closedCurve: 0.88, blush: 0.56 }}
        />

        {/* Lush Botanical Foliage Foreground Grounding Finale Portrait */}
        <path
          d="M 0 1275 Q 200 1210 400 1268 Q 540 1235 680 1268 Q 880 1210 1080 1275 L 1080 1920 L 0 1920 Z"
          fill="#0D281D"
          stroke={INK}
          strokeWidth={3.5}
        />
        {/* Radiant Twin Crimson & Marigold Dahlia Blooms Framing Foreground */}
        <DahliaFlower x={200} y={1310} scale={1.36} bloom={1} globalSec={globalSec} hueVariant="crimson" />
        <DahliaFlower x={880} y={1310} scale={1.36} bloom={1} globalSec={globalSec} hueVariant="marigold" />
        <DahliaFlower x={540} y={1285} scale={1.08} bloom={1} globalSec={globalSec} hueVariant="crimson" />
      </g>
    </svg>
  );
};
