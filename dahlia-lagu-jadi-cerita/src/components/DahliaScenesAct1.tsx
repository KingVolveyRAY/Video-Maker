import React from "react";
import { interpolate } from "remotion";
import { FONTS } from "../fonts";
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
  DekneSilhouette,
  JogloLantern,
} from "./DahliaCharacters";

interface SceneProps {
  globalSec: number;
  audio: AudioSample60;
}

const INK = DAHLIA.ink;

/**
 * ACT I (0.0s - 9.0s): Sunlit Javanese Botanical Glass Conservatory Opening
 * Giant crimson Dahlia blooms inside warm morning sunbeams as Banyu softly admires Dahlia.
 */
export const Scene01GlassConservatory: React.FC<SceneProps> = ({ globalSec, audio }) => {
  const p = sceneProgress(globalSec, 0.0, 9.0);
  const bloom = interpolate(globalSec, [0.2, 3.6], [0.18, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const titleOpacity = interpolate(globalSec, [0.35, 1.1, 3.2, 4.1], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const charsReveal = interpolate(globalSec, [2.4, 4.3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const heroFlowerScale = interpolate(globalSec, [2.4, 4.8], [2.45, 0.92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const heroFlowerY = interpolate(globalSec, [2.4, 4.8], [840, 560], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const camScale = mix(1.0, 1.05, p);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s01-bg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0C231A" />
          <stop offset="45%" stopColor="#173D2D" />
          <stop offset="100%" stopColor="#0A1913" />
        </linearGradient>
        <radialGradient id="s01-sun" cx="68%" cy="22%" r="65%">
          <stop offset="0%" stopColor={DAHLIA.amberWarm} stopOpacity={0.55} />
          <stop offset="48%" stopColor={DAHLIA.terracotta} stopOpacity={0.18} />
          <stop offset="100%" stopColor={DAHLIA.forestDeep} stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#s01-bg)" />
      <rect width={1080} height={1920} fill="url(#s01-sun)" />

      <g transform={`translate(540, 960) scale(${camScale.toFixed(4)}) translate(-540, -960)`}>
        {/* Botanical Glass Conservatory Iron Arches */}
        <g opacity={0.46}>
          <path d="M 90 1920 L 90 660 C 90 360 300 220 540 220 C 780 220 990 360 990 660 L 990 1920" fill="none" stroke={DAHLIA.sageSoft} strokeWidth={7} />
          <path d="M 180 1920 L 180 680 C 180 430 340 310 540 310 C 740 310 900 430 900 680 L 900 1920" fill="none" stroke={DAHLIA.sageSoft} strokeWidth={4} />
          {[360, 540, 720].map((lx) => (
            <line key={lx} x1={lx} y1={220} x2={lx} y2={1600} stroke={DAHLIA.sageSoft} strokeWidth={2.4} opacity={0.55} />
          ))}
          {[560, 820, 1080, 1340].map((ly) => (
            <line key={ly} x1={90} y1={ly} x2={990} y2={ly} stroke={DAHLIA.sageSoft} strokeWidth={2.4} opacity={0.5} />
          ))}
        </g>

        {/* Sweeping Golden Morning Sunbeams */}
        <g opacity={(0.22 + audio.mid * 0.14).toFixed(3)}>
          <polygon
            points={`${(680 + Math.sin(globalSec * 0.7) * 28).toFixed(1)},120 980,120 560,1720 180,1720`}
            fill={DAHLIA.amberWarm}
          />
          <polygon
            points={`${(440 + Math.cos(globalSec * 0.6) * 22).toFixed(1)},120 620,120 260,1720 60,1720`}
            fill={DAHLIA.cream}
            opacity={0.45}
          />
        </g>

        {/* Swaying Hanging Botanical Vines */}
        {[150, 310, 770, 930].map((vx, i) => {
          const sway = Math.sin(globalSec * 1.4 + i * 1.3) * 14;
          return (
            <g key={vx} opacity={0.75}>
              <path
                d={`M ${vx} 200 Q ${(vx + sway).toFixed(1)} 390 ${(vx - sway * 0.6).toFixed(1)} 560`}
                fill="none"
                stroke="#29634A"
                strokeWidth={5}
              />
              {[290, 380, 470].map((ly, li) => (
                <ellipse
                  key={li}
                  cx={(vx + sway * (0.4 + li * 0.2) + (li % 2 === 0 ? 16 : -16)).toFixed(1)}
                  cy={ly}
                  rx={16}
                  ry={8}
                  fill="#2C6E51"
                  transform={`rotate(${li % 2 === 0 ? -24 : 24}, ${vx}, ${ly})`}
                />
              ))}
            </g>
          );
        })}

        {/* Warm Sunlit Conservatory Floor & Potted Dahlia Bush */}
        <rect x={0} y={1240} width={1080} height={680} fill="#10291F" />
        <line x1={0} y1={1240} x2={1080} y2={1240} stroke={DAHLIA.marigold} strokeWidth={3} opacity={0.38} />

        {/* Characters Revealed Smoothly After Opening Bloom */}
        <g opacity={charsReveal.toFixed(3)}>
          {/* Dahlia admiring flowers in sunlit background-right */}
          <DahliaCharacter
            x={760}
            y={895}
            scale={1.06}
            flipX
            globalSec={globalSec}
            wind={0.8}
            outfit="kebayaModern"
            pose="smileGarden"
            rimLight="marigold"
            expr={{ smile: 0.72, blush: 0.45, gazeX: -3 }}
          />
          {/* Banyu admiring her warmly from left-foreground */}
          <BanyuCharacter
            x={318}
            y={945}
            scale={1.16}
            globalSec={globalSec}
            wind={0.7}
            outfit="linen"
            pose="holdDahlia"
            rimLight="marigold"
            expr={{ smile: 0.52, blush: 0.35, gazeX: 4 }}
          />
        </g>

        {/* Centerpiece Blooming Crimson Dahlia Flower */}
        <DahliaFlower
          x={540}
          y={heroFlowerY}
          scale={heroFlowerScale}
          bloom={bloom}
          globalSec={globalSec}
        />

        {/* Foreground Conservatory Botanical Hedge Planter Grounding Both Characters */}
        <path
          d="M 0 1280 Q 160 1210 340 1260 Q 540 1215 740 1265 Q 920 1210 1080 1275 L 1080 1920 L 0 1920 Z"
          fill="#0E281D"
          stroke={INK}
          strokeWidth={3.5}
        />
        <DahliaFlower x={115} y={1330} scale={1.15} bloom={1} globalSec={globalSec} hueVariant="crimson" />
        <DahliaFlower x={540} y={1360} scale={0.92} bloom={1} globalSec={globalSec} hueVariant="rose" />
        <DahliaFlower x={965} y={1325} scale={1.12} bloom={1} globalSec={globalSec} hueVariant="marigold" />
      </g>

      {/* Poetic Opening Title Card ("Dahlia") cleanly in upper-mid safe zone */}
      <g opacity={titleOpacity.toFixed(3)}>
        <text
          x={540}
          y={1100}
          textAnchor="middle"
          fill={DAHLIA.cream}
          fontFamily={FONTS.serifItalic}
          fontSize={96}
          fontWeight={700}
          letterSpacing={4}
        >
          Dahlia
        </text>
        <text
          x={540}
          y={1154}
          textAnchor="middle"
          fill={DAHLIA.amberWarm}
          fontFamily={FONTS.sans}
          fontSize={24}
          fontWeight={600}
          letterSpacing={6}
        >
          SEBUAH CERITA DALAM RASA
        </text>
      </g>
    </svg>
  );
};

/**
 * ACT II (9.0s - 16.5s): Sunlit Dahlia Flower Courtyard ("Endah Wernamu")
 * Radiant hero portrait of Dahlia smiling amid swaying crimson & marigold dahlias.
 */
export const Scene02SunlitFlowerGarden: React.FC<SceneProps> = ({ globalSec, audio }) => {
  const p = sceneProgress(globalSec, 9.0, 16.5);
  const panX = mix(-24, 24, p);
  const camScale = mix(1.02, 1.09, p);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s02-sky" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2E1B16" />
          <stop offset="38%" stopColor="#7C3422" />
          <stop offset="72%" stopColor="#1D4533" />
          <stop offset="100%" stopColor="#0C2118" />
        </linearGradient>
        <radialGradient id="s02-halo" cx="50%" cy="42%" r="55%">
          <stop offset="0%" stopColor={DAHLIA.amberWarm} stopOpacity={0.62} />
          <stop offset="52%" stopColor={DAHLIA.crimsonHot} stopOpacity={0.22} />
          <stop offset="100%" stopColor={DAHLIA.forestDeep} stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#s02-sky)" />
      <rect width={1080} height={1920} fill="url(#s02-halo)" />

      {/* Warm Golden Bokeh Circles Pulsing Gently with Melody */}
      {[
        { cx: 180, cy: 480, r: 78 },
        { cx: 880, cy: 520, r: 96 },
        { cx: 250, cy: 960, r: 64 },
        { cx: 840, cy: 1020, r: 84 },
        { cx: 540, cy: 460, r: 120 },
      ].map((b, i) => (
        <circle
          key={i}
          cx={(b.cx + Math.sin(globalSec * 0.9 + i) * 18).toFixed(1)}
          cy={(b.cy + Math.cos(globalSec * 0.8 + i) * 16).toFixed(1)}
          r={(b.r + audio.mid * 18).toFixed(1)}
          fill={i % 2 === 0 ? DAHLIA.amberWarm : DAHLIA.roseSoft}
          opacity={0.14}
        />
      ))}

      <g transform={`translate(${(540 + panX).toFixed(1)}, 960) scale(${camScale.toFixed(4)}) translate(-540, -960)`}>
        {/* Botanical Garden Archway Frame */}
        <path
          d="M 150 1480 L 150 740 C 150 440 320 320 540 320 C 760 320 930 440 930 740 L 930 1480"
          fill="none"
          stroke={DAHLIA.amberWarm}
          strokeWidth={5}
          opacity={0.42}
        />

        {/* Back-Layer Swaying Dahlia Hedge */}
        <DahliaFlower x={200} y={660} scale={1.15} bloom={1} globalSec={globalSec} hueVariant="crimson" />
        <DahliaFlower x={880} y={640} scale={1.18} bloom={1} globalSec={globalSec} hueVariant="marigold" />
        <DahliaFlower x={170} y={1020} scale={1.26} bloom={1} globalSec={globalSec} hueVariant="rose" />
        <DahliaFlower x={910} y={1040} scale={1.22} bloom={1} globalSec={globalSec} hueVariant="crimson" />

        {/* Radiant Hero Close-Up of Dahlia Smiling */}
        <DahliaCharacter
          x={540}
          y={875}
          scale={1.48}
          globalSec={globalSec}
          wind={1.2}
          outfit="kebayaModern"
          pose="smileGarden"
          rimLight="marigold"
          expr={{ smile: 0.88, blush: 0.56, gazeX: 1, gazeY: -1 }}
        />

        {/* Fluttering Golden Butterflies */}
        {[0, 1].map((bi) => {
          const bx = (bi === 0 ? 275 : 790) + Math.sin(globalSec * 1.9 + bi * 2.5) * 42;
          const by = (bi === 0 ? 590 : 730) + Math.cos(globalSec * 2.3 + bi) * 28;
          const wing = 0.45 + Math.abs(Math.sin(globalSec * 9.5 + bi * 1.4)) * 0.55;
          return (
            <g key={bi} transform={`translate(${bx.toFixed(1)}, ${by.toFixed(1)}) rotate(${bi === 0 ? 18 : -16})`}>
              <ellipse cx={-12 * wing} cy={-4} rx={15 * wing} ry={10} fill={DAHLIA.amberWarm} stroke={INK} strokeWidth={1.6} />
              <ellipse cx={12 * wing} cy={-4} rx={15 * wing} ry={10} fill={DAHLIA.marigold} stroke={INK} strokeWidth={1.6} />
              <ellipse cx={-8 * wing} cy={8} rx={10 * wing} ry={7} fill={DAHLIA.crimsonHot} stroke={INK} strokeWidth={1.4} />
              <ellipse cx={8 * wing} cy={8} rx={10 * wing} ry={7} fill={DAHLIA.crimsonHot} stroke={INK} strokeWidth={1.4} />
            </g>
          );
        })}

        {/* Lush Emerald Garden Foliage Mound Grounding Hero Portrait */}
        <path
          d="M 0 1320 Q 190 1225 400 1295 Q 540 1260 690 1295 Q 890 1225 1080 1320 L 1080 1920 L 0 1920 Z"
          fill="#113124"
          stroke={INK}
          strokeWidth={3.5}
        />
        {/* Foreground Rich Crimson & Marigold Blooms */}
        <DahliaFlower x={240} y={1340} scale={1.38} bloom={1} globalSec={globalSec} hueVariant="crimson" />
        <DahliaFlower x={845} y={1325} scale={1.35} bloom={1} globalSec={globalSec} hueVariant="marigold" />
        <DahliaFlower x={540} y={1375} scale={1.18} bloom={1} globalSec={globalSec} hueVariant="rose" />
      </g>
    </svg>
  );
};

/**
 * ACT III (16.5s - 28.2s): Rainy Glass Window ("Ning sayange, durung biso nyanding, mergo dekne")
 * Cool twilight shift; Banyu watches through misty glass as Dahlia walks away beside "dekne".
 */
export const Scene03RainyGlassMergoDekne: React.FC<SceneProps> = ({ globalSec }) => {
  const p = sceneProgress(globalSec, 16.5, 28.2);
  const walkX = mix(765, 555, p);
  const rainOpacity = interpolate(globalSec, [16.5, 19.2], [0.25, 0.95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tearLevel = interpolate(globalSec, [20.0, 25.0], [0.15, 0.85], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s03-sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#121024" />
          <stop offset="48%" stopColor="#261B3D" />
          <stop offset="100%" stopColor="#0E1B22" />
        </linearGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#s03-sky)" />

      {/* Distant Blurred Rainy Streetlamps */}
      {[190, 560, 890].map((lx, i) => (
        <g key={i} opacity={0.45}>
          <circle cx={lx} cy={560 + i * 25} r={88} fill={DAHLIA.marigold} opacity={0.22} />
          <circle cx={lx} cy={560 + i * 25} r={22} fill={DAHLIA.amberWarm} opacity={0.55} />
        </g>
      ))}

      {/* Rainy Pavement Reflections Outside */}
      <rect x={0} y={1180} width={1080} height={740} fill="#0D1622" />
      <ellipse cx={walkX} cy={1250} rx={180} ry={22} fill="#8FB8E8" opacity={0.14} />

      {/* Outside the Glass: Dahlia Walking Away Under Umbrella Beside DekneSilhouette */}
      <g opacity={0.9}>
        <DekneSilhouette x={walkX + 124} y={880} scale={0.86} globalSec={globalSec} />
        <DahliaCharacter
          x={walkX}
          y={892}
          scale={0.84}
          flipX
          globalSec={globalSec}
          wind={1.3}
          outfit="kebayaModern"
          pose="umbrellaWalk"
          rimLight="sage"
          expr={{ smile: 0.25, blush: 0.2, gazeX: 2 }}
        />
      </g>

      {/* Diagonal Falling Rain Outside */}
      <g opacity={rainOpacity.toFixed(3)}>
        {Array.from({ length: 34 }).map((_, i) => {
          const rx = ((i * 83.7 + globalSec * 140) % 1160) - 40;
          const ry = ((i * 127.3 + globalSec * 780) % 1980) - 60;
          return (
            <line
              key={i}
              x1={rx.toFixed(1)}
              y1={ry.toFixed(1)}
              x2={(rx - 16).toFixed(1)}
              y2={(ry + 54).toFixed(1)}
              stroke="#B7D5F6"
              strokeWidth={2.2}
              opacity={0.34}
              strokeLinecap="round"
            />
          );
        })}
      </g>

      {/* Frosted Conservatory Glass Overlay & Dark Iron Window Mullions */}
      <rect width={1080} height={1920} fill="#141C2B" opacity={0.24} />
      <line x1={540} y1={0} x2={540} y2={1920} stroke="#0B131C" strokeWidth={18} opacity={0.78} />
      <line x1={0} y1={720} x2={1080} y2={720} stroke="#0B131C" strokeWidth={14} opacity={0.72} />
      <line x1={0} y1={1280} x2={1080} y2={1280} stroke="#0B131C" strokeWidth={18} opacity={0.78} />

      {/* Slow Running Raindrops on Glass Pane */}
      {Array.from({ length: 18 }).map((_, i) => {
        const dx = 70 + ((i * 61) % 940);
        const dy = ((i * 113 + globalSec * (48 + (i % 4) * 16)) % 1500) + 180;
        return (
          <g key={i} opacity={0.45}>
            <line x1={dx} y1={(dy - 36).toFixed(1)} x2={dx} y2={dy.toFixed(1)} stroke="#CBE2FF" strokeWidth={2} />
            <ellipse cx={dx} cy={dy.toFixed(1)} rx={4.2} ry={6.5} fill="#E0F0FF" />
          </g>
        );
      })}

      {/* Foreground Inside Glass: Banyu Watching Quietly with Heartache */}
      <BanyuCharacter
        x={292}
        y={960}
        scale={1.28}
        globalSec={globalSec}
        wind={0.4}
        outfit="linen"
        pose="handChest"
        rimLight="sage"
        expr={{ smile: -0.62, browSad: 0.88, tear: tearLevel, gazeX: 4, blush: 0.12 }}
      />
    </svg>
  );
};

/**
 * ACT IV (28.2s - 34.5s): Diagonal Split-Screen Dilemma ("Maju wedi yen ra dadi / Mundur mengko mesti getun")
 * Crimson forward warmth vs Twilight retreat, anchored by an oscillating golden compass needle!
 */
export const Scene04CompassSplitDilemma: React.FC<SceneProps> = ({ globalSec, audio }) => {
  const p = sceneProgress(globalSec, 28.2, 34.5);
  // Needle swings frantically between MAJU (-52 deg) and MUNDUR (+52 deg)
  const needleAngle = Math.sin(globalSec * 5.8) * 52 + Math.sin(globalSec * 11.4) * 9;
  const shift = Math.sin(globalSec * 2.8) * 14;

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <clipPath id="s04-top-maju">
          <polygon points="0,0 1080,0 1080,690 0,1070" />
        </clipPath>
        <clipPath id="s04-bot-mundur">
          <polygon points="0,1070 1080,690 1080,1920 0,1920" />
        </clipPath>
        <linearGradient id="s04-warm" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6E162A" />
          <stop offset="55%" stopColor="#B8353B" />
          <stop offset="100%" stopColor="#E37C3A" />
        </linearGradient>
        <linearGradient id="s04-cool" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1D1230" />
          <stop offset="60%" stopColor="#141F2E" />
          <stop offset="100%" stopColor="#091318" />
        </linearGradient>
      </defs>

      {/* TOP-LEFT HALF: MAJU (Stepping Forward Toward Dahlia) */}
      <g clipPath="url(#s04-top-maju)">
        <rect width={1080} height={1920} fill="url(#s04-warm)" />
        <DahliaFlower x={840} y={520} scale={1.35} bloom={1} globalSec={globalSec} hueVariant="marigold" />
        <BanyuCharacter
          x={310 + shift}
          y={640}
          scale={1.06}
          globalSec={globalSec}
          wind={1.4}
          outfit="linen"
          pose="holdDahlia"
          rimLight="marigold"
          expr={{ smile: 0.45, browSad: 0.15, gazeX: 4 }}
        />
        <text
          x={116}
          y={415}
          fill={DAHLIA.amberWarm}
          fontFamily={FONTS.sans}
          fontSize={38}
          fontWeight={800}
          letterSpacing={8}
        >
          MAJU
        </text>
        <text
          x={116}
          y={454}
          fill={DAHLIA.cream}
          fontFamily={FONTS.serifItalic}
          fontSize={26}
          opacity={0.9}
        >
          wedi yen ra dadi
        </text>
      </g>

      {/* BOTTOM-RIGHT HALF: MUNDUR (Walking Away into Regret) */}
      <g clipPath="url(#s04-bot-mundur)">
        <rect width={1080} height={1920} fill="url(#s04-cool)" />
        <BanyuCharacter
          x={745 - shift}
          y={1145}
          scale={1.06}
          flipX
          globalSec={globalSec}
          wind={0.8}
          outfit="linen"
          pose="handChest"
          rimLight="sage"
          expr={{ smile: -0.68, browSad: 0.9, tear: 0.65, gazeX: -3 }}
        />
        <text
          x={116}
          y={1282}
          textAnchor="start"
          fill="#A9C8F0"
          fontFamily={FONTS.sans}
          fontSize={38}
          fontWeight={800}
          letterSpacing={8}
        >
          MUNDUR
        </text>
        <text
          x={116}
          y={1322}
          textAnchor="start"
          fill={DAHLIA.creamMuted}
          fontFamily={FONTS.serifItalic}
          fontSize={26}
          opacity={0.88}
        >
          mengko mesti getun
        </text>
      </g>

      {/* Diagonal Golden Seam */}
      <line x1={0} y1={1070} x2={1080} y2={690} stroke={DAHLIA.amberWarm} strokeWidth={7} />
      <line x1={0} y1={1070} x2={1080} y2={690} stroke={INK} strokeWidth={2.5} />

      {/* Ornate Oscillating Javanese Brass Compass at Center */}
      <g transform={`translate(540, 880) scale(${(1 + audio.bass * 0.08 + p * 0.04).toFixed(3)})`}>
        <circle cx={0} cy={0} r={108} fill="rgba(16, 20, 24, 0.88)" stroke={DAHLIA.marigold} strokeWidth={6} />
        <circle cx={0} cy={0} r={88} fill="none" stroke={DAHLIA.cream} strokeWidth={2} strokeDasharray="6 8" opacity={0.65} />
        {/* Compass Cardinal Ticks */}
        {[0, 90, 180, 270].map((deg) => (
          <line
            key={deg}
            x1={0}
            y1={-76}
            x2={0}
            y2={-94}
            stroke={DAHLIA.amberWarm}
            strokeWidth={3.5}
            transform={`rotate(${deg})`}
          />
        ))}
        {/* Oscillating Crimson & Silver Compass Needle */}
        <g transform={`rotate(${needleAngle.toFixed(2)})`}>
          <polygon points="0,-78 14,0 0,14 -14,0" fill={DAHLIA.crimsonHot} stroke={INK} strokeWidth={2.5} />
          <polygon points="0,78 14,0 0,-14 -14,0" fill="#A9C8F0" stroke={INK} strokeWidth={2.5} />
          <circle cx={0} cy={0} r={12} fill={DAHLIA.amberWarm} stroke={INK} strokeWidth={3} />
        </g>
      </g>
    </svg>
  );
};

/**
 * ACT V (34.5s - 40.8s): Restless Javanese Joglo Veranda ("Rapenak-rapenak / Rasane ra penak")
 * Banyu pacing beneath swaying Joglo lanterns beside steaming tea & drifting calendar petals.
 */
export const Scene05RestlessPendopo: React.FC<SceneProps> = ({ globalSec, audio }) => {
  const paceX = 540 + Math.sin(globalSec * 1.45) * 42;
  const steamOffset = (globalSec * 45) % 80;

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s05-bg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1E1027" />
          <stop offset="48%" stopColor="#321B28" />
          <stop offset="100%" stopColor="#140D10" />
        </linearGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#s05-bg)" />

      {/* Carved Javanese Joglo Wooden Roof & Teak Pillars */}
      <polygon points="0,240 540,140 1080,240 1080,350 0,350" fill="#2A1914" stroke={INK} strokeWidth={4} />
      <rect x={84} y={340} width={54} height={1140} fill="#3A2218" stroke={INK} strokeWidth={4} />
      <rect x={942} y={340} width={54} height={1140} fill="#3A2218" stroke={INK} strokeWidth={4} />
      {/* Carved Pillar Gold Accents */}
      {[460, 740, 1020].map((py) => (
        <g key={py} opacity={0.62}>
          <rect x={92} y={py} width={38} height={18} rx={4} fill={DAHLIA.marigold} />
          <rect x={950} y={py} width={38} height={18} rx={4} fill={DAHLIA.marigold} />
        </g>
      ))}

      {/* Swaying Warm Joglo Lanterns */}
      <JogloLantern x={270} y={340} cordLength={105} scale={1.08} globalSec={globalSec} phase={0.2} glowBoost={audio.bass} />
      <JogloLantern x={810} y={340} cordLength={115} scale={1.08} globalSec={globalSec} phase={2.1} glowBoost={audio.bass} />

      {/* Wooden Veranda Balustrade */}
      <rect x={138} y={1080} width={804} height={24} fill="#44281D" stroke={INK} strokeWidth={3.5} />
      {[210, 320, 430, 540, 650, 760, 870].map((bx) => (
        <rect key={bx} x={bx} y={1104} width={18} height={160} fill="#382017" stroke={INK} strokeWidth={2.5} />
      ))}

      {/* Restless Banyu Pacing Gently Beneath Lantern Glow */}
      <BanyuCharacter
        x={paceX}
        y={920}
        scale={1.26}
        globalSec={globalSec}
        wind={0.8}
        outfit="linen"
        pose="handChest"
        rimLight="marigold"
        expr={{ smile: -0.38, browSad: 0.78, gazeX: Math.sin(globalSec * 1.45) * 4, blush: 0.2 }}
      />

      {/* Foreground Teak Side Table & Steaming Clay Tea Cup */}
      <rect x={0} y={1260} width={1080} height={660} fill="#1E120F" stroke={INK} strokeWidth={4} />
      <g transform="translate(825, 1218)">
        {/* Curling Animated Tea Steam */}
        {[0, 1].map((si) => {
          const sy = -22 - ((steamOffset + si * 40) % 80);
          const sop = 1 - Math.abs(((steamOffset + si * 40) % 80) - 40) / 40;
          return (
            <path
              key={si}
              d={`M ${(-10 + si * 18)} ${sy.toFixed(1)} Q ${(Math.sin(globalSec * 3 + si) * 14).toFixed(1)} ${(sy - 26).toFixed(1)} ${(6 - si * 10)} ${(sy - 52).toFixed(1)}`}
              fill="none"
              stroke={DAHLIA.cream}
              strokeWidth={3.5}
              strokeLinecap="round"
              opacity={(sop * 0.48).toFixed(2)}
            />
          );
        })}
        {/* Terracotta Clay Cup */}
        <path d="M -32 0 L -24 44 L 24 44 L 32 0 Z" fill={DAHLIA.terracotta} stroke={INK} strokeWidth={3.4} />
        <path d="M 30 8 C 48 8 48 34 26 34" fill="none" stroke={DAHLIA.terracotta} strokeWidth={6} />
        <ellipse cx={0} cy={0} rx={32} ry={8} fill="#5C2D1B" stroke={INK} strokeWidth={2.5} />
      </g>

      {/* Small Single Dahlia Resting on Table */}
      <DahliaFlower x={250} y={1272} scale={0.78} bloom={1} globalSec={globalSec} rotation={-22} />
    </svg>
  );
};

/**
 * ACT VI (40.8s - 53.6s): Rotating Day-to-Night Celestial Dome ("Rino wengi tansah kethok-kethoken / Kembangku Dahlia")
 * Sky smoothly rotates from golden day sun to starry crescent moon framing Dahlia's radiant portrait!
 */
export const Scene06DayToNightCelestial: React.FC<SceneProps> = ({ globalSec, audio }) => {
  const p = sceneProgress(globalSec, 40.8, 53.6);
  const wheelAngle = mix(0, 180, p);
  const nightOpacity = interpolate(p, [0.22, 0.78], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s06-day" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#943B27" />
          <stop offset="48%" stopColor="#D67C35" />
          <stop offset="100%" stopColor="#1B3B2D" />
        </linearGradient>
        <linearGradient id="s06-night" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#150B24" />
          <stop offset="50%" stopColor="#2F1642" />
          <stop offset="100%" stopColor="#0C221A" />
        </linearGradient>
        <clipPath id="s06-medallion">
          <circle cx={540} cy={870} r={266} />
        </clipPath>
      </defs>

      {/* Smooth Day-to-Night Sky Blend */}
      <rect width={1080} height={1920} fill="url(#s06-day)" />
      <rect width={1080} height={1920} fill="url(#s06-night)" opacity={nightOpacity.toFixed(3)} />

      {/* Twinkling Night Stars Appearing as Night Falls */}
      <g opacity={nightOpacity.toFixed(3)}>
        {Array.from({ length: 24 }).map((_, i) => {
          const sx = ((i * 173.3) % 980) + 50;
          const sy = ((i * 89.7) % 860) + 260;
          const tw = 0.4 + 0.6 * Math.abs(Math.sin(globalSec * 2.5 + i));
          return <circle key={i} cx={sx.toFixed(1)} cy={sy.toFixed(1)} r={(2.2 + (i % 3)).toFixed(1)} fill={DAHLIA.cream} opacity={tw.toFixed(2)} />;
        })}
      </g>

      {/* Rotating Celestial Arch (Sun -> Crescent Moon!) */}
      <g transform={`translate(540, 860) rotate(${wheelAngle.toFixed(2)})`}>
        <circle cx={0} cy={0} r={370} fill="none" stroke={DAHLIA.amberWarm} strokeWidth={3.2} strokeDasharray="10 12" opacity={0.55} />
        {/* Sun at Top (0 deg) */}
        <g transform="translate(0, -370)">
          <circle cx={0} cy={0} r={(64 + audio.bass * 14).toFixed(1)} fill={DAHLIA.amberWarm} opacity={0.3} />
          <circle cx={0} cy={0} r={42} fill={DAHLIA.marigold} stroke={INK} strokeWidth={3} />
          <circle cx={0} cy={0} r={26} fill="#FFF4C2" />
        </g>
        {/* Crisp Luminous Crescent Moon at Bottom (rotates to top at 180 deg!) */}
        <g transform="translate(0, 370) rotate(180)">
          <circle cx={0} cy={0} r={62} fill="#E4D4FF" opacity={0.24} />
          <path d="M 14 -30 A 38 38 0 1 0 14 30 A 32 32 0 0 1 14 -30 Z" fill={DAHLIA.cream} stroke={INK} strokeWidth={2.8} />
        </g>
      </g>

      {/* Glowing Dahlia Medallion Wreath Centerpiece */}
      <circle cx={540} cy={870} r={(292 + audio.energy * 16).toFixed(1)} fill="rgba(16, 26, 22, 0.54)" stroke={DAHLIA.crimsonHot} strokeWidth={5} />
      <circle cx={540} cy={870} r={272} fill="none" stroke={DAHLIA.amberWarm} strokeWidth={2.5} opacity={0.72} />

      {/* Dahlia Radiant Portrait Cleanly Clipped Inside Celestial Medallion */}
      <g clipPath="url(#s06-medallion)">
        <DahliaCharacter
          x={540}
          y={905}
          scale={1.32}
          globalSec={globalSec}
          wind={1.3}
          outfit="gardenDress"
          pose="smileGarden"
          rimLight={nightOpacity > 0.5 ? "crimson" : "marigold"}
          expr={{ smile: 0.82, blush: 0.5, gazeX: Math.sin(globalSec * 0.9) * 2 }}
        />
      </g>

      {/* Orbiting Crimson & Marigold Dahlia Blooms Around Medallion */}
      {Array.from({ length: 6 }).map((_, i) => {
        const ang = ((i * 60 + globalSec * 14) * Math.PI) / 180;
        const fx = 540 + Math.cos(ang) * 308;
        const fy = 870 + Math.sin(ang) * 308;
        return (
          <DahliaFlower
            key={i}
            x={fx}
            y={fy}
            scale={0.76 + audio.bands[i * 2] * 0.16}
            bloom={1}
            globalSec={globalSec}
            hueVariant={i % 2 === 0 ? "crimson" : "marigold"}
          />
        );
      })}
    </svg>
  );
};

/**
 * ACT VII (53.6s - 66.4s): Starry Lantern Prayer Bridge ("Panyuwunku mugo gandeng tanganmu / Nganti tekane matiku")
 * Banyu releases a glowing crimson dahlia lantern onto a river reflecting two silhouettes holding hands.
 */
export const Scene07LanternPrayerBridge: React.FC<SceneProps> = ({ globalSec, audio }) => {
  const p = sceneProgress(globalSec, 53.6, 66.4);
  const lanternDriftX = mix(465, 890, p);
  const lanternDriftY = mix(1165, 1110, p) + Math.sin(globalSec * 2.2) * 8;

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s07-sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0D0C1D" />
          <stop offset="46%" stopColor="#1D263E" />
          <stop offset="58%" stopColor="#122C2A" />
          <stop offset="100%" stopColor="#08161A" />
        </linearGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#s07-sky)" />

      {/* Starry Sky + Crescent Moon */}
      {Array.from({ length: 28 }).map((_, i) => {
        const sx = ((i * 151) % 980) + 50;
        const sy = ((i * 71) % 620) + 270;
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(globalSec * 2.1 + i));
        return <circle key={i} cx={sx} cy={sy} r={2 + (i % 3)} fill={DAHLIA.cream} opacity={tw.toFixed(2)} />;
      })}
      <path d="M 862 424 A 46 46 0 1 0 862 496 A 38 38 0 0 1 862 424 Z" fill={DAHLIA.amberWarm} opacity={0.94} />

      {/* Distant Curved Javanese Wooden Bridge Silhouette */}
      <path d="M 0 980 Q 540 870 1080 980 L 1080 1030 Q 540 920 0 1030 Z" fill="#172129" />
      <rect x={0} y={1020} width={1080} height={900} fill="#091D20" />

      {/* Shimmering River Ripple Lines */}
      {Array.from({ length: 14 }).map((_, i) => {
        const rx = ((i * 170 + globalSec * 26) % 1080);
        const ry = 1075 + i * 32;
        return (
          <line
            key={i}
            x1={rx.toFixed(1)}
            y1={ry}
            x2={(rx + 78 + (i % 3) * 28).toFixed(1)}
            y2={ry}
            stroke={i % 2 === 0 ? DAHLIA.marigold : DAHLIA.sageSoft}
            strokeWidth={2.4}
            opacity={0.24}
            strokeLinecap="round"
          />
        );
      })}

      {/* Dreamlike Golden Water Reflection: Two Silhouettes Reaching Hands */}
      <g opacity={(0.48 + audio.mid * 0.22).toFixed(3)} transform={`translate(665, 1295) scale(1, ${(0.88 + Math.sin(globalSec * 2.6) * 0.04).toFixed(3)})`}>
        <ellipse cx={0} cy={0} rx={220} ry={88} fill={DAHLIA.marigold} opacity={0.14} />
        <circle cx={-66} cy={-24} r={24} fill={DAHLIA.amberWarm} opacity={0.42} />
        <circle cx={66} cy={-22} r={22} fill={DAHLIA.crimsonHot} opacity={0.44} />
        <path d="M -96 48 C -96 0 -42 -4 -26 16 L 26 16 C 42 -4 96 0 96 48 Z" fill={DAHLIA.amberWarm} opacity={0.34} />
        <circle cx={0} cy={14} r={14 + audio.bass * 8} fill={DAHLIA.cream} opacity={0.62} />
      </g>

      {/* Background Drifting River Lanterns */}
      {[0, 1, 2, 3].map((li) => {
        const lx = ((li * 290 + globalSec * 28) % 1180) - 50;
        const ly = 1065 + (li % 2) * 38 + Math.sin(globalSec * 2 + li) * 5;
        return (
          <g key={li} transform={`translate(${lx.toFixed(1)}, ${ly.toFixed(1)}) scale(0.75)`}>
            <circle cx={0} cy={0} r={42} fill={DAHLIA.marigold} opacity={0.24} />
            <rect x={-16} y={-20} width={32} height={24} rx={4} fill="#FFE29E" stroke={INK} strokeWidth={2} />
            <rect x={-22} y={4} width={44} height={9} rx={3} fill="#7B3024" />
          </g>
        );
      })}

      {/* Banyu's Main Released Glowing Crimson Dahlia River Lantern */}
      <g transform={`translate(${lanternDriftX.toFixed(1)}, ${lanternDriftY.toFixed(1)})`}>
        <circle cx={0} cy={-8} r={(76 + audio.bass * 24).toFixed(1)} fill={DAHLIA.marigold} opacity={0.32} />
        <ellipse cx={0} cy={26} rx={52} ry={10} fill={DAHLIA.amberWarm} opacity={0.3} />
        <path d="M -28 8 L 28 8 L 22 22 L -22 22 Z" fill="#8A3224" stroke={INK} strokeWidth={2.8} />
        <path d="M -22 -24 L 22 -24 L 26 8 L -26 8 Z" fill="#FFF0BD" stroke={INK} strokeWidth={2.8} />
        <DahliaFlower x={0} y={-10} scale={0.46} bloom={1} globalSec={globalSec} />
      </g>

      {/* Foreground Left: Banyu Releasing His Prayer Lantern Behind Wooden Riverbank Pier */}
      <BanyuCharacter
        x={305}
        y={945}
        scale={1.2}
        globalSec={globalSec}
        wind={0.85}
        outfit="linen"
        pose="lanternRelease"
        rimLight="marigold"
        expr={{ smile: 0.42, browSad: 0.22, gazeX: 4, blush: 0.28 }}
      />
      {/* Carved Wooden Riverbank Dock & Reeds Grounding Banyu */}
      <path d="M 0 1265 Q 240 1235 450 1285 L 430 1440 L 0 1440 Z" fill="#181210" stroke={INK} strokeWidth={3.5} />
      <line x1={0} y1={1265} x2={445} y2={1285} stroke="#5B3926" strokeWidth={8} />
      {[70, 130, 385, 420].map((rx, idx) => (
        <path
          key={rx}
          d={`M ${rx} 1350 Q ${(rx + Math.sin(globalSec * 2 + idx) * 14).toFixed(1)} 1245 ${(rx + 12).toFixed(1)} 1190`}
          fill="none"
          stroke="#1E4B39"
          strokeWidth={5.5}
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
};
