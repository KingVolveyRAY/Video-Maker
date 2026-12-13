import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { CODE_LINES, getLineText } from "../data/script";
import {
  BREADCRUMB_HEIGHT,
  CHAR_WIDTH,
  CODE_PAD_LEFT,
  CODE_PAD_TOP,
  EDITOR_WIDTH,
  GUTTER_WIDTH,
  LINE_HEIGHT,
  TITLEBAR_HEIGHT,
} from "./CodeEditorWindow";

const WINDOW_CENTER_X = EDITOR_WIDTH / 2; // 440
const WINDOW_HEIGHT = 988;
const WINDOW_CENTER_Y = WINDOW_HEIGHT / 2; // 494

// Target visual center inside IG Story safe zone (between y=250 top UI and y=1590 equalizer HUD)
// Raw canvas center is y=960 -> shifting -65px puts active lyric right at y=895px (golden IG Story center!)
const IG_STORY_Y_OFFSET = -65;

/**
 * Pure continuous floating-point focus coordinate (NO Math.floor stepping!).
 * Follows the active typed character across every line smoothly.
 */
function continuousFocusPoint(f: number): { x: number; y: number } {
  const clamped = Math.max(0, Math.min(900, f));

  // Find active non-empty line (skip blank lines so camera never dips onto empty rows)
  let activeIdx = 0;
  let colFloat = 0;

  for (let i = 0; i < CODE_LINES.length; i++) {
    const line = CODE_LINES[i];
    const fullLen = getLineText(line).length;
    if (fullLen === 0) continue;

    if (clamped >= line.startFrame) {
      activeIdx = i;
      if (line.endFrame <= line.startFrame) {
        colFloat = fullLen;
      } else {
        const rawProgress = Math.max(
          0,
          Math.min(1, (clamped - line.startFrame) / (line.endFrame - line.startFrame)),
        );
        // Smooth S-curve along the line so horizontal pan eases gently at start & end
        const easedProgress =
          rawProgress * rawProgress * (3 - 2 * rawProgress);
        colFloat = easedProgress * fullLen;
      }
    }
  }

  // Smooth horizontal tracking within comfortable reading window (so both code & popup stay cleanly framed)
  const caretX = GUTTER_WIDTH + CODE_PAD_LEFT + colFloat * CHAR_WIDTH;
  const targetX = Math.max(255, Math.min(540, caretX - 25));

  // Vertical focus slightly below the active line so IntelliSense popups underneath are centered nicely
  const rowY =
    TITLEBAR_HEIGHT +
    BREADCRUMB_HEIGHT +
    CODE_PAD_TOP +
    activeIdx * LINE_HEIGHT +
    LINE_HEIGHT * 0.7;
  const targetY = Math.max(210, Math.min(890, rowY + 36));

  return { x: targetX, y: targetY };
}

/**
 * Wide step-1 Gaussian temporal kernel (sigma = 11 frames, radius = 28 frames).
 * Mathematically C-smooth across every single frame:
 * - Zero odd/even frame jitter (step = 1)
 * - Zero stair-stepping (continuous float input)
 * - Silky motion-control dolly arc between the end of one line and start of the next!
 */
function silkyCameraTarget(frame: number): { x: number; y: number } {
  const radius = 28;
  const sigma = 11.5;
  const twoSigmaSq = 2 * sigma * sigma;

  let sumX = 0;
  let sumY = 0;
  let weightTotal = 0;

  for (let offset = -radius; offset <= radius; offset += 1) {
    const w = Math.exp(-(offset * offset) / twoSigmaSq);
    const pt = continuousFocusPoint(frame + offset);
    sumX += pt.x * w;
    sumY += pt.y * w;
    weightTotal += w;
  }

  return {
    x: sumX / weightTotal,
    y: sumY / weightTotal,
  };
}

export const CameraStage: React.FC<{
  readonly children: React.ReactNode;
}> = ({ children }) => {
  const frame = useCurrentFrame();

  // Dynamic cinematic zoom choreography synced to Die For You chorus:
  // - 0..40 (0–1.3s): Smooth punch-in from medium (1.24) to close-up (1.52) on chorus drop ("UH!")
  // - 40..445 (1.3–14.8s): Intimate dynamic close-up tracking lines 4–7 (1.52 -> 1.56)
  // - 445..565 (14.8–18.8s): Dramatic close-up push on "The distance and the time between us" (1.64)
  // - 565..745 (18.8–24.8s): Intimate climax glide through "never change my mind" -> "dieFor(you)" (1.62 -> 1.56)
  // - 745..842 (24.8–28.1s): Signature dramatic zoom-out (1.56 -> 0.98) revealing full code card in IG Story safe zone!
  // - 842..900 (28.1–30.0s): Gentle settle (0.98 -> 1.03) highlighting "❤️ Die For You — The Weeknd"
  const zoom = interpolate(
    frame,
    [0, 40, 240, 445, 565, 745, 842, 900],
    [1.24, 1.52, 1.55, 1.52, 1.64, 1.58, 0.98, 1.03],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.37, 0, 0.63, 1),
    },
  );

  // Smoothly blend from close-up lyric tracking -> full-card IG Story safe-zone overview on finale
  const zoomOutBlend = interpolate(frame, [742, 838], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 1, 0.5, 1),
  });

  const tracked = silkyCameraTarget(frame);

  // Full card center when zoomed out
  const focusX = tracked.x * (1 - zoomOutBlend) + WINDOW_CENTER_X * zoomOutBlend;
  const focusY = tracked.y * (1 - zoomOutBlend) + WINDOW_CENTER_Y * zoomOutBlend;

  const panX = (WINDOW_CENTER_X - focusX) * zoom;
  const panY = (WINDOW_CENTER_Y - focusY) * zoom + IG_STORY_Y_OFFSET;

  // Expressive yet ultra-smooth 3D editorial tilt (pure keyframed curves — zero sinusoidal wobble/jitter!)
  const rotateZ = interpolate(
    frame,
    [0, 240, 560, 745, 842, 900],
    [-5.6, -4.4, -5.2, -3.8, -1.8, -1.4],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.37, 0, 0.63, 1),
    },
  );

  const rotateY = interpolate(
    frame,
    [0, 220, 480, 720, 842, 900],
    [-4.8, 2.8, -3.4, 2.0, -0.8, 0.0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.37, 0, 0.63, 1),
    },
  );

  const rotateX = interpolate(
    frame,
    [0, 380, 745, 842, 900],
    [4.8, 3.6, 3.0, 1.2, 0.6],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.37, 0, 0.63, 1),
    },
  );

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        perspective: 1500,
      }}
    >
      <div
        style={{
          transformStyle: "preserve-3d",
          transform: `translate3d(${panX.toFixed(3)}px, ${panY.toFixed(3)}px, 0px) scale(${zoom.toFixed(5)}) rotateX(${rotateX.toFixed(4)}deg) rotateY(${rotateY.toFixed(4)}deg) rotateZ(${rotateZ.toFixed(4)}deg)`,
          willChange: "transform",
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
