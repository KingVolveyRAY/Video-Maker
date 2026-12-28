import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { FONTS } from "../fonts";
import {
  AudioSample60,
  cardReveal,
  dreamPulse,
  EASE,
  STUCK,
} from "../utils/motion";
import {
  CoastalPalmTree,
  FallingRainSvg,
  FloatingPetalsSvg,
  MayaCharacter,
  RenoCharacter,
  ShimmeringOceanWaves,
} from "./StuckCharacters";

export interface StuckSceneProps {
  globalSec: number;
  audio: AudioSample60;
}

const STAR_FIELD = Array.from({ length: 28 }, (_, i) => {
  const s1 = ((i * 6131 + 911) % 9973) / 9973;
  const s2 = ((i * 2719 + 4013) % 9973) / 9973;
  return {
    x: s1 * 1080,
    y: 120 + s2 * 860,
    r: 1.8 + (i % 3) * 1.3,
    phase: s1 * Math.PI * 2,
  };
});

/**
 * SCENE 01 (0.0s - 6.1s): "Falling asleep / Still on the phone"
 * Relatable Split-Screen Midnight Call: Reno & Maya half-asleep with glowing phones + live timer!
 */
export const Scene01SleepCallSplit: React.FC<StuckSceneProps> = ({ globalSec, audio }) => {
  const pillRev = cardReveal(globalSec, 0.15, 0.55);
  const secs = Math.floor(18 + globalSec);
  const secStr = secs < 10 ? `0${secs}` : `${secs}`;
  const camScale = interpolate(globalSec, [-0.8, 6.9], [1.0, 1.045], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="st01-left" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#070E24" />
            <stop offset="55%" stopColor="#10204A" />
            <stop offset="100%" stopColor="#070C1D" />
          </linearGradient>
          <linearGradient id="st01-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#180D29" />
            <stop offset="55%" stopColor="#2D1840" />
            <stop offset="100%" stopColor="#0E091A" />
          </linearGradient>
        </defs>

        <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
          {/* Left Midnight Cyan Room & Right Warm Rose Room */}
          <rect x={0} y={0} width={540} height={1920} fill="url(#st01-left)" />
          <rect x={540} y={0} width={540} height={1920} fill="url(#st01-right)" />

          {/* Soft Glowing Pillow & Bedside Lamp Halos */}
          <circle cx={270} cy={980} r={240} fill={STUCK.cyan} opacity={0.14 + audio.rms * 0.06} />
          <circle cx={810} cy={980} r={240} fill={STUCK.rose} opacity={0.14 + audio.rms * 0.06} />

          {/* Cozy Soft Pillows Behind Both Characters */}
          <rect x={76} y={760} width={388} height={240} rx={58} fill="#182C5C" stroke={STUCK.ink} strokeWidth={4} opacity={0.85} />
          <rect x={616} y={760} width={388} height={240} rx={58} fill="#3B204B" stroke={STUCK.ink} strokeWidth={4} opacity={0.85} />

          {/* Reno sleepy on left holding phone to ear */}
          <RenoCharacter
            x={270}
            y={985}
            scale={1.32}
            globalSec={globalSec}
            wind={0.35}
            outfit="hoodie"
            pose="callEar"
            rimLight="cyan"
            expr={{ eyeOpen: 0.28, closedCurve: 0.2, smile: 0.35, browSad: 0.1, blush: 0.35 }}
          />

          {/* Maya peacefully falling asleep on right holding phone to ear */}
          <MayaCharacter
            x={810}
            y={990}
            scale={1.32}
            globalSec={globalSec}
            wind={0.35}
            outfit="sleepKnit"
            pose="callEar"
            rimLight="rose"
            expr={{ eyeOpen: 0.08, closedCurve: 0.85, smile: 0.65, blush: 0.5 }}
          />

          {/* Glowing Center Split Line */}
          <line x1={540} y1={0} x2={540} y2={1920} stroke={STUCK.cream} strokeWidth={3} opacity={0.35} />

          {/* Live Acoustic Call Waveform Connecting Both Rooms */}
          <g transform="translate(300, 1340)">
            <rect x={-26} y={-36} width={532} height={72} rx={36} fill="rgba(7, 14, 36, 0.88)" stroke="rgba(248, 250, 252, 0.22)" strokeWidth={2} />
            {audio.bands.map((v, i) => {
              const h = 10 + v * 42;
              return (
                <rect
                  key={i}
                  x={22 + i * 38}
                  y={-h / 2}
                  width={14}
                  height={h}
                  rx={7}
                  fill={i < 6 ? STUCK.cyan : STUCK.rose}
                />
              );
            })}
          </g>
        </g>
      </svg>

      {/* Live Late-Night Call Status Pill (Safe Zone top: 356px) */}
      <div
        style={{
          position: "absolute",
          top: 356,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          opacity: pillRev.opacity,
          transform: `translateY(${pillRev.y}px) scale(${pillRev.scale})`,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(9, 15, 36, 0.9)",
            border: "1.5px solid rgba(103, 232, 249, 0.45)",
            borderRadius: 999,
            padding: "11px 28px",
            display: "flex",
            alignItems: "center",
            gap: 12,
            boxShadow: "0 10px 28px rgba(4, 9, 24, 0.55)",
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 99,
              backgroundColor: "#4ADE80",
            }}
          />
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.1em",
              color: STUCK.cream,
            }}
          >
            03:42:{secStr} • STILL ON THE PHONE
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * SCENE 02 (6.1s - 11.2s): "Stay on the line, rest of my life / Don't let me go"
 * Reno awake by moonlit bedroom window holding his glowing phone with radiating voice ripples
 */
export const Scene02StayOnLine: React.FC<StuckSceneProps> = ({ globalSec, audio }) => {
  const camScale = interpolate(globalSec, [5.3, 12.0], [1.0, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });
  const curtainWave = Math.sin(globalSec * 1.9) * 18;

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="st02-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#08112B" />
            <stop offset="60%" stopColor="#172757" />
            <stop offset="100%" stopColor="#070C1D" />
          </linearGradient>
        </defs>
        <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
          <rect x={0} y={0} width={1080} height={1920} fill="url(#st02-bg)" />

          {/* Starry Midnight Bedroom Window Frame */}
          <rect x={165} y={375} width={750} height={660} rx={22} fill="#091330" stroke="#2D458A" strokeWidth={8} />
          {STAR_FIELD.slice(0, 16).map((s, i) => (
            <circle
              key={i}
              cx={185 + (s.x % 710)}
              cy={395 + (s.y % 580)}
              r={s.r}
              fill={i % 3 === 0 ? STUCK.roseSoft : STUCK.cream}
              opacity={0.45 + 0.45 * Math.sin(globalSec * 2.5 + s.phase)}
            />
          ))}
          {/* Glowing Crescent Moon */}
          <circle cx={755} cy={515} r={54} fill={STUCK.cream} opacity={0.92} />
          <circle cx={776} cy={502} r={46} fill="#091330" />

          {/* Soft Fluttering Translucent Curtains */}
          <path
            d={`M 155 370 Q ${230 + curtainWave} 680 ${195 + curtainWave * 1.2} 1050 L 155 1050 Z`}
            fill={STUCK.cyanSoft}
            opacity={0.14}
          />
          <path
            d={`M 925 370 Q ${850 - curtainWave} 680 ${885 - curtainWave * 1.2} 1050 L 925 1050 Z`}
            fill={STUCK.roseSoft}
            opacity={0.14}
          />

          {/* Pulsing Voice-Call Ripples Radiating Around Reno's Glowing Phone */}
          {[0, 1, 2].map((ring) => {
            const rad = 110 + ((globalSec * 90 + ring * 75) % 210);
            const op = Math.max(0, 1 - (rad - 110) / 210) * (0.35 + audio.bass * 0.25);
            return (
              <circle
                key={ring}
                cx={540}
                cy={1245}
                r={rad}
                fill="none"
                stroke={ring % 2 === 0 ? STUCK.cyan : STUCK.rose}
                strokeWidth={3}
                opacity={op}
              />
            );
          })}

          {/* Reno Holding Glowing Phone with Tender Longing Expression */}
          <RenoCharacter
            x={540}
            y={1045}
            scale={1.62}
            globalSec={globalSec}
            wind={0.6}
            outfit="hoodie"
            pose="holdPhone"
            rimLight="cyan"
            expr={{ eyeOpen: 0.92, smile: 0.15, browSad: 0.45, gazeY: 2.5, blush: 0.35 }}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * SCENE 03 (11.2s - 16.4s): "'Cause, baby, that's my worst fear / Hope this doesn't sound weird"
 * Midnight rooftop skyline with animated glowing heartbeat pulse line behind Reno
 */
export const Scene03WorstFear: React.FC<StuckSceneProps> = ({ globalSec, audio }) => {
  const camX = interpolate(globalSec, [10.4, 17.2], [-14, 16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });
  const ecgShift = (globalSec * 220) % 360;

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="st03-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#070D22" />
            <stop offset="52%" stopColor="#1B224B" />
            <stop offset="100%" stopColor="#2E1B3E" />
          </linearGradient>
        </defs>
        <g transform={`translate(${camX}, 0)`}>
          <rect x={-40} y={0} width={1160} height={1920} fill="url(#st03-sky)" />

          {/* Twinkling Midnight Sky */}
          {STAR_FIELD.map((s, i) => (
            <circle
              key={i}
              cx={s.x}
              cy={s.y}
              r={s.r}
              fill={i % 4 === 0 ? STUCK.rose : STUCK.cyanSoft}
              opacity={0.35 + 0.45 * Math.sin(globalSec * 2.2 + s.phase)}
            />
          ))}

          {/* Distant Coastal City Skyline Silhouette */}
          <g fill="#0B132B" opacity={0.85}>
            <rect x={40} y={960} width={110} height={460} />
            <rect x={170} y={880} width={135} height={540} />
            <rect x={330} y={1020} width={95} height={400} />
            <rect x={680} y={910} width={140} height={510} />
            <rect x={845} y={850} width={120} height={570} />
            <rect x={975} y={980} width={90} height={440} />
          </g>

          {/* Animated Glowing Rose-Cyan Heartbeat ECG Wave */}
          <g transform={`translate(${-ecgShift}, 760)`} opacity={0.55 + audio.bass * 0.35}>
            {[0, 360, 720, 1080].map((ox) => (
              <polyline
                key={ox}
                points={`${ox},0 ${ox + 110},0 ${ox + 135},-18 ${ox + 160},26 ${ox + 185},-92 ${ox + 210},44 ${ox + 235},0 ${ox + 360},0`}
                fill="none"
                stroke={STUCK.rose}
                strokeWidth={4.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}
          </g>

          {/* Reno Holding Hand to Chest with Vulnerable Longing Expression */}
          <RenoCharacter
            x={540}
            y={1045}
            scale={1.58}
            globalSec={globalSec}
            wind={1.2}
            outfit="denim"
            pose="handChest"
            rimLight="rose"
            expr={{ eyeOpen: 0.9, smile: -0.35, browSad: 0.75, tear: 0.45, gazeX: 2.5 }}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * SCENE 04 (16.4s - 22.8s): "I just got this feeling if you ever moved on / I'd still wanna stay here"
 * Emotional Split-Screen: Reno rooted in midnight cobalt rain (left) vs Maya stepping toward golden dawn (right)
 */
export const Scene04MovedOnSplit: React.FC<StuckSceneProps> = ({ globalSec, audio }) => {
  const driftRight = interpolate(globalSec, [16.4, 22.8], [0, 44], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });
  const threadPulse = 0.65 + audio.bass * 0.35;

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="st04-rain" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#071026" />
            <stop offset="65%" stopColor="#12234E" />
            <stop offset="100%" stopColor="#080F22" />
          </linearGradient>
          <linearGradient id="st04-dawn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B2457" />
            <stop offset="55%" stopColor="#8A486C" />
            <stop offset="100%" stopColor="#E69A7A" />
          </linearGradient>
          <clipPath id="st04-clip-l">
            <rect x={0} y={0} width={540} height={1920} />
          </clipPath>
          <clipPath id="st04-clip-r">
            <rect x={540} y={0} width={540} height={1920} />
          </clipPath>
        </defs>

        {/* Left Side: Cobalt Rain (Staying Here) */}
        <g clipPath="url(#st04-clip-l)">
          <rect x={0} y={0} width={540} height={1920} fill="url(#st04-rain)" />
          <FallingRainSvg globalSec={globalSec} color={STUCK.cyanSoft} intensity={0.85} />
          <RenoCharacter
            x={265}
            y={1040}
            scale={1.36}
            globalSec={globalSec}
            wind={1.4}
            outfit="denim"
            pose="reachOut"
            rimLight="cyan"
            expr={{ eyeOpen: 0.92, smile: -0.45, browSad: 0.85, tear: 0.72, gazeX: 4 }}
          />
        </g>

        {/* Right Side: Warm Dawn (Moving On) */}
        <g clipPath="url(#st04-clip-r)">
          <rect x={540} y={0} width={540} height={1920} fill="url(#st04-dawn)" />
          <circle cx={880} cy={620} r={160} fill={STUCK.peach} opacity={0.42} />
          <MayaCharacter
            x={790 + driftRight}
            y={1045}
            scale={1.34}
            globalSec={globalSec}
            wind={1.5}
            outfit="cardigan"
            pose="idle"
            rimLight="peach"
            expr={{ eyeOpen: 0.9, smile: -0.15, browSad: 0.5, gazeX: -3.5 }}
          />
        </g>

        {/* Glowing Center Divider + Unbreakable Rose Heart-Thread */}
        <line x1={540} y1={0} x2={540} y2={1920} stroke={STUCK.cream} strokeWidth={3} opacity={0.5} />
        <path
          d={`M 455 1135 Q 540 ${1085 + Math.sin(globalSec * 4) * 16} ${750 + driftRight} 1135`}
          fill="none"
          stroke={STUCK.rose}
          strokeWidth={4.5}
          strokeDasharray="12 8"
          opacity={threadPulse}
        />
      </svg>

      {/* Clean Split Story Labels (Safe Zone top: 356px) */}
      <div
        style={{
          position: "absolute",
          top: 356,
          left: 84,
          backgroundColor: "rgba(9, 16, 38, 0.82)",
          border: "1.5px solid rgba(56, 189, 248, 0.45)",
          borderRadius: 10,
          padding: "8px 16px",
          fontFamily: FONTS.mono,
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: "0.1em",
          color: STUCK.cyanSoft,
        }}
      >
        STILL HERE
      </div>
      <div
        style={{
          position: "absolute",
          top: 356,
          right: 84,
          backgroundColor: "rgba(42, 20, 48, 0.82)",
          border: "1.5px solid rgba(253, 186, 116, 0.55)",
          borderRadius: 10,
          padding: "8px 16px",
          fontFamily: FONTS.mono,
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: "0.1em",
          color: STUCK.peach,
        }}
      >
        MOVING ON
      </div>
    </AbsoluteFill>
  );
};

/**
 * SCENE 05 (22.8s - 30.8s): "I'm, I'm stuck on you, wow" (x2)
 * Explosive LANY Dream-Pop Chorus Drop! Malibu Rose-Cyan Orbit Rings + Swaying Palms + 12-band FFT!
 */
export const Scene05StuckOrbit: React.FC<StuckSceneProps> = ({ globalSec, audio }) => {
  const pulse = 1 + audio.bass * 0.045;
  const orbitRot = (globalSec * 24) % 360;
  const beatY = dreamPulse(globalSec, 0.5) * 6;

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="st05-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#121B47" />
            <stop offset="48%" stopColor="#4A276B" />
            <stop offset="82%" stopColor="#A94778" />
            <stop offset="100%" stopColor="#1D1538" />
          </linearGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#st05-sky)" />

        {/* Huge Dream-Pop Sunset Moon & Rotating Magnetic Orbit Rings */}
        <g transform={`translate(540, 860) scale(${pulse})`}>
          <circle cx={0} cy={0} r={275} fill={STUCK.rose} opacity={0.22} />
          <circle cx={0} cy={0} r={195} fill={STUCK.peach} opacity={0.25} />
          <ellipse
            cx={0}
            cy={0}
            rx={355}
            ry={145}
            fill="none"
            stroke={STUCK.cyanSoft}
            strokeWidth={3.5}
            strokeDasharray="16 12"
            opacity={0.7}
            transform={`rotate(${orbitRot})`}
          />
          <ellipse
            cx={0}
            cy={0}
            rx={340}
            ry={130}
            fill="none"
            stroke={STUCK.roseSoft}
            strokeWidth={3.5}
            opacity={0.65}
            transform={`rotate(${-orbitRot * 0.75 + 42})`}
          />
        </g>

        {/* Swaying Malibu Palm Silhouettes Flanking Frame */}
        <CoastalPalmTree x={95} y={1560} scale={1.55} globalSec={globalSec} color="#101533" />
        <CoastalPalmTree x={985} y={1560} scale={1.55} flipX globalSec={globalSec} color="#101533" />

        {/* Rising Malibu Rose Petals */}
        <FloatingPetalsSvg globalSec={globalSec} direction="up" opacity={0.78} />

        {/* Reno & Maya Smiling Warmly Facing Each Other */}
        <g transform={`translate(0, ${beatY.toFixed(1)})`}>
          <RenoCharacter
            x={345}
            y={1045}
            scale={1.36}
            globalSec={globalSec}
            wind={1.6}
            outfit="denim"
            pose="idle"
            rimLight="cyan"
            expr={{ eyeOpen: 0.95, smile: 0.75, browSad: 0, gazeX: 4, blush: 0.45 }}
          />
          <MayaCharacter
            x={735}
            y={1050}
            scale={1.36}
            globalSec={globalSec}
            wind={1.6}
            outfit="cardigan"
            pose="idle"
            rimLight="rose"
            expr={{ eyeOpen: 0.95, smile: 0.85, browSad: 0, gazeX: -4, blush: 0.55 }}
          />
        </g>

        {/* Live 12-Band Dream-Pop Spectrum Bar Floating Above Characters (y = 438) */}
        <g transform="translate(274, 438)">
          {audio.bands.map((val, i) => {
            const h = 12 + val * 58;
            return (
              <rect
                key={i}
                x={i * 46}
                y={34 - h / 2}
                width={22}
                height={h}
                rx={11}
                fill={i % 2 === 0 ? STUCK.roseSoft : STUCK.cyan}
                opacity={0.9}
              />
            );
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * SCENE 06 (30.8s - 38.4s): "I'm, I'm stuck on you"
 * Genuinely Animated First-Person California Coastal Sunset Drive!
 * Scrolling palms, rushing highway lanes, hands gripping steering wheel, glowing stereo!
 */
export const Scene06CoastalDrive: React.FC<StuckSceneProps> = ({ globalSec, audio }) => {
  const steerRot = Math.sin(globalSec * 1.45) * 9;
  const roadScroll = (globalSec * 320) % 160;
  const palmLoop = (globalSec * 0.55) % 1;

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="st06-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B2158" />
            <stop offset="44%" stopColor="#893F7E" />
            <stop offset="76%" stopColor="#F472B6" />
            <stop offset="100%" stopColor="#FDBA74" />
          </linearGradient>
        </defs>

        {/* Malibu Sunset Sky Through Windshield */}
        <rect x={0} y={0} width={1080} height={1100} fill="url(#st06-sky)" />

        {/* Glowing Sun Over Highway Horizon */}
        <circle cx={540} cy={835} r={148 + audio.bass * 12} fill="#FFF2CE" opacity={0.9} />
        <circle cx={540} cy={835} r={220 + audio.bass * 18} fill={STUCK.roseSoft} opacity={0.28} />

        {/* Distant Pacific Ocean & Mountains */}
        <polygon points="0,895 240,775 440,860 680,790 920,860 1080,810 1080,930 0,930" fill="#2A1C4C" />
        <rect x={0} y={910} width={1080} height={420} fill="#181330" />

        {/* Perspective Highway Road & Rushing Center Dashes */}
        <polygon points="445,910 635,910 1020,1320 60,1320" fill="#1F2442" />
        {[0, 1, 2, 3, 4].map((idx) => {
          const t = ((idx * 0.2 + roadScroll / 800) % 1);
          const y = 925 + t * t * 380;
          const h = 14 + t * 56;
          const w = 6 + t * 14;
          return (
            <rect
              key={idx}
              x={540 - w / 2}
              y={y}
              width={w}
              height={h}
              rx={4}
              fill={STUCK.peach}
              opacity={0.4 + t * 0.6}
            />
          );
        })}

        {/* Animated Scrolling California Palms Rushing Past Both Sides */}
        {[0, 0.33, 0.66].map((offset, idx) => {
          const t = (palmLoop + offset) % 1;
          const scale = 0.28 + t * t * 1.45;
          const y = 925 + t * t * 380;
          const leftX = 420 - t * t * 440;
          const rightX = 660 + t * t * 440;
          return (
            <g key={idx} opacity={Math.min(1, t * 2.4)}>
              <CoastalPalmTree x={leftX} y={y} scale={scale} globalSec={globalSec} color="#120E28" />
              <CoastalPalmTree x={rightX} y={y} scale={scale} flipX globalSec={globalSec} color="#120E28" />
            </g>
          );
        })}

        {/* Rearview Mirror Silhouette at Top of Windshield (y = 390, clear of TopBar) */}
        <rect x={400} y={392} width={280} height={64} rx={16} fill="#090E22" stroke="#2D458A" strokeWidth={4} />
        <rect x={414} y={404} width={252} height={40} rx={10} fill="#251C47" />
        {/* Tiny Rearview Eyes Glancing Back */}
        <circle cx={498} cy={424} r={5} fill={STUCK.cyanSoft} opacity={0.85} />
        <circle cx={582} cy={424} r={5} fill={STUCK.cyanSoft} opacity={0.85} />

        {/* Car Interior A-Pillars & Sleek Midnight Dashboard */}
        <polygon points="0,0 110,0 28,1250 0,1250" fill="#070B1A" />
        <polygon points="1080,0 970,0 1052,1250 1080,1250" fill="#070B1A" />
        <path d="M 0 1210 Q 540 1135 1080 1210 L 1080 1920 L 0 1920 Z" fill="#0B122A" stroke="#263B74" strokeWidth={5} />

        {/* Glowing Center Stereo Display ("LANY • STUCK") cleanly right of steering wheel */}
        <g transform="translate(690, 1280)">
          <rect x={-160} y={-42} width={320} height={84} rx={14} fill="#070C1D" stroke={STUCK.rose} strokeWidth={3} />
          <text
            x={-136}
            y={-8}
            fill={STUCK.cyanSoft}
            fontFamily={FONTS.mono}
            fontSize={16}
            fontWeight={700}
          >
            FM 98.7 • MALIBU
          </text>
          <text
            x={-136}
            y={22}
            fill={STUCK.roseSoft}
            fontFamily={FONTS.sans}
            fontSize={22}
            fontWeight={800}
          >
            LANY • STUCK
          </text>
          {/* Mini Live Stereo Equalizer */}
          <g transform="translate(56, 22)">
            {audio.bands.slice(0, 6).map((v, i) => {
              const h = 8 + v * 36;
              return (
                <rect key={i} x={i * 14} y={-h} width={8} height={h} rx={4} fill={i % 2 === 0 ? STUCK.rose : STUCK.cyan} />
              );
            })}
          </g>
        </g>

        {/* Gently Turning Steering Wheel + Hands Gripping Wheel */}
        <g transform={`translate(245, 1345) rotate(${steerRot.toFixed(2)})`}>
          <circle cx={0} cy={0} r={168} fill="none" stroke="#1E2C54" strokeWidth={28} />
          <circle cx={0} cy={0} r={168} fill="none" stroke={STUCK.cyan} strokeWidth={2.5} opacity={0.55} />
          <line x1={-155} y1={12} x2={155} y2={12} stroke="#1E2C54" strokeWidth={24} strokeLinecap="round" />
          <line x1={0} y1={12} x2={0} y2={160} stroke="#1E2C54" strokeWidth={26} strokeLinecap="round" />
          <circle cx={0} cy={0} r={48} fill="#0F1836" stroke={STUCK.rose} strokeWidth={3} />
          {/* Left & Right Hands Gripping Rim */}
          <ellipse cx={-156} cy={-26} rx={24} ry={34} fill="#F2C9B0" stroke={STUCK.ink} strokeWidth={3.5} />
          <ellipse cx={156} cy={-26} rx={24} ry={34} fill="#F2C9B0" stroke={STUCK.ink} strokeWidth={3.5} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * SCENE 07 (38.4s - 44.2s): "How could I ever go on without you now?"
 * Moonlit Pacific coastal pier: Reno gazing out over shimmering animated waves
 */
export const Scene07MoonlitPier: React.FC<StuckSceneProps> = ({ globalSec, audio }) => {
  const camScale = interpolate(globalSec, [37.6, 45.0], [1.0, 1.055], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="st07-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#070E24" />
            <stop offset="56%" stopColor="#162756" />
            <stop offset="100%" stopColor="#3B2556" />
          </linearGradient>
        </defs>

        <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
          <rect x={0} y={0} width={1080} height={1920} fill="url(#st07-sky)" />

          {STAR_FIELD.map((s, i) => (
            <circle
              key={i}
              cx={s.x}
              cy={s.y * 0.9}
              r={s.r}
              fill={STUCK.cream}
              opacity={0.4 + 0.5 * Math.sin(globalSec * 2 + s.phase)}
            />
          ))}

          {/* Full Luminous Moon Reflecting Over Ocean */}
          <circle cx={540} cy={595} r={108} fill={STUCK.cream} opacity={0.95} />
          <circle cx={540} cy={595} r={168 + audio.bass * 18} fill={STUCK.cyanSoft} opacity={0.2} />

          {/* Animated Rolling Pacific Ocean Waves */}
          <ShimmeringOceanWaves yTop={1035} globalSec={globalSec} waterColor="#0A1636" shimmerColor={STUCK.cyanSoft} />

          {/* Wooden Pier Railing Across Foreground */}
          <rect x={0} y={1180} width={1080} height={18} fill="#1E2947" stroke={STUCK.ink} strokeWidth={3.5} />
          <rect x={0} y={1265} width={1080} height={14} fill="#172038" stroke={STUCK.ink} strokeWidth={3} />
          {[120, 340, 740, 960].map((px) => (
            <rect key={px} x={px} y={1174} width={22} height={240} fill="#172038" stroke={STUCK.ink} strokeWidth={3} />
          ))}

          {/* Reno Standing by Pier Railing with Glistening Eyes */}
          <RenoCharacter
            x={540}
            y={1048}
            scale={1.48}
            globalSec={globalSec}
            wind={1.8}
            outfit="denim"
            pose="handChest"
            rimLight="cyan"
            expr={{ eyeOpen: 0.9, smile: -0.4, browSad: 0.8, tear: 0.65 }}
          />

          <FloatingPetalsSvg globalSec={globalSec} direction="up" opacity={0.45} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
