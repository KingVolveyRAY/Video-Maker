import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { EASE, NOIR } from "../utils/motion";
import { ElenaCharacter, LiamCharacter } from "./NoirCharacters";
import { CarLightSweepLayer, NoirBokehLayer, NoirRainLayer } from "./NoirVfx";
import { MidnightSkylineSvg, NoirHandcraftedProps } from "./NoirScenesAct1";

/**
 * SCENE 07 (52.2s - 60.4s): "Well, baby, I've been alone for almost all my life"
 * Dark luxury sedan backseat driving through rainy midnight streets with passing red/gold light sweeps
 */
export const Scene07MidnightBackseat: React.FC<NoirHandcraftedProps> = ({ globalSec, audio }) => {
  const carShakeY = Math.sin(globalSec * 7.5) * 2.2;
  const streetScroll = (globalSec * 460) % 1080;

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="ns07-night" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#05070D" />
            <stop offset="56%" stopColor="#121829" />
            <stop offset="100%" stopColor="#06070B" />
          </linearGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#ns07-night)" />

        {/* Fast-Passing Blurred Neon Streetlights & Red Taillights Outside Sedan Window */}
        <g transform={`translate(0, ${carShakeY.toFixed(1)})`}>
          {[0, 270, 540, 810].map((bx, i) => {
            const x = ((bx - streetScroll) % 1080 + 1080) % 1080;
            return (
              <g key={i}>
                <ellipse cx={x} cy={670 + (i % 2) * 85} rx={78} ry={22} fill={i % 2 === 0 ? NOIR.crimson : NOIR.champagne} opacity={0.32} />
                <rect x={x - 6} y={480} width={12} height={420} fill="#090B12" opacity={0.55} />
              </g>
            );
          })}

          {/* Curved Dark Car Window Frame & Leather Headrest */}
          <path d="M 0 0 L 1080 0 L 1080 510 Q 540 420 0 540 Z" fill="#07080D" />
          <path d="M 0 1120 Q 540 1080 1080 1140 L 1080 1920 L 0 1920 Z" fill="#0A0B10" stroke="#1E2332" strokeWidth={5} />
          <rect x={360} y={770} width={360} height={360} rx={48} fill="#12141E" stroke="#06070B" strokeWidth={5} />

          {/* Liam Alone in Backseat Gazing Out With Quiet Solitude */}
          <LiamCharacter
            x={540}
            y={1048}
            scale={1.54}
            globalSec={globalSec}
            wind={0.35}
            outfit="overcoat"
            pose="idle"
            rimLight="silver"
            expr={{ eyeOpen: 0.85, smile: -0.38, browSad: 0.65, gazeX: 4.5 }}
          />
        </g>
      </svg>
      <CarLightSweepLayer globalSec={globalSec} audio={audio} />
      <NoirRainLayer globalSec={globalSec} intensity={0.7} tint={NOIR.rainBlue} />
    </AbsoluteFill>
  );
};

/**
 * SCENE 08 (60.4s - 69.5s): "What makes you think that you can ever do me right?"
 * Intense Chiaroscuro Close-Up of Liam's cold guarded gaze with crimson-silver rim glow
 */
export const Scene08ColdGazeCloseUp: React.FC<NoirHandcraftedProps> = ({ globalSec, audio }) => {
  const pushIn = interpolate(globalSec, [59.6, 70.3], [1.74, 1.94], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <radialGradient id="ns08-bg" cx="50%" cy="46%" r="60%">
            <stop offset="0%" stopColor="#1D1620" />
            <stop offset="56%" stopColor="#0C0D14" />
            <stop offset="100%" stopColor="#050609" />
          </radialGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#ns08-bg)" />

        {/* Subtle Glowing Crimson Rim Aura Behind Close-Up */}
        <circle cx={540} cy={880} r={320 + audio.bass * 26} fill={NOIR.crimson} opacity={0.14 + audio.bass * 0.12} />

        {/* Tight Intense Chiaroscuro Portrait of Liam Staring Straight Ahead */}
        <LiamCharacter
          x={540}
          y={1045}
          scale={pushIn}
          globalSec={globalSec}
          wind={1.1}
          outfit="overcoat"
          pose="idle"
          rimLight="crimson"
          expr={{ eyeOpen: 0.88, smile: -0.3, browSad: 0.35, gazeX: 0, gazeY: 0 }}
        />

        {/* Chiaroscuro Half-Shadow Dramatic Overlay */}
        <rect x={0} y={0} width={1080} height={1920} fill="url(#ns08-bg)" opacity={0.18} />
      </svg>
      <NoirRainLayer globalSec={globalSec} intensity={0.68} tint={NOIR.silverSoft} />
    </AbsoluteFill>
  );
};

/**
 * SCENE 09 (69.5s - 78.0s): CHORUS I ("You're the same old song")
 * Explosive Pouring-Rain Balcony Confrontation! Elena reaching out tearfully vs cold Liam turning away
 */
export const Scene09BalconyRainChorus: React.FC<NoirHandcraftedProps> = ({ globalSec, audio }) => {
  const camScale = interpolate(globalSec, [68.7, 78.8], [1.0, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });
  const bassRim = 0.16 + audio.bass * 0.22;

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="ns09-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#09070D" />
            <stop offset="52%" stopColor="#26101B" />
            <stop offset="100%" stopColor="#0B0B12" />
          </linearGradient>
        </defs>

        <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
          <rect x={0} y={0} width={1080} height={1920} fill="url(#ns09-sky)" />

          {/* Neon Crimson Storm Glow Over Midnight Skyscrapers */}
          <circle cx={540} cy={740} r={340 + audio.bass * 40} fill={NOIR.crimson} opacity={bassRim} />
          <MidnightSkylineSvg yBase={1280} globalSec={globalSec} accent={NOIR.crimsonSoft} />

          {/* High-Rise Metal Balcony Railings */}
          <rect x={0} y={1145} width={1080} height={14} fill="#1F2433" stroke="#06070B" strokeWidth={3} />
          <rect x={0} y={1355} width={1080} height={18} fill="#161A26" stroke="#06070B" strokeWidth={3} />
          {[90, 270, 450, 630, 810, 990].map((rx) => (
            <rect key={rx} x={rx} y={1145} width={12} height={218} fill="#191D2A" />
          ))}

          {/* Wet Balcony Floor & Raindrop Puddle Ripples */}
          <rect x={0} y={1365} width={1080} height={555} fill="#0B0E18" />
          {[220, 520, 820].map((px, i) => {
            const rad = 12 + ((globalSec * 48 + i * 22) % 52);
            return (
              <ellipse
                key={i}
                cx={px}
                cy={1435 + (i % 2) * 35}
                rx={rad}
                ry={rad * 0.28}
                fill="none"
                stroke={NOIR.crimsonSoft}
                strokeWidth={2}
                opacity={Math.max(0, 1 - rad / 64) * 0.55}
              />
            );
          })}

          {/* Elena on Left Reaching Out Desperately in Rain */}
          <ElenaCharacter
            x={325}
            y={1048}
            scale={1.38}
            globalSec={globalSec}
            wind={2.1}
            pose="reachOut"
            rimLight="crimson"
            expr={{ eyeOpen: 0.96, smile: -0.55, browSad: 0.92, tear: 0.95, gazeX: 4.5 }}
          />

          {/* Liam on Right Standing Cold & Unmoved */}
          <LiamCharacter
            x={755}
            y={1045}
            scale={1.4}
            globalSec={globalSec}
            wind={2.1}
            outfit="overcoat"
            pose="idle"
            rimLight="silver"
            expr={{ eyeOpen: 0.88, smile: -0.25, browSad: 0.2, gazeX: 3 }}
          />
        </g>
      </svg>
      <NoirRainLayer globalSec={globalSec} intensity={1.2} tint="#E8A2AE" />
    </AbsoluteFill>
  );
};

/**
 * SCENE 10 (78.0s - 86.7s): CHORUS II ("You're the same old song")
 * Emotional Macro Close-Up of Tearful Elena Surrounded by Blurred Crimson & Champagne Bokeh
 */
export const Scene10TearfulMacroCloseUp: React.FC<NoirHandcraftedProps> = ({ globalSec, audio }) => {
  const pushIn = interpolate(globalSec, [77.2, 87.5], [1.76, 1.94], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <radialGradient id="ns10-bg" cx="50%" cy="46%" r="62%">
            <stop offset="0%" stopColor="#2F131F" />
            <stop offset="56%" stopColor="#120B13" />
            <stop offset="100%" stopColor="#06070B" />
          </radialGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#ns10-bg)" />

        {/* Large Warm Champagne & Crimson Bokeh Glows Behind Her */}
        <circle cx={210} cy={620} r={120 + audio.bass * 18} fill={NOIR.crimson} opacity={0.22} />
        <circle cx={870} cy={690} r={110 + audio.rms * 16} fill={NOIR.champagne} opacity={0.18} />

        {/* Emotional Close-Up Portrait of Elena With Glistening Falling Tears */}
        <ElenaCharacter
          x={540}
          y={1050}
          scale={pushIn}
          globalSec={globalSec}
          wind={1.4}
          pose="idle"
          rimLight="crimson"
          expr={{ eyeOpen: 0.96, smile: -0.5, browSad: 0.95, tear: 1.0, gazeX: 2 }}
        />
      </svg>
      <NoirRainLayer globalSec={globalSec} intensity={0.85} tint={NOIR.silverSoft} />
      <NoirBokehLayer globalSec={globalSec} audio={audio} primaryColor={NOIR.champagne} accentColor={NOIR.crimsonSoft} opacity={0.38} />
    </AbsoluteFill>
  );
};

/**
 * SCENE 11 (86.7s - 95.6s): CHORUS III ("You're the same old song")
 * Genuinely Spinning Glossy Black Vinyl Turntable + Chrome Tonearm + Silhouetted Liam Against Skyline
 */
export const Scene11SpinningVinylNoir: React.FC<NoirHandcraftedProps> = ({ globalSec, audio }) => {
  const spinDeg = (globalSec * 108) % 360;
  const toneVib = Math.sin(globalSec * 18) * (0.4 + audio.bass * 1.4);

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="ns11-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#070A12" />
            <stop offset="56%" stopColor="#141B2D" />
            <stop offset="100%" stopColor="#08090E" />
          </linearGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#ns11-bg)" />

        {/* Rainy Midnight Skyscrapers & Silhouetted Liam in Penthouse Midground */}
        <MidnightSkylineSvg yBase={1120} globalSec={globalSec} accent={NOIR.champagne} />

        <LiamCharacter
          x={380}
          y={845}
          scale={1.22}
          globalSec={globalSec}
          wind={0.8}
          outfit="overcoat"
          pose="idle"
          rimLight="silver"
          expr={{ eyeOpen: 0.88, smile: -0.2, browSad: 0.25, gazeX: 4 }}
        />

        {/* Sleek Dark Vintage Turntable Console in Foreground (y = 1090..1580) */}
        <g transform="translate(540, 1295)">
          {/* Turntable Plinth */}
          <rect x={-460} y={-145} width={920} height={340} rx={22} fill="#11131B" stroke="#2D3345" strokeWidth={5} />

          {/* Spinning Perspective Vinyl Record */}
          <g transform="translate(-45, 5) scale(1, 0.42)">
            <g transform={`rotate(${spinDeg.toFixed(1)})`}>
              <circle cx={0} cy={0} r={345} fill="#08090D" stroke="#272D3D" strokeWidth={8} />
              {/* Concentric Vinyl Grooves */}
              {[310, 275, 240, 205, 170, 140].map((gr) => (
                <circle key={gr} cx={0} cy={0} r={gr} fill="none" stroke="#2D3446" strokeWidth={2.5} opacity={0.65} />
              ))}
              {/* Rotating Specular Champagne & Crimson Light Wedges */}
              <path d="M 0 0 L 290 -175 A 340 340 0 0 1 335 70 Z" fill={NOIR.champagne} opacity={0.18 + audio.bass * 0.14} />
              <path d="M 0 0 L -290 175 A 340 340 0 0 1 -335 -70 Z" fill={NOIR.crimson} opacity={0.22 + audio.bass * 0.16} />
              {/* Crimson XO Center Label */}
              <circle cx={0} cy={0} r={96} fill={NOIR.crimson} stroke="#06070B" strokeWidth={6} />
              <circle cx={0} cy={0} r={76} fill="none" stroke={NOIR.champagne} strokeWidth={3} opacity={0.75} />
              <circle cx={0} cy={0} r={16} fill="#CBD5E1" />
            </g>
          </g>

          {/* Chrome Tonearm Resting on Spinning Vinyl Grooves */}
          <g transform={`translate(345, -72) rotate(${toneVib.toFixed(2)})`}>
            <circle cx={0} cy={0} r={34} fill="#1F2433" stroke="#94A3B8" strokeWidth={4} />
            <path d="M 0 0 L -105 95 L -165 112" fill="none" stroke="#E2E8F0" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
            <rect x={-188} y={102} width={34} height={18} rx={4} fill={NOIR.crimson} stroke="#06070B" strokeWidth={2.5} transform="rotate(-16 -170 112)" />
          </g>
        </g>
      </svg>
      <NoirRainLayer globalSec={globalSec} intensity={0.55} tint={NOIR.rainBlue} />
      <NoirBokehLayer globalSec={globalSec} audio={audio} primaryColor={NOIR.champagne} accentColor={NOIR.crimsonSoft} opacity={0.32} />
    </AbsoluteFill>
  );
};

/**
 * SCENE 12 (95.6s - 108.0s): FINALE ("You're the same old song... same old song")
 * Iconic Animated Perspective Rain-Soaked Midnight Avenue + Liam Walking Away Calmly Into The Night
 */
export const Scene12MidnightWalkout: React.FC<NoirHandcraftedProps> = ({ globalSec, audio }) => {
  const walkAwayScale = interpolate(globalSec, [95.0, 108.0], [1.26, 0.94], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });
  const walkAwayY = interpolate(globalSec, [95.0, 108.0], [1075, 1005], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="ns12-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#06080E" />
            <stop offset="52%" stopColor="#141A29" />
            <stop offset="100%" stopColor="#090A10" />
          </linearGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#ns12-sky)" />

        {/* Perspective Dark Urban Canyon Buildings Left & Right */}
        <polygon points="0,120 265,680 265,1260 0,1520" fill="#0B0E17" stroke="#1C2233" strokeWidth={3} />
        <polygon points="1080,120 815,680 815,1260 1080,1520" fill="#0B0E17" stroke="#1C2233" strokeWidth={3} />

        {/* Distant City Horizon & Soft Mist */}
        <MidnightSkylineSvg yBase={1090} globalSec={globalSec} accent={NOIR.champagne} />

        {/* Wet Rain-Soaked Black Asphalt Street Perspective */}
        <polygon points="265,1090 815,1090 1080,1920 0,1920" fill="#0B0D14" />

        {/* Glowing Perspective Streetlamps & Vertical Crimson/Gold Reflections on Wet Asphalt */}
        {[
          { x: 185, y: 840, col: NOIR.champagne },
          { x: 295, y: 970, col: NOIR.crimsonSoft },
          { x: 895, y: 840, col: NOIR.crimsonSoft },
          { x: 785, y: 970, col: NOIR.champagne },
        ].map((lamp, idx) => (
          <g key={idx}>
            <circle cx={lamp.x} cy={lamp.y} r={34 + audio.bass * 12} fill={lamp.col} opacity={0.28} />
            <circle cx={lamp.x} cy={lamp.y} r={10} fill={NOIR.white} opacity={0.85} />
            {/* Shimmering Wet Street Reflection Streaks */}
            <rect
              x={lamp.x - 18}
              y={1140 + (idx % 2) * 50}
              width={36}
              height={460}
              rx={18}
              fill={lamp.col}
              opacity={0.14 + Math.sin(globalSec * 3 + idx) * 0.05}
            />
          </g>
        ))}

        {/* Dashed Wet Road Center Line */}
        {[1140, 1240, 1365, 1520].map((ry, i) => (
          <rect
            key={i}
            x={540 - (3 + i * 2)}
            y={ry}
            width={6 + i * 4}
            height={36 + i * 16}
            rx={3}
            fill={NOIR.silverDim}
            opacity={0.35}
          />
        ))}

        {/* Animated Rear-View Liam Walking Calmly Away Into Midnight Rain */}
        <LiamCharacter
          x={540}
          y={walkAwayY}
          scale={walkAwayScale}
          globalSec={globalSec}
          outfit="overcoat"
          pose="walkBack"
        />
      </svg>
      <NoirRainLayer globalSec={globalSec} intensity={1.0} tint={NOIR.rainBlue} />
      <NoirBokehLayer globalSec={globalSec} audio={audio} primaryColor={NOIR.champagne} accentColor={NOIR.crimsonSoft} opacity={0.34} />
    </AbsoluteFill>
  );
};
