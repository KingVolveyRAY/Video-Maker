import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatWave, EASE, prog, WINTER } from "../utils/motion";
import { GoldenBoyCharacter, NoelCharacter } from "./WinterCharacters";
import { ChristmasTree, SnowfallLayer, WinterStars } from "./WinterScenery";

/**
 * SCENE 5 (18.3s – 26.8s): "And the toughest part is that we both know / What happened to you, why you're out on your own"
 * Snowy night street under a FLICKERING STREETLIGHT!
 * Right: Golden Boy stands completely alone in the snow next to stacked vintage suitcases ("holding all your baggage"),
 * halo dimmed coldly, head bowed. Left foreground: Noel watches calmly from behind a frosty window edge before turning away.
 */
export const Scene5GoldenBoyAlone: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Classic "flicker of a streetlight" subtle realistic bulb flicker
  const flickerVal =
    Math.sin(t * 17) > 0.78 && Math.sin(t * 4.3) > 0.35
      ? 0.32
      : 0.92 + 0.08 * Math.sin(t * 6);

  const camPan = interpolate(frame, [0, 255], [-18, 18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });

  // Noel looks briefly, then turns calmly away in the final 2 seconds
  const turnAway = prog(frame, 6.2 * fps, 8.3 * fps, EASE.smooth);
  const noelX = interpolate(turnAway, [0, 1], [215, 165], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="mc5Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0E1529" />
          <stop offset="55%" stopColor="#1F2B4D" />
          <stop offset="100%" stopColor="#161A30" />
        </linearGradient>
        <linearGradient id="mc5Cone" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#FFE09C" stopOpacity="0.44" />
          <stop offset="100%" stopColor="#FFE09C" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#mc5Sky)" />
      <WinterStars frame={frame} fps={fps} count={44} maxY={920} seedOffset={5} />

      <g transform={`translate(${camPan}, 0)`}>
        {/* Distant snowy suburban silhouettes */}
        <path
          d="M -60 1200 L 180 1120 L 360 1185 L 590 1105 L 820 1180 L 1140 1125 L 1140 1310 L -60 1310 Z"
          fill="#1B2340"
        />

        {/* Snowy street */}
        <rect x={-60} y={1265} width={1200} height={660} fill="#1A2038" />
        <path
          d="M -60 1270 Q 320 1245 640 1268 Q 920 1248 1140 1272 L 1140 1335 L -60 1335 Z"
          fill="#D9E8F6"
          stroke={WINTER.outline}
          strokeWidth={6.5}
        />

        {/* FLICKERING WINTER STREETLIGHT (Right-Center) */}
        <g transform="translate(865, 1280)">
          <polygon
            points="-135,-650 -75,-650 115,28 -365,28"
            fill="url(#mc5Cone)"
            opacity={flickerVal}
          />
          <rect x={-11} y={-685} width={22} height={685} rx={6} fill="#363B54" stroke={WINTER.outline} strokeWidth={6} />
          <path d="M 0 -675 Q 0 -745 -102 -735" fill="none" stroke={WINTER.outline} strokeWidth={18} strokeLinecap="round" />
          <path d="M 0 -675 Q 0 -745 -102 -735" fill="none" stroke="#4D5475" strokeWidth={8} strokeLinecap="round" />
          <circle cx={-105} cy={-695} r={115} fill="#FFE29E" opacity={0.34 * flickerVal} />
          <path
            d="M -132 -714 L -78 -714 L -88 -668 L -122 -668 Z"
            fill="#FFF2B8"
            opacity={flickerVal}
            stroke={WINTER.outline}
            strokeWidth={5.5}
          />
          <path d="M -140 -714 Q -105 -738 -70 -714 Z" fill="#363B54" stroke={WINTER.outline} strokeWidth={5.5} />
        </g>

        {/* STACKED VINTAGE BAGGAGE / SUITCASES beside Golden Boy */}
        <g transform="translate(835, 1292)">
          <rect x={-62} y={-72} width={124} height={72} rx={12} fill="#7B4C3E" stroke={WINTER.outline} strokeWidth={6} />
          <line x1={-32} y1={-72} x2={-32} y2={0} stroke="#D9A85B" strokeWidth={7} />
          <line x1={32} y1={-72} x2={32} y2={0} stroke="#D9A85B" strokeWidth={7} />
          <rect x={-46} y={-124} width={96} height={54} rx={10} fill="#5C6C7D" stroke={WINTER.outline} strokeWidth={6} />
          <path d="M -16 -124 Q 0 -142 16 -124" fill="none" stroke={WINTER.outline} strokeWidth={5.5} />
        </g>

        {/* GOLDEN BOY standing completely alone in the snow, dimmed halo, head bowed */}
        <GoldenBoyCharacter
          x={675}
          y={1315}
          scale={1.1}
          emotion="lonely"
          frame={frame}
          fps={fps}
          haloStrength={0.32 * flickerVal}
        />

        {/* Full-height cinematic window-frame divider separating Noel from the snowy street */}
        <rect x={-80} y={-40} width={475} height={2000} fill="#14182D" opacity={0.42} />
        <line x1={395} y1={-40} x2={395} y2={1960} stroke={WINTER.outline} strokeWidth={16} />
        <line x1={388} y1={-40} x2={388} y2={1960} stroke="#634848" strokeWidth={6} />

        {/* NOEL on left looking out calmly with sad understanding */}
        <NoelCharacter
          x={noelX}
          y={1325}
          scale={1.22}
          emotion="melancholy"
          pose="stand"
          facing={turnAway > 0.65 ? "left" : "front"}
          frame={frame}
          fps={fps}
          showTear
          gazeX={turnAway > 0.65 ? -8 : 14}
        />

        <SnowfallLayer frame={frame} fps={fps} count={58} speedMult={1.0} />
      </g>
    </svg>
  );
};

/**
 * SCENE 6 (26.8s – 31.45s): "Merry Christmas, please don't call"
 * ICONIC RINGING SMARTPHONE SCENE UNDER THE CHRISTMAS TREE!
 * Cozy emerald-dark room with twinkling Christmas tree. Center hero: large illustrated vibrating
 * smartphone displaying "Incoming Call — Golden Boy" -> Noel taps RED DECLINE!
 */
export const Scene6PhoneDecline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Tap Decline moment right on "please don't call" (~2.2s into scene!)
  const declined = frame >= 2.2 * fps;
  const ringShake = declined ? 0 : Math.sin(t * 48) * 7;
  const ringRipple = declined ? 0 : (t * 2.2) % 1;

  // Mittened hand reaches smoothly to tap dead-center on red Decline button (x=456, y=1065)
  const handReach = prog(frame, 1.2 * fps, 2.25 * fps, EASE.decelerate);
  const handRetract = prog(frame, 2.55 * fps, 3.6 * fps, EASE.smooth);
  const handX = interpolate(handReach, [0, 1], [890, 458], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }) + interpolate(handRetract, [0, 1], [0, 350], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const handY = interpolate(handReach, [0, 1], [1310, 1082], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }) + interpolate(handRetract, [0, 1], [0, 195], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const declineFlash =
    frame >= 2.18 * fps && frame <= 2.6 * fps
      ? interpolate(frame, [2.18 * fps, 2.26 * fps, 2.6 * fps], [0, 0.75, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="mc6Room" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#13232C" />
          <stop offset="55%" stopColor="#1D383D" />
          <stop offset="100%" stopColor="#121C24" />
        </linearGradient>
        <radialGradient id="mc6PhoneGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={declined ? "#6FE3A8" : "#FF6B85"} stopOpacity="0.45" />
          <stop offset="100%" stopColor="#13232C" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#mc6Room)" />

      {/* Frosted snowy window in background left */}
      <g transform="translate(195, 650)">
        <rect x={-130} y={-210} width={260} height={380} rx={18} fill="#182A48" stroke={WINTER.outline} strokeWidth={8} />
        <line x1={0} y1={-210} x2={0} y2={170} stroke={WINTER.outline} strokeWidth={7} />
        <line x1={-130} y1={-20} x2={130} y2={-20} stroke={WINTER.outline} strokeWidth={7} />
        <circle cx={-55} cy={-125} r={24} fill="#FFF5C8" opacity={0.85} />
      </g>

      {/* Cozy twinkling Christmas Tree in background right */}
      <ChristmasTree x={875} y={1255} scale={1.12} frame={frame} fps={fps} lit />

      {/* Warm wooden table foreground surface */}
      <rect x={0} y={1245} width={1080} height={675} fill="#2A1F2E" />
      <line x1={0} y1={1245} x2={1080} y2={1245} stroke={WINTER.outline} strokeWidth={8} />

      {/* Pulsing notification rings behind smartphone */}
      <circle cx={540} cy={870} r={340} fill="url(#mc6PhoneGlow)" />
      {!declined && (
        <g>
          <circle
            cx={540}
            cy={870}
            r={235 + ringRipple * 145}
            fill="none"
            stroke="#FF7597"
            strokeWidth={6}
            opacity={(1 - ringRipple) * 0.65}
          />
          <circle
            cx={540}
            cy={870}
            r={200 + ((ringRipple + 0.5) % 1) * 145}
            fill="none"
            stroke="#FFD166"
            strokeWidth={5}
            opacity={(1 - ((ringRipple + 0.5) % 1)) * 0.5}
          />
        </g>
      )}

      {/* HERO ILLUSTRATED SMARTPHONE */}
      <g transform={`translate(${540 + ringShake}, 870) rotate(${ringShake * 0.35})`}>
        {/* Phone outer shell */}
        <rect x={-198} y={-340} width={396} height={680} rx={48} fill="#2A273D" stroke={WINTER.outline} strokeWidth={9} />
        {/* Screen */}
        <rect
          x={-176}
          y={-312}
          width={352}
          height={624}
          rx={34}
          fill={declined ? "#15192B" : "#1F2647"}
          stroke={WINTER.outline}
          strokeWidth={5}
        />
        {/* Top speaker notch */}
        <rect x={-48} y={-292} width={96} height={14} rx={7} fill="#0F111F" />

        {declined ? (
          /* CALL DECLINED / PEACEFUL SCREEN */
          <g>
            <circle cx={0} cy={-30} r={62} fill="#32594A" stroke={WINTER.outline} strokeWidth={5.5} />
            <path d="M -24 -30 L -6 -12 L 28 -48" fill="none" stroke="#8CFFC7" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
            <text x={0} y={76} textAnchor="middle" fill="#D5F5E3" fontSize={32} fontWeight={700} fontFamily="Fredoka, sans-serif">
              Call Declined
            </text>
            <text x={0} y={118} textAnchor="middle" fill="#9BB3C9" fontSize={23} fontWeight={700} fontFamily="Nunito, sans-serif">
              Merry Christmas ❄
            </text>
          </g>
        ) : (
          /* INCOMING CALL FROM GOLDEN BOY */
          <g>
            <text x={0} y={-232} textAnchor="middle" fill="#B5C8E6" fontSize={22} fontWeight={700} fontFamily="Nunito, sans-serif" letterSpacing={2}>
              INCOMING CALL...
            </text>

            {/* Golden Boy Contact Avatar */}
            <circle cx={0} cy={-110} r={76} fill="#363B63" stroke={WINTER.gold} strokeWidth={6} />
            <circle cx={0} cy={-105} r={44} fill={WINTER.skin} stroke={WINTER.outline} strokeWidth={4.5} />
            <path d="M -45 -112 C -46 -148 -18 -162 4 -160 C 32 -158 48 -140 45 -112 C 32 -128 14 -134 -8 -126 C -26 -130 -36 -122 -45 -112 Z" fill={WINTER.goldenHair} stroke={WINTER.outline} strokeWidth={4} />
            <circle cx={-15} cy={-105} r={4.5} fill={WINTER.outline} />
            <circle cx={15} cy={-105} r={4.5} fill={WINTER.outline} />
            <path d="M -9 -86 Q 0 -92 9 -86" fill="none" stroke={WINTER.outline} strokeWidth={3.8} strokeLinecap="round" />

            <text x={0} y={14} textAnchor="middle" fill="#FFFFFF" fontSize={38} fontWeight={700} fontFamily="Fredoka, sans-serif">
              Golden Boy
            </text>
            <text x={0} y={54} textAnchor="middle" fill={WINTER.gold} fontSize={22} fontWeight={700} fontFamily="Nunito, sans-serif">
              Dec 25 • 11:58 PM
            </text>

            {/* Red DECLINE (left) & Green ACCEPT (right) buttons */}
            <g transform="translate(-84, 195)">
              <circle cx={0} cy={0} r={54} fill="#E64964" stroke={WINTER.outline} strokeWidth={5.5} />
              {/* Phone hang-up icon */}
              <path d="M -24 6 Q 0 -14 24 6" fill="none" stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" />
              <text x={0} y={82} textAnchor="middle" fill="#FFB5C2" fontSize={20} fontWeight={800} fontFamily="Nunito, sans-serif">
                DECLINE
              </text>
            </g>
            <g transform="translate(84, 195)" opacity={0.45}>
              <circle cx={0} cy={0} r={54} fill="#3FA674" stroke={WINTER.outline} strokeWidth={5.5} />
              <path d="M -18 -8 Q 0 14 18 -8" fill="none" stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" />
              <text x={0} y={82} textAnchor="middle" fill="#B5EBD0" fontSize={20} fontWeight={800} fontFamily="Nunito, sans-serif">
                ACCEPT
              </text>
            </g>
          </g>
        )}

        {/* Tap sparkle burst on Decline */}
        {declineFlash > 0 && (
          <circle cx={-84} cy={195} r={88} fill="#FF92A8" opacity={declineFlash} />
        )}
      </g>

      {/* NOEL'S COZY MITTENED HAND reaching in to tap DECLINE */}
      <g transform={`translate(${handX}, ${handY}) rotate(-26)`}>
        <rect x={-26} y={30} width={64} height={240} rx={24} fill={WINTER.crimson} stroke={WINTER.outline} strokeWidth={7} />
        <rect x={-32} y={14} width={76} height={34} rx={14} fill={WINTER.cream} stroke={WINTER.outline} strokeWidth={6} />
        {/* Cute winter mitten with thumb */}
        <ellipse cx={6} cy={-26} rx={40} ry={46} fill={WINTER.cream} stroke={WINTER.outline} strokeWidth={7} />
        <ellipse cx={-34} cy={-16} rx={18} ry={24} fill={WINTER.cream} stroke={WINTER.outline} strokeWidth={6.5} transform="rotate(-35 -34 -16)" />
      </g>
    </svg>
  );
};

/**
 * SCENE 7 (31.45s – 40.3s): "Merry Christmas, I'm not yours at all / Merry Christmas, please don't call me"
 * STEPPING OUT INTO FREEDOM!
 * Left: The dark shadowed haunted house behind a closed door.
 * Right: Bright snowy path lit by warm golden Christmas streetlamps! Noel strides forward resolutely,
 * cutting/releasing a glowing red-gold tether ribbon into the night breeze!
 */
export const Scene7FreedomWalk: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const walk = prog(frame, 0, 8.6 * fps, EASE.standard);
  const noelX = interpolate(walk, [0, 1], [360, 685], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ribbonDrift = prog(frame, 1.5 * fps, 7.5 * fps, EASE.dreamy);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="mc7Sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#141830" />
          <stop offset="50%" stopColor="#25365E" />
          <stop offset="100%" stopColor="#2E5468" />
        </linearGradient>
        <radialGradient id="mc7PathWarm" cx="76%" cy="62%" r="52%">
          <stop offset="0%" stopColor="#FFE196" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#FFE196" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#mc7Sky)" />
      <rect width={1080} height={1920} fill="url(#mc7PathWarm)" />
      <WinterStars frame={frame} fps={fps} count={50} maxY={950} seedOffset={7} />

      {/* Dark Haunted House left behind on far left */}
      <g transform="translate(80, 1265)">
        <rect x={-140} y={-540} width={330} height={540} fill="#211933" stroke={WINTER.outline} strokeWidth={7} />
        <path d="M -165 -540 L 25 -680 L 215 -540 Z" fill="#322142" stroke={WINTER.outline} strokeWidth={7} strokeLinejoin="round" />
        {/* Closed dark front door */}
        <rect x={25} y={-230} width={102} height={230} rx={8} fill="#4A2B36" stroke={WINTER.outline} strokeWidth={6} />
        <circle cx={108} cy={-110} r={7} fill={WINTER.gold} />
        {/* Dim crooked upstairs window */}
        <rect x={-35} y={-445} width={96} height={115} rx={8} fill="#141124" stroke={WINTER.outline} strokeWidth={5.5} />
      </g>

      {/* Warm lit Christmas trees welcoming Noel on right */}
      <ChristmasTree x={910} y={1270} scale={0.96} frame={frame} fps={fps} lit />
      <ChristmasTree x={715} y={1250} scale={0.62} frame={frame} fps={fps} lit />

      {/* Snowy ground path */}
      <rect x={0} y={1265} width={1080} height={655} fill="#1D2A42" />
      <path
        d="M -20 1270 Q 320 1245 640 1265 Q 880 1245 1100 1270 L 1100 1340 L -20 1340 Z"
        fill="#EBF5FF"
        stroke={WINTER.outline}
        strokeWidth={6.5}
      />

      {/* Released tangled red-gold ribbon floating away into the winter sky! */}
      <path
        d={`M ${215 + ribbonDrift * 210} ${1010 - ribbonDrift * 320} Q ${315 + ribbonDrift * 250} ${940 - ribbonDrift * 340 + Math.sin(t * 5) * 28} ${425 + ribbonDrift * 280} ${990 - ribbonDrift * 390} T ${565 + ribbonDrift * 300} ${910 - ribbonDrift * 420}`}
        fill="none"
        stroke="#FF6B85"
        strokeWidth={8}
        strokeLinecap="round"
        opacity={1 - ribbonDrift * 0.85}
      />

      {/* NOEL striding forward confidently into the warm snowy Christmas night! */}
      <NoelCharacter
        x={noelX}
        y={1322}
        scale={1.22}
        emotion={walk > 0.45 ? "peaceful" : "determined"}
        pose="walk"
        facing="right"
        frame={frame}
        fps={fps}
        showTear={false}
        gazeX={12}
      />

      <SnowfallLayer frame={frame} fps={fps} count={56} speedMult={0.9} goldHint />
    </svg>
  );
};

/**
 * SCENE 8 (40.3s – 59.5s): "Please don't call me" (x2) -> 51.35s MAGICAL CHRISTMAS PIANO CHIMES FINALE!
 * Scene local frame: 0 = 40.3s, 332 = 51.35s (THE EXACT SUDDEN PIANO CHIME DROP!!), 576 = 59.5s!
 * Northern Lights Aurora + Giant Warm Christmas Tree Plaza -> at 51.35s a warm golden snow-globe
 * chime flash blooms, Noel smiles radiantly (^ ^) and waves goodbye -> frames into glowing Snow-Globe Outro!
 */
export const Scene8AuroraSnowGlobe: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const chimeSec = 51.35 - 40.3; // 11.05s local time!
  const chimeFrame = Math.round(chimeSec * fps); // frame 332
  const isChimePhase = frame >= chimeFrame;

  const beat = isChimePhase ? 0 : beatWave(frame, fps);

  // Sudden warm golden bloom right on the 51.35s piano chime drop!
  const chimeFlash =
    frame >= chimeFrame - 4 && frame <= chimeFrame + 28
      ? interpolate(frame, [chimeFrame - 4, chimeFrame + 2, chimeFrame + 28], [0, 0.78, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // Noel walks gently to center before chime drop, then stands peacefully waving during chimes!
  const walkToCenter = prog(frame, 0, chimeFrame - 18, EASE.smooth);
  const noelX = interpolate(walkToCenter, [0, 1], [350, 540], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Gentle golden snow-globe outro overlay in final 3.2 seconds (local 16.0s – 19.2s)
  const outroFade = prog(frame, 15.6 * fps, 18.6 * fps, EASE.smooth);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="mc8Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0D1730" />
          <stop offset="38%" stopColor="#1B3654" />
          <stop offset="72%" stopColor="#2A5464" />
          <stop offset="100%" stopColor="#1A263D" />
        </linearGradient>
        <linearGradient id="mc8Aurora" x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0%" stopColor="#5CF0C8" stopOpacity="0" />
          <stop offset="30%" stopColor="#63E8C6" stopOpacity="0.44" />
          <stop offset="65%" stopColor="#FFE08A" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FF96B8" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="mc8TreeHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF0B0" stopOpacity="0.58" />
          <stop offset="55%" stopColor="#FFBF69" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FFBF69" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#mc8Sky)" />
      <WinterStars frame={frame} fps={fps} count={64} maxY={1020} seedOffset={8} />

      {/* Gently rippling Christmas Northern Lights Aurora! */}
      <path
        d={`M -60 460 Q 260 ${355 + Math.sin(t * 1.1) * 34} 540 ${455 + Math.cos(t * 0.9) * 28} Q 820 ${545 + Math.sin(t * 1.3) * 30} 1140 410 L 1140 690 Q 820 790 540 700 Q 260 610 -60 720 Z`}
        fill="url(#mc8Aurora)"
        opacity={0.75 + beat * 0.2}
      />

      {/* Glowing Winter Full Moon */}
      <g transform="translate(210, 465)">
        <circle cx={0} cy={0} r={96} fill="#FFF5C8" opacity={0.18} />
        <circle cx={0} cy={0} r={52} fill="#FFF7D6" stroke={WINTER.outline} strokeWidth={5.5} />
      </g>

      {/* Distant snowy pine hill silhouette */}
      <path
        d="M -20 1215 Q 240 1125 540 1165 Q 840 1120 1100 1205 L 1100 1320 L -20 1320 Z"
        fill="#1E3548"
      />

      {/* Warm radiant halo behind the giant centerpiece Christmas Tree */}
      <circle cx={540} cy={920} r={390} fill="url(#mc8TreeHalo)" opacity={isChimePhase ? 1 : 0.72 + beat * 0.2} />

      {/* GIANT GLOWING CHRISTMAS TREE CENTERPIECE */}
      <ChristmasTree x={540} y={1280} scale={1.45} frame={frame} fps={fps} lit />

      {/* Cozy warm gift boxes tucked beneath the tree */}
      <g transform="translate(360, 1278)">
        <rect x={-34} y={-52} width={68} height={52} rx={8} fill={WINTER.crimson} stroke={WINTER.outline} strokeWidth={5.5} />
        <line x1={0} y1={-52} x2={0} y2={0} stroke={WINTER.gold} strokeWidth={9} />
        <line x1={-34} y1={-26} x2={34} y2={-26} stroke={WINTER.gold} strokeWidth={9} />
      </g>
      <g transform="translate(725, 1278)">
        <rect x={-30} y={-46} width={60} height={46} rx={8} fill="#4B88B8" stroke={WINTER.outline} strokeWidth={5.5} />
        <line x1={0} y1={-46} x2={0} y2={0} stroke={WINTER.cream} strokeWidth={8} />
      </g>

      {/* Snowy Christmas plaza foreground */}
      <rect x={0} y={1272} width={1080} height={648} fill="#1E2D45" />
      <path
        d="M -20 1278 Q 270 1245 540 1268 Q 810 1245 1100 1278 L 1100 1350 L -20 1350 Z"
        fill="#EEF7FF"
        stroke={WINTER.outline}
        strokeWidth={6.5}
      />

      {/* NOEL — Peaceful walking -> at 51.35s chime drop stops, smiles radiantly (^ ^) & waves! */}
      <NoelCharacter
        x={noelX}
        y={1326}
        scale={1.25}
        emotion={isChimePhase ? "radiant" : "peaceful"}
        pose={isChimePhase ? "wave" : walkToCenter < 0.96 ? "walk" : "stand"}
        facing="front"
        frame={frame}
        fps={fps}
        showTear={false}
      />

      {/* Soft slow golden-kissed Christmas snowfall during magical chime finale! */}
      <SnowfallLayer
        frame={frame}
        fps={fps}
        count={66}
        speedMult={isChimePhase ? 0.45 : 0.95}
        goldHint
      />

      {/* Warm golden sparkle chime flash at exact 51.35s piano drop */}
      {chimeFlash > 0 && <rect width={1080} height={1920} fill="#FFF5D6" opacity={chimeFlash} />}

      {/* Magical Christmas Snow-Globe Outro Card */}
      {outroFade > 0 && (
        <g opacity={outroFade}>
          <rect width={1080} height={1920} fill="#10182B" opacity={Math.min(0.97, outroFade * 1.03)} />
          <g transform="translate(540, 885)">
            {/* Glowing mini snow-globe icon */}
            <circle cx={0} cy={-10} r={84} fill="#FFD166" opacity={0.14} />
            <circle cx={0} cy={-10} r={54} fill="#1D3652" stroke={WINTER.gold} strokeWidth={5.5} />
            {/* Tiny pine tree inside snow globe */}
            <path d="M 0 -42 L 22 -4 L -22 -4 Z" fill={WINTER.pineBright} stroke={WINTER.outline} strokeWidth={3.5} strokeLinejoin="round" />
            <path d="M 0 -24 L 26 14 L -26 14 Z" fill={WINTER.pine} stroke={WINTER.outline} strokeWidth={3.5} strokeLinejoin="round" />
            <circle cx={0} cy={-44} r={6} fill={WINTER.gold} />
            <circle cx={-20} cy={-24} r={3.5} fill="#FFFFFF" />
            <circle cx={24} cy={-16} r={3} fill="#FFFFFF" />
            {/* Wooden globe base */}
            <path d="M -38 36 L 38 36 L 46 56 L -46 56 Z" fill="#8C4842" stroke={WINTER.outline} strokeWidth={5} strokeLinejoin="round" />
          </g>
          <text
            x={540}
            y={996}
            textAnchor="middle"
            fill="#FFF7EB"
            fontSize={38}
            fontWeight={700}
            fontFamily="Fredoka, sans-serif"
          >
            Merry Christmas, Please Don&apos;t Call
          </text>
          <text
            x={540}
            y={1044}
            textAnchor="middle"
            fill="#C7DCF0"
            fontSize={25}
            fontWeight={700}
            fontFamily="Nunito, sans-serif"
          >
            Bleachers
          </text>
          <text
            x={540}
            y={1094}
            textAnchor="middle"
            fill={WINTER.gold}
            fontSize={23}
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
