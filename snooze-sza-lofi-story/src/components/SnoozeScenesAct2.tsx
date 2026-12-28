import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { FONTS } from "../fonts";
import { EASE, getAudio60, groovePulse, secProg, seeded, SNOOZE } from "../utils/motion";
import { DionCharacter, GoldenEmbraceArt, NadiaCharacter } from "./LofiCharacters";
import { SnoozeSceneProps } from "./SnoozeScenesAct1";

/**
 * SCENE 08 (32.2s - 36.9s): INTERACTIVE "06:30 AM SNOOZE" ALARM DISMISS!
 * Nadia & Dion laugh happily in warm morning peach glow while a sleek floating iOS Alarm Card
 * ("06:30 AM • SNOOZE?") gets tapped & dismissed into "STAYING AWAKE FOR YOU ✓"!
 */
export const Scene08AlarmDismiss: React.FC<SnoozeSceneProps> = ({ globalSec }) => {
  const cardIn = secProg(globalSec, 32.35, 32.85, EASE.snappy);
  const dismissP = secProg(globalSec, 34.0, 34.7, EASE.snappy);
  const dismissed = dismissP > 0.35;

  return (
    <AbsoluteFill style={{ backgroundColor: SNOOZE.plumDeep }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sn08MornBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#351D44" />
            <stop offset="48%" stopColor="#A64D57" />
            <stop offset="86%" stopColor="#F4B284" />
            <stop offset="100%" stopColor="#24132C" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#sn08MornBg)" />

        {/* Soft Sunbeams */}
        <circle cx={540} cy={830} r={340} fill={SNOOZE.goldGlow} opacity={0.22} />

        {/* NADIA & DION beaming side-by-side */}
        <NadiaCharacter
          x={355}
          y={975}
          scale={1.36}
          globalSec={globalSec}
          expr={{ smile: 0.92, eyeOpen: 0.95, gazeX: 4, blush: 0.65 }}
        />
        <DionCharacter
          x={725}
          y={955}
          scale={1.38}
          globalSec={globalSec}
          expr={{ smile: 0.92, eyeOpen: 0.95, gazeX: -4 }}
        />
      </svg>

      {/* FLOATING INTERACTIVE "DON'T SNOOZE" ALARM CARD */}
      <div
        style={{
          position: "absolute",
          top: 368,
          left: 118,
          right: 118,
          borderRadius: 28,
          backgroundColor: "rgba(27, 17, 36, 0.9)",
          border: `2px solid ${dismissed ? SNOOZE.mintOk : SNOOZE.gold}`,
          padding: "24px 32px",
          textAlign: "center",
          opacity: cardIn,
          transform: `scale(${(0.92 + 0.08 * cardIn).toFixed(4)})`,
          boxShadow: "0 22px 60px rgba(27, 17, 36, 0.65)",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 700, color: SNOOZE.peachSoft, letterSpacing: "0.14em" }}>
          06:30 AM • ALARM
        </div>
        <div style={{ fontFamily: FONTS.display, fontSize: 42, fontWeight: 800, color: SNOOZE.cream, marginTop: 4 }}>
          {dismissed ? "Can't Miss This Moment" : "Snooze & Miss This?"}
        </div>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: 20 }}>
          <div
            style={{
              flex: 1,
              padding: "14px 18px",
              borderRadius: 16,
              backgroundColor: dismissed ? "rgba(255,255,255,0.06)" : SNOOZE.terracotta,
              fontFamily: FONTS.mono,
              fontSize: 20,
              fontWeight: 700,
              color: dismissed ? "rgba(253,245,236,0.35)" : "#FFFFFF",
              textDecoration: dismissed ? "line-through" : "none",
            }}
          >
            SNOOZE
          </div>
          <div
            style={{
              flex: 1.4,
              padding: "14px 18px",
              borderRadius: 16,
              backgroundColor: dismissed ? SNOOZE.gold : "rgba(249, 199, 107, 0.18)",
              border: `1.5px solid ${SNOOZE.gold}`,
              fontFamily: FONTS.mono,
              fontSize: 20,
              fontWeight: 700,
              color: dismissed ? SNOOZE.ink : SNOOZE.goldGlow,
              transform: `scale(${(1 + Math.sin(dismissP * Math.PI) * 0.08).toFixed(4)})`,
            }}
          >
            {dismissed ? "STAYING AWAKE ✓" : "STAY AWAKE"}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * SCENE 09 (36.9s - 41.2s): 60FPS SUNSET DROPTOP HIGHWAY RIDE!
 * Iconic SZA imagery! Nadia & Dion cruising in a vintage peach-red convertible down a sunset highway
 * with 60fps passing palm silhouettes, glowing road stripes, and Nadia's wavy hair rippling in the breeze!
 */
export const Scene09DroptopRide: React.FC<SnoozeSceneProps> = ({ globalSec }) => {
  const { bass } = getAudio60(globalSec);
  const carBounce = Math.sin(globalSec * 12) * 3.5 + bass * 4;
  const roadOffset = (globalSec * 520) % 1080;

  return (
    <AbsoluteFill style={{ backgroundColor: SNOOZE.plumDeep }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sn09HwySky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#26133B" />
            <stop offset="38%" stopColor="#8E3B56" />
            <stop offset="68%" stopColor="#F29B7B" />
            <stop offset="100%" stopColor="#24132C" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#sn09HwySky)" />

        {/* Giant Golden Retro Sunset Sun over Horizon */}
        <circle cx={540} cy={790} r={190} fill={SNOOZE.gold} opacity={0.85} />
        <rect x={330} y={810} width={420} height={10} fill="#E47A68" opacity={0.55} />
        <rect x={330} y={842} width={420} height={14} fill="#C85A4A" opacity={0.65} />
        <rect x={330} y={880} width={420} height={18} fill="#8E3B56" opacity={0.75} />

        {/* 60FPS Smooth Parallax Palm Tree Silhouettes Whizzing By */}
        {[0, 1, 2, 3].map((p) => {
          const px = 1280 - (((globalSec * 420) + p * 360) % 1480);
          return (
            <g key={p} transform={`translate(${px.toFixed(1)}, 720)`} opacity={0.72}>
              <path d="M 0 360 Q -20 180 12 0" fill="none" stroke="#22102B" strokeWidth={20} strokeLinecap="round" />
              <path d="M 12 0 Q -70 -20 -110 38" fill="none" stroke="#22102B" strokeWidth={12} strokeLinecap="round" />
              <path d="M 12 0 Q -40 -58 -85 -46" fill="none" stroke="#22102B" strokeWidth={12} strokeLinecap="round" />
              <path d="M 12 0 Q 75 -26 118 28" fill="none" stroke="#22102B" strokeWidth={12} strokeLinecap="round" />
              <path d="M 12 0 Q 48 -58 92 -38" fill="none" stroke="#22102B" strokeWidth={12} strokeLinecap="round" />
            </g>
          );
        })}

        {/* Highway Horizon & Moving Center Dashes */}
        <rect x={0} y={960} width={1080} height={500} fill="#24132C" />
        {[0, 1, 2, 3, 4].map((d) => {
          const dx = 1140 - (((roadOffset + d * 240) % 1200));
          return <rect key={d} x={dx} y={1210} width={96} height={10} rx={5} fill={SNOOZE.gold} opacity={0.5} />;
        })}

        {/* VINTAGE DROPTOP CONVERTIBLE WITH NADIA & DION CRUISING */}
        <g transform={`translate(0, ${carBounce.toFixed(1)})`}>
          {/* Dion driving (Left seat) & Nadia laughing with wind-blown hair (Right seat) cleanly tucked inside cabin */}
          <DionCharacter x={385} y={880} scale={1.14} globalSec={globalSec} expr={{ smile: 0.9, eyeOpen: 0.95, gazeX: 4 }} />
          <NadiaCharacter
            x={695}
            y={890}
            scale={1.14}
            globalSec={globalSec}
            windStrength={2.8}
            expr={{ smile: 0.96, eyeOpen: 0.95, gazeX: -3, blush: 0.65 }}
          />

          {/* Convertible Chassis, Windshield Frame & Chrome Trim covering full lower torsos */}
          <path
            d="M 90 1035 L 990 1035 L 1035 1255 L 45 1255 Z"
            fill="#C8464E"
            stroke="#241129"
            strokeWidth={7}
          />
          <rect x={115} y={1074} width={850} height={14} rx={7} fill={SNOOZE.goldGlow} opacity={0.88} />
          <rect x={135} y={1140} width={110} height={36} rx={10} fill={SNOOZE.gold} opacity={0.85} stroke="#241129" strokeWidth={4} />
          <rect x={835} y={1140} width={110} height={36} rx={10} fill={SNOOZE.gold} opacity={0.85} stroke="#241129" strokeWidth={4} />
          <rect x={440} y={1144} width={200} height={46} rx={10} fill="#2B1633" stroke={SNOOZE.goldGlow} strokeWidth={3} />
          <text x={540} y={1175} textAnchor="middle" fontFamily={FONTS.mono} fontSize={22} fontWeight={700} fill={SNOOZE.goldGlow}>
            SNOOZE 99
          </text>
        </g>

        {/* Retro 90s Camcorder Corner Frame Inside Safe Zone */}
        <path d="M 88 390 L 88 356 L 122 356" fill="none" stroke={SNOOZE.goldGlow} strokeWidth={3.5} opacity={0.75} />
        <path d="M 958 356 L 992 356 L 992 390" fill="none" stroke={SNOOZE.goldGlow} strokeWidth={3.5} opacity={0.75} />
        <text x={112} y={396} fontFamily={FONTS.mono} fontSize={19} fontWeight={700} fill={SNOOZE.goldGlow} opacity={0.85}>
          DROPTOP • GOLDEN HOUR
        </text>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * SCENE 10 (41.2s - 45.9s): ROOFTOP STRING LIGHTS SLOW DANCE
 * Silky 60fps sway of Nadia & Dion slow-dancing beneath warm glowing string lights & crescent sunset moon!
 */
export const Scene10RooftopDance: React.FC<SnoozeSceneProps> = ({ globalSec }) => {
  const { bass } = getAudio60(globalSec);
  const swayX = Math.sin(globalSec * 1.45) * 24;
  const camScale = interpolate(globalSec, [40.4, 46.7], [0.98, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.silky,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: SNOOZE.plumDeep }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sn10RoofBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1D112C" />
            <stop offset="52%" stopColor="#582851" />
            <stop offset="88%" stopColor="#C9645A" />
            <stop offset="100%" stopColor="#1B1124" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#sn10RoofBg)" />

        {/* Glowing Crescent Moon */}
        <circle cx={210} cy={475} r={52} fill={SNOOZE.goldGlow} opacity={0.9} />
        <circle cx={232} cy={462} r={46} fill="#2B1739" />

        {/* Warm Amber String Lights */}
        <path d="M -20 430 Q 540 535 1100 430" fill="none" stroke="#2D1734" strokeWidth={3.5} />
        {[120, 260, 400, 540, 680, 820, 960].map((lx, i) => {
          const ly = 456 + Math.sin((i / 6) * Math.PI) * 54;
          return (
            <g key={i}>
              <circle cx={lx} cy={ly} r={28 + bass * 14} fill={SNOOZE.gold} opacity={0.26} />
              <circle cx={lx} cy={ly} r={8} fill={SNOOZE.goldGlow} />
            </g>
          );
        })}

        <g transform={`translate(${(540 + swayX).toFixed(1)}, 900) scale(${camScale.toFixed(4)}) translate(-540, -900)`}>
          <GoldenEmbraceArt x={540} y={915} scale={1.48} globalSec={globalSec} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * SCENE 11 (45.9s - 50.6s): SPINNING GOLDEN VINYL RECORD + COUPLE PORTRAIT
 * Silky 60fps rotating golden vinyl halo right behind Nadia & Dion + floating "DON'T SNOOZE" badge!
 */
export const Scene11VinylSpin: React.FC<SnoozeSceneProps> = ({ globalSec }) => {
  const { bass } = getAudio60(globalSec);
  const spinDeg = (globalSec * 48) % 360;
  const pulse = groovePulse(globalSec);

  return (
    <AbsoluteFill style={{ backgroundColor: SNOOZE.plumDeep }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <radialGradient id="sn11VinylBg" cx="50%" cy="46%" r="55%">
            <stop offset="0%" stopColor="#7C3454" />
            <stop offset="60%" stopColor="#321A3D" />
            <stop offset="100%" stopColor={SNOOZE.plumDeep} />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#sn11VinylBg)" />

        {/* Giant 60fps Smoothly Rotating Vintage Vinyl Disc Behind Couple */}
        <g transform={`translate(540, 845) rotate(${spinDeg.toFixed(2)}) scale(${(1 + bass * 0.045).toFixed(4)})`}>
          <circle cx={0} cy={0} r={345} fill="#1B1024" stroke={SNOOZE.gold} strokeWidth={4} />
          {[295, 255, 215, 175].map((r, i) => (
            <circle key={i} cx={0} cy={0} r={r} fill="none" stroke={SNOOZE.peachSoft} strokeWidth={1.6} opacity={0.22} />
          ))}
          <path d="M -290 -110 A 310 310 0 0 1 -110 -290" fill="none" stroke={SNOOZE.goldGlow} strokeWidth={5} strokeLinecap="round" opacity={0.35} />
          <circle cx={0} cy={0} r={112} fill={SNOOZE.terracotta} stroke={SNOOZE.gold} strokeWidth={3} />
        </g>

        {/* NADIA & DION smiling warmly right in front of the spinning record */}
        <DionCharacter x={375} y={965} scale={1.34} globalSec={globalSec} expr={{ smile: 0.9, eyeOpen: 0.95, gazeX: 4 }} />
        <NadiaCharacter x={705} y={975} scale={1.34} globalSec={globalSec} expr={{ smile: 0.95, eyeOpen: 0.95, gazeX: -4, blush: 0.6 }} />
      </svg>

      {/* Top Vintage Vinyl Now-Playing Pill */}
      <div
        style={{
          position: "absolute",
          top: 368,
          left: "50%",
          transform: `translateX(-50%) scale(${(1 + pulse * 0.04).toFixed(4)})`,
          padding: "12px 28px",
          borderRadius: 18,
          backgroundColor: "rgba(27, 17, 36, 0.88)",
          border: `1.5px solid ${SNOOZE.gold}`,
          fontFamily: FONTS.mono,
          fontSize: 20,
          fontWeight: 700,
          color: SNOOZE.goldGlow,
          whiteSpace: "nowrap",
        }}
      >
        SIDE A • TRACK 02 • DON&apos;T MISS THIS
      </div>
    </AbsoluteFill>
  );
};

/**
 * SCENE 12 (50.6s - 55.0s): STARLIT SUNSET EMBRACE ("Nobody do body like you do")
 * Lush lavender-peach twilight sky with twinkling 60fps stars and glowing audio-reactive rings around the couple!
 */
export const Scene12StarlitEmbrace: React.FC<SnoozeSceneProps> = ({ globalSec }) => {
  const { bass, bands } = getAudio60(globalSec);
  const camZoom = interpolate(globalSec, [49.8, 55.8], [0.98, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.silky,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: SNOOZE.plumDeep }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sn12StarSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B102B" />
            <stop offset="48%" stopColor="#612B5B" />
            <stop offset="84%" stopColor="#E68A73" />
            <stop offset="100%" stopColor="#1B1124" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#sn12StarSky)" />

        {/* Twinkling Dreamy Golden Stars */}
        {Array.from({ length: 34 }).map((_, i) => {
          const sx = 60 + seeded(i * 29 + 1) * 960;
          const sy = 330 + seeded(i * 29 + 2) * 780;
          const op = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(globalSec * 3.4 + i * 1.7));
          const r = 2.2 + seeded(i * 29 + 3) * 3.4;
          return <circle key={i} cx={sx} cy={sy} r={r} fill={SNOOZE.goldGlow} opacity={op} />;
        })}

        <g transform={`translate(540, 885) scale(${camZoom.toFixed(4)}) translate(-540, -885)`}>
          <circle cx={540} cy={835} r={265 + bass * 30} fill="none" stroke={SNOOZE.gold} strokeWidth={3} opacity={0.45} />
          <GoldenEmbraceArt x={540} y={845} scale={1.48} globalSec={globalSec} />
        </g>
      </svg>

      {/* Live Warm Peach FFT Bars */}
      <div
        style={{
          position: "absolute",
          top: 1295,
          left: 200,
          right: 200,
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
          gap: 10,
          height: 46,
        }}
      >
        {bands.map((v, i) => (
          <div
            key={i}
            style={{
              width: 18,
              height: 8 + v * 38,
              borderRadius: 6,
              backgroundColor: i % 2 === 0 ? SNOOZE.goldGlow : SNOOZE.peach,
              opacity: 0.85,
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};

/**
 * SCENE 13 (55.0s - 66.0s): SUNSET OCEAN RAILING + RELATABLE ENGAGEMENT CARD ("Nah, nah / I think I know")
 * Nadia & Dion standing close by the shimmering sunset ocean railing -> at 59.5s a sleek translucent
 * relatable IG card floats cleanly above them without hiding the characters!
 */
export const Scene13OceanHorizon: React.FC<SnoozeSceneProps> = ({ globalSec }) => {
  const promptIn = secProg(globalSec, 59.4, 60.2, EASE.silky);
  const promptOut = 1 - secProg(globalSec, 65.0, 65.9, EASE.smooth);
  const saveTap = secProg(globalSec, 62.2, 63.0, EASE.snappy);

  return (
    <AbsoluteFill style={{ backgroundColor: SNOOZE.plumDeep }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sn13OceanSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#26143A" />
            <stop offset="44%" stopColor="#9C455E" />
            <stop offset="66%" stopColor="#F5AA82" />
            <stop offset="100%" stopColor="#20112A" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#sn13OceanSky)" />

        {/* Shimmering Ocean Horizon & Water Reflections */}
        <circle cx={540} cy={835} r={145} fill={SNOOZE.goldGlow} opacity={0.75} />
        <rect x={0} y={890} width={1080} height={460} fill="#361B40" opacity={0.85} />
        {Array.from({ length: 7 }).map((_, i) => {
          const w = 260 - i * 26 + Math.sin(globalSec * 3.2 + i) * 24;
          return (
            <rect
              key={i}
              x={540 - w / 2}
              y={910 + i * 32}
              width={w}
              height={7}
              rx={3.5}
              fill={SNOOZE.goldGlow}
              opacity={0.55 - i * 0.06}
            />
          );
        })}

        {/* NADIA & DION gazing at the horizon together */}
        <GoldenEmbraceArt x={540} y={985} scale={1.34} globalSec={globalSec} />
        <rect x={-40} y={1195} width={1160} height={16} fill="#241129" />
      </svg>

      {/* Translucent Relatable IG Prompt Floating Above the Couple (59.4s - 65.9s) */}
      {promptIn * promptOut > 0.02 && (
        <div
          style={{
            position: "absolute",
            top: 378,
            left: 102,
            right: 102,
            borderRadius: 28,
            backgroundColor: "rgba(27, 17, 36, 0.86)",
            border: `1.5px solid ${SNOOZE.gold}`,
            padding: "28px 32px",
            textAlign: "center",
            opacity: promptIn * promptOut,
            transform: `translateY(${((1 - promptIn) * -22).toFixed(1)}px)`,
            boxShadow: "0 20px 58px rgba(27, 17, 36, 0.7)",
          }}
        >
          <div style={{ fontFamily: FONTS.serifItalic, fontStyle: "italic", fontSize: 40, fontWeight: 700, color: SNOOZE.goldGlow, lineHeight: 1.15 }}>
            Don&apos;t snooze on the one who&apos;d touch fire for you.
          </div>
          <div style={{ fontFamily: FONTS.ui, fontSize: 23, fontWeight: 600, color: SNOOZE.cream, opacity: 0.88, marginTop: 10 }}>
            Jangan sampai kehilangan orang yang tulus berjuang buat kamu.
          </div>
          <div
            style={{
              marginTop: 18,
              display: "inline-flex",
              padding: "10px 24px",
              borderRadius: 14,
              backgroundColor: saveTap > 0.3 ? SNOOZE.gold : "rgba(249, 199, 107, 0.16)",
              border: `1.5px solid ${SNOOZE.gold}`,
              fontFamily: FONTS.mono,
              fontSize: 18,
              fontWeight: 700,
              color: saveTap > 0.3 ? SNOOZE.ink : SNOOZE.goldGlow,
            }}
          >
            {saveTap > 0.3 ? "SAVED FOR THEM ✓" : "SEND TO YOUR MAIN ONE"}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/**
 * SCENE 14 (66.0s - 77.0s): DREAMY SUNRISE EPILOGUE ("See, no, I can't lose / I think I know")
 * Silky 60fps pull-back of Nadia & Dion wrapped in lavender-gold sunrise light + closing film credit!
 */
export const Scene14SunriseEpilogue: React.FC<SnoozeSceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [65.2, 77.5], [1.06, 0.96], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const titleIn = secProg(globalSec, 72.2, 73.6, EASE.silky);

  return (
    <AbsoluteFill style={{ backgroundColor: SNOOZE.plumDeep }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sn14Sunrise" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#26153C" />
            <stop offset="44%" stopColor="#7C3C60" />
            <stop offset="78%" stopColor="#F5AE86" />
            <stop offset="100%" stopColor="#1B1124" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#sn14Sunrise)" />

        <g transform={`translate(540, 880) scale(${camScale.toFixed(4)}) translate(-540, -880)`}>
          <circle cx={540} cy={760} r={260} fill={SNOOZE.goldGlow} opacity={0.28} />
          <GoldenEmbraceArt x={540} y={910} scale={1.45} globalSec={globalSec} />
        </g>

        {/* Closing Editorial Film Title (72.2s - 76.8s) */}
        {titleIn > 0.01 && (
          <g transform="translate(540, 445)" opacity={titleIn}>
            <text
              x={0}
              y={0}
              textAnchor="middle"
              fontFamily={FONTS.serifItalic}
              fontStyle="italic"
              fontSize={72}
              fontWeight={700}
              fill={SNOOZE.goldGlow}
            >
              Snooze
            </text>
            <text
              x={0}
              y={52}
              textAnchor="middle"
              fontFamily={FONTS.mono}
              fontSize={22}
              fontWeight={700}
              fill={SNOOZE.peachSoft}
              letterSpacing="0.22em"
            >
              SZA • LAGU JADI CERITA
            </text>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
