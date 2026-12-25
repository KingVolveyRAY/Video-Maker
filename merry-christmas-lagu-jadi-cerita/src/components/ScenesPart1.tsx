import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatWave, EASE, prog, WINTER } from "../utils/motion";
import { GoldenBoyCharacter, NoelCharacter } from "./WinterCharacters";
import {
  ChristmasTree,
  FairyLightsGarland,
  GoldenTicketProp,
  SnowfallLayer,
  WinterStars,
} from "./WinterScenery";

/**
 * SCENE 1 (0.0s – 4.55s): "I want one ticket out of your heavy gaze"
 * Snowy midnight vintage train station booth. A looming oppressive amber-gold spotlight & shadowy
 * heavy eyes watch from above while exhausted Noel clutches their glowing golden ONE-WAY TICKET!
 */
export const Scene1TicketGaze: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const camZoom = interpolate(frame, [0, 140], [1.0, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.dreamy,
  });
  const liftTicket = prog(frame, 0.5 * fps, 3.6 * fps, EASE.smooth);
  const ticketY = interpolate(liftTicket, [0, 1], [1075, 1020], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const gazePulse = 0.6 + 0.25 * Math.sin(t * 3.2);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="mc1Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0E1428" />
          <stop offset="50%" stopColor="#1D274A" />
          <stop offset="84%" stopColor="#352B52" />
          <stop offset="100%" stopColor="#17162B" />
        </linearGradient>
        <linearGradient id="mc1HeavyCone" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#FFD166" stopOpacity="0.46" />
          <stop offset="70%" stopColor="#D98A48" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#D98A48" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#mc1Sky)" />
      <WinterStars frame={frame} fps={fps} count={36} maxY={850} seedOffset={1} />

      <g transform={`translate(540, 960) scale(${camZoom}) translate(-540, -960)`}>
        {/* Vintage wooden train station ticket kiosk behind Noel */}
        <g transform="translate(540, 935)">
          <rect x={-370} y={-410} width={740} height={740} rx={24} fill="#25233E" stroke={WINTER.outline} strokeWidth={8} />
          {/* Snow-covered vintage pitched roof */}
          <path
            d="M -410 -395 L 0 -510 L 410 -395 Z"
            fill="#4B283A"
            stroke={WINTER.outline}
            strokeWidth={8}
            strokeLinejoin="round"
          />
          <path
            d="M -410 -395 L 0 -510 L 410 -395 Q 200 -428 0 -462 Q -200 -428 -410 -395 Z"
            fill={WINTER.snow}
            stroke={WINTER.outline}
            strokeWidth={6}
            strokeLinejoin="round"
          />
          {/* Station arched frosted window showing the looming "heavy gaze" */}
          <path
            d="M -215 -140 L -215 -260 A 215 150 0 0 1 215 -260 L 215 -140 Z"
            fill="#141328"
            stroke={WINTER.outline}
            strokeWidth={7}
          />
          {/* Looming cold amber eyes watching through the dark arch ("heavy gaze") */}
          <g transform="translate(0, -255)" opacity={gazePulse}>
            <ellipse cx={-74} cy={0} rx={42} ry={22} fill="#FFD166" opacity={0.18} />
            <ellipse cx={74} cy={0} rx={42} ry={22} fill="#FFD166" opacity={0.18} />
            <path d="M -112 0 Q -74 -24 -36 0 Q -74 20 -112 0 Z" fill="#FFE082" stroke={WINTER.outline} strokeWidth={5} />
            <path d="M 36 0 Q 74 -24 112 0 Q 74 20 36 0 Z" fill="#FFE082" stroke={WINTER.outline} strokeWidth={5} />
            <circle cx={-74} cy={2} r={10} fill={WINTER.outline} />
            <circle cx={74} cy={2} r={10} fill={WINTER.outline} />
          </g>

          {/* Heavy golden spotlight cone bearing down onto Noel */}
          <polygon points="-210,-160 210,-160 440,390 -440,390" fill="url(#mc1HeavyCone)" />
        </g>

        {/* Snowy station platform ground */}
        <rect x={-40} y={1260} width={1160} height={660} fill="#1E2540" />
        <path
          d="M -40 1265 Q 240 1240 540 1262 Q 840 1242 1120 1265 L 1120 1320 L -40 1320 Z"
          fill="#DCEAF8"
          stroke={WINTER.outline}
          strokeWidth={6.5}
        />

        {/* NOEL exhausted in the cold spotlight holding glowing ONE-WAY TICKET */}
        <NoelCharacter
          x={495}
          y={1318}
          scale={1.24}
          emotion="exhausted"
          pose="holdTicket"
          facing="front"
          frame={frame}
          fps={fps}
          showTear
          gazeY={4}
          headTiltDeg={-4}
        />

        {/* Glowing Golden ONE-WAY TICKET held out in right mitten */}
        <GoldenTicketProp
          x={655}
          y={ticketY}
          scale={0.95}
          rotation={-12 + Math.sin(t * 3) * 3}
          glow={0.95}
        />

        <SnowfallLayer frame={frame} fps={fps} count={54} speedMult={0.95} />
      </g>
    </svg>
  );
};

/**
 * SCENE 2 (4.55s – 9.1s): "I want one ticket off of your carousel"
 * ICONIC SPINNING CHRISTMAS CAROUSEL (KOMIDI PUTAR NATAL)!
 * Striped red-and-cream tent canopy, spinning golden brass poles, Golden Boy standing smugly
 * at center pulling strings while Noel leaps off the carousel into the snow toward the Chorus!
 */
export const Scene2Carousel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Carousel rotational phase
  const spin = t * 2.4;
  // Noel jumps/steps off the right edge of the carousel in second half!
  const stepOff = prog(frame, 1.8 * fps, 4.2 * fps, EASE.smooth);
  const noelX = interpolate(stepOff, [0, 1], [670, 845], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const noelY = interpolate(stepOff, [0, 0.5, 1], [1220, 1175, 1325], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const crescendoFlash = prog(frame, 3.6 * fps, 4.55 * fps, EASE.accelerate);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="mc2Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#141630" />
          <stop offset="52%" stopColor="#2D224A" />
          <stop offset="86%" stopColor="#4F2B4C" />
          <stop offset="100%" stopColor="#1C162E" />
        </linearGradient>
        <radialGradient id="mc2Glow" cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#FFD27D" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#FFD27D" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#mc2Sky)" />
      <WinterStars frame={frame} fps={fps} count={40} maxY={900} seedOffset={2} />
      <circle cx={475} cy={920} r={460} fill="url(#mc2Glow)" />

      {/* Snowy carnival ground */}
      <rect x={0} y={1255} width={1080} height={665} fill="#211D38" />
      <path
        d="M -20 1265 Q 280 1235 540 1258 Q 820 1235 1100 1265 L 1100 1320 L -20 1320 Z"
        fill="#DAE9F7"
        stroke={WINTER.outline}
        strokeWidth={6.5}
      />

      {/* SPINNING VINTAGE CHRISTMAS CAROUSEL (Center-Left at x=455) */}
      <g transform="translate(455, 1245)">
        {/* Carousel circular wooden platform */}
        <ellipse cx={0} cy={14} rx={340} ry={42} fill="#7B3544" stroke={WINTER.outline} strokeWidth={7} />
        <ellipse cx={0} cy={-6} rx={336} ry={38} fill="#B84B5D" stroke={WINTER.outline} strokeWidth={7} />
        <ellipse cx={0} cy={-12} rx={296} ry={28} fill="#F2D7B3" stroke={WINTER.outline} strokeWidth={5} />

        {/* Central golden mirrored carousel pillar */}
        <rect x={-36} y={-555} width={72} height={545} fill="#E0A545" stroke={WINTER.outline} strokeWidth={6.5} />
        <line x1={-12} y1={-555} x2={-12} y2={-10} stroke="#FFF0B8" strokeWidth={5} opacity={0.65} />

        {/* Spinning brass poles + bobbing cute wooden carousel horses! */}
        {[0, 1, 2, 3].map((idx) => {
          const ang = spin + (idx * Math.PI) / 2;
          const px = Math.cos(ang) * 245;
          const depth = Math.sin(ang); // -1 back, +1 front
          const bob = Math.sin(spin * 2 + idx * 1.6) * 24;
          const horseScale = 0.72 + (depth + 1) * 0.16;
          return (
            <g key={idx} opacity={depth < -0.2 ? 0.62 : 1}>
              <line
                x1={px}
                y1={-535}
                x2={px}
                y2={-10}
                stroke={WINTER.gold}
                strokeWidth={8}
                strokeLinecap="round"
              />
              <line x1={px} y1={-535} x2={px} y2={-10} stroke={WINTER.outline} strokeWidth={2.5} opacity={0.4} />
              {/* Cute rocking horse silhouette on pole */}
              <g transform={`translate(${px}, ${-175 + bob}) scale(${horseScale})`}>
                <ellipse cx={0} cy={0} rx={44} ry={22} fill={idx % 2 === 0 ? "#FFF5E8" : "#F5D0B8"} stroke={WINTER.outline} strokeWidth={5.5} />
                <path d="M 26 -10 Q 48 -46 34 -56 Q 22 -52 16 -18 Z" fill={idx % 2 === 0 ? "#FFF5E8" : "#F5D0B8"} stroke={WINTER.outline} strokeWidth={5.5} strokeLinejoin="round" />
                <path d="M -18 -14 L 18 -14 L 12 4 L -12 4 Z" fill={WINTER.crimson} stroke={WINTER.outline} strokeWidth={4} />
              </g>
            </g>
          );
        })}

        {/* GOLDEN BOY standing smugly at center of the carousel */}
        <GoldenBoyCharacter
          x={0}
          y={-22}
          scale={0.96}
          emotion="smugCold"
          frame={frame}
          fps={fps}
          haloStrength={0.95}
        />

        {/* Iconic Striped Crimson & Cream Carousel Tent Canopy */}
        <g transform="translate(0, -555)">
          <path
            d="M -365 25 L 0 -175 L 365 25 Z"
            fill={WINTER.crimson}
            stroke={WINTER.outline}
            strokeWidth={7.5}
            strokeLinejoin="round"
          />
          {/* Cream stripes */}
          <path d="M -215 25 L 0 -175 L -78 25 Z" fill={WINTER.cream} stroke={WINTER.outline} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 78 25 L 0 -175 L 215 25 Z" fill={WINTER.cream} stroke={WINTER.outline} strokeWidth={5} strokeLinejoin="round" />
          {/* Scalloped gold valance with twinkling carnival bulbs */}
          <rect x={-370} y={14} width={740} height={36} rx={12} fill="#8C2A3E" stroke={WINTER.outline} strokeWidth={6.5} />
          {[-315, -225, -135, -45, 45, 135, 225, 315].map((bx, i) => {
            const on = Math.sin(t * 7 + i * 1.1) > -0.2;
            return (
              <g key={i}>
                {on && <circle cx={bx} cy={32} r={20} fill="#FFE699" opacity={0.36} />}
                <circle cx={bx} cy={32} r={8.5} fill={on ? "#FFF5C2" : "#8A6F52"} stroke={WINTER.outline} strokeWidth={3.5} />
              </g>
            );
          })}
          {/* Finial spire */}
          <circle cx={0} cy={-188} r={18} fill={WINTER.gold} stroke={WINTER.outline} strokeWidth={5.5} />
        </g>
      </g>

      {/* NOEL stepping off the spinning carousel clutching the golden ticket! */}
      <NoelCharacter
        x={noelX}
        y={noelY}
        scale={1.16}
        emotion="determined"
        pose={stepOff > 0.1 && stepOff < 0.9 ? "run" : "holdTicket"}
        facing="right"
        frame={frame}
        fps={fps}
        gazeX={10}
      />
      <GoldenTicketProp x={noelX + 95} y={noelY - 190} scale={0.72} rotation={12} glow={0.95} />

      <SnowfallLayer frame={frame} fps={fps} count={48} speedMult={1.15} />

      {/* Swell into Chorus crash */}
      {crescendoFlash > 0 && <rect width={1080} height={1920} fill="#FFEED6" opacity={crescendoFlash * 0.45} />}
    </svg>
  );
};

/**
 * SCENE 3 (9.1s – 13.75s): CHORUS HIT! "But you should know that I die slow"
 * Dramatic chorus impact: Noel stands amidst swirling cold snow beneath a giant frosted winter
 * hourglass dripping icy tears as crimson & gold Christmas string lights flicker overhead.
 */
export const Scene3DieSlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const beat = beatWave(frame, fps);
  const impactZoom = interpolate(frame, [0, 18, 140], [1.13, 1.01, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.decelerate,
  });
  const sandDrop = prog(frame, 0, 4.65 * fps, EASE.standard);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="mc3Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#121833" />
          <stop offset="45%" stopColor="#262854" />
          <stop offset="80%" stopColor="#4F2848" />
          <stop offset="100%" stopColor="#1B152C" />
        </linearGradient>
        <radialGradient id="mc3CenterGlow" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#8FD8FF" stopOpacity="0.34" />
          <stop offset="60%" stopColor="#E65C7B" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#121833" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#mc3Sky)" />
      <rect width={1080} height={1920} fill="url(#mc3CenterGlow)" opacity={0.85 + beat * 0.25} />
      <WinterStars frame={frame} fps={fps} count={48} maxY={1100} seedOffset={3} />

      <g transform={`translate(540, 960) scale(${impactZoom}) translate(-540, -960)`}>
        {/* Flickering holiday string lights across top */}
        <FairyLightsGarland y={355} frame={frame} fps={fps} flicker />

        {/* GIANT FROSTED WINTER HOURGLASS floating behind/above Noel (left-center) */}
        <g transform="translate(275, 760) rotate(-6)">
          <circle cx={0} cy={0} r={168} fill="#7CE6F7" opacity={0.14 + beat * 0.08} />
          {/* Wooden caps */}
          <rect x={-96} y={-152} width={192} height={24} rx={10} fill="#7B4E46" stroke={WINTER.outline} strokeWidth={6} />
          <rect x={-96} y={128} width={192} height={24} rx={10} fill="#7B4E46" stroke={WINTER.outline} strokeWidth={6} />
          {/* Glass bulbs */}
          <path
            d="M -76 -128 C -76 -40 -14 -14 -14 0 C -14 14 -76 40 -76 128 L 76 128 C 76 40 14 14 14 0 C 14 -14 76 -40 76 -128 Z"
            fill="#C7E9FF"
            fillOpacity={0.28}
            stroke={WINTER.outline}
            strokeWidth={6.5}
            strokeLinejoin="round"
          />
          {/* Draining icy blue snow-sand */}
          <path
            d={`M ${-56 * (1 - sandDrop * 0.45)} ${-86 + sandDrop * 42} L ${56 * (1 - sandDrop * 0.45)} ${-86 + sandDrop * 42} L 0 -10 Z`}
            fill="#8DE4FA"
          />
          <line x1={0} y1={-6} x2={0} y2={118} stroke="#B8F3FF" strokeWidth={5} strokeDasharray="8 6" strokeDashoffset={-t * 60} />
          <path
            d={`M -64 124 Q 0 ${110 - sandDrop * 52} 64 124 Z`}
            fill="#FF7597"
            opacity={0.9}
          />
          {/* Tiny glowing heart trapped inside draining hourglass */}
          <path
            d="M 0 70 C -5 58 -22 60 -22 72 C -22 84 0 96 0 98 C 0 96 22 84 22 72 C 22 60 5 58 0 70 Z"
            fill="#FF6B85"
            stroke={WINTER.outline}
            strokeWidth={4}
            transform={`translate(0, ${Math.sin(t * 3.5) * 4})`}
          />
        </g>

        {/* Dim moody unlit Christmas tree on right */}
        <ChristmasTree x={855} y={1275} scale={0.95} frame={frame} fps={fps} lit={false} moody />

        {/* Snowy ground */}
        <rect x={0} y={1270} width={1080} height={650} fill="#1E1C36" />
        <path
          d="M -20 1272 Q 300 1248 540 1272 Q 810 1252 1100 1275 L 1100 1335 L -20 1335 Z"
          fill="#D4E5F5"
          stroke={WINTER.outline}
          strokeWidth={6.5}
        />

        {/* NOEL crying softly in the falling snow */}
        <NoelCharacter
          x={555}
          y={1325}
          scale={1.26}
          emotion="crying"
          pose="stand"
          facing="front"
          frame={frame}
          fps={fps}
          showTear
          headTiltDeg={-5}
        />

        <SnowfallLayer frame={frame} fps={fps} count={68} speedMult={1.3} />
      </g>
    </svg>
  );
};

/**
 * SCENE 4 (13.75s – 18.3s): "Running through the halls of your haunted home"
 * PARALLAX HAUNTED CHRISTMAS HALLWAY!
 * Crooked picture frames, flickering holiday lights, looming dark shadows scrolling past rapidly
 * as Noel sprints left-to-right toward a bright glowing snowy exit door!
 */
export const Scene4HauntedHome: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Fast hallway parallax scroll
  const scrollX = (t * 380) % 420;
  const runProg = prog(frame, 0, 4.55 * fps, EASE.standard);
  const noelX = interpolate(runProg, [0, 1], [320, 625], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const doorX = interpolate(runProg, [0.42, 1], [1260, 895], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flicker = Math.sin(t * 24) > -0.35 ? 1 : 0.45;

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="mc4Wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#171429" />
          <stop offset="60%" stopColor="#2E2342" />
          <stop offset="100%" stopColor="#1B1529" />
        </linearGradient>
        <linearGradient id="mc4DoorGlow" x1="1" y1="0.5" x2="0" y2="0.5">
          <stop offset="0%" stopColor="#E6F6FF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#E6F6FF" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#mc4Wall)" />

      {/* Scrolling haunted Victorian striped wallpaper & crooked portraits */}
      <g opacity={0.95}>
        {[-1, 0, 1, 2, 3].map((idx) => {
          const baseX = idx * 420 - scrollX;
          return (
            <g key={idx} transform={`translate(${baseX}, 0)`}>
              {/* Wallpaper wainscoting panels */}
              <rect x={20} y={0} width={52} height={1280} fill="#FFFFFF" opacity={0.03} />
              <rect x={160} y={0} width={52} height={1280} fill="#FFFFFF" opacity={0.03} />
              <rect x={300} y={0} width={52} height={1280} fill="#FFFFFF" opacity={0.03} />

              {/* Crooked haunted portrait frame */}
              <g transform={`translate(210, 690) rotate(${idx % 2 === 0 ? -9 : 7})`}>
                <rect x={-90} y={-115} width={180} height={225} rx={12} fill="#5C3B38" stroke={WINTER.outline} strokeWidth={7} />
                <rect x={-72} y={-96} width={144} height={186} rx={6} fill="#211B33" stroke={WINTER.outline} strokeWidth={4.5} />
                {/* Ghostly faded golden silhouette inside frame */}
                <circle cx={0} cy={-26} r={34} fill="#9C8462" opacity={0.42} />
                <path d="M -42 66 Q 0 10 42 66 Z" fill="#9C8462" opacity={0.35} />
                {/* Crack across frame glass */}
                <path d="M -60 -80 L -10 -12 L 45 55" stroke="#D9E6F5" strokeWidth={3} opacity={0.38} />
              </g>

              {/* Flickering wall sconce lamp */}
              <g transform="translate(385, 760)" opacity={flicker}>
                <circle cx={0} cy={-16} r={74} fill="#FFBF69" opacity={0.22} />
                <rect x={-12} y={0} width={24} height={36} rx={6} fill="#4D3D59" stroke={WINTER.outline} strokeWidth={5} />
                <ellipse cx={0} cy={-18} rx={18} ry={24} fill="#FFE599" stroke={WINTER.outline} strokeWidth={4.5} />
              </g>
            </g>
          );
        })}
      </g>

      {/* Flickering Christmas garland high along hallway ceiling */}
      <FairyLightsGarland y={355} frame={frame} fps={fps} flicker />

      {/* Dark wooden hallway baseboard & floorboards */}
      <rect x={0} y={1255} width={1080} height={665} fill="#251A30" />
      <line x1={0} y1={1255} x2={1080} y2={1255} stroke={WINTER.outline} strokeWidth={8} />
      <rect x={0} y={1212} width={1080} height={44} fill="#3A2842" stroke={WINTER.outline} strokeWidth={6} />

      {/* BRIGHT GLOWING EXIT DOOR sliding in on right! */}
      <g transform={`translate(${doorX}, 1265)`}>
        <polygon points="-10,-620 80,-620 80,60 -390,60" fill="url(#mc4DoorGlow)" />
        <rect x={-110} y={-620} width={215} height={620} rx={12} fill="#EBF8FF" stroke={WINTER.outline} strokeWidth={8} />
        <rect x={-90} y={-595} width={175} height={240} rx={8} fill="#BCE6FF" opacity={0.7} />
        {/* Open door leaf swinging out */}
        <path
          d="M 105 -620 L 205 -560 L 205 20 L 105 0 Z"
          fill="#5C3A3C"
          stroke={WINTER.outline}
          strokeWidth={7}
          strokeLinejoin="round"
        />
      </g>

      {/* Looming shadowy ghostly wisps trailing behind Noel on left */}
      <g opacity={0.42}>
        <path
          d={`M -20 840 Q ${120 + Math.sin(t * 7) * 28} 890 ${180 + Math.cos(t * 6) * 22} 990 Q 95 1090 -20 1160 Z`}
          fill="#0E091A"
        />
        <circle cx={85} cy={965} r={10} fill="#FF7597" opacity={0.7} />
        <circle cx={125} cy={955} r={10} fill="#FF7597" opacity={0.7} />
      </g>

      {/* Motion speed lines behind Noel */}
      {[965, 1050, 1145].map((ly, i) => (
        <line
          key={i}
          x1={noelX - 145 - i * 18}
          y1={ly}
          x2={noelX - 245 - (i % 2) * 35}
          y2={ly}
          stroke="#FFE6B8"
          strokeWidth={5}
          strokeLinecap="round"
          opacity={0.45}
        />
      ))}

      {/* NOEL RUNNING FAST RIGHTWARD OUT OF THE HAUNTED HALLWAY! */}
      <NoelCharacter
        x={noelX}
        y={1315}
        scale={1.22}
        emotion="scared"
        pose="run"
        facing="right"
        frame={frame}
        fps={fps}
        showTear
        gazeX={14}
      />
    </svg>
  );
};
