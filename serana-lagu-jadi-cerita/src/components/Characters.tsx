import React from "react";
import { blinkScaleY, breatheY, PALETTE, swayDeg } from "../utils/motion";

export type CharacterEmotion =
  | "melancholy"
  | "wistful"
  | "shocked"
  | "hurt"
  | "bittersweet"
  | "crying"
  | "determined"
  | "peaceful"
  | "radiant";

export type RakaPose =
  | "stand"
  | "sit"
  | "walk"
  | "umbrella"
  | "holdBoat"
  | "wipeTear"
  | "releaseLantern"
  | "wave";

const STROKE = 6.5;

/**
 * Shared expressive face block (keeps eyes, brows, blush, mouth, and tears in one cohesive face group)
 */
const CuteFace: React.FC<{
  emotion: CharacterEmotion;
  frame: number;
  fps: number;
  gazeX?: number;
  gazeY?: number;
  tearProgress?: number; // 0..1
  showTear?: boolean;
  blinkOffset?: number;
}> = ({
  emotion,
  frame,
  fps,
  gazeX = 0,
  gazeY = 0,
  tearProgress = 0,
  showTear = false,
  blinkOffset = 0.7,
}) => {
  const blink = blinkScaleY(frame, fps, 3.4, blinkOffset);
  const t = frame / fps;
  const tearDropY = (tearProgress % 1) * 46;
  const tearAlpha = tearProgress > 0.85 ? (1 - tearProgress) / 0.15 : 1;

  const isClosedHappy = emotion === "radiant";
  const isClosedPeaceful = emotion === "peaceful";
  const isShocked = emotion === "shocked";
  const isHurt = emotion === "hurt";
  const isCrying = emotion === "crying";

  return (
    <g transform={`translate(${gazeX}, ${gazeY})`}>
      {/* Rosy oval cheeks */}
      <ellipse
        cx={-48}
        cy={18}
        rx={15}
        ry={8.5}
        fill={PALETTE.blush}
        opacity={emotion === "radiant" ? 0.92 : 0.68}
      />
      <ellipse
        cx={48}
        cy={18}
        rx={15}
        ry={8.5}
        fill={PALETTE.blush}
        opacity={emotion === "radiant" ? 0.92 : 0.68}
      />

      {/* EYES */}
      {isClosedHappy ? (
        <g stroke={PALETTE.outline} strokeWidth={6} strokeLinecap="round" fill="none">
          <path d="M -42 2 Q -29 -15 -16 2" />
          <path d="M 16 2 Q 29 -15 42 2" />
        </g>
      ) : isClosedPeaceful ? (
        <g stroke={PALETTE.outline} strokeWidth={5.8} strokeLinecap="round" fill="none">
          <path d="M -41 -2 Q -29 10 -17 -2" />
          <path d="M 17 -2 Q 29 10 41 -2" />
        </g>
      ) : (
        <g>
          {/* Left eye */}
          <g transform={`translate(-29, -2) scale(1, ${isShocked ? 1 : blink})`}>
            <ellipse
              cx={0}
              cy={0}
              rx={isShocked ? 11.5 : 9.5}
              ry={isShocked ? 13.5 : 11.5}
              fill={PALETTE.outline}
            />
            <circle cx={-3} cy={-4} r={3.6} fill="#FFFFFF" />
            {(isCrying || emotion === "melancholy" || emotion === "bittersweet") && (
              <circle cx={3} cy={4} r={2.2} fill={PALETTE.tearHighlight} opacity={0.9} />
            )}
          </g>
          {/* Right eye */}
          <g transform={`translate(29, -2) scale(1, ${isShocked ? 1 : blink})`}>
            <ellipse
              cx={0}
              cy={0}
              rx={isShocked ? 11.5 : 9.5}
              ry={isShocked ? 13.5 : 11.5}
              fill={PALETTE.outline}
            />
            <circle cx={-3} cy={-4} r={3.6} fill="#FFFFFF" />
            {(isCrying || emotion === "melancholy" || emotion === "bittersweet") && (
              <circle cx={3} cy={4} r={2.2} fill={PALETTE.tearHighlight} opacity={0.9} />
            )}
          </g>
        </g>
      )}

      {/* EYEBROWS */}
      {(emotion === "melancholy" || emotion === "wistful" || isCrying || emotion === "bittersweet") && (
        <g stroke={PALETTE.outline} strokeWidth={5} strokeLinecap="round" fill="none">
          <path d="M -43 -18 Q -31 -22 -18 -26" />
          <path d="M 43 -18 Q 31 -22 18 -26" />
        </g>
      )}
      {isHurt && (
        <g stroke={PALETTE.outline} strokeWidth={5.8} strokeLinecap="round" fill="none">
          <path d="M -44 -25 L -16 -16" />
          <path d="M 44 -25 L 16 -16" />
        </g>
      )}
      {isShocked && (
        <g stroke={PALETTE.outline} strokeWidth={5} strokeLinecap="round" fill="none">
          <path d="M -42 -27 Q -29 -34 -16 -27" />
          <path d="M 16 -27 Q 29 -34 42 -27" />
        </g>
      )}
      {emotion === "determined" && (
        <g stroke={PALETTE.outline} strokeWidth={5.2} strokeLinecap="round" fill="none">
          <path d="M -42 -22 Q -29 -24 -16 -20" />
          <path d="M 16 -20 Q 29 -24 42 -22" />
        </g>
      )}

      {/* MOUTH */}
      {emotion === "radiant" && (
        <g>
          <path
            d="M -18 22 Q 0 43 18 22 Z"
            fill="#E97B8D"
            stroke={PALETTE.outline}
            strokeWidth={5.2}
            strokeLinejoin="round"
          />
          <path d="M -9 31 Q 0 36 9 31" fill="none" stroke="#FFC2CE" strokeWidth={3.5} strokeLinecap="round" />
        </g>
      )}
      {(emotion === "peaceful" || emotion === "bittersweet" || emotion === "determined") && (
        <path
          d={
            emotion === "peaceful"
              ? "M -14 23 Q 0 34 14 23"
              : emotion === "bittersweet"
                ? "M -11 25 Q 0 31 11 25"
                : "M -12 25 Q 0 30 12 24"
          }
          fill="none"
          stroke={PALETTE.outline}
          strokeWidth={5.2}
          strokeLinecap="round"
        />
      )}
      {(emotion === "melancholy" || emotion === "wistful") && (
        <path
          d="M -11 28 Q 0 22 11 28"
          fill="none"
          stroke={PALETTE.outline}
          strokeWidth={5.2}
          strokeLinecap="round"
        />
      )}
      {(isHurt || isCrying) && (
        <path
          d={isCrying ? "M -13 31 Q 0 21 13 31" : "M -15 30 Q 0 20 15 30"}
          fill="none"
          stroke={PALETTE.outline}
          strokeWidth={5.5}
          strokeLinecap="round"
        />
      )}
      {isShocked && (
        <ellipse
          cx={0}
          cy={28}
          rx={10}
          ry={12}
          fill="#E57A8D"
          stroke={PALETTE.outline}
          strokeWidth={5.2}
        />
      )}

      {/* GLISTENING CYAN TEARDROP (Iconic @lagujadicerita1 detail!) */}
      {(showTear || isCrying || emotion === "melancholy") && (
        <g>
          {/* Well-up tear right under left eye */}
          <path
            d="M -33 12 C -33 12 -43 27 -33 34 C -23 27 -33 12 -33 12 Z"
            fill={PALETTE.tear}
            stroke={PALETTE.outline}
            strokeWidth={3.5}
            strokeLinejoin="round"
            transform={`translate(0, ${Math.sin(t * 2.5) * 1.5})`}
          />
          <circle cx={-35.5} cy={25} r={2.3} fill="#FFFFFF" />

          {/* Secondary falling teardrop when crying */}
          {isCrying && (
            <g transform={`translate(34, ${12 + tearDropY})`} opacity={tearAlpha}>
              <path
                d="M 0 0 C 0 0 -8 12 0 18 C 8 12 0 0 0 0 Z"
                fill={PALETTE.tear}
                stroke={PALETTE.outline}
                strokeWidth={3}
                strokeLinejoin="round"
              />
              <circle cx={-2} cy={10} r={1.8} fill="#FFFFFF" />
            </g>
          )}
        </g>
      )}
    </g>
  );
};

/**
 * PROTAGONIST — RAKA
 * Grounded around bottom-center pivot (0, 0) = feet center so breathing & sway feel anchored!
 */
export const RakaCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  emotion: CharacterEmotion;
  pose?: RakaPose;
  facing?: "front" | "left" | "right" | "back";
  frame: number;
  fps: number;
  showTear?: boolean;
  opacity?: number;
  gazeX?: number;
  gazeY?: number;
  headTiltDeg?: number;
}> = ({
  x,
  y,
  scale = 1,
  emotion,
  pose = "stand",
  facing = "front",
  frame,
  fps,
  showTear = false,
  opacity = 1,
  gazeX = 0,
  gazeY = 0,
  headTiltDeg = 0,
}) => {
  const t = frame / fps;
  const breath = breatheY(frame, fps, 3.2, 0.02);
  const sway = swayDeg(frame, fps, 4.4, pose === "sit" ? 1.1 : 1.7);
  const scarfWave = Math.sin(t * 3.4) * 9;
  const walkCycle = pose === "walk" ? Math.sin(t * 7.5) : 0;
  const waveAngle = pose === "wave" ? -128 + Math.sin(t * 7.5) * 20 : 0;
  const wipeOsc = pose === "wipeTear" ? Math.sin(t * 4.5) * 5 : 0;
  const dirFlip = facing === "left" ? -1 : 1;
  const isBack = facing === "back";

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * dirFlip}, ${scale})`} opacity={opacity}>
      {/* Soft ground shadow */}
      {pose !== "sit" && (
        <ellipse cx={0} cy={4} rx={58} ry={13} fill="#140B1E" opacity={0.32} />
      )}

      {/* Whole-body bottom-center pivot wrapper */}
      <g transform={`rotate(${sway}) scale(1, ${breath})`}>
        {/* LEGS */}
        {pose === "sit" ? (
          <g>
            {/* Seated legs dangling forward */}
            <path
              d="M -24 -78 L -34 -24 L -18 -20"
              fill="none"
              stroke={PALETTE.rakaPants}
              strokeWidth={20}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M -24 -78 L -34 -24"
              fill="none"
              stroke={PALETTE.outline}
              strokeWidth={28}
              strokeLinecap="round"
            />
            <path
              d="M -24 -78 L -34 -24"
              fill="none"
              stroke={PALETTE.rakaPants}
              strokeWidth={16}
              strokeLinecap="round"
            />
            <path
              d="M 24 -78 L 32 -24"
              fill="none"
              stroke={PALETTE.outline}
              strokeWidth={28}
              strokeLinecap="round"
            />
            <path
              d="M 24 -78 L 32 -24"
              fill="none"
              stroke={PALETTE.rakaPants}
              strokeWidth={16}
              strokeLinecap="round"
            />
            {/* Shoes */}
            <ellipse cx={-34} cy={-12} rx={21} ry={13} fill="#F3EFE8" stroke={PALETTE.outline} strokeWidth={STROKE} />
            <ellipse cx={32} cy={-12} rx={21} ry={13} fill="#F3EFE8" stroke={PALETTE.outline} strokeWidth={STROKE} />
          </g>
        ) : (
          <g>
            {/* Left leg */}
            <g transform={`translate(-22, -74) rotate(${walkCycle * 22})`}>
              <rect
                x={-11}
                y={0}
                width={22}
                height={64}
                rx={11}
                fill={PALETTE.rakaPants}
                stroke={PALETTE.outline}
                strokeWidth={STROKE}
              />
              <ellipse
                cx={-4}
                cy={64}
                rx={22}
                ry={13}
                fill="#F3EFE8"
                stroke={PALETTE.outline}
                strokeWidth={STROKE}
              />
              <path d="M -20 67 L 12 67" stroke="#D96B78" strokeWidth={4} strokeLinecap="round" />
            </g>
            {/* Right leg */}
            <g transform={`translate(22, -74) rotate(${-walkCycle * 22})`}>
              <rect
                x={-11}
                y={0}
                width={22}
                height={64}
                rx={11}
                fill={PALETTE.rakaPants}
                stroke={PALETTE.outline}
                strokeWidth={STROKE}
              />
              <ellipse
                cx={4}
                cy={64}
                rx={22}
                ry={13}
                fill="#F3EFE8"
                stroke={PALETTE.outline}
                strokeWidth={STROKE}
              />
              <path d="M -12 67 L 20 67" stroke="#D96B78" strokeWidth={4} strokeLinecap="round" />
            </g>
          </g>
        )}

        {/* BACK SCARF TAIL (flutters behind torso) */}
        <path
          d={`M 24 -184 Q ${58 + scarfWave * 0.7} ${-160 + scarfWave * 0.4} ${74 + scarfWave} ${-118 + scarfWave * 0.6} L ${50 + scarfWave} ${-108 + scarfWave * 0.6} Q ${36 + scarfWave * 0.5} ${-146} 12 -168 Z`}
          fill={PALETTE.rakaScarfDark}
          stroke={PALETTE.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />

        {/* LEFT ARM (behind or side depending on pose) */}
        <g
          transform={
            pose === "wipeTear"
              ? `translate(-46, -168) rotate(${124 + wipeOsc})`
              : pose === "holdBoat"
                ? `translate(-46, -168) rotate(-32)`
                : pose === "releaseLantern"
                  ? `translate(-46, -168) rotate(-138)`
                  : `translate(-46, -168) rotate(${18 - walkCycle * 18})`
          }
        >
          <rect
            x={-11}
            y={-4}
            width={22}
            height={78}
            rx={11}
            fill={PALETTE.rakaSweater}
            stroke={PALETTE.outline}
            strokeWidth={STROKE}
          />
          <circle cx={0} cy={76} r={12.5} fill={PALETTE.skin} stroke={PALETTE.outline} strokeWidth={STROKE} />
        </g>

        {/* TORSO — Cozy Oversized Sweater */}
        <path
          d="M -42 -184 C -48 -184 -58 -144 -60 -78 C -60 -68 -48 -62 0 -62 C 48 -62 60 -68 60 -78 C 58 -144 48 -184 42 -184 Z"
          fill={PALETTE.rakaSweater}
          stroke={PALETTE.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        {/* Sweater hem rib & subtle shading */}
        <path
          d="M -56 -82 Q 0 -75 56 -82 L 58 -74 Q 0 -66 -58 -74 Z"
          fill={PALETTE.rakaSweaterDark}
          opacity={0.75}
        />
        {!isBack && (
          <path
            d="M -26 -112 Q -10 -106 0 -106 Q 10 -106 26 -112"
            fill="none"
            stroke={PALETTE.outline}
            strokeWidth={4}
            strokeLinecap="round"
            opacity={0.28}
          />
        )}

        {/* RIGHT ARM */}
        <g
          transform={
            pose === "umbrella"
              ? `translate(46, -168) rotate(-122)`
              : pose === "wave"
                ? `translate(46, -168) rotate(${waveAngle})`
                : pose === "holdBoat"
                  ? `translate(46, -168) rotate(32)`
                  : pose === "releaseLantern"
                    ? `translate(46, -168) rotate(-145)`
                    : `translate(46, -168) rotate(${-18 + walkCycle * 18})`
          }
        >
          <rect
            x={-11}
            y={-4}
            width={22}
            height={78}
            rx={11}
            fill={PALETTE.rakaSweater}
            stroke={PALETTE.outline}
            strokeWidth={STROKE}
          />
          <circle cx={0} cy={76} r={12.5} fill={PALETTE.skin} stroke={PALETTE.outline} strokeWidth={STROKE} />

          {/* UMBRELLA attached right into hand when pose === "umbrella" */}
          {pose === "umbrella" && (
            <g transform="translate(0, 76) rotate(122)">
              {/* Umbrella shaft */}
              <line
                x1={0}
                y1={36}
                x2={0}
                y2={-220}
                stroke={PALETTE.outline}
                strokeWidth={8}
                strokeLinecap="round"
              />
              {/* J-handle */}
              <path
                d="M 0 36 Q 0 54 -16 54 Q -28 54 -28 42"
                fill="none"
                stroke="#B87D4B"
                strokeWidth={7.5}
                strokeLinecap="round"
              />
              {/* Canopy */}
              <path
                d="M -155 -172 C -145 -260 -62 -292 0 -292 C 62 -292 145 -260 155 -172 Q 112 -192 75 -172 Q 36 -192 0 -172 Q -36 -192 -75 -172 Q -112 -192 -155 -172 Z"
                fill="#445C87"
                stroke={PALETTE.outline}
                strokeWidth={7}
                strokeLinejoin="round"
              />
              {/* Canopy panel ribs */}
              <path d="M 0 -292 Q -42 -240 -75 -172" fill="none" stroke={PALETTE.outline} strokeWidth={4.5} opacity={0.5} />
              <path d="M 0 -292 Q 42 -240 75 -172" fill="none" stroke={PALETTE.outline} strokeWidth={4.5} opacity={0.5} />
              <path d="M -95 -242 Q -52 -268 0 -272" fill="none" stroke="#85A7D6" strokeWidth={6} strokeLinecap="round" opacity={0.45} />
              {/* Top ferrule tip */}
              <line x1={0} y1={-292} x2={0} y2={-308} stroke={PALETTE.outline} strokeWidth={7} strokeLinecap="round" />
            </g>
          )}
        </g>

        {/* COZY MUSTARD SCARF NECK WRAP */}
        <rect
          x={-48}
          y={-198}
          width={96}
          height={30}
          rx={15}
          fill={PALETTE.rakaScarf}
          stroke={PALETTE.outline}
          strokeWidth={STROKE}
        />
        <line x1={-22} y1={-194} x2={-18} y2={-172} stroke={PALETTE.rakaScarfDark} strokeWidth={4.5} strokeLinecap="round" />
        <line x1={18} y1={-194} x2={22} y2={-172} stroke={PALETTE.rakaScarfDark} strokeWidth={4.5} strokeLinecap="round" />
        {/* Front scarf drape */}
        {!isBack && (
          <path
            d={`M -34 -172 L -10 -172 L ${-6 + scarfWave * 0.25} -124 Q -18 -116 -34 -124 Z`}
            fill={PALETTE.rakaScarf}
            stroke={PALETTE.outline}
            strokeWidth={STROKE}
            strokeLinejoin="round"
          />
        )}

        {/* HEAD */}
        <g transform={`translate(0, -254) rotate(${headTiltDeg + sway * 0.6})`}>
          {/* Ears */}
          <circle cx={-82} cy={4} r={14} fill={PALETTE.skin} stroke={PALETTE.outline} strokeWidth={STROKE} />
          <circle cx={82} cy={4} r={14} fill={PALETTE.skin} stroke={PALETTE.outline} strokeWidth={STROKE} />

          {/* Main round face */}
          <ellipse
            cx={0}
            cy={0}
            rx={84}
            ry={76}
            fill={isBack ? PALETTE.rakaHair : PALETTE.skin}
            stroke={PALETTE.outline}
            strokeWidth={STROKE}
          />

          {isBack ? (
            /* Back of fluffy dark hair */
            <g>
              <path
                d="M -86 -8 C -92 -66 -46 -98 0 -96 C 48 -98 92 -66 86 -8 C 88 26 70 58 46 66 Q 0 78 -46 66 C -70 58 -88 26 -86 -8 Z"
                fill={PALETTE.rakaHair}
                stroke={PALETTE.outline}
                strokeWidth={STROKE}
              />
              {/* Soft hair shine arc */}
              <path
                d="M -38 -56 Q 0 -72 38 -54"
                fill="none"
                stroke="#584C72"
                strokeWidth={6}
                strokeLinecap="round"
                opacity={0.65}
              />
            </g>
          ) : (
            <g>
              {/* Soft subtle face lower shading */}
              <path
                d="M -70 36 Q 0 74 70 36 Q 48 72 0 72 Q -48 72 -70 36 Z"
                fill="#F0DDD6"
                opacity={0.55}
              />

              {/* Expressive Face */}
              <CuteFace
                emotion={emotion}
                frame={frame}
                fps={fps}
                gazeX={gazeX}
                gazeY={gazeY}
                showTear={showTear}
                tearProgress={(t * 0.65) % 1}
              />

              {/* Fluffy Indie Hair Cap + Side-Swept Fringe */}
              <path
                d="M -86 -4 C -92 -64 -52 -96 0 -94 C 52 -96 92 -64 86 -4 C 84 -24 68 -36 52 -32 C 42 -50 18 -54 0 -38 C -12 -52 -36 -54 -52 -32 C -68 -38 -82 -24 -86 -4 Z"
                fill={PALETTE.rakaHair}
                stroke={PALETTE.outline}
                strokeWidth={STROKE}
                strokeLinejoin="round"
              />
              {/* Cute top cowlick tuft */}
              <path
                d="M -6 -92 Q 4 -112 22 -100 Q 10 -94 12 -88"
                fill={PALETTE.rakaHair}
                stroke={PALETTE.outline}
                strokeWidth={5.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Soft hair highlight */}
              <path
                d="M -42 -66 Q -14 -78 16 -72"
                fill="none"
                stroke="#5C5076"
                strokeWidth={5.5}
                strokeLinecap="round"
                opacity={0.65}
              />
            </g>
          )}
        </g>
      </g>
    </g>
  );
};

/**
 * FORMER LOVE — SERA (with signature golden daisy hairclip & rose cardigan!)
 */
export const SeraCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  emotion?: CharacterEmotion;
  facing?: "front" | "left" | "right";
  frame: number;
  fps: number;
  walking?: boolean;
  holdingFlower?: boolean;
  opacity?: number;
}> = ({
  x,
  y,
  scale = 1,
  emotion = "radiant",
  facing = "front",
  frame,
  fps,
  walking = false,
  holdingFlower = false,
  opacity = 1,
}) => {
  const t = frame / fps;
  const breath = breatheY(frame, fps, 3.0, 0.022, 1.1);
  const sway = swayDeg(frame, fps, 3.8, 1.9, 0.8);
  const walkCycle = walking ? Math.sin(t * 7.2) : 0;
  const dirFlip = facing === "left" ? -1 : 1;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * dirFlip}, ${scale})`} opacity={opacity}>
      <ellipse cx={0} cy={4} rx={54} ry={12} fill="#140B1E" opacity={0.28} />

      <g transform={`rotate(${sway}) scale(1, ${breath})`}>
        {/* Back wavy hair behind head & shoulders */}
        <path
          d="M -92 -236 C -114 -195 -104 -146 -78 -134 C -58 -124 58 -124 78 -134 C 104 -146 114 -195 92 -236 C 88 -310 42 -342 0 -342 C -42 -342 -88 -310 -92 -236 Z"
          fill={PALETTE.seraHair}
          stroke={PALETTE.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />

        {/* Legs */}
        <g transform={`translate(-18, -70) rotate(${walkCycle * 18})`}>
          <rect x={-9} y={0} width={18} height={60} rx={9} fill="#F7E4DC" stroke={PALETTE.outline} strokeWidth={STROKE} />
          <ellipse cx={-3} cy={60} rx={19} ry={12} fill="#8C4A56" stroke={PALETTE.outline} strokeWidth={STROKE} />
        </g>
        <g transform={`translate(18, -70) rotate(${-walkCycle * 18})`}>
          <rect x={-9} y={0} width={18} height={60} rx={9} fill="#F7E4DC" stroke={PALETTE.outline} strokeWidth={STROKE} />
          <ellipse cx={3} cy={60} rx={19} ry={12} fill="#8C4A56" stroke={PALETTE.outline} strokeWidth={STROKE} />
        </g>

        {/* Pleated Skirt */}
        <path
          d="M -44 -116 L 44 -116 L 62 -56 Q 0 -46 -62 -56 Z"
          fill={PALETTE.seraSkirt}
          stroke={PALETTE.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        <line x1={-16} y1={-110} x2={-22} y2={-56} stroke={PALETTE.outline} strokeWidth={3.5} opacity={0.35} />
        <line x1={16} y1={-110} x2={22} y2={-56} stroke={PALETTE.outline} strokeWidth={3.5} opacity={0.35} />

        {/* Rose-terracotta Cardigan Torso */}
        <path
          d="M -38 -180 C -46 -180 -54 -146 -52 -106 L 52 -106 C 54 -146 46 -180 38 -180 Z"
          fill={PALETTE.seraCardigan}
          stroke={PALETTE.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        {/* Cream inner shirt V */}
        <path
          d="M -16 -180 L 0 -138 L 16 -180 Z"
          fill="#FFF8EE"
          stroke={PALETTE.outline}
          strokeWidth={4.5}
          strokeLinejoin="round"
        />
        {/* Cute buttons */}
        <circle cx={0} cy={-124} r={4.5} fill="#FFF3D4" stroke={PALETTE.outline} strokeWidth={3} />

        {/* Left & Right Arms */}
        <g transform={`translate(-44, -166) rotate(${20 - walkCycle * 16})`}>
          <rect x={-10} y={-4} width={20} height={70} rx={10} fill={PALETTE.seraCardigan} stroke={PALETTE.outline} strokeWidth={STROKE} />
          <circle cx={0} cy={68} r={11.5} fill={PALETTE.skin} stroke={PALETTE.outline} strokeWidth={STROKE} />
        </g>
        <g transform={`translate(44, -166) rotate(${holdingFlower ? 28 : -20 + walkCycle * 16})`}>
          <rect x={-10} y={-4} width={20} height={70} rx={10} fill={PALETTE.seraCardigan} stroke={PALETTE.outline} strokeWidth={STROKE} />
          <circle cx={0} cy={68} r={11.5} fill={PALETTE.skin} stroke={PALETTE.outline} strokeWidth={STROKE} />
        </g>

        {/* HEAD */}
        <g transform={`translate(0, -246) rotate(${sway * 0.7})`}>
          <ellipse cx={0} cy={0} rx={80} ry={74} fill={PALETTE.skin} stroke={PALETTE.outline} strokeWidth={STROKE} />
          <CuteFace emotion={emotion} frame={frame} fps={fps} blinkOffset={1.6} />

          {/* Wavy Bangs */}
          <path
            d="M -82 -8 C -86 -66 -46 -92 0 -90 C 46 -92 86 -66 82 -8 C 72 -32 48 -44 26 -30 C 12 -46 -12 -46 -26 -30 C -48 -44 -72 -32 -82 -8 Z"
            fill={PALETTE.seraHair}
            stroke={PALETTE.outline}
            strokeWidth={STROKE}
            strokeLinejoin="round"
          />

          {/* Signature Golden Daisy Hairclip (tribute to @lagujadicerita1's flower!) */}
          <g transform="translate(50, -56) rotate(14)">
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse
                key={deg}
                cx={0}
                cy={-15}
                rx={7.5}
                ry={12}
                fill={PALETTE.gold}
                stroke={PALETTE.outline}
                strokeWidth={3.8}
                transform={`rotate(${deg})`}
              />
            ))}
            <circle cx={0} cy={0} r={9.5} fill="#E68A2E" stroke={PALETTE.outline} strokeWidth={3.8} />
          </g>
        </g>
      </g>
    </g>
  );
};

/**
 * SANG PENGGANTI — The New Guy (olive jacket, warm smile, holds bouquet/umbrella)
 */
export const PenggantiCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  facing?: "front" | "left" | "right";
  frame: number;
  fps: number;
  withBouquet?: boolean;
  walking?: boolean;
  opacity?: number;
}> = ({
  x,
  y,
  scale = 1,
  facing = "left",
  frame,
  fps,
  withBouquet = true,
  walking = false,
  opacity = 1,
}) => {
  const t = frame / fps;
  const breath = breatheY(frame, fps, 3.4, 0.018, 2.0);
  const sway = swayDeg(frame, fps, 4.0, 1.5, 1.4);
  const walkCycle = walking ? Math.sin(t * 7.2 + 0.6) : 0;
  const dirFlip = facing === "left" ? -1 : 1;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * dirFlip}, ${scale})`} opacity={opacity}>
      <ellipse cx={0} cy={4} rx={56} ry={12} fill="#140B1E" opacity={0.28} />
      <g transform={`rotate(${sway}) scale(1, ${breath})`}>
        {/* Legs */}
        <g transform={`translate(-20, -76) rotate(${walkCycle * 18})`}>
          <rect x={-10} y={0} width={20} height={66} rx={10} fill="#3C394A" stroke={PALETTE.outline} strokeWidth={STROKE} />
          <ellipse cx={-3} cy={66} rx={21} ry={12.5} fill="#4E423D" stroke={PALETTE.outline} strokeWidth={STROKE} />
        </g>
        <g transform={`translate(20, -76) rotate(${-walkCycle * 18})`}>
          <rect x={-10} y={0} width={20} height={66} rx={10} fill="#3C394A" stroke={PALETTE.outline} strokeWidth={STROKE} />
          <ellipse cx={3} cy={66} rx={21} ry={12.5} fill="#4E423D" stroke={PALETTE.outline} strokeWidth={STROKE} />
        </g>

        {/* Olive Jacket Torso */}
        <path
          d="M -42 -192 C -50 -192 -58 -150 -60 -78 C -60 -68 -48 -64 0 -64 C 48 -64 60 -68 60 -78 C 58 -150 50 -192 42 -192 Z"
          fill={PALETTE.penggantiJacket}
          stroke={PALETTE.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        {/* Inner cream tee + jacket zip */}
        <rect x={-12} y={-190} width={24} height={124} fill="#F4EDE2" stroke={PALETTE.outline} strokeWidth={4.5} />

        {/* Left Arm */}
        <g transform={`translate(-46, -174) rotate(${16 - walkCycle * 15})`}>
          <rect x={-10.5} y={-4} width={21} height={78} rx={10.5} fill={PALETTE.penggantiJacket} stroke={PALETTE.outline} strokeWidth={STROKE} />
          <circle cx={0} cy={76} r={12} fill={PALETTE.skin} stroke={PALETTE.outline} strokeWidth={STROKE} />
        </g>

        {/* Right Arm (offering bouquet) */}
        <g transform={`translate(46, -174) rotate(${withBouquet ? -64 : -16 + walkCycle * 15})`}>
          <rect x={-10.5} y={-4} width={21} height={78} rx={10.5} fill={PALETTE.penggantiJacket} stroke={PALETTE.outline} strokeWidth={STROKE} />
          <circle cx={0} cy={76} r={12} fill={PALETTE.skin} stroke={PALETTE.outline} strokeWidth={STROKE} />

          {/* Bouquet of warm flowers */}
          {withBouquet && (
            <g transform="translate(0, 76) rotate(56)">
              {/* Wrapping cone */}
              <path
                d="M -26 -24 L 26 -24 L 4 32 L -4 32 Z"
                fill="#F2D0A4"
                stroke={PALETTE.outline}
                strokeWidth={5}
                strokeLinejoin="round"
              />
              {/* Leaves */}
              <ellipse cx={-24} cy={-30} rx={14} ry={7} fill="#6CA670" stroke={PALETTE.outline} strokeWidth={4} transform="rotate(-35 -24 -30)" />
              <ellipse cx={24} cy={-30} rx={14} ry={7} fill="#6CA670" stroke={PALETTE.outline} strokeWidth={4} transform="rotate(35 24 -30)" />
              {/* Blooms */}
              <circle cx={-16} cy={-40} r={14} fill="#FF92A5" stroke={PALETTE.outline} strokeWidth={4.5} />
              <circle cx={16} cy={-38} r={13} fill="#FFD166" stroke={PALETTE.outline} strokeWidth={4.5} />
              <circle cx={0} cy={-52} r={16} fill="#FF6B8B" stroke={PALETTE.outline} strokeWidth={4.5} />
              <circle cx={0} cy={-52} r={5.5} fill="#FFE082" />
            </g>
          )}
        </g>

        {/* HEAD */}
        <g transform={`translate(0, -262) rotate(${sway * 0.5})`}>
          <ellipse cx={0} cy={0} rx={82} ry={75} fill={PALETTE.skin} stroke={PALETTE.outline} strokeWidth={STROKE} />
          <CuteFace emotion="radiant" frame={frame} fps={fps} blinkOffset={2.2} />
          {/* Neat swept hair */}
          <path
            d="M -84 -6 C -86 -68 -44 -96 4 -94 C 54 -92 88 -62 84 -6 C 72 -30 48 -42 18 -38 C -8 -34 -36 -54 -56 -32 C -70 -26 -80 -18 -84 -6 Z"
            fill={PALETTE.penggantiHair}
            stroke={PALETTE.outline}
            strokeWidth={STROKE}
            strokeLinejoin="round"
          />
        </g>
      </g>
    </g>
  );
};

/**
 * SYMBOLIC EMOTION SPIRIT — "Serana Glowing Heart Spirit"
 * Direct evolution of @lagujadicerita1's glowing teardrop & purple magnifying-glass heart!
 * Tracks Raka's emotional state: blue -> cracking -> cracked -> kintsugi gold healing -> radiant gold!
 */
export const SeranaHeartSpirit: React.FC<{
  x: number;
  y: number;
  scale?: number;
  mode: "blue" | "cracking" | "cracked" | "healing" | "golden";
  crackProgress?: number; // 0..1
  healProgress?: number; // 0..1
  frame: number;
  fps: number;
  opacity?: number;
}> = ({
  x,
  y,
  scale = 1,
  mode,
  crackProgress = 0,
  healProgress = 0,
  frame,
  fps,
  opacity = 1,
}) => {
  const t = frame / fps;
  const floatY = Math.sin(t * 2.6) * 11;
  const pulse = 1 + Math.sin(t * 3.8) * 0.045;
  const shake = mode === "cracking" ? Math.sin(t * 55) * 6 * (1 - crackProgress * 0.4) : 0;

  const isGold = mode === "golden";
  const isHealing = mode === "healing";
  const isBroken = mode === "cracking" || mode === "cracked";
  const splitDx = isBroken ? crackProgress * 10 : isHealing ? (1 - healProgress) * 10 : 0;
  const splitRot = isBroken ? crackProgress * 9 : isHealing ? (1 - healProgress) * 9 : 0;

  const bodyFill = isGold
    ? "#FFD166"
    : isHealing
      ? "#F2A679"
      : isBroken
        ? "#D95D85"
        : "#7E94E6";
  const auraColor = isGold || isHealing ? "#FFD166" : isBroken ? "#E85D88" : "#6DE1F2";

  return (
    <g
      transform={`translate(${x + shake}, ${y + floatY}) scale(${scale * pulse})`}
      opacity={opacity}
    >
      {/* Multi-ring luminous aura */}
      <circle cx={0} cy={0} r={88} fill={auraColor} opacity={0.14} />
      <circle cx={0} cy={0} r={62} fill={auraColor} opacity={0.24} />

      {/* Left heart half */}
      <g transform={`translate(${-splitDx}, 0) rotate(${-splitRot})`}>
        <path
          d="M 0 -22 C -14 -52 -58 -48 -58 -10 C -58 24 -22 46 0 60 L -6 32 L 6 12 L -5 -6 Z"
          fill={bodyFill}
          stroke={PALETTE.outline}
          strokeWidth={6}
          strokeLinejoin="round"
        />
        {/* Specular highlight */}
        <path
          d="M -38 -18 Q -32 -32 -18 -28"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={5.5}
          strokeLinecap="round"
          opacity={0.7}
        />
      </g>

      {/* Right heart half */}
      <g transform={`translate(${splitDx}, 0) rotate(${splitRot})`}>
        <path
          d="M 0 -22 C 14 -52 58 -48 58 -10 C 58 24 22 46 0 60 L -6 32 L 6 12 L -5 -6 Z"
          fill={bodyFill}
          stroke={PALETTE.outline}
          strokeWidth={6}
          strokeLinejoin="round"
        />
      </g>

      {/* Whole smooth overlay when blue or golden (no seam) */}
      {(mode === "blue" || mode === "golden") && (
        <g>
          <path
            d="M 0 -22 C -14 -52 -58 -48 -58 -10 C -58 24 -22 46 0 60 C 22 46 58 24 58 -10 C 58 -48 14 -52 0 -22 Z"
            fill={bodyFill}
            stroke={PALETTE.outline}
            strokeWidth={6}
            strokeLinejoin="round"
          />
          <path
            d="M -38 -18 Q -32 -32 -18 -28"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={6}
            strokeLinecap="round"
            opacity={0.75}
          />
          {/* Cute tiny spirit eyes on whole heart! */}
          {mode === "golden" ? (
            <g stroke={PALETTE.outline} strokeWidth={4.5} strokeLinecap="round" fill="none">
              <path d="M -22 0 Q -15 -8 -8 0" />
              <path d="M 8 0 Q 15 -8 22 0" />
              <path d="M -7 12 Q 0 18 7 12" />
            </g>
          ) : (
            <g>
              <circle cx={-15} cy={2} r={4.5} fill={PALETTE.outline} />
              <circle cx={15} cy={2} r={4.5} fill={PALETTE.outline} />
              <path d="M -6 14 Q 0 10 6 14" fill="none" stroke={PALETTE.outline} strokeWidth={4} strokeLinecap="round" />
            </g>
          )}
        </g>
      )}

      {/* Golden Kintsugi Repair Seam when healing! */}
      {isHealing && (
        <path
          d="M 0 -22 L -5 -6 L 6 12 L -6 32 L 0 60"
          fill="none"
          stroke="#FFF2A8"
          strokeWidth={7 * (0.4 + healProgress * 0.8)}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.95}
        />
      )}

      {/* Orbiting tiny sparkles */}
      {[0, 1, 2].map((idx) => {
        const ang = t * 1.4 + (idx * Math.PI * 2) / 3;
        const sx = Math.cos(ang) * 72;
        const sy = Math.sin(ang) * 52;
        const sr = 5 + Math.sin(t * 5 + idx) * 2;
        return (
          <path
            key={idx}
            d={`M ${sx} ${sy - sr} Q ${sx} ${sy} ${sx + sr} ${sy} Q ${sx} ${sy} ${sx} ${sy + sr} Q ${sx} ${sy} ${sx - sr} ${sy} Z`}
            fill="#FFF7D6"
            opacity={0.85}
          />
        );
      })}
    </g>
  );
};
