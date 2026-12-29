import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { PHOTOS } from "../data/photos";
import {
  DROP_FRAME,
  MONTAGE_CUES,
  OUTRO_START_FRAME,
  TOTAL_FRAMES,
  type MontageCue,
} from "../data/montageSchedule";

const GRADE_FILTERS: Record<MontageCue["grade"], string> = {
  warm: "contrast(1.12) saturate(1.16) sepia(0.14) brightness(0.92)",
  teal: "contrast(1.14) saturate(1.10) hue-rotate(-5deg) brightness(0.91)",
  golden: "contrast(1.10) saturate(1.20) sepia(0.18) brightness(0.94)",
  cinema: "contrast(1.15) saturate(1.06) brightness(0.90)",
};

const GRADE_TINTS: Record<MontageCue["grade"], string> = {
  warm: "linear-gradient(180deg, rgba(255, 145, 65, 0.12) 0%, rgba(12, 18, 32, 0.24) 100%)",
  teal: "linear-gradient(180deg, rgba(35, 165, 195, 0.14) 0%, rgba(16, 12, 26, 0.28) 100%)",
  golden: "linear-gradient(180deg, rgba(255, 196, 85, 0.14) 0%, rgba(28, 14, 10, 0.24) 100%)",
  cinema: "linear-gradient(180deg, rgba(80, 120, 190, 0.10) 0%, rgba(10, 8, 16, 0.28) 100%)",
};

function getColumnFlexes(layout: MontageCue["layout"]): readonly number[] {
  switch (layout) {
    case "full":
      return [1];
    case "triptych":
      return [1, 1, 1];
    case "split-1-2":
      return [1, 2];
    case "split-2-1":
      return [2, 1];
    case "split-half":
      return [1, 1];
  }
}

/**
 * Act 3 (13.52s - 25.95s, f811 - f1557):
 *   Beat-locked rapid montage alternating full-frame hero memories,
 *   3-column vertical split triptychs (with staggered independent swaps),
 *   and 2-column 1/3 + 2/3 splits matching reference-2026-in-frames.mp4.
 *
 * Act 4 (25.95s - 28.10s, f1557 - f1686):
 *   Final heartwarming group memory (p02) softly defocuses into creamy bokeh
 *   and dims smoothly into black while "Thank YOU" fades out.
 */
export const BeatMontage: React.FC = () => {
  const frame = useCurrentFrame();

  if (frame < DROP_FRAME) {
    return null;
  }

  // ACT 4: Creamy Bokeh Out-of-Focus Outro (f1557 - f1686)
  if (frame >= OUTRO_START_FRAME) {
    const local = frame - OUTRO_START_FRAME;
    const totalOutro = TOTAL_FRAMES - OUTRO_START_FRAME; // 129 frames (2.15s)

    const blurPx = interpolate(local, [16, totalOutro - 18], [0, 28], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });

    const zoomScale = interpolate(local, [0, totalOutro], [1.03, 1.12], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    });

    const brightness = interpolate(local, [24, totalOutro - 8], [0.95, 0.14], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    });

    const bgOpacity = interpolate(local, [totalOutro - 30, totalOutro - 4], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.quad),
    });

    const finalPhoto = PHOTOS.p02;

    return (
      <AbsoluteFill style={{ backgroundColor: "#000000", overflow: "hidden" }}>
        <AbsoluteFill style={{ opacity: bgOpacity }}>
          <Img
            src={staticFile(finalPhoto.src)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: finalPhoto.focal,
              transform: `scale(${zoomScale})`,
              filter: `blur(${blurPx.toFixed(2)}px) contrast(1.12) saturate(1.18) sepia(0.12) brightness(${brightness.toFixed(3)})`,
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "radial-gradient(ellipse 75% 75% at 50% 50%, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.72) 100%)",
            }}
          />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // ACT 3: Active beat-locked montage cue (f811 - f1556)
  const cueIndex = MONTAGE_CUES.findIndex(
    (c) => frame >= c.start && frame < c.end,
  );
  const cue = cueIndex >= 0 ? MONTAGE_CUES[cueIndex] : MONTAGE_CUES[MONTAGE_CUES.length - 1];
  const localFrame = frame - cue.start;
  const duration = Math.max(1, cue.end - cue.start);
  const progress = Math.min(1, Math.max(0, localFrame / duration));
  const flexes = getColumnFlexes(cue.layout);

  // Clean 4-frame opening boom exposure impact right at f811 (drop hit!)
  const dropExposure = interpolate(frame, [DROP_FRAME, DROP_FRAME + 6], [1.28, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  // Subtle camera punch right on the initial drop frame
  const dropPunchScale = interpolate(frame, [DROP_FRAME, DROP_FRAME + 12], [1.06, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#050508",
        overflow: "hidden",
        transform: `scale(${dropPunchScale})`,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          width: "100%",
          height: "100%",
        }}
      >
        {cue.photos.map((photoId, colIdx) => {
          const photo = PHOTOS[photoId];
          const flex = flexes[colIdx] ?? 1;
          const isNarrowVertical =
            cue.layout === "triptych" ||
            (cue.layout === "split-1-2" && colIdx === 0) ||
            (cue.layout === "split-2-1" && colIdx === 1);

          // Alternate subtle zoom-in vs zoom-out per column for fluid 60fps life
          const zoomIn = (cueIndex + colIdx) % 2 === 0;
          const panelScale = zoomIn
            ? 1.02 + progress * 0.055
            : 1.075 - progress * 0.045;

          const focal = isNarrowVertical ? photo.verticalFocal : photo.focal;

          return (
            <div
              key={`${cue.start}-${colIdx}-${photoId}`}
              style={{
                flex,
                position: "relative",
                height: "100%",
                overflow: "hidden",
                backgroundColor: "#08080c",
              }}
            >
              <Img
                src={staticFile(photo.src)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: focal,
                  transform: `scale(${panelScale.toFixed(4)})`,
                  filter: `${GRADE_FILTERS[cue.grade]} brightness(${dropExposure.toFixed(3)})`,
                }}
              />
              {/* Subtle cinema tint */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: GRADE_TINTS[cue.grade],
                  pointerEvents: "none",
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Subtle cinema dark vignette & center readability support for "Thank YOU" */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 82% 82% at 50% 50%, rgba(0, 0, 0, 0.16) 0%, rgba(0, 0, 0, 0.04) 44%, rgba(0, 0, 0, 0.52) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
