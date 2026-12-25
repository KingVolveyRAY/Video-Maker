import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EASE, PALETTE, prog } from "../utils/motion";
import {
  PenggantiCharacter,
  RakaCharacter,
  SeraCharacter,
  SeranaHeartSpirit,
} from "./Characters";
import {
  FloatingHearts,
  PaperBoat,
  RainLayer,
  SoftClouds,
  StardustPetals,
  StarField,
} from "./SceneryProps";

/**
 * SCENE 1 (0.0s – 7.3s): "Biarkan ku menepi jika kau takkan kembali"
 * Moody indigo-violet twilight rain park bench under a warm streetlamp.
 * Raka sits alone beside an empty seat with a fading heart outline, then slowly steps aside ("menepi").
 */
export const Scene1Menepi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Gentle slow zoom in + slight drift
  const camScale = interpolate(frame, [0, 220], [1.0, 1.055], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });

  // Step aside motion starting at 3.2s ("menepi jika kau takkan kembali")
  const stepAside = prog(frame, 3.0 * fps, 6.4 * fps, EASE.smooth);
  const isWalking = stepAside > 0.04 && stepAside < 0.96;
  const rakaX = interpolate(stepAside, [0, 1], [440, 295], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const emptyHeartPulse = 0.28 + 0.16 * Math.sin(t * 2.4);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s1Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B193D" />
          <stop offset="48%" stopColor="#352D63" />
          <stop offset="78%" stopColor="#5C4478" />
          <stop offset="100%" stopColor="#261A3C" />
        </linearGradient>
        <radialGradient id="s1LampGlow" cx="50%" cy="30%" r="55%">
          <stop offset="0%" stopColor="#FFE196" stopOpacity="0.62" />
          <stop offset="55%" stopColor="#FFAF5F" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FFAF5F" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="s1LampCone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE6A3" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FFE6A3" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Sky */}
      <rect width={1080} height={1920} fill="url(#s1Sky)" />
      <StarField frame={frame} fps={fps} count={42} maxY={950} seedOffset={1} />
      <SoftClouds frame={frame} fps={fps} color="#473A72" opacity={0.42} yOffset={60} />

      {/* Crescent moon */}
      <g transform="translate(205, 435)">
        <circle cx={0} cy={0} r={78} fill="#FFEAB5" opacity={0.14} />
        <path
          d="M 10 -44 A 46 46 0 1 0 46 28 A 36 36 0 1 1 10 -44 Z"
          fill="#FFF2C6"
          stroke={PALETTE.outline}
          strokeWidth={5}
          strokeLinejoin="round"
        />
      </g>

      {/* Camera stage */}
      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        {/* Distant twilight city & hills silhouette */}
        <path
          d="M 0 1190 Q 190 1070 410 1135 Q 690 1040 1080 1145 L 1080 1320 L 0 1320 Z"
          fill="#2B2149"
        />
        {/* Cozy distant buildings */}
        <g fill="#23193C" opacity={0.9}>
          <rect x={60} y={1020} width={92} height={220} rx={8} />
          <rect x={170} y={1065} width={78} height={175} rx={8} />
          <rect x={810} y={1010} width={105} height={230} rx={8} />
          <rect x={935} y={1050} width={88} height={190} rx={8} />
        </g>
        {/* Tiny warm distant city windows */}
        <g fill="#FFD57E" opacity={0.62}>
          <rect x={82} y={1050} width={16} height={20} rx={3} />
          <rect x={114} y={1050} width={16} height={20} rx={3} />
          <rect x={82} y={1090} width={16} height={20} rx={3} />
          <rect x={838} y={1045} width={18} height={22} rx={3} />
          <rect x={872} y={1085} width={18} height={22} rx={3} />
          <rect x={958} y={1085} width={16} height={20} rx={3} />
        </g>

        {/* Wet twilight sidewalk / park ground */}
        <rect x={0} y={1255} width={1080} height={665} fill="#251C3D" />
        <line x1={0} y1={1255} x2={1080} y2={1255} stroke={PALETTE.outline} strokeWidth={7} />
        {/* Wet ground reflection puddles */}
        <ellipse cx={760} cy={1355} rx={210} ry={22} fill="#FFE29A" opacity={0.14} />
        <ellipse cx={390} cy={1380} rx={170} ry={18} fill="#76A8E6" opacity={0.14} />

        {/* Classic Park Streetlamp (Right side) */}
        <g transform="translate(835, 1265)">
          {/* Lamp light cone */}
          <polygon points="-24,-640 24,-640 215,30 -255,30" fill="url(#s1LampCone)" />
          {/* Post */}
          <rect
            x={-11}
            y={-655}
            width={22}
            height={655}
            rx={6}
            fill="#3B3154"
            stroke={PALETTE.outline}
            strokeWidth={6}
          />
          <rect x={-26} y={-24} width={52} height={26} rx={8} fill="#3B3154" stroke={PALETTE.outline} strokeWidth={6} />
          {/* Curved neck */}
          <path
            d="M 0 -650 Q -5 -725 -78 -718"
            fill="none"
            stroke={PALETTE.outline}
            strokeWidth={18}
            strokeLinecap="round"
          />
          <path
            d="M 0 -650 Q -5 -725 -78 -718"
            fill="none"
            stroke="#4A3F66"
            strokeWidth={8}
            strokeLinecap="round"
          />
          {/* Lantern head */}
          <circle cx={-82} cy={-685} r={140} fill="url(#s1LampGlow)" />
          <path
            d="M -110 -702 L -54 -702 L -64 -656 L -100 -656 Z"
            fill="#FFF2B8"
            stroke={PALETTE.outline}
            strokeWidth={5.5}
            strokeLinejoin="round"
          />
          <path
            d="M -118 -702 Q -82 -726 -46 -702 Z"
            fill="#3B3154"
            stroke={PALETTE.outline}
            strokeWidth={5.5}
            strokeLinejoin="round"
          />
        </g>

        {/* Wooden Park Bench (center-right) */}
        <g transform="translate(595, 1272)">
          {/* Backrest planks */}
          <rect x={-175} y={-155} width={350} height={32} rx={8} fill="#7B554E" stroke={PALETTE.outline} strokeWidth={6} />
          <rect x={-175} y={-112} width={350} height={32} rx={8} fill="#6C4944" stroke={PALETTE.outline} strokeWidth={6} />
          {/* Seat */}
          <rect x={-188} y={-68} width={376} height={26} rx={9} fill="#8D635B" stroke={PALETTE.outline} strokeWidth={6} />
          {/* Legs */}
          <rect x={-155} y={-44} width={20} height={54} rx={5} fill="#3A2F4F" stroke={PALETTE.outline} strokeWidth={5.5} />
          <rect x={135} y={-44} width={20} height={54} rx={5} fill="#3A2F4F" stroke={PALETTE.outline} strokeWidth={5.5} />

          {/* Ghostly dashed memory silhouette / fading heart on the empty right side of bench */}
          <g transform="translate(82, -130)" opacity={emptyHeartPulse}>
            <path
              d="M 0 -10 C -8 -28 -34 -26 -34 -5 C -34 14 -12 28 0 36 C 12 28 34 14 34 -5 C 34 -26 8 -28 0 -10 Z"
              fill="none"
              stroke="#FFD8A8"
              strokeWidth={4.5}
              strokeDasharray="9 8"
              strokeLinecap="round"
            />
          </g>
          {/* Single fallen wilted yellow petal/daisy left on the bench */}
          <g transform="translate(82, -74) rotate(-12)">
            <line x1={-16} y1={4} x2={18} y2={-3} stroke="#6E9968" strokeWidth={5} strokeLinecap="round" />
            <circle cx={20} cy={-4} r={9} fill={PALETTE.gold} stroke={PALETTE.outline} strokeWidth={3.5} />
            <circle cx={20} cy={-4} r={3.5} fill="#D67C2B" />
          </g>
        </g>

        {/* Floating Symbolic Serana Heart Spirit beside Raka */}
        <SeranaHeartSpirit
          x={rakaX - 130}
          y={945}
          scale={0.78}
          mode="blue"
          frame={frame}
          fps={fps}
        />

        {/* RAKA — Holding blue umbrella, stepping slowly aside ("menepi") */}
        <RakaCharacter
          x={rakaX}
          y={1315}
          scale={1.16}
          emotion={stepAside > 0.45 ? "crying" : "melancholy"}
          pose={isWalking ? "walk" : "umbrella"}
          facing="front"
          frame={frame}
          fps={fps}
          showTear
          gazeX={stepAside > 0.3 ? 10 : 4}
          headTiltDeg={-4}
        />

        {/* Moody twilight rain */}
        <RainLayer frame={frame} fps={fps} count={52} intensity={0.95} />
      </g>
    </svg>
  );
};

/**
 * SCENE 2 (7.3s – 14.6s): "Dan yakinkanku bahwa kau telah temukan yang kau cari"
 * Raka stands outside in cool misty blue rain, gazing through a warm amber glowing café window
 * where Sera sits laughing brightly (^ ^) bathed in golden fairy lights!
 */
export const Scene2CafeWindow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const panX = interpolate(frame, [0, 220], [-20, 16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });

  const steamY = (t * 28) % 36;

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s2Night" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1A1A3A" />
          <stop offset="55%" stopColor="#2F2C5C" />
          <stop offset="100%" stopColor="#1D1730" />
        </linearGradient>
        <linearGradient id="s2CafeWarm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7A423C" />
          <stop offset="45%" stopColor="#C97B4B" />
          <stop offset="100%" stopColor="#F5BE74" />
        </linearGradient>
        <radialGradient id="s2WindowSpill" cx="65%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#FFCA75" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#FFCA75" stopOpacity="0" />
        </radialGradient>
        <clipPath id="s2WindowClip">
          <rect x={445} y={485} width={530} height={640} rx={28} />
        </clipPath>
      </defs>

      <rect width={1080} height={1920} fill="url(#s2Night)" />
      <StarField frame={frame} fps={fps} count={30} maxY={620} seedOffset={2} />

      <g transform={`translate(${panX}, 0)`}>
        {/* Brick café exterior building facade (right two-thirds) */}
        <rect
          x={395}
          y={360}
          width={720}
          height={945}
          rx={18}
          fill="#3B2A48"
          stroke={PALETTE.outline}
          strokeWidth={7}
        />
        {/* Striped café awning */}
        <g transform="translate(415, 420)">
          <path
            d="M 0 0 L 590 0 L 620 74 L -24 74 Z"
            fill="#A64B5F"
            stroke={PALETTE.outline}
            strokeWidth={6.5}
            strokeLinejoin="round"
          />
          {[0, 1, 2, 3, 4].map((idx) => (
            <path
              key={idx}
              d={`M ${idx * 118 + 30} 0 L ${idx * 118 + 84} 0 L ${idx * 118 + 92} 74 L ${idx * 118 + 22} 74 Z`}
              fill="#F7E3C6"
              stroke={PALETTE.outline}
              strokeWidth={4.5}
            />
          ))}
        </g>

        {/* Warm glowing spill onto street */}
        <ellipse cx={680} cy={920} rx={480} ry={430} fill="url(#s2WindowSpill)" />

        {/* LARGE WARM CAFÉ WINDOW */}
        <g>
          {/* Interior clipped inside window */}
          <g clipPath="url(#s2WindowClip)">
            <rect x={445} y={485} width={530} height={640} fill="url(#s2CafeWarm)" />

            {/* Hanging warm pendant lamps + fairy lights */}
            <path d="M 445 545 Q 710 615 975 540" fill="none" stroke={PALETTE.outline} strokeWidth={4} />
            {[505, 580, 660, 745, 830, 910].map((bx, i) => {
              const by = 562 + Math.sin((i / 5) * Math.PI) * 38;
              const glow = 0.72 + 0.28 * Math.sin(t * 3 + i);
              return (
                <g key={i}>
                  <circle cx={bx} cy={by} r={22} fill="#FFE89E" opacity={0.34 * glow} />
                  <circle cx={bx} cy={by} r={8} fill="#FFF7D4" stroke={PALETTE.outline} strokeWidth={2.5} />
                </g>
              );
            })}

            {/* Potted green plant on café shelf */}
            <g transform="translate(885, 920)">
              <path d="M -22 0 L 22 0 L 16 42 L -16 42 Z" fill="#B86B52" stroke={PALETTE.outline} strokeWidth={5} />
              <ellipse cx={-12} cy={-18} rx={16} ry={26} fill="#6BA06F" stroke={PALETTE.outline} strokeWidth={5} transform="rotate(-22 -12 -18)" />
              <ellipse cx={14} cy={-22} rx={15} ry={28} fill="#7CB87E" stroke={PALETTE.outline} strokeWidth={5} transform="rotate(18 14 -22)" />
            </g>

            {/* SERA inside warm café laughing joyfully! */}
            <SeraCharacter
              x={685}
              y={1140}
              scale={1.08}
              emotion="radiant"
              facing="front"
              frame={frame}
              fps={fps}
            />

            {/* Wooden café counter base & tabletop in front of Sera */}
            <rect
              x={445}
              y={1064}
              width={530}
              height={72}
              fill="#684134"
              stroke={PALETTE.outline}
              strokeWidth={5}
            />
            <rect
              x={495}
              y={1040}
              width={395}
              height={28}
              rx={10}
              fill="#9C634A"
              stroke={PALETTE.outline}
              strokeWidth={6}
            />
            <g transform="translate(625, 1002)">
              <rect x={-18} y={0} width={36} height={38} rx={7} fill="#FFF7EB" stroke={PALETTE.outline} strokeWidth={5} />
              <path d="M 18 10 Q 32 10 32 20 Q 32 30 18 30" fill="none" stroke={PALETTE.outline} strokeWidth={5} />
              {/* Rising steam */}
              <path
                d={`M -6 ${-8 - steamY * 0.4} Q 4 ${-20 - steamY * 0.4} -4 ${-34 - steamY * 0.4}`}
                fill="none"
                stroke="#FFF7E2"
                strokeWidth={4}
                strokeLinecap="round"
                opacity={0.75 - (steamY / 36) * 0.65}
              />
              <path
                d={`M 8 ${-12 - ((steamY + 18) % 36) * 0.4} Q 18 ${-24 - ((steamY + 18) % 36) * 0.4} 8 ${-38 - ((steamY + 18) % 36) * 0.4}`}
                fill="none"
                stroke="#FFF7E2"
                strokeWidth={4}
                strokeLinecap="round"
                opacity={0.75 - (((steamY + 18) % 36) / 36) * 0.65}
              />
            </g>

            {/* Floating golden sparkles of happiness around Sera */}
            <FloatingHearts frame={frame} fps={fps} originX={710} originY={745} count={3} color="#FFD166" />

            {/* Subtle diagonal glass reflection streaks */}
            <polygon points="480,485 560,485 445,760 445,670" fill="#FFFFFF" opacity={0.14} />
            <polygon points="620,485 655,485 445,980 445,935" fill="#FFFFFF" opacity={0.1} />
          </g>

          {/* Window wooden frame border */}
          <rect
            x={445}
            y={485}
            width={530}
            height={640}
            rx={28}
            fill="none"
            stroke={PALETTE.outline}
            strokeWidth={11}
          />
          <rect
            x={435}
            y={1122}
            width={550}
            height={24}
            rx={10}
            fill="#5E425D"
            stroke={PALETTE.outline}
            strokeWidth={6}
          />
        </g>

        {/* Wet outdoor street */}
        <rect x={-40} y={1285} width={1160} height={640} fill="#211A36" />
        <line x1={-40} y1={1285} x2={1120} y2={1285} stroke={PALETTE.outline} strokeWidth={7} />
        <ellipse cx={690} cy={1355} rx={270} ry={24} fill="#FFCC73" opacity={0.18} />

        {/* RAKA standing outside in cool rain watching Sera with bittersweet love */}
        <RakaCharacter
          x={235}
          y={1320}
          scale={1.2}
          emotion="bittersweet"
          pose="umbrella"
          facing="front"
          frame={frame}
          fps={fps}
          showTear
          gazeX={14}
          gazeY={-4}
        />

        {/* Soft glowing blue heart spirit hovering quietly behind Raka */}
        <SeranaHeartSpirit x={125} y={910} scale={0.68} mode="blue" frame={frame} fps={fps} />

        {/* Gentle twilight rain outside */}
        <RainLayer frame={frame} fps={fps} count={42} intensity={0.75} />
      </g>
    </svg>
  );
};

/**
 * SCENE 3 (14.6s – 21.9s): "Izinkan ku membenci pada sang pengganti"
 * THE PLOT TWIST! Sang Pengganti hands Sera a warm bouquet with pink hearts floating around them.
 * Foreground Raka widens his eyes -> brows furrow hurt, and SeranaHeartSpirit CRACKS DOWN THE MIDDLE!
 */
export const Scene3SangPengganti: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Sang Pengganti slides smoothly into view beside Sera
  const enterGuy = prog(frame, 0, 1.8 * fps, EASE.decelerate);
  const guyX = interpolate(enterGuy, [0, 1], [1030, 825], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Dramatic heart-crack beat right around "membenci" (t = 2.0s into scene)
  const crackProg = prog(frame, 1.8 * fps, 3.1 * fps, EASE.standard);
  const flashAlpha =
    frame >= 1.8 * fps && frame <= 2.35 * fps
      ? interpolate(frame, [1.8 * fps, 1.95 * fps, 2.35 * fps], [0, 0.42, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const isHurtYet = frame > 2.0 * fps;
  const moodPulse = 0.25 + 0.12 * Math.sin((frame / fps) * 4.5);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s3Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B1232" />
          <stop offset="48%" stopColor="#3D214D" />
          <stop offset="82%" stopColor="#612B54" />
          <stop offset="100%" stopColor="#231430" />
        </linearGradient>
        <radialGradient id="s3CoupleGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFD28A" stopOpacity="0.45" />
          <stop offset="70%" stopColor="#FF96A8" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#FF96A8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="s3StormAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D6487E" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#1B1232" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#s3Sky)" />
      <StarField frame={frame} fps={fps} count={28} maxY={780} seedOffset={3} />

      {/* Warm romantic streetlamp spotlight around Sera + Sang Pengganti (Right-Midground) */}
      <circle cx={725} cy={920} r={340} fill="url(#s3CoupleGlow)" />

      {/* Ground */}
      <rect x={0} y={1255} width={1080} height={665} fill="#231533" />
      <line x1={0} y1={1255} x2={1080} y2={1255} stroke={PALETTE.outline} strokeWidth={7} />

      {/* COUPLE (Sera + Sang Pengganti smiling warmly together on right!) */}
      <g>
        <SeraCharacter
          x={620}
          y={1275}
          scale={0.98}
          emotion="radiant"
          facing="front"
          frame={frame}
          fps={fps}
        />
        <PenggantiCharacter
          x={guyX}
          y={1280}
          scale={1.02}
          facing="left"
          withBouquet
          frame={frame}
          fps={fps}
        />
        <FloatingHearts frame={frame} fps={fps} originX={715} originY={865} count={4} color="#FF8FA3" />
      </g>

      {/* Dark emotional shadow aura behind Raka (Left Foreground) */}
      <circle cx={260} cy={1040} r={320} fill="url(#s3StormAura)" opacity={0.65 + moodPulse} />

      {/* RAKA — Foreground Left, shocked -> deeply hurt & jealous */}
      <RakaCharacter
        x={255}
        y={1335}
        scale={1.25}
        emotion={isHurtYet ? "hurt" : "shocked"}
        pose="stand"
        facing="front"
        frame={frame}
        fps={fps}
        showTear={isHurtYet}
        gazeX={14}
        headTiltDeg={isHurtYet ? 4 : -2}
      />

      {/* SYMBOLIC CRACKING HEART CENTER-TOP (Focal visual punch!) */}
      <SeranaHeartSpirit
        x={445}
        y={655}
        scale={1.32}
        mode={crackProg > 0.05 ? "cracking" : "blue"}
        crackProgress={crackProg}
        frame={frame}
        fps={fps}
      />

      {/* Lightning crack lines radiating on crack beat */}
      {crackProg > 0.15 && crackProg < 0.85 && (
        <g stroke="#FFD166" strokeWidth={5} strokeLinecap="round" opacity={1 - crackProg}>
          <line x1={445} y1={540} x2={445} y2={500} />
          <line x1={355} y1={600} x2={318} y2={576} />
          <line x1={535} y1={600} x2={572} y2={576} />
          <line x1={360} y1={715} x2={326} y2={742} />
          <line x1={530} y1={715} x2={564} y2={742} />
        </g>
      )}

      {/* Heavier rain during emotional pain */}
      <RainLayer frame={frame} fps={fps} count={62} intensity={1.15} color="#A6D4FA" />

      {/* Subtle crimson-white impact flash on crack moment */}
      {flashAlpha > 0 && <rect width={1080} height={1920} fill="#FFE6EE" opacity={flashAlpha} />}
    </svg>
  );
};

/**
 * SCENE 4 (21.9s – 29.35s): "Dan yakinkanku bahwa kau telah temukan yang kau cari"
 * Rain slows into luminous motes. Sera & Sang Pengganti walk happily away in warm distance bokeh.
 * Foreground Raka softens from hurt into tender tears, holding a folded glowing white origami paper boat
 * as a radiant white-gold musical crescendo builds toward the CHORUS DROP!
 */
export const Scene4YakinkankuSurrender: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Couple walks calmly away into the right horizon
  const walkAway = prog(frame, 0, 6.2 * fps, EASE.standard);
  const coupleX = interpolate(walkAway, [0, 1], [670, 880], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const coupleOpacity = interpolate(walkAway, [0.55, 1], [0.92, 0.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Raka gently lifts paper boat as crescendo swells in last 1.8s
  const liftBoat = prog(frame, 3.8 * fps, 7.0 * fps, EASE.dreamy);
  const boatY = interpolate(liftBoat, [0, 1], [1160, 1085], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const crescendoGlow = prog(frame, 5.4 * fps, 7.45 * fps, EASE.accelerate);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="s4Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B193D" />
          <stop offset="52%" stopColor="#3B3166" />
          <stop offset="82%" stopColor="#6D4B7A" />
          <stop offset="100%" stopColor="#261B3B" />
        </linearGradient>
        <radialGradient id="s4DistantWarmth" cx="78%" cy="62%" r="48%">
          <stop offset="0%" stopColor="#FFD28E" stopOpacity="0.48" />
          <stop offset="65%" stopColor="#E68AA5" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#E68AA5" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="s4BoatAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF0B8" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FFD166" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#s4Sky)" />
      <StarField frame={frame} fps={fps} count={48} maxY={960} seedOffset={4} />
      <SoftClouds frame={frame} fps={fps} color="#53417B" opacity={0.35} yOffset={80} />

      {/* Warm horizon bokeh glow where couple walks away */}
      <rect width={1080} height={1920} fill="url(#s4DistantWarmth)" />

      {/* Twilight hill & walking path */}
      <path
        d="M 0 1200 Q 320 1130 680 1165 Q 920 1185 1080 1150 L 1080 1320 L 0 1320 Z"
        fill="#2C214A"
      />
      <rect x={0} y={1270} width={1080} height={650} fill="#23193C" />
      <line x1={0} y1={1270} x2={1080} y2={1270} stroke={PALETTE.outline} strokeWidth={7} />

      {/* Distant Couple walking happily away together */}
      <g opacity={coupleOpacity}>
        <SeraCharacter
          x={coupleX}
          y={1215}
          scale={0.58}
          emotion="radiant"
          facing="right"
          walking
          frame={frame}
          fps={fps}
        />
        <PenggantiCharacter
          x={coupleX + 78}
          y={1218}
          scale={0.61}
          facing="right"
          withBouquet={false}
          walking
          frame={frame}
          fps={fps}
        />
        <FloatingHearts frame={frame} fps={fps} originX={coupleX + 38} originY={990} count={2} color="#FF9EB1" />
      </g>

      {/* Softening rain -> transitioning into glowing floating motes */}
      <RainLayer frame={frame} fps={fps} count={24} intensity={0.45} />
      <StardustPetals frame={frame} fps={fps} count={26} colorA="#FFE08C" colorB="#9ED8FF" direction="up" />

      {/* Cracked heart hovering gently above Raka */}
      <SeranaHeartSpirit
        x={445}
        y={745}
        scale={0.9}
        mode="cracked"
        crackProgress={0.85}
        frame={frame}
        fps={fps}
      />

      {/* RAKA — Center-left, soft tender sadness holding glowing white Paper Boat */}
      <RakaCharacter
        x={395}
        y={1325}
        scale={1.24}
        emotion="crying"
        pose="holdBoat"
        facing="front"
        frame={frame}
        fps={fps}
        showTear
        gazeX={6}
        headTiltDeg={-3}
      />

      {/* Glowing Origami Paper Boat cradled in Raka's hands */}
      <g>
        <circle cx={395} cy={boatY} r={110 + crescendoGlow * 120} fill="url(#s4BoatAura)" opacity={0.45 + crescendoGlow * 0.45} />
        <PaperBoat x={395} y={boatY} scale={0.78} rotation={Math.sin((frame / fps) * 2.2) * 3} withHeart />
      </g>

      {/* Rising golden-white swell into Chorus Drop */}
      {crescendoGlow > 0 && (
        <rect width={1080} height={1920} fill="#FFF2D6" opacity={crescendoGlow * 0.52} />
      )}
    </svg>
  );
};
