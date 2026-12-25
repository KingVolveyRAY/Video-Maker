import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { ThreeCanvas } from "@remotion/three";
import { getActiveShot, NusantaraWorld3D } from "./three/NusantaraWorld3D";
import { CinematicOverlay } from "./components/CinematicOverlay";

const BG_FILES: Record<"sky" | "citadel" | "deck" | "throne", string> = {
  sky: "bg-sky-clouds.jpg",
  citadel: "bg-nusantara-citadel.jpg",
  deck: "bg-landing-deck.jpg",
  throne: "bg-throne-hall.jpg",
};

/**
 * Dynamic cel-shaded Futuristic Indonesia backdrop with subtle camera-matched parallax zoom/pan
 */
const AnimatedBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nowSec = frame / fps;

  const active = getActiveShot(nowSec);
  const prog = Math.min(1, Math.max(0, (nowSec - active.startSec) / Math.max(0.5, active.endSec - active.startSec)));

  let scale = 1.06;
  let tx = 0;
  let ty = 0;

  if (active.shot === "jet_formation") {
    scale = interpolate(prog, [0, 1], [1.05, 1.13], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    tx = interpolate(prog, [0, 1], [28, -28], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  } else if (active.shot === "jet_closeup") {
    scale = interpolate(prog, [0, 1], [1.14, 1.2], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    ty = interpolate(prog, [0, 1], [-12, 16], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  } else if (active.shot === "citadel_approach") {
    scale = interpolate(prog, [0, 1], [1.02, 1.18], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    ty = interpolate(prog, [0, 1], [18, -22], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  } else if (active.shot === "deck_march") {
    scale = interpolate(prog, [0, 1], [1.04, 1.12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  } else if (active.shot === "prabu_closeup" || active.shot === "prabu_finale" || active.shot === "prabu_command") {
    scale = interpolate(prog, [0, 1], [1.14, 1.22], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    ty = 30;
  } else if (active.shot === "rajawali_angry") {
    scale = 1.16;
    tx = -45;
  } else if (active.shot === "srikandi_warn" || active.shot === "bima_shadow") {
    scale = 1.16;
    tx = 45;
  } else {
    scale = interpolate(prog, [0, 1], [1.04, 1.1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  }

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#101224" }}>
      <Img
        src={staticFile(BG_FILES[active.bg])}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `translate(${tx}px, ${ty}px) scale(${scale})`,
          filter: active.shot === "bima_shadow" ? "brightness(0.72) contrast(1.12)" : "brightness(0.96)",
        }}
      />
      {/* Subtle atmospheric golden-violet depth mist unifying 2D backdrop + 3D cel-shaded models */}
      <AbsoluteFill
        style={{
          background:
            active.bg === "throne"
              ? "linear-gradient(180deg, rgba(24,20,44,0.22) 0%, rgba(255,214,138,0.06) 45%, rgba(16,14,32,0.48) 100%)"
              : "linear-gradient(180deg, rgba(28,22,52,0.14) 0%, rgba(255,208,148,0.05) 55%, rgba(16,14,30,0.34) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

export const NusantaraComposition: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0D0E1C", overflow: "hidden" }}>
      {/* Master 2-minute Indonesian Voice-Acted + Orchestral Soundtrack */}
      <Audio src={staticFile("nusantara-2099-master.mp3")} />

      {/* Layer 1: Custom Cel-Shaded Futuristic Indonesia 2099 Environment */}
      <AnimatedBackdrop />

      {/* Layer 2: Real-Time 3D Cel-Shaded Jets & Articulated Mecha Warriors (Transparent WebGL) */}
      <ThreeCanvas
        width={width}
        height={height}
        gl={{ alpha: true, antialias: true, preserveDrawingBuffer: true }}
        style={{ position: "absolute", inset: 0 }}
      >
        <NusantaraWorld3D />
      </ThreeCanvas>

      {/* Layer 3: Punchy Cinema Subtitles, Radio HUD & Title Slams */}
      <CinematicOverlay />
    </AbsoluteFill>
  );
};
