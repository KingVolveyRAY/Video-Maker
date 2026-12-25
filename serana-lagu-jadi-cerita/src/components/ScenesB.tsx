import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatWave, EASE, PALETTE, prog } from "../utils/motion";
import { RakaCharacter, SeranaHeartSpirit } from "./Characters";
import {
  PaperBoat,
  ShimmeringSea,
  SkyLanterns,
  SoftClouds,
  StardustPetals,
  StarField,
} from "./SceneryProps";

/**
 * Miniature cute Polaroid Memory Frame for Scene 5
 */
const MemoryPolaroid: React.FC<{
  x: number;
  y: number;
  rotation: number;
  scale: number;
  dissolve: number; // 0 = solid, 1 = vanished into stardust
  variant: "headphones" | "umbrella" | "stars";
}> = ({ x, y, rotation, scale, dissolve, variant }) => {
  const opacity = interpolate(dissolve, [0, 0.85, 1], [1, 0.35, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const driftY = dissolve * -85;
  const sc = scale * (1 + dissolve * 0.14);

  return (
    <g transform={`translate(${x}, ${y + driftY}) rotate(${rotation + dissolve * 12}) scale(${sc})`} opacity={opacity}>
      {/* Polaroid card shadow & border */}
      <rect x={-96} y={-112} width={192} height={228} rx={14} fill="#1A0E29" opacity={0.35} transform="translate(8, 10)" />
      <rect
        x={-96}
        y={-112}
        width={192}
        height={228}
        rx={14}
        fill="#FFF9F0"
        stroke={PALETTE.outline}
        strokeWidth={6}
      />

      {/* Inner illustration window */}
      <rect
        x={-80}
        y={-96}
        width={160}
        height={156}
        rx={8}
        fill={variant === "headphones" ? "#F7C8D0" : variant === "umbrella" ? "#7C97C9" : "#342B61"}
        stroke={PALETTE.outline}
        strokeWidth={4.5}
      />

      {/* Mini cute illustrated memories inside each Polaroid */}
      {variant === "headphones" && (
        <g transform="translate(0, -14)">
          {/* Two tiny smiling chibi heads sharing music */}
          <circle cx={-34} cy={8} r={28} fill={PALETTE.skin} stroke={PALETTE.outline} strokeWidth={4.5} />
          <path d="M -62 2 C -62 -24 -12 -28 -6 2" fill={PALETTE.rakaHair} stroke={PALETTE.outline} strokeWidth={4} />
          <path d="M -46 8 Q -40 1 -34 8 M -28 8 Q -22 1 -16 8" stroke={PALETTE.outline} strokeWidth={3.5} fill="none" strokeLinecap="round" />

          <circle cx={34} cy={12} r={27} fill={PALETTE.skin} stroke={PALETTE.outline} strokeWidth={4.5} />
          <path d="M 7 6 C 7 -22 61 -22 61 6" fill={PALETTE.seraHair} stroke={PALETTE.outline} strokeWidth={4} />
          <circle cx={52} cy={-12} r={7} fill={PALETTE.gold} stroke={PALETTE.outline} strokeWidth={2.5} />
          <path d="M 22 12 Q 28 5 34 12 M 40 12 Q 46 5 52 12" stroke={PALETTE.outline} strokeWidth={3.5} fill="none" strokeLinecap="round" />

          {/* Tiny pink heart & music note between them */}
          <path d="M 0 -22 C -4 -30 -16 -28 -16 -18 C -16 -9 0 -1 0 1 C 0 -1 16 -9 16 -18 C 16 -28 4 -30 0 -22 Z" fill="#FF6F91" stroke={PALETTE.outline} strokeWidth={3} />
        </g>
      )}

      {variant === "umbrella" && (
        <g transform="translate(0, -16)">
          {/* Shared warm yellow umbrella */}
          <path d="M -62 -16 C -54 -56 54 -56 62 -16 Z" fill={PALETTE.gold} stroke={PALETTE.outline} strokeWidth={4.5} strokeLinejoin="round" />
          <line x1={0} y1={-16} x2={0} y2={48} stroke={PALETTE.outline} strokeWidth={4.5} />
          <circle cx={-22} cy={22} r={21} fill={PALETTE.skin} stroke={PALETTE.outline} strokeWidth={4} />
          <circle cx={22} cy={24} r={20} fill={PALETTE.skin} stroke={PALETTE.outline} strokeWidth={4} />
          <path d="M -29 22 Q -22 16 -15 22 M 15 24 Q 22 18 29 24" stroke={PALETTE.outline} strokeWidth={3.2} fill="none" strokeLinecap="round" />
        </g>
      )}

      {variant === "stars" && (
        <g transform="translate(0, -18)">
          <circle cx={-44} cy={-44} r={4} fill="#FFF2B8" />
          <circle cx={38} cy={-50} r={5} fill="#FFF2B8" />
          <circle cx={0} cy={-38} r={14} fill="#FFE8A3" opacity={0.85} />
          {/* Two cozy back-view silhouettes watching stars */}
          <circle cx={-22} cy={28} r={22} fill={PALETTE.rakaHair} stroke={PALETTE.outline} strokeWidth={4} />
          <circle cx={22} cy={30} r={21} fill={PALETTE.seraHair} stroke={PALETTE.outline} strokeWidth={4} />
          <circle cx={34} cy={18} r={6.5} fill={PALETTE.gold} stroke={PALETTE.outline} strokeWidth={2.5} />
        </g>
      )}

      {/* Polaroid caption dots */}
      <line x1={-48} y1={84} x2={48} y2={84} stroke="#D8C7B8" strokeWidth={7} strokeLinecap="round" />

      {/* Dissolving golden stardust particles bursting off the frame */}
      {dissolve > 0.12 && (
        <g opacity={1 - dissolve * 0.6}>
          {[-65, -25, 18, 58, -42, 34].map((px, i) => (
            <circle
              key={i}
              cx={px + dissolve * (i % 2 === 0 ? -42 : 46)}
              cy={-30 - dissolve * (65 + i * 18)}
              r={6 - dissolve * 3}
              fill={i % 2 === 0 ? PALETTE.gold : "#FFA6C1"}
            />
          ))}
        </g>
      )}
    </g>
  );
};

/**
 * SCENE 5 (29.35s – 36.4s): CHORUS DROP! "Beri tahu aku cara melupakanmu"
 * Dreamy starry cosmos with 3 orbiting Polaroid memories gently dissolving into golden petals & stardust!
 */
export const Scene5Melupakanmu: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Initial impact zoom settle on chorus hit
  const dropZoom = interpolate(frame, [0, 22, 212], [1.14, 1.02, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.decelerate,
  });
  const beat = beatWave(frame, fps);

  // Staggered polaroid dissolution right on "cara melupakanmu"
  const d1 = prog(frame, 2.4 * fps, 4.6 * fps, EASE.smooth);
  const d2 = prog(frame, 3.3 * fps, 5.5 * fps, EASE.smooth);
  const d3 = prog(frame, 4.1 * fps, 6.4 * fps, EASE.smooth);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s5Cosmos" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1A1238" />
          <stop offset="40%" stopColor="#3B2466" />
          <stop offset="72%" stopColor="#703875" />
          <stop offset="100%" stopColor="#26173F" />
        </linearGradient>
        <radialGradient id="s5CenterGlow" cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#FFB8D2" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#9B6EE8" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#1A1238" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#s5Cosmos)" />
      <rect width={1080} height={1920} fill="url(#s5CenterGlow)" opacity={0.85 + beat * 0.25} />
      <StarField frame={frame} fps={fps} count={64} maxY={1400} seedOffset={5} />

      <g transform={`translate(540, 960) scale(${dropZoom}) translate(-540, -960)`}>
        {/* Dreamy nebula clouds */}
        <SoftClouds frame={frame} fps={fps} color="#8E4E96" highlightColor="#FFD4E8" opacity={0.32} yOffset={120} />

        {/* Subtle glowing cosmos orbit ring */}
        <ellipse
          cx={540}
          cy={830}
          rx={410}
          ry={210}
          fill="none"
          stroke="#FFE2A8"
          strokeWidth={3.5}
          strokeDasharray="14 14"
          opacity={0.3}
          transform="rotate(-8 540 830)"
        />

        {/* 3 Orbiting Memory Polaroids that dissolve into glowing stardust */}
        <MemoryPolaroid
          x={245}
          y={665 + Math.sin(t * 2.1) * 14}
          rotation={-11}
          scale={0.96}
          dissolve={d1}
          variant="headphones"
        />
        <MemoryPolaroid
          x={825}
          y={690 + Math.cos(t * 1.9) * 14}
          rotation={10}
          scale={0.96}
          dissolve={d2}
          variant="umbrella"
        />
        <MemoryPolaroid
          x={540}
          y={530 + Math.sin(t * 2.4 + 1.2) * 12}
          rotation={-2}
          scale={0.92}
          dissolve={d3}
          variant="stars"
        />

        {/* Soft glowing cosmic platform below Raka */}
        <ellipse cx={540} cy={1315} rx={360} ry={44} fill="#46286E" stroke={PALETTE.outline} strokeWidth={6} opacity={0.85} />
        <ellipse cx={540} cy={1315} rx={250} ry={22} fill="#B88CEB" opacity={0.28} />

        {/* Cracked heart pulsing cleanly beside Raka with clear separation from hair */}
        <SeranaHeartSpirit
          x={775}
          y={975}
          scale={0.82 + beat * 0.06}
          mode="cracked"
          crackProgress={0.75}
          frame={frame}
          fps={fps}
        />

        {/* RAKA center looking upward at dissolving memories */}
        <RakaCharacter
          x={540}
          y={1315}
          scale={1.25}
          emotion="crying"
          pose="stand"
          facing="front"
          frame={frame}
          fps={fps}
          showTear
          gazeY={-8}
        />

        {/* Rich swirling golden stardust & memory petals */}
        <StardustPetals frame={frame} fps={fps} count={44} colorA="#FFD166" colorB="#FFA6C9" direction="up" />
      </g>
    </svg>
  );
};

/**
 * SCENE 6 (36.4s – 44.0s): "Seperti kau ajarkanku dewasa"
 * ICONIC @lagujadicerita1 STANDING MIRROR REFLECTION SCENE!
 * Left: Inside the ornate vintage mirror, a smaller, tearful Raka with a cracked heart.
 * Right: Real Raka lifts his chin, wipes his tear, and the floating heart stitches together with KINTSUGI GOLD!
 */
export const Scene6DewasaMirror: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Golden healing shift across the scene ("ajarkanku dewasa")
  const heal = prog(frame, 1.8 * fps, 5.8 * fps, EASE.smooth);
  const camZoom = interpolate(frame, [0, 228], [1.0, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s6Wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#261D42" />
          <stop offset="58%" stopColor="#3F2F5E" />
          <stop offset="100%" stopColor="#231938" />
        </linearGradient>
        <linearGradient id="s6MirrorGlass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5C6C9E" />
          <stop offset="50%" stopColor="#3B4575" />
          <stop offset="100%" stopColor="#2A2852" />
        </linearGradient>
        <linearGradient id="s6WarmShaft" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE6A8" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFE6A8" stopOpacity="0" />
        </linearGradient>
        <clipPath id="s6MirrorClip">
          <rect x={115} y={485} width={410} height={740} rx={195} />
        </clipPath>
      </defs>

      <rect width={1080} height={1920} fill="url(#s6Wall)" />

      {/* Subtle patterned wallpaper vertical stripes */}
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x={i * 96} y={0} width={34} height={1300} fill="#FFFFFF" opacity={0.03} />
      ))}

      <g transform={`translate(540, 960) scale(${camZoom}) translate(-540, -960)`}>
        {/* Warm dawn light beam streaming seamlessly from top-right offscreen */}
        <polygon
          points="860,-40 1160,-40 1160,720 320,1360 80,1360"
          fill="url(#s6WarmShaft)"
          opacity={0.35 + heal * 0.65}
        />

        {/* Room wooden floor */}
        <rect x={0} y={1280} width={1080} height={640} fill="#2C2042" />
        <line x1={0} y1={1280} x2={1080} y2={1280} stroke={PALETTE.outline} strokeWidth={7} />
        <ellipse cx={560} cy={1355} rx={360} ry={34} fill="#FFE09C" opacity={0.14 + heal * 0.16} />

        {/* VINTAGE ARCHED STANDING MIRROR (Left side) */}
        <g>
          {/* Mirror wooden easel back leg */}
          <path d="M 140 1210 L 95 1315" stroke={PALETTE.outline} strokeWidth={18} strokeLinecap="round" />
          <path d="M 495 1210 L 535 1315" stroke={PALETTE.outline} strokeWidth={18} strokeLinecap="round" />

          {/* Outer warm carved wooden arch frame */}
          <rect
            x={95}
            y={465}
            width={450}
            height={780}
            rx={215}
            fill="#9E6E52"
            stroke={PALETTE.outline}
            strokeWidth={8}
          />
          <rect
            x={115}
            y={485}
            width={410}
            height={740}
            rx={195}
            fill="url(#s6MirrorGlass)"
            stroke={PALETTE.outline}
            strokeWidth={6}
          />

          {/* REFLECTION INSIDE MIRROR: Past sad smaller Raka fading into calm reflection */}
          <g clipPath="url(#s6MirrorClip)">
            {/* Cool misty glow inside mirror */}
            <circle cx={320} cy={760} r={210} fill="#7CA0E8" opacity={0.22} />

            {/* Sad past reflection Raka (gently lifts head as healing completes) */}
            <RakaCharacter
              x={325}
              y={1210}
              scale={1.06}
              emotion={heal > 0.72 ? "determined" : "crying"}
              pose="stand"
              facing="right"
              frame={frame}
              fps={fps}
              showTear={heal < 0.7}
              opacity={0.86}
              gazeX={10}
              headTiltDeg={interpolate(heal, [0, 1], [-8, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
            />

            {/* Diagonal mirror glass sheen */}
            <polygon points="150,485 245,485 115,820 115,720" fill="#FFFFFF" opacity={0.16} />
            <polygon points="310,485 350,485 115,1070 115,1015" fill="#FFFFFF" opacity={0.1} />
          </g>

          {/* Top gold ornament crown on mirror */}
          <circle cx={320} cy={465} r={18} fill={PALETTE.gold} stroke={PALETTE.outline} strokeWidth={5} />
        </g>

        {/* FLOATING KINTSUGI HEALING HEART SPIRIT BETWEEN MIRROR & REAL RAKA */}
        <SeranaHeartSpirit
          x={570}
          y={660}
          scale={1.25}
          mode={heal > 0.88 ? "golden" : "healing"}
          healProgress={heal}
          frame={frame}
          fps={fps}
        />

        {/* REAL RAKA (Right side) — Wiping away his tear -> growing calm & strong ("dewasa")! */}
        <RakaCharacter
          x={775}
          y={1325}
          scale={1.24}
          emotion={heal > 0.65 ? "determined" : "bittersweet"}
          pose={heal > 0.15 && heal < 0.78 ? "wipeTear" : "stand"}
          facing="left"
          frame={frame}
          fps={fps}
          showTear={heal < 0.58}
          gazeX={10}
          headTiltDeg={interpolate(heal, [0, 1], [-5, 2], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />

        {/* Warm golden healing motes drifting upward */}
        <StardustPetals frame={frame} fps={fps} count={28} colorA="#FFD166" colorB="#FFF3C4" direction="up" />
      </g>
    </svg>
  );
};

/**
 * SCENE 7 (44.0s – 51.1s): "Beri tahu aku cara merelakanmu"
 * DIRECT ICONIC TRIBUTE TO @lagujadicerita1's SKY LANTERNS + PAPER BOAT OVER SHIMMERING SEA!
 * Raka sails calmly in a glowing white origami paper boat on starry purple-indigo water,
 * lifting and releasing a glowing golden sky lantern into a sky full of floating lanterns!
 */
export const Scene7MerelakanmuLanterns: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Release lantern upward smoothly ("cara merelakanmu")
  const release = prog(frame, 1.3 * fps, 6.8 * fps, EASE.dreamy);
  const heroLanternY = interpolate(release, [0, 1], [860, 405], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const heroLanternX = 540 + Math.sin(t * 1.8) * 18;
  const boatBob = Math.sin(t * 2.1) * 9;
  const boatTilt = Math.sin(t * 1.6) * 2.6;

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s7Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B163C" />
          <stop offset="48%" stopColor="#3B2B6B" />
          <stop offset="78%" stopColor="#65417A" />
          <stop offset="100%" stopColor="#463169" />
        </linearGradient>
        <radialGradient id="s7LanternAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF0A8" stopOpacity="0.88" />
          <stop offset="45%" stopColor="#FFB347" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FFB347" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Starry Twilight Sky */}
      <rect width={1080} height={1060} fill="url(#s7Sky)" />
      <StarField frame={frame} fps={fps} count={62} maxY={960} seedOffset={7} />

      {/* Shimmering Starry Night Ocean (horizon at y=980) */}
      <ShimmeringSea
        frame={frame}
        fps={fps}
        horizonY={980}
        topColor="#513A7A"
        bottomColor="#2E2257"
        shimmerColor="#FFD788"
        sunX={540}
      />

      {/* Dozens of glowing floating sky lanterns rising cleanly above the horizon! */}
      <SkyLanterns frame={frame} fps={fps} count={28} riseBoost={1.15} maxY={935} />

      {/* HERO PAPER BOAT + RAKA ON THE SHIMMERING SEA */}
      <g transform={`translate(0, ${boatBob})`}>
        {/* Raka seated gently inside the paper boat */}
        <RakaCharacter
          x={540}
          y={1285}
          scale={1.2}
          emotion={release > 0.35 ? "peaceful" : "bittersweet"}
          pose={release < 0.45 ? "releaseLantern" : "sit"}
          facing="front"
          frame={frame}
          fps={fps}
          showTear={release < 0.35}
          gazeY={-12}
        />

        {/* Large foreground Paper Boat framing Raka (exact @lagujadicerita1 composition!) */}
        <PaperBoat x={540} y={1255} scale={1.95} rotation={boatTilt} withHeart />
      </g>

      {/* HERO SKY LANTERN BEING RELEASED BY RAKA (with glowing heart emblem inside!) */}
      <g transform={`translate(${heroLanternX}, ${heroLanternY})`}>
        <circle cx={0} cy={0} r={145} fill="url(#s7LanternAura)" />
        <path
          d="M -48 -60 Q 0 -80 48 -60 L 36 52 Q 0 66 -36 52 Z"
          fill="#FFB84D"
          stroke={PALETTE.outline}
          strokeWidth={6.5}
          strokeLinejoin="round"
        />
        <ellipse cx={0} cy={8} rx={28} ry={38} fill="#FFF3B8" opacity={0.94} />
        {/* Tiny glowing heart painted inside the released lantern */}
        <path
          d="M 0 -2 C -4 -14 -20 -12 -20 0 C -20 12 0 22 0 25 C 0 22 20 12 20 0 C 20 -12 4 -14 0 -2 Z"
          fill="#FF8599"
          stroke={PALETTE.outline}
          strokeWidth={3.5}
          opacity={0.92}
        />
        <ellipse cx={0} cy={52} rx={34} ry={8} fill="#D17422" stroke={PALETTE.outline} strokeWidth={4.5} />
      </g>

      {/* Warm golden stardust rising softly */}
      <StardustPetals frame={frame} fps={fps} count={24} colorA="#FFE082" colorB="#FFF6D1" direction="up" />
    </svg>
  );
};

/**
 * SCENE 8 (51.1s – 60.0s): "Seperti kau ajarkanku untuk selalu sempurna"
 * ICONIC @lagujadicerita1 GOLDEN SUNRISE HILLTOP MEADOW + LIGHTHOUSE FINALE!
 * Peach-rose-gold dawn sky, white seabirds gliding, swaying grass blades, warm lighthouse,
 * healed golden heart-spirit gently merging into Raka's chest -> radiant closed-eye smile (^ ^),
 * gentle farewell wave, and peaceful finale fade!
 */
export const Scene8SempurnaSunrise: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Sun rises warmly over horizon
  const sunRise = prog(frame, 0, 5.2 * fps, EASE.dreamy);
  const sunY = interpolate(sunRise, [0, 1], [1030, 865], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Healed golden heart floats softly down toward Raka and blooms into light
  const heartMerge = prog(frame, 0.8 * fps, 4.4 * fps, EASE.smooth);
  const heartY = interpolate(heartMerge, [0, 1], [590, 995], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const heartScale = interpolate(heartMerge, [0, 0.78, 1], [1.15, 0.9, 0.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const burstAlpha = interpolate(heartMerge, [0.72, 0.88, 1], [0, 0.85, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Gentle outro fade at very end (last 1.8s of 8.9s scene)
  const outroFade = prog(frame, 7.1 * fps, 8.85 * fps, EASE.smooth);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s8SunriseSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6D588F" />
          <stop offset="28%" stopColor="#C97B93" />
          <stop offset="60%" stopColor="#F4A88B" />
          <stop offset="86%" stopColor="#FCE0A6" />
          <stop offset="100%" stopColor="#FFEAC2" />
        </linearGradient>
        <radialGradient id="s8SunHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFBE6" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#FFE196" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFAE75" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="s8Grass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6D8E5A" />
          <stop offset="45%" stopColor="#4F6E48" />
          <stop offset="100%" stopColor="#2A3830" />
        </linearGradient>
      </defs>

      {/* Warm Peach-Rose-Gold Sunrise Sky */}
      <rect width={1080} height={1120} fill="url(#s8SunriseSky)" />
      <SoftClouds frame={frame} fps={fps} color="#F5B7A3" highlightColor="#FFF6E0" opacity={0.7} yOffset={120} />

      {/* RISING GOLDEN SUN */}
      <g transform={`translate(540, ${sunY})`}>
        <circle cx={0} cy={0} r={340} fill="url(#s8SunHalo)" />
        <circle cx={0} cy={0} r={148} fill="#FFF5C8" opacity={0.95} />
      </g>

      {/* Gliding cute white seabirds (exact @lagujadicerita1 touch!) */}
      {[
        { bx: 280, by: 590, s: 1.0, spd: 22 },
        { bx: 740, by: 540, s: 0.85, spd: 18 },
        { bx: 610, by: 645, s: 0.72, spd: 26 },
      ].map((b, i) => {
        const flap = Math.sin(t * 4.5 + i * 2) * 11;
        const x = b.bx + t * b.spd;
        return (
          <path
            key={i}
            d={`M ${x - 28 * b.s} ${b.by + flap} Q ${x - 14 * b.s} ${b.by - 14 * b.s} ${x} ${b.by} Q ${x + 14 * b.s} ${b.by - 14 * b.s} ${x + 28 * b.s} ${b.by + flap}`}
            fill="none"
            stroke="#FFFBF0"
            strokeWidth={5.5}
            strokeLinecap="round"
          />
        );
      })}

      {/* Calm Golden Sunrise Ocean */}
      <ShimmeringSea
        frame={frame}
        fps={fps}
        horizonY={980}
        topColor="#F2A98A"
        bottomColor="#C47882"
        shimmerColor="#FFF3C4"
        sunX={540}
      />

      {/* Cozy Red-White Coastal Lighthouse on Left Cliff (subtle @lagujadicerita1 homage!) */}
      <g transform="translate(105, 1140)">
        <path
          d="M -52 120 L -36 -185 L 36 -185 L 52 120 Z"
          fill="#FFF6EA"
          stroke={PALETTE.outline}
          strokeWidth={6.5}
          strokeLinejoin="round"
        />
        <rect x={-42} y={-110} width={84} height={54} fill="#D96868" stroke={PALETTE.outline} strokeWidth={5} />
        <rect x={-48} y={6} width={96} height={54} fill="#D96868" stroke={PALETTE.outline} strokeWidth={5} />
        <rect x={-46} y={-205} width={92} height={22} rx={6} fill="#5C445D" stroke={PALETTE.outline} strokeWidth={5.5} />
        <rect x={-26} y={-255} width={52} height={50} fill="#FFF2B8" stroke={PALETTE.outline} strokeWidth={5.5} />
        <path d="M -36 -255 Q 0 -295 36 -255 Z" fill="#D96868" stroke={PALETTE.outline} strokeWidth={6} strokeLinejoin="round" />
      </g>

      {/* Lush Grassy Hilltop Meadow Foreground */}
      <path
        d="M -20 1265 Q 240 1205 540 1225 Q 840 1205 1100 1260 L 1100 1920 L -20 1920 Z"
        fill="url(#s8Grass)"
        stroke={PALETTE.outline}
        strokeWidth={7}
      />

      {/* Flat stone path / lookout rock where Raka stands */}
      <ellipse cx={540} cy={1315} rx={275} ry={34} fill="#8D8696" stroke={PALETTE.outline} strokeWidth={6} />
      <ellipse cx={540} cy={1310} rx={235} ry={22} fill="#A7A0B0" />

      {/* Warm resting lantern beside rock */}
      <g transform="translate(805, 1280)">
        <circle cx={0} cy={-15} r={55} fill="#FFE699" opacity={0.35} />
        <rect x={-20} y={-38} width={40} height={48} rx={10} fill="#FFCC66" stroke={PALETTE.outline} strokeWidth={5} />
        <ellipse cx={0} cy={-14} rx={11} ry={14} fill="#FFF9D6" />
      </g>

      {/* RAKA — Radiant healed smile (^ ^), gently waving goodbye to the past! */}
      <RakaCharacter
        x={540}
        y={1318}
        scale={1.26}
        emotion={heartMerge > 0.65 ? "radiant" : "peaceful"}
        pose={heartMerge > 0.65 ? "wave" : "stand"}
        facing="front"
        frame={frame}
        fps={fps}
        showTear={false}
      />

      {/* Healed Golden Heart Spirit merging warmly into Raka */}
      {heartScale > 0.02 && (
        <SeranaHeartSpirit
          x={540}
          y={heartY}
          scale={heartScale}
          mode="golden"
          frame={frame}
          fps={fps}
        />
      )}

      {/* Golden sparkle bloom upon heart healing */}
      {burstAlpha > 0 && (
        <g transform="translate(540, 1020)" opacity={burstAlpha}>
          <circle cx={0} cy={0} r={160} fill="#FFF5C8" opacity={0.42} />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1={0}
              y1={-75}
              x2={0}
              y2={-135}
              stroke="#FFF6C4"
              strokeWidth={7}
              strokeLinecap="round"
              transform={`rotate(${deg})`}
            />
          ))}
        </g>
      )}

      {/* Swaying lush meadow grass tufts & wildflowers in front */}
      {[105, 195, 295, 775, 870, 965].map((gx, i) => {
        const sway = Math.sin(t * 2.4 + i) * 7;
        return (
          <g key={i} transform={`translate(${gx}, 1365)`}>
            {/* Layered lush grass blades */}
            <path
              d={`M -16 32 Q ${-22 + sway * 0.6} 4 ${-26 + sway} -24`}
              fill="none"
              stroke="#3B5936"
              strokeWidth={7}
              strokeLinecap="round"
            />
            <path
              d={`M 14 32 Q ${20 + sway * 0.7} 2 ${24 + sway} -28`}
              fill="none"
              stroke="#486B41"
              strokeWidth={7}
              strokeLinecap="round"
            />
            <path
              d={`M 0 34 Q ${sway} -10 ${sway * 1.4} -48`}
              fill="none"
              stroke="#537A48"
              strokeWidth={7.5}
              strokeLinecap="round"
            />
            {i % 2 === 0 && (
              <circle
                cx={sway * 1.4}
                cy={-51}
                r={10.5}
                fill={i === 2 ? "#FFB5C5" : PALETTE.gold}
                stroke={PALETTE.outline}
                strokeWidth={3.5}
              />
            )}
          </g>
        );
      })}

      {/* Floating warm sunrise sparkles */}
      <StardustPetals frame={frame} fps={fps} count={26} colorA="#FFF6C4" colorB="#FFB5C5" direction="up" />

      {/* Soft cinematic finale fade-out card */}
      {outroFade > 0 && (
        <g opacity={outroFade}>
          <rect width={1080} height={1920} fill="#1B122B" opacity={Math.min(0.98, outroFade * 1.04)} />
          <g transform="translate(540, 895)">
            {/* Mini glowing golden heart emblem */}
            <circle cx={0} cy={4} r={74} fill="#FFD166" opacity={0.18} />
            <path
              d="M 0 -22 C -10 -44 -42 -40 -42 -12 C -42 14 -14 30 0 40 C 14 30 42 14 42 -12 C 42 -40 10 -44 0 -22 Z"
              fill={PALETTE.gold}
              stroke={PALETTE.outline}
              strokeWidth={5.5}
              strokeLinejoin="round"
            />
          </g>
          <text
            x={540}
            y={995}
            textAnchor="middle"
            fill="#FFF7EB"
            fontSize={44}
            fontWeight={700}
            fontFamily="Fredoka, sans-serif"
          >
            For Revenge – Serana
          </text>
          <text
            x={540}
            y={1048}
            textAnchor="middle"
            fill={PALETTE.gold}
            fontSize={26}
            fontWeight={700}
            fontFamily="Nunito, sans-serif"
            letterSpacing={3}
          >
            LAGU JADI CERITA
          </text>
        </g>
      )}
    </svg>
  );
};
