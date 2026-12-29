import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { DROP_FRAME } from "../data/montageSchedule";

/**
 * True-VFX Act 3 & Act 4 (13.52s - 28.10s, frames 811..1686):
 * Plays the pixel-accurate OpenCV/NumPy optical VFX stream containing:
 *   - 93 continuous L -> M -> R rolling-shutter waves (282 column flips @ 22.8 flips/sec!)
 *   - 1-frame vertical shutter blur + zoom snap on every column flip
 *   - RGB chromatic aberration kicks + flash exposure hits on orchestral bass drops
 *   - Teal-and-Orange concert cinema LUT + optical highlight bloom/halation + 35mm grain
 *   - True circular-aperture lens bokeh outro on live cheering crowd video (v21)
 */
export const BeatMontage: React.FC = () => {
  const frame = useCurrentFrame();

  if (frame < DROP_FRAME) {
    return null;
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000", overflow: "hidden" }}>
      <Sequence from={DROP_FRAME} layout="none">
        <OffthreadVideo
          src={staticFile("vfx/act3_act4_shutter_wave_60fps.mp4")}
          muted
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
