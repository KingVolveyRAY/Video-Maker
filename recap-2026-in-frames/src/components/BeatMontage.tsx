import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { MEDIA } from "../data/mediaCatalog";
import {
  DROP_FRAME,
  MONTAGE_CUES,
  OUTRO_START_FRAME,
  TOTAL_FRAMES,
  type MontageCue,
} from "../data/montageSchedule";

const GRADE_FILTERS: Record<MontageCue["grade"], string> = {
  warm: "contrast(1.13) saturate(1.16) sepia(0.14) brightness(0.92)",
  teal: "contrast(1.15) saturate(1.10) hue-rotate(-5deg) brightness(0.90)",
  golden: "contrast(1.12) saturate(1.22) sepia(0.18) brightness(0.93)",
  cinema: "contrast(1.16) saturate(1.06) brightness(0.90)",
};

const GRADE_TINTS: Record<MontageCue["grade"], string> = {
  warm: "linear-gradient(180deg, rgba(255, 140, 60, 0.14) 0%, rgba(12, 16, 30, 0.28) 100%)",
  teal: "linear-gradient(180deg, rgba(28, 168, 198, 0.16) 0%, rgba(16, 10, 26, 0.30) 100%)",
  golden: "linear-gradient(180deg, rgba(255, 194, 78, 0.15) 0%, rgba(28, 12, 8, 0.26) 100%)",
  cinema: "linear-gradient(180deg, rgba(72, 118, 196, 0.12) 0%, rgba(8, 6, 16, 0.30) 100%)",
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
 * Find how many consecutive frames the same mediaId has been active in the same column slot
 * so live videos continue playing smoothly without resetting when a neighboring column flips!
 */
function getRunStartFrame(cueIndex: number, colIdx: number, mediaId: string): number {
  let start = MONTAGE_CUES[cueIndex].start;
  for (let i = cueIndex - 1; i >= 0; i--) {
    const prev = MONTAGE_CUES[i];
    if (prev.layout === MONTAGE_CUES[cueIndex].layout && prev.items[colIdx] === mediaId) {
      start = prev.start;
    } else {
      break;
    }
  }
  return start;
}

/**
 * Act 3 (13.52s - 25.95s, f811 - f1557):
 *   71 hyper-fast beat-locked cues packed with 26 REAL MOVING 60FPS USER VIDEOS + highlight photos
 *   across full-frame, 2-column, and staggered 3-column vertical triptych splits.
 *
 * Act 4 (25.95s - 28.10s, f1557 - f1686):
 *   LIVE MOVING CROWD VIDEO (v21 - OASE III PTKIN 2026 cheering crowd!) smoothly pulling out of focus
 *   into creamy moving bokeh lights and fading cleanly to black beneath "Thank YOU".
 */
export const BeatMontage: React.FC = () => {
  const frame = useCurrentFrame();

  if (frame < DROP_FRAME) {
    return null;
  }

  // ACT 4: Live Moving Crowd Video Defocusing Into Creamy Bokeh (f1557 - f1686)
  if (frame >= OUTRO_START_FRAME) {
    const local = frame - OUTRO_START_FRAME;
    const totalOutro = TOTAL_FRAMES - OUTRO_START_FRAME;

    const blurPx = interpolate(local, [16, totalOutro - 18], [0, 30], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });

    const zoomScale = interpolate(local, [0, totalOutro], [1.03, 1.13], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    });

    const brightness = interpolate(local, [22, totalOutro - 8], [0.96, 0.14], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    });

    const bgOpacity = interpolate(local, [totalOutro - 30, totalOutro - 4], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.quad),
    });

    return (
      <AbsoluteFill style={{ backgroundColor: "#000000", overflow: "hidden" }}>
        <AbsoluteFill style={{ opacity: bgOpacity }}>
          <Sequence from={OUTRO_START_FRAME} layout="none">
            <OffthreadVideo
              src={staticFile("clips/v21.mp4")}
              muted
              startFrom={30}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 52%",
                transform: `scale(${zoomScale.toFixed(4)})`,
                filter: `blur(${blurPx.toFixed(2)}px) contrast(1.14) saturate(1.22) sepia(0.12) brightness(${brightness.toFixed(3)})`,
              }}
            />
          </Sequence>
          <AbsoluteFill
            style={{
              background:
                "radial-gradient(ellipse 75% 75% at 50% 50%, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.74) 100%)",
            }}
          />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // ACT 3: Active beat-locked live video + photo montage cue (f811 - f1556)
  const cueIndex = MONTAGE_CUES.findIndex(
    (c) => frame >= c.start && frame < c.end,
  );
  const safeIdx = cueIndex >= 0 ? cueIndex : MONTAGE_CUES.length - 1;
  const cue = MONTAGE_CUES[safeIdx];
  const localFrame = frame - cue.start;
  const duration = Math.max(1, cue.end - cue.start);
  const progress = Math.min(1, Math.max(0, localFrame / duration));
  const flexes = getColumnFlexes(cue.layout);

  // Crisp 5-frame orchestral drop exposure punch at f811
  const dropExposure = interpolate(frame, [DROP_FRAME, DROP_FRAME + 6], [1.26, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const dropPunchScale = interpolate(frame, [DROP_FRAME, DROP_FRAME + 10], [1.06, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#040407",
        overflow: "hidden",
        transform: `scale(${dropPunchScale.toFixed(4)})`,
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
        {cue.items.map((mediaId, colIdx) => {
          const item = MEDIA[mediaId];
          const flex = flexes[colIdx] ?? 1;
          const isNarrowVertical =
            cue.layout === "triptych" ||
            (cue.layout === "split-1-2" && colIdx === 0) ||
            (cue.layout === "split-2-1" && colIdx === 1);

          const focal = isNarrowVertical ? item.verticalFocal : item.focal;
          const zoomIn = (safeIdx + colIdx) % 2 === 0;
          const panelScale = zoomIn
            ? 1.02 + progress * 0.05
            : 1.07 - progress * 0.04;

          const runStart = getRunStartFrame(safeIdx, colIdx, mediaId);
          const baseOffset = item.defaultStartFrame ?? 12;
          // Shift later appearances of the same clip to show fresh action while staying safely inside clip length
          const repeatBoost = safeIdx > 38 ? 50 : 0;
          const clipStartFrom = baseOffset + repeatBoost;

          return (
            <div
              key={`${runStart}-${colIdx}-${mediaId}`}
              style={{
                flex,
                position: "relative",
                height: "100%",
                overflow: "hidden",
                backgroundColor: "#06060a",
              }}
            >
              {item.kind === "video" ? (
                <Sequence from={runStart} layout="none">
                  <OffthreadVideo
                    src={staticFile(item.src)}
                    muted
                    startFrom={clipStartFrom}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: focal,
                      transform: `scale(${panelScale.toFixed(4)})`,
                      filter: `${GRADE_FILTERS[cue.grade]} brightness(${dropExposure.toFixed(3)})`,
                    }}
                  />
                </Sequence>
              ) : (
                <Img
                  src={staticFile(item.src)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: focal,
                    transform: `scale(${panelScale.toFixed(4)})`,
                    filter: `${GRADE_FILTERS[cue.grade]} brightness(${dropExposure.toFixed(3)})`,
                  }}
                />
              )}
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

      {/* Cinema vignette & subtle contrast support under "Thank YOU" */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 82% 82% at 50% 50%, rgba(0, 0, 0, 0.16) 0%, rgba(0, 0, 0, 0.05) 44%, rgba(0, 0, 0, 0.54) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
