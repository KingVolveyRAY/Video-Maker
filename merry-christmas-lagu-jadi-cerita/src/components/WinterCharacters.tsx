import React from "react";
import { blinkScaleY, breatheY, swayDeg, WINTER } from "../utils/motion";

export type WinterEmotion =
  | "exhausted"
  | "melancholy"
  | "scared"
  | "crying"
  | "determined"
  | "peaceful"
  | "radiant"
  | "smugCold"
  | "lonely";

export type NoelPose = "stand" | "walk" | "run" | "holdTicket" | "tapPhone" | "wave";

const STROKE = 6.5;

const WinterFace: React.FC<{
  emotion: WinterEmotion;
  frame: number;
  fps: number;
  gazeX?: number;
  gazeY?: number;
  showTear?: boolean;
  blinkOffset?: number;
}> = ({ emotion, frame, fps, gazeX = 0, gazeY = 0, showTear = false, blinkOffset = 0.8 }) => {
  const blink = blinkScaleY(frame, fps, 3.3, blinkOffset);
  const t = frame / fps;
  const tearCycle = (t * 0.7) % 1;
  const tearY = tearCycle * 42;
  const tearOp = tearCycle > 0.82 ? (1 - tearCycle) / 0.18 : 1;

  const isRadiant = emotion === "radiant";
  const isPeaceful = emotion === "peaceful";
  const isScared = emotion === "scared";
  const isExhausted = emotion === "exhausted";
  const isSmug = emotion === "smugCold";

  return (
    <g transform={`translate(${gazeX}, ${gazeY})`}>
      {/* Rosy winter-chill cheeks */}
      <ellipse
        cx={-48}
        cy={18}
        rx={15}
        ry={8.5}
        fill={WINTER.blush}
        opacity={isRadiant ? 0.92 : isSmug ? 0.35 : 0.72}
      />
      <ellipse
        cx={48}
        cy={18}
        rx={15}
        ry={8.5}
        fill={WINTER.blush}
        opacity={isRadiant ? 0.92 : isSmug ? 0.35 : 0.72}
      />

      {/* EYES */}
      {isRadiant ? (
        <g stroke={WINTER.outline} strokeWidth={6} strokeLinecap="round" fill="none">
          <path d="M -42 2 Q -29 -15 -16 2" />
          <path d="M 16 2 Q 29 -15 42 2" />
        </g>
      ) : isPeaceful ? (
        <g stroke={WINTER.outline} strokeWidth={5.8} strokeLinecap="round" fill="none">
          <path d="M -41 -2 Q -29 10 -17 -2" />
          <path d="M 17 -2 Q 29 10 41 -2" />
        </g>
      ) : (
        <g>
          <g transform={`translate(-29, -2) scale(1, ${isScared ? 1 : blink})`}>
            <ellipse cx={0} cy={0} rx={isScared ? 11.5 : 9.5} ry={isScared ? 13 : 11.5} fill={WINTER.outline} />
            <circle cx={-3} cy={-4} r={3.5} fill="#FFFFFF" />
            {isSmug && <rect x={-14} y={-16} width={28} height={11} fill={WINTER.skin} />}
          </g>
          <g transform={`translate(29, -2) scale(1, ${isScared ? 1 : blink})`}>
            <ellipse cx={0} cy={0} rx={isScared ? 11.5 : 9.5} ry={isScared ? 13 : 11.5} fill={WINTER.outline} />
            <circle cx={-3} cy={-4} r={3.5} fill="#FFFFFF" />
            {isSmug && <rect x={-14} y={-16} width={28} height={11} fill={WINTER.skin} />}
          </g>
          {/* Exhausted under-eye tint */}
          {isExhausted && (
            <g stroke="#9B8CA6" strokeWidth={3.5} strokeLinecap="round" fill="none" opacity={0.75}>
              <path d="M -38 14 Q -29 18 -20 14" />
              <path d="M 20 14 Q 29 18 38 14" />
            </g>
          )}
        </g>
      )}

      {/* EYEBROWS */}
      {(emotion === "melancholy" || emotion === "crying" || emotion === "lonely" || isExhausted) && (
        <g stroke={WINTER.outline} strokeWidth={5} strokeLinecap="round" fill="none">
          <path d="M -43 -18 Q -31 -22 -18 -26" />
          <path d="M 43 -18 Q 31 -22 18 -26" />
        </g>
      )}
      {isScared && (
        <g stroke={WINTER.outline} strokeWidth={5.2} strokeLinecap="round" fill="none">
          <path d="M -44 -26 Q -29 -34 -16 -24" />
          <path d="M 16 -24 Q 29 -34 44 -26" />
        </g>
      )}
      {isSmug && (
        <g stroke={WINTER.outline} strokeWidth={5.5} strokeLinecap="round" fill="none">
          <path d="M -43 -18 L -16 -14" />
          <path d="M 16 -14 L 43 -22" />
        </g>
      )}
      {emotion === "determined" && (
        <g stroke={WINTER.outline} strokeWidth={5.4} strokeLinecap="round" fill="none">
          <path d="M -42 -21 Q -29 -24 -16 -19" />
          <path d="M 16 -19 Q 29 -24 42 -21" />
        </g>
      )}

      {/* MOUTH */}
      {isRadiant && (
        <g>
          <path
            d="M -18 22 Q 0 43 18 22 Z"
            fill="#E97B8D"
            stroke={WINTER.outline}
            strokeWidth={5.2}
            strokeLinejoin="round"
          />
          <path d="M -9 31 Q 0 36 9 31" fill="none" stroke="#FFC2CE" strokeWidth={3.5} strokeLinecap="round" />
        </g>
      )}
      {(isPeaceful || emotion === "determined") && (
        <path
          d={isPeaceful ? "M -14 23 Q 0 34 14 23" : "M -12 26 Q 0 29 12 25"}
          fill="none"
          stroke={WINTER.outline}
          strokeWidth={5.2}
          strokeLinecap="round"
        />
      )}
      {isSmug && (
        <path d="M -10 26 Q 5 29 16 20" fill="none" stroke={WINTER.outline} strokeWidth={5.2} strokeLinecap="round" />
      )}
      {(emotion === "melancholy" || emotion === "lonely" || isExhausted || emotion === "crying") && (
        <path
          d="M -13 30 Q 0 21 13 30"
          fill="none"
          stroke={WINTER.outline}
          strokeWidth={5.2}
          strokeLinecap="round"
        />
      )}
      {isScared && (
        <ellipse cx={0} cy={29} rx={10} ry={12} fill="#E57A8D" stroke={WINTER.outline} strokeWidth={5.2} />
      )}

      {/* TEARDROPS */}
      {(showTear || emotion === "crying") && (
        <g>
          <path
            d="M -33 12 C -33 12 -43 27 -33 34 C -23 27 -33 12 -33 12 Z"
            fill={WINTER.tear}
            stroke={WINTER.outline}
            strokeWidth={3.5}
            strokeLinejoin="round"
            transform={`translate(0, ${Math.sin(t * 2.6) * 1.5})`}
          />
          <circle cx={-35.5} cy={25} r={2.2} fill="#FFFFFF" />
          {emotion === "crying" && (
            <g transform={`translate(34, ${12 + tearY})`} opacity={tearOp}>
              <path
                d="M 0 0 C 0 0 -8 12 0 18 C 8 12 0 0 0 0 Z"
                fill={WINTER.tear}
                stroke={WINTER.outline}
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
 * PROTAGONIST — NOEL (Crimson winter parka, cream fur collar, knitted pom-pom beanie, pine scarf)
 */
export const NoelCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  emotion: WinterEmotion;
  pose?: NoelPose;
  facing?: "front" | "left" | "right";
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
  const breath = breatheY(frame, fps, 3.1, 0.02);
  const sway = swayDeg(frame, fps, 4.1, pose === "run" ? 0.6 : 1.7);
  const scarfWave = Math.sin(t * (pose === "run" ? 11 : 3.6)) * (pose === "run" ? 16 : 9);
  const runLean = pose === "run" ? 12 : 0;
  const legSwing =
    pose === "run"
      ? Math.sin(t * 14) * 42
      : pose === "walk"
        ? Math.sin(t * 7.5) * 22
        : 0;
  const runBounce = pose === "run" ? Math.abs(Math.sin(t * 14)) * -18 : 0;
  const waveAngle = pose === "wave" ? -128 + Math.sin(t * 7.5) * 20 : 0;
  const dirFlip = facing === "left" ? -1 : 1;

  return (
    <g transform={`translate(${x}, ${y + runBounce}) scale(${scale * dirFlip}, ${scale})`} opacity={opacity}>
      <ellipse cx={0} cy={4 - runBounce * 0.6} rx={58} ry={13} fill="#0D0818" opacity={0.34} />

      <g transform={`rotate(${sway + runLean}) scale(1, ${breath})`}>
        {/* LEGS + COZY WINTER BOOTS */}
        <g transform={`translate(-22, -74) rotate(${legSwing})`}>
          <rect x={-11} y={0} width={22} height={60} rx={11} fill="#2F2940" stroke={WINTER.outline} strokeWidth={STROKE} />
          <ellipse cx={-3} cy={62} rx={22} ry={14} fill="#5C3B34" stroke={WINTER.outline} strokeWidth={STROKE} />
          <rect x={-15} y={48} width={28} height={11} rx={5} fill={WINTER.cream} stroke={WINTER.outline} strokeWidth={4} />
        </g>
        <g transform={`translate(22, -74) rotate(${-legSwing})`}>
          <rect x={-11} y={0} width={22} height={60} rx={11} fill="#2F2940" stroke={WINTER.outline} strokeWidth={STROKE} />
          <ellipse cx={4} cy={62} rx={22} ry={14} fill="#5C3B34" stroke={WINTER.outline} strokeWidth={STROKE} />
          <rect x={-13} y={48} width={28} height={11} rx={5} fill={WINTER.cream} stroke={WINTER.outline} strokeWidth={4} />
        </g>

        {/* FLUTTERING PINE-GREEN & GOLD SCARF TAIL */}
        <path
          d={`M 24 -184 Q ${62 + scarfWave * 0.8} ${-160 + scarfWave * 0.4} ${82 + scarfWave} ${-116 + scarfWave * 0.6} L ${58 + scarfWave} ${-106 + scarfWave * 0.6} Q ${40 + scarfWave * 0.5} -146 12 -168 Z`}
          fill={WINTER.pineDark}
          stroke={WINTER.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />

        {/* LEFT ARM */}
        <g
          transform={
            pose === "holdTicket"
              ? "translate(-46, -168) rotate(-26)"
              : pose === "run"
                ? `translate(-46, -168) rotate(${-legSwing * 0.9})`
                : `translate(-46, -168) rotate(${18 - legSwing * 0.7})`
          }
        >
          <rect x={-12} y={-4} width={24} height={76} rx={12} fill={WINTER.crimson} stroke={WINTER.outline} strokeWidth={STROKE} />
          {/* Cozy cream mitten */}
          <circle cx={0} cy={75} r={14} fill={WINTER.cream} stroke={WINTER.outline} strokeWidth={STROKE} />
        </g>

        {/* CRIMSON WINTER PARKA TORSO */}
        <path
          d="M -42 -184 C -50 -184 -62 -140 -64 -74 C -64 -64 -48 -58 0 -58 C 48 -58 64 -64 64 -74 C 62 -140 50 -184 42 -184 Z"
          fill={WINTER.crimson}
          stroke={WINTER.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        {/* Cozy cream fur bottom hem & center parka placket */}
        <path
          d="M -62 -76 Q 0 -68 62 -76 L 64 -64 Q 0 -54 -64 -64 Z"
          fill={WINTER.cream}
          stroke={WINTER.outline}
          strokeWidth={5}
        />
        <line x1={0} y1={-172} x2={0} y2={-72} stroke={WINTER.crimsonDark} strokeWidth={5} />
        <circle cx={-10} cy={-140} r={4.5} fill={WINTER.gold} stroke={WINTER.outline} strokeWidth={2.5} />
        <circle cx={-10} cy={-114} r={4.5} fill={WINTER.gold} stroke={WINTER.outline} strokeWidth={2.5} />

        {/* RIGHT ARM */}
        <g
          transform={
            pose === "wave"
              ? `translate(46, -168) rotate(${waveAngle})`
              : pose === "holdTicket"
                ? "translate(46, -168) rotate(-84)"
                : pose === "tapPhone"
                  ? "translate(46, -168) rotate(-52)"
                  : pose === "run"
                    ? `translate(46, -168) rotate(${legSwing * 0.9})`
                    : `translate(46, -168) rotate(${-18 + legSwing * 0.7})`
          }
        >
          <rect x={-12} y={-4} width={24} height={76} rx={12} fill={WINTER.crimson} stroke={WINTER.outline} strokeWidth={STROKE} />
          <circle cx={0} cy={75} r={14} fill={WINTER.cream} stroke={WINTER.outline} strokeWidth={STROKE} />
        </g>

        {/* STRIPED PINE-GREEN & GOLD KNIT SCARF */}
        <rect x={-50} y={-198} width={100} height={31} rx={15} fill={WINTER.pine} stroke={WINTER.outline} strokeWidth={STROKE} />
        <line x1={-24} y1={-195} x2={-20} y2={-170} stroke={WINTER.gold} strokeWidth={5.5} strokeLinecap="round" />
        <line x1={20} y1={-195} x2={24} y2={-170} stroke={WINTER.gold} strokeWidth={5.5} strokeLinecap="round" />
        <path
          d={`M -34 -170 L -8 -170 L ${-5 + scarfWave * 0.25} -122 Q -18 -114 -34 -122 Z`}
          fill={WINTER.pine}
          stroke={WINTER.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        <line x1={-31} y1={-136} x2={-9} y2={-136} stroke={WINTER.gold} strokeWidth={5} strokeLinecap="round" />

        {/* HEAD + COZY POM-POM WINTER BEANIE */}
        <g transform={`translate(0, -254) rotate(${headTiltDeg + sway * 0.5})`}>
          <circle cx={-82} cy={4} r={13} fill={WINTER.skin} stroke={WINTER.outline} strokeWidth={STROKE} />
          <circle cx={82} cy={4} r={13} fill={WINTER.skin} stroke={WINTER.outline} strokeWidth={STROKE} />
          <ellipse cx={0} cy={0} rx={84} ry={76} fill={WINTER.skin} stroke={WINTER.outline} strokeWidth={STROKE} />
          <path d="M -70 36 Q 0 74 70 36 Q 48 72 0 72 Q -48 72 -70 36 Z" fill="#F0DCD4" opacity={0.5} />

          <WinterFace
            emotion={emotion}
            frame={frame}
            fps={fps}
            gazeX={gazeX}
            gazeY={gazeY}
            showTear={showTear}
          />

          {/* Soft chestnut bangs peeking under beanie */}
          <path
            d="M -84 -10 C -80 -44 -48 -56 0 -52 C 48 -56 80 -44 84 -10 C 70 -26 50 -36 28 -26 C 14 -38 -14 -38 -28 -26 C -50 -36 -70 -26 -84 -10 Z"
            fill={WINTER.noelHair}
            stroke={WINTER.outline}
            strokeWidth={STROKE}
            strokeLinejoin="round"
          />

          {/* Knitted Crimson Winter Beanie Dome */}
          <path
            d="M -84 -32 C -82 -96 -42 -124 0 -124 C 42 -124 82 -96 84 -32 Z"
            fill={WINTER.crimson}
            stroke={WINTER.outline}
            strokeWidth={STROKE}
            strokeLinejoin="round"
          />
          {/* Beanie knit rib lines */}
          <path d="M -38 -112 Q -46 -75 -44 -36" fill="none" stroke={WINTER.crimsonDark} strokeWidth={4.5} strokeLinecap="round" opacity={0.65} />
          <path d="M 0 -122 L 0 -36" fill="none" stroke={WINTER.crimsonDark} strokeWidth={4.5} strokeLinecap="round" opacity={0.65} />
          <path d="M 38 -112 Q 46 -75 44 -36" fill="none" stroke={WINTER.crimsonDark} strokeWidth={4.5} strokeLinecap="round" opacity={0.65} />

          {/* Fluffy Cream Ribbed Beanie Cuff */}
          <rect
            x={-90}
            y={-52}
            width={180}
            height={30}
            rx={15}
            fill={WINTER.cream}
            stroke={WINTER.outline}
            strokeWidth={STROKE}
          />
          {/* Fluffy Pom-Pom on top */}
          <circle cx={0} cy={-136} r={22} fill={WINTER.cream} stroke={WINTER.outline} strokeWidth={STROKE} />
        </g>
      </g>
    </g>
  );
};

/**
 * EX / ANTAGONIST — "GOLDEN BOY"
 * Bright tousled golden hair + amber trench coat; halo shines bright when smug, dims coldly when left alone!
 */
export const GoldenBoyCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  emotion: "smugCold" | "lonely";
  frame: number;
  fps: number;
  haloStrength?: number;
  opacity?: number;
}> = ({ x, y, scale = 1, emotion, frame, fps, haloStrength = 0.7, opacity = 1 }) => {
  const breath = breatheY(frame, fps, 3.4, 0.018, 1.5);
  const sway = swayDeg(frame, fps, 4.5, 1.3, 0.9);
  const isLonely = emotion === "lonely";

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      <ellipse cx={0} cy={4} rx={56} ry={13} fill="#0D0818" opacity={0.32} />

      {/* Iconic Golden Boy aura halo (dims coldly when lonely!) */}
      {haloStrength > 0.05 && (
        <circle
          cx={0}
          cy={-230}
          r={138}
          fill={isLonely ? "#B89A68" : "#FFE082"}
          opacity={0.28 * haloStrength}
        />
      )}

      <g transform={`rotate(${sway}) scale(1, ${breath})`}>
        {/* Legs */}
        <rect x={-32} y={-76} width={22} height={66} rx={11} fill="#363242" stroke={WINTER.outline} strokeWidth={STROKE} />
        <rect x={10} y={-76} width={22} height={66} rx={11} fill="#363242" stroke={WINTER.outline} strokeWidth={STROKE} />
        <ellipse cx={-23} cy={-8} rx={21} ry={12} fill="#4A3832" stroke={WINTER.outline} strokeWidth={STROKE} />
        <ellipse cx={23} cy={-8} rx={21} ry={12} fill="#4A3832" stroke={WINTER.outline} strokeWidth={STROKE} />

        {/* Arms */}
        <g transform={`translate(-46, -172) rotate(${isLonely ? 10 : 24})`}>
          <rect x={-11} y={-4} width={22} height={78} rx={11} fill={WINTER.goldenCoat} stroke={WINTER.outline} strokeWidth={STROKE} />
          <circle cx={0} cy={76} r={12} fill={WINTER.skin} stroke={WINTER.outline} strokeWidth={STROKE} />
        </g>
        <g transform={`translate(46, -172) rotate(${isLonely ? -10 : -24})`}>
          <rect x={-11} y={-4} width={22} height={78} rx={11} fill={WINTER.goldenCoat} stroke={WINTER.outline} strokeWidth={STROKE} />
          <circle cx={0} cy={76} r={12} fill={WINTER.skin} stroke={WINTER.outline} strokeWidth={STROKE} />
        </g>

        {/* Golden-amber winter trench coat */}
        <path
          d="M -42 -192 C -50 -192 -60 -148 -62 -74 C -62 -64 -48 -60 0 -60 C 48 -60 62 -64 62 -74 C 60 -148 50 -192 42 -192 Z"
          fill={isLonely ? "#9E8458" : WINTER.goldenCoat}
          stroke={WINTER.outline}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        {/* Lapels + dark turtleneck */}
        <path d="M -22 -192 L 0 -138 L 22 -192 Z" fill="#2A2638" stroke={WINTER.outline} strokeWidth={5} strokeLinejoin="round" />

        {/* HEAD */}
        <g transform={`translate(0, -260) rotate(${isLonely ? -8 : 3})`}>
          <circle cx={-80} cy={4} r={13} fill={WINTER.skin} stroke={WINTER.outline} strokeWidth={STROKE} />
          <circle cx={80} cy={4} r={13} fill={WINTER.skin} stroke={WINTER.outline} strokeWidth={STROKE} />
          <ellipse cx={0} cy={0} rx={82} ry={75} fill={WINTER.skin} stroke={WINTER.outline} strokeWidth={STROKE} />

          <WinterFace
            emotion={emotion}
            frame={frame}
            fps={fps}
            gazeY={isLonely ? 6 : 0}
            blinkOffset={1.9}
          />

          {/* Tousled Golden-Blonde Hair */}
          <path
            d="M -84 -6 C -88 -68 -48 -98 2 -96 C 56 -94 90 -62 84 -6 C 72 -32 48 -46 20 -36 C -4 -44 -34 -52 -56 -32 C -70 -26 -78 -18 -84 -6 Z"
            fill={isLonely ? "#C9A55A" : WINTER.goldenHair}
            stroke={WINTER.outline}
            strokeWidth={STROKE}
            strokeLinejoin="round"
          />
          <path
            d="M -36 -68 Q 0 -80 34 -68"
            fill="none"
            stroke="#FFF2B8"
            strokeWidth={5.5}
            strokeLinecap="round"
            opacity={isLonely ? 0.35 : 0.8}
          />
        </g>
      </g>
    </g>
  );
};
