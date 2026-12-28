import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { FONTS } from "../fonts";
import { AudioSample60, EASE, NOIR } from "../utils/motion";
import { ElenaCharacter, LiamCharacter } from "./NoirCharacters";
import { NoirBokehLayer, NoirRainLayer } from "./NoirVfx";

export interface NoirHandcraftedProps {
  globalSec: number;
  audio: AudioSample60;
}

/**
 * Reusable Toronto Midnight Skyscraper Skyline Backdrop (Pure Vector)
 */
export const MidnightSkylineSvg: React.FC<{
  yBase: number;
  globalSec: number;
  accent?: string;
}> = ({ yBase, globalSec, accent = NOIR.champagne }) => {
  const towers = [
    { x: 20, w: 120, h: 460 },
    { x: 155, w: 150, h: 610 },
    { x: 325, w: 115, h: 410 },
    { x: 465, w: 135, h: 540 },
    { x: 630, w: 155, h: 650 },
    { x: 810, w: 125, h: 480 },
    { x: 950, w: 115, h: 560 },
  ];
  return (
    <g>
      {towers.map((t, idx) => (
        <g key={idx}>
          <rect
            x={t.x}
            y={yBase - t.h}
            width={t.w}
            height={t.h + 260}
            fill="#0A0D15"
            stroke="#1B2232"
            strokeWidth={2}
          />
          {/* Subtle Glowing City Tower Windows */}
          {Array.from({ length: 10 }, (_, r) =>
            Array.from({ length: 3 }, (_, c) => {
              const lit = (idx * 7 + r * 3 + c * 5) % 4 !== 0;
              if (!lit) return null;
              const twinkle = 0.28 + 0.45 * Math.abs(Math.sin(globalSec * 0.6 + idx + r));
              return (
                <rect
                  key={`${r}-${c}`}
                  x={t.x + 18 + c * ((t.w - 36) / 3)}
                  y={yBase - t.h + 28 + r * 38}
                  width={16}
                  height={10}
                  rx={2}
                  fill={(r + idx) % 5 === 0 ? accent : NOIR.silverSoft}
                  opacity={twinkle}
                />
              );
            })
          )}
        </g>
      ))}
    </g>
  );
};

/**
 * SCENE 01 (0.0s - 11.8s): "Where were you when I needed you eight months ago?"
 * Dimly-lit rainy basement studio with warm amber desk lamp, MIDI keyboard, headphones & lonely Liam
 */
export const Scene01BasementStudio: React.FC<NoirHandcraftedProps> = ({ globalSec, audio }) => {
  const camScale = interpolate(globalSec, [-0.8, 12.6], [1.0, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="ns01-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#080C16" />
            <stop offset="56%" stopColor="#121A2B" />
            <stop offset="100%" stopColor="#07080D" />
          </linearGradient>
          <radialGradient id="ns01-lamp" cx="22%" cy="62%" r="44%">
            <stop offset="0%" stopColor="#F7D594" stopOpacity="0.48" />
            <stop offset="55%" stopColor="#D69249" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#080C16" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
          <rect x={0} y={0} width={1080} height={1920} fill="url(#ns01-wall)" />

          {/* Cold Rain-Streaked Basement Window on Left */}
          <g transform="translate(86, 468)">
            <rect x={0} y={0} width={410} height={470} rx={10} fill="#0D1930" stroke="#24314A" strokeWidth={10} />
            <line x1={0} y1={235} x2={410} y2={235} stroke="#24314A" strokeWidth={12} />
            <line x1={205} y1={0} x2={205} y2={470} stroke="#24314A" strokeWidth={8} />
            {/* Soft City Bokeh Outside Window */}
            <circle cx={115} cy={320} r={24} fill={NOIR.champagne} opacity={0.28} />
            <circle cx={290} cy={360} r={18} fill={NOIR.crimsonSoft} opacity={0.24} />
            <circle cx={170} cy={145} r={34} fill={NOIR.rainBlue} opacity={0.18} />
          </g>

          {/* Warm Amber Desk Lamp Glow Cone */}
          <rect x={0} y={0} width={1080} height={1920} fill="url(#ns01-lamp)" opacity={0.85 + audio.rms * 0.15} />

          {/* Liam Seated Lonely & Exhausted at Basement Desk */}
          <LiamCharacter
            x={645}
            y={1045}
            scale={1.48}
            globalSec={globalSec}
            wind={0.45}
            outfit="turtleneck"
            pose="deskRest"
            rimLight="silver"
            expr={{ eyeOpen: 0.85, smile: -0.45, browSad: 0.72, tear: 0.35, gazeX: -3.5 }}
          />

          {/* Wooden Basement Studio Desk + MIDI Keyboard + Desk Lamp + Headphones */}
          <g transform="translate(0, 1230)">
            <rect x={0} y={0} width={1080} height={320} fill="#171210" stroke="#06070B" strokeWidth={5} />
            <rect x={0} y={0} width={1080} height={24} fill="#2B211C" stroke="#06070B" strokeWidth={3.5} />

            {/* Warm Vintage Desk Lamp on Left */}
            <g transform="translate(155, -240)">
              <ellipse cx={0} cy={240} rx={58} ry={14} fill="#2A2422" stroke="#06070B" strokeWidth={3.5} />
              <path d="M 0 236 L -28 110 L 42 42" fill="none" stroke="#3F3633" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 18 24 L 88 54 L 64 98 L 8 68 Z" fill="#3A2D26" stroke="#06070B" strokeWidth={3.5} />
              <circle cx={58} cy={76} r={16} fill="#FFF2C6" />
            </g>

            {/* Detailed Vector MIDI Keyboard on Desk */}
            <g transform="translate(240, -18) rotate(-4)">
              <rect x={0} y={0} width={330} height={74} rx={8} fill="#1E222E" stroke="#06070B" strokeWidth={4} />
              {/* White Keys */}
              {Array.from({ length: 14 }, (_, k) => (
                <rect key={k} x={56 + k * 18} y={24} width={15} height={42} rx={2} fill="#E5E7EB" stroke="#06070B" strokeWidth={1.6} />
              ))}
              {/* Black Keys */}
              {[0, 1, 3, 4, 5, 7, 8, 10, 11, 12].map((k) => (
                <rect key={k} x={66 + k * 18} y={24} width={10} height={24} rx={2} fill="#090B10" />
              ))}
              {/* Glowing LED Knobs */}
              <circle cx={24} cy={24} r={6} fill={NOIR.crimsonSoft} />
              <circle cx={24} cy={46} r={6} fill={NOIR.champagne} />
            </g>

            {/* Studio Headphones Resting on Desk */}
            <g transform="translate(780, 32)">
              <path d="M -46 18 C -46 -32 46 -32 46 18" fill="none" stroke="#3A4154" strokeWidth={11} strokeLinecap="round" />
              <ellipse cx={-48} cy={22} rx={18} ry={26} fill="#1A1E29" stroke="#06070B" strokeWidth={3.5} />
              <ellipse cx={48} cy={22} rx={18} ry={26} fill="#1A1E29" stroke="#06070B" strokeWidth={3.5} />
            </g>
          </g>
        </g>
      </svg>
      <NoirRainLayer globalSec={globalSec} intensity={0.78} tint={NOIR.rainBlue} />
    </AbsoluteFill>
  );
};

/**
 * SCENE 02 (11.8s - 20.4s): "All your girlfriends talkin' 'bout me, now you ringin' up my phone"
 * Dim upscale velvet lounge with chandelier bokeh, silhouetted whispering girlfriends, & Elena on glowing phone
 */
export const Scene02VelvetLoungeCall: React.FC<NoirHandcraftedProps> = ({ globalSec, audio }) => {
  const camScale = interpolate(globalSec, [11.0, 21.2], [1.0, 1.055], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });
  const whisperSway = Math.sin(globalSec * 2.5) * 4;

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="ns02-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#120B0E" />
            <stop offset="52%" stopColor="#26151B" />
            <stop offset="100%" stopColor="#09070B" />
          </linearGradient>
        </defs>

        <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
          <rect x={0} y={0} width={1080} height={1920} fill="url(#ns02-bg)" />

          {/* Warm Out-Of-Focus Golden Lounge Chandelier Glows */}
          <circle cx={210} cy={520} r={110} fill={NOIR.champagne} opacity={0.14 + audio.rms * 0.06} />
          <circle cx={880} cy={510} r={120} fill={NOIR.champagne} opacity={0.14 + audio.rms * 0.06} />

          {/* Silhouetted Girlfriends Leaning In Whispering in Background Left */}
          <g transform={`translate(185, 860) rotate(${whisperSway.toFixed(2)})`} opacity={0.55}>
            <circle cx={-35} cy={-55} r={34} fill="#140C10" />
            <path d="M -78 120 Q -35 -10 12 120 Z" fill="#140C10" />
            <circle cx={42} cy={-50} r={34} fill="#180E13" />
            <path d="M -6 120 Q 42 -5 88 120 Z" fill="#180E13" />
            {/* Champagne Flutes on Background Table */}
            <rect x={-12} y={76} width={12} height={28} rx={3} fill={NOIR.champagne} opacity={0.65} />
            <rect x={16} y={76} width={12} height={28} rx={3} fill={NOIR.champagne} opacity={0.65} />
          </g>

          {/* Velvet Booth Tufted Backrest */}
          <rect x={0} y={1020} width={1080} height={460} rx={26} fill="#36101B" stroke="#08060A" strokeWidth={5} />
          {[180, 360, 540, 720, 900].map((vx) => (
            <line key={vx} x1={vx} y1={1035} x2={vx} y2={1460} stroke="#240911" strokeWidth={4} />
          ))}

          {/* Elena Looking Down Wistfully at Glowing Phone */}
          <ElenaCharacter
            x={570}
            y={1048}
            scale={1.52}
            globalSec={globalSec}
            wind={0.45}
            pose="holdPhone"
            rimLight="champagne"
            expr={{ eyeOpen: 0.9, smile: -0.3, browSad: 0.65, gazeY: 3.2, blush: 0.35 }}
          />
        </g>
      </svg>
      <NoirBokehLayer globalSec={globalSec} audio={audio} primaryColor={NOIR.champagne} accentColor={NOIR.crimsonSoft} opacity={0.34} />
    </AbsoluteFill>
  );
};

/**
 * SCENE 03 (20.4s - 29.0s): "I bet you miss me now, baby / I bet you'd kiss me now, baby"
 * Rain-streaked glass window with glowing red/gold city lights & Elena holding phone with tears
 */
export const Scene03RainWindowLonging: React.FC<NoirHandcraftedProps> = ({ globalSec, audio }) => {
  const camScale = interpolate(globalSec, [19.6, 29.8], [1.02, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="ns03-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090D16" />
            <stop offset="56%" stopColor="#1B1926" />
            <stop offset="100%" stopColor="#08080D" />
          </linearGradient>
        </defs>

        <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
          <rect x={0} y={0} width={1080} height={1920} fill="url(#ns03-bg)" />

          {/* Blurred Neon Crimson & Gold City Lights Behind Rainy Glass */}
          <circle cx={210} cy={720} r={95} fill={NOIR.crimson} opacity={0.26 + audio.bass * 0.08} />
          <circle cx={860} cy={660} r={88} fill={NOIR.champagne} opacity={0.22 + audio.rms * 0.08} />
          <circle cx={820} cy={980} r={110} fill={NOIR.crimsonSoft} opacity={0.2} />

          {/* Tall Window Frame Silhouette */}
          <rect x={115} y={320} width={850} height={1160} rx={12} fill="none" stroke="#181C28" strokeWidth={18} />
          <line x1={115} y1={910} x2={965} y2={910} stroke="#181C28" strokeWidth={10} />

          {/* Sliding Glass Water Droplets */}
          {[220, 310, 440, 680, 790, 880].map((dx, i) => {
            const dy = ((globalSec * (45 + i * 11) + i * 240) % 1080) + 340;
            return (
              <g key={i} opacity={0.62}>
                <ellipse cx={dx} cy={dy} rx={4.5} ry={9} fill={NOIR.silverSoft} />
                <line x1={dx} y1={dy - 48} x2={dx} y2={dy - 10} stroke={NOIR.silverSoft} strokeWidth={1.5} opacity={0.4} />
              </g>
            );
          })}

          {/* Elena Tearful Beside Rain-Streaked Glass Holding Phone to Ear */}
          <ElenaCharacter
            x={540}
            y={1048}
            scale={1.58}
            globalSec={globalSec}
            wind={0.8}
            pose="callEar"
            rimLight="crimson"
            expr={{ eyeOpen: 0.94, smile: -0.45, browSad: 0.85, tear: 0.88, gazeX: -3 }}
          />
        </g>
      </svg>
      <NoirRainLayer globalSec={globalSec} intensity={0.95} tint={NOIR.rainBlue} />
    </AbsoluteFill>
  );
};

/**
 * SCENE 04 (29.0s - 36.2s): "Especially since you know that this ain't nothin' and I only just begun"
 * High-rise penthouse floor-to-ceiling windows overlooking midnight Toronto skyline + composed Liam
 */
export const Scene04PenthouseSkyline: React.FC<NoirHandcraftedProps> = ({ globalSec, audio }) => {
  const craneY = interpolate(globalSec, [28.2, 37.0], [22, -20], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="ns04-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#070B14" />
            <stop offset="56%" stopColor="#141F36" />
            <stop offset="100%" stopColor="#090B12" />
          </linearGradient>
        </defs>

        <g transform={`translate(0, ${craneY.toFixed(1)})`}>
          <rect x={0} y={-40} width={1080} height={2000} fill="url(#ns04-sky)" />

          {/* Silver Moonlight Aura */}
          <circle cx={540} cy={610} r={220 + audio.bass * 16} fill={NOIR.champagne} opacity={0.12} />

          {/* Glowing Midnight City Skyline */}
          <MidnightSkylineSvg yBase={1320} globalSec={globalSec} accent={NOIR.champagne} />

          {/* Sleek Floor-to-Ceiling Penthouse Glass Mullions */}
          {[180, 420, 660, 900].map((mx) => (
            <rect key={mx} x={mx} y={0} width={12} height={1920} fill="#080A10" opacity={0.85} />
          ))}

          {/* Liam Standing Confidently in Tailored Black Overcoat & Silver Chain */}
          <LiamCharacter
            x={540}
            y={1045}
            scale={1.55}
            globalSec={globalSec}
            wind={0.9}
            outfit="overcoat"
            pose="idle"
            rimLight="champagne"
            expr={{ eyeOpen: 0.9, smile: 0.35, browSad: 0, gazeX: 2.5 }}
          />
        </g>
      </svg>
      <NoirBokehLayer globalSec={globalSec} audio={audio} primaryColor={NOIR.champagne} accentColor={NOIR.silverSoft} opacity={0.34} />
    </AbsoluteFill>
  );
};

/**
 * SCENE 05 (36.2s - 44.0s): "You never thought that I would ever go this far"
 * Sweeping Volumetric Golden Stage Spotlights + Vintage Chrome Mic Stand + Crowd Bokeh!
 */
export const Scene05GoldenStageSpotlight: React.FC<NoirHandcraftedProps> = ({ globalSec, audio }) => {
  const beamSwing = Math.sin(globalSec * 0.9) * 7;
  const bassPulse = 1 + audio.bass * 0.03;

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="ns05-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#08080C" />
            <stop offset="56%" stopColor="#1C1612" />
            <stop offset="100%" stopColor="#07070A" />
          </linearGradient>
          <linearGradient id="ns05-beam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFF0C4" stopOpacity="0.46" />
            <stop offset="68%" stopColor="#E8C98F" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#07070A" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#ns05-bg)" />

        {/* Twin Sweeping Volumetric Golden Concert Spotlights */}
        <polygon
          points={`120,0 320,0 ${760 + beamSwing * 10},1680 ${360 + beamSwing * 10},1680`}
          fill="url(#ns05-beam)"
          opacity={0.75 + audio.rms * 0.25}
        />
        <polygon
          points={`960,0 760,0 ${320 - beamSwing * 10},1680 ${720 - beamSwing * 10},1680`}
          fill="url(#ns05-beam)"
          opacity={0.75 + audio.rms * 0.25}
        />

        {/* Shimmering Distant Arena Crowd Bokeh */}
        {Array.from({ length: 18 }, (_, i) => (
          <circle
            key={i}
            cx={70 + i * 56}
            cy={1240 + Math.sin(i * 1.9) * 48}
            r={8 + (i % 3) * 5 + audio.bands[i % 12] * 5}
            fill={i % 3 === 0 ? NOIR.champagneBright : NOIR.silverSoft}
            opacity={0.28 + audio.rms * 0.24}
          />
        ))}

        {/* Liam Gripping Vintage Chrome Microphone Under Golden Lights */}
        <LiamCharacter
          x={505}
          y={1048}
          scale={1.52 * bassPulse}
          globalSec={globalSec}
          wind={1.2}
          outfit="overcoat"
          pose="holdMic"
          rimLight="champagne"
          expr={{ eyeOpen: 0.92, smile: 0.25, browSad: 0.1 }}
        />
      </svg>
      <NoirBokehLayer globalSec={globalSec} audio={audio} primaryColor={NOIR.champagne} accentColor={NOIR.white} opacity={0.44} />
    </AbsoluteFill>
  );
};

/**
 * SCENE 06 (44.0s - 52.2s): "You said potential couldn't ever last this long"
 * Sweeping Split-Screen Contrast: Left "THEN • 8 MONTHS AGO" vs Right "NOW • PENTHOUSE"
 */
export const Scene06ThenVsNowSplit: React.FC<NoirHandcraftedProps> = ({ globalSec, audio }) => {
  const splitX = interpolate(globalSec, [44.0, 45.4, 51.6], [240, 540, 520], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="ns06-left" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#070C18" />
            <stop offset="60%" stopColor="#121E36" />
            <stop offset="100%" stopColor="#070910" />
          </linearGradient>
          <linearGradient id="ns06-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#14110D" />
            <stop offset="56%" stopColor="#2B2117" />
            <stop offset="100%" stopColor="#09090D" />
          </linearGradient>
          <clipPath id="ns06-cl">
            <rect x={0} y={0} width={splitX} height={1920} />
          </clipPath>
          <clipPath id="ns06-cr">
            <rect x={splitX} y={0} width={1080 - splitX} height={1920} />
          </clipPath>
        </defs>

        {/* Left Half: Cold Rainy Lonely Basement 8 Months Ago */}
        <g clipPath="url(#ns06-cl)">
          <rect x={0} y={0} width={1080} height={1920} fill="url(#ns06-left)" />
          <rect x={60} y={480} width={380} height={460} rx={8} fill="#0B162C" stroke="#22314F" strokeWidth={8} />
          <LiamCharacter
            x={268}
            y={1048}
            scale={1.34}
            globalSec={globalSec}
            wind={0.4}
            outfit="turtleneck"
            pose="deskRest"
            rimLight="silver"
            expr={{ eyeOpen: 0.85, smile: -0.5, browSad: 0.8, tear: 0.4 }}
          />
        </g>

        {/* Right Half: Golden Penthouse Skyline Now */}
        <g clipPath="url(#ns06-cr)">
          <rect x={0} y={0} width={1080} height={1920} fill="url(#ns06-right)" />
          <MidnightSkylineSvg yBase={1320} globalSec={globalSec} accent={NOIR.champagneBright} />
          <circle cx={810} cy={700} r={190 + audio.bass * 18} fill={NOIR.champagne} opacity={0.18} />
          <LiamCharacter
            x={808}
            y={1048}
            scale={1.36}
            globalSec={globalSec}
            wind={1.0}
            outfit="overcoat"
            pose="idle"
            rimLight="champagne"
            expr={{ eyeOpen: 0.92, smile: 0.35, browSad: 0 }}
          />
        </g>

        {/* Glowing Champagne-Silver Vertical Split Line */}
        <line x1={splitX} y1={0} x2={splitX} y2={1920} stroke={NOIR.champagneBright} strokeWidth={4} />
      </svg>

      {/* Clean Split Corner Stamps Inside Safe Zone (top: 356px) */}
      <div
        style={{
          position: "absolute",
          top: 356,
          left: 80,
          backgroundColor: "rgba(9, 13, 22, 0.84)",
          border: "1px solid rgba(147, 183, 216, 0.45)",
          borderRadius: 8,
          padding: "7px 14px",
          fontFamily: FONTS.mono,
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: "0.12em",
          color: NOIR.rainBlue,
        }}
      >
        THEN • 8 MONTHS AGO
      </div>
      <div
        style={{
          position: "absolute",
          top: 356,
          right: 80,
          backgroundColor: "rgba(18, 13, 9, 0.84)",
          border: "1px solid rgba(232, 201, 143, 0.52)",
          borderRadius: 8,
          padding: "7px 14px",
          fontFamily: FONTS.mono,
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: "0.12em",
          color: NOIR.champagneBright,
        }}
      >
        NOW • PENTHOUSE
      </div>
    </AbsoluteFill>
  );
};
