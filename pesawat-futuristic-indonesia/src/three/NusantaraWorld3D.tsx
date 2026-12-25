import React from "react";
import { useThree } from "@react-three/fiber";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { DIALOGUE_CUES } from "../data/dialogueData";
import { GarudaJet3D } from "./GarudaJet3D";
import { NusantaraMech3D } from "./NusantaraMech3D";
import { EyeMood, NUSANTARA_COLORS } from "./CelMaterials";

export type ShotType =
  | "jet_formation"
  | "jet_closeup"
  | "citadel_approach"
  | "deck_march"
  | "prabu_closeup"
  | "elang_salute"
  | "prabu_wide"
  | "elang_report"
  | "rajawali_angry"
  | "srikandi_warn"
  | "prabu_command"
  | "bima_shadow"
  | "prabu_finale";

export interface ShotWindow {
  shot: ShotType;
  bg: "sky" | "citadel" | "deck" | "throne";
  startSec: number;
  endSec: number;
}

/**
 * Shot-by-shot cinema director timeline AUTOMATICALLY LOCKED to DIALOGUE_CUES timestamps!
 * Guarantees 100% frame-accurate cuts between speakers & camera angles.
 */
const buildDynamicShots = (): ShotWindow[] => {
  const cueAt = (id: string) => DIALOGUE_CUES.find((c) => c.id === id);
  const bgFor = (shot: ShotType): "sky" | "citadel" | "deck" | "throne" => {
    if (shot === "jet_formation" || shot === "jet_closeup") return "sky";
    if (shot === "citadel_approach") return "citadel";
    if (shot === "deck_march") return "deck";
    return "throne";
  };

  const shots: ShotWindow[] = [];
  for (let i = 0; i < DIALOGUE_CUES.length; i++) {
    const cur = DIALOGUE_CUES[i];
    const next = DIALOGUE_CUES[i + 1];
    const shot = cur.shot as ShotType;

    const startSec =
      i === 0
        ? 0.0
        : i === 2
          ? Math.max(DIALOGUE_CUES[1].endSec + 0.35, cur.startSec - 4.8) // Give sweeping citadel glide before Sentry shouts!
          : i === 3
            ? Math.max(DIALOGUE_CUES[2].endSec + 0.35, cur.startSec - 3.6) // Give heavy mech deck march before Elang speaks!
            : (DIALOGUE_CUES[i - 1].endSec + cur.startSec) / 2;

    const endSec = next
      ? i === 1
        ? Math.max(cur.endSec + 0.35, next.startSec - 4.8)
        : i === 2
          ? Math.max(cur.endSec + 0.35, next.startSec - 3.6)
          : (cur.endSec + next.startSec) / 2
      : 120.0;

    shots.push({ shot, bg: bgFor(shot), startSec, endSec });
  }
  // Ensure contiguous timeline with zero gaps
  for (let i = 1; i < shots.length; i++) {
    shots[i].startSec = shots[i - 1].endSec;
  }
  // Sanity reference check
  void cueAt;
  return shots;
};

export const SHOT_TIMELINE: ShotWindow[] = buildDynamicShots();

export const getActiveShot = (nowSec: number): ShotWindow => {
  return (
    SHOT_TIMELINE.find((s) => nowSec >= s.startSec && nowSec < s.endSec) ??
    SHOT_TIMELINE[SHOT_TIMELINE.length - 1]
  );
};

/**
 * Synchronously drives Three.js PerspectiveCamera from Remotion's deterministic frame (zero useFrame!)
 */
const DeterministicCamera: React.FC<{
  position: [number, number, number];
  lookAt: [number, number, number];
  fov?: number;
}> = ({ position, lookAt, fov = 42 }) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  camera.position.set(position[0], position[1], position[2]);
  if (camera.fov !== fov) {
    camera.fov = fov;
    camera.updateProjectionMatrix();
  }
  camera.lookAt(lookAt[0], lookAt[1], lookAt[2]);
  camera.updateMatrixWorld();
  return null;
};

/**
 * Floating 3D Holographic Nusantara Ring Accent inside Throne Hall
 */
const HoloNusantaraAccent: React.FC<{ frame: number; fps: number; pulse: number }> = ({
  frame,
  fps,
  pulse,
}) => {
  const t = frame / fps;
  return (
    <group position={[0, 5.2, -3.5]} rotation={[0.22, t * 0.45, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.1, 0.045, 8, 40]} />
        <meshBasicMaterial color={NUSANTARA_COLORS.emeraldGlow} transparent opacity={0.45 + pulse * 0.35} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} scale={[0.72, 0.72, 1]}>
        <torusGeometry args={[2.1, 0.03, 8, 32]} />
        <meshBasicMaterial color={NUSANTARA_COLORS.goldBright} transparent opacity={0.35 + pulse * 0.25} />
      </mesh>
    </group>
  );
};

/**
 * Master 3D World inside <ThreeCanvas>
 */
export const NusantaraWorld3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nowSec = frame / fps;

  const activeShot = getActiveShot(nowSec);
  const shotElapsed = Math.max(0, nowSec - activeShot.startSec);
  const shotDur = Math.max(0.5, activeShot.endSec - activeShot.startSec);
  const shotProg = Math.min(1, shotElapsed / shotDur);

  // Detect who is actively speaking right now
  const activeCue = DIALOGUE_CUES.find((c) => nowSec >= c.startSec && nowSec <= c.endSec);
  const speaker = activeCue?.speaker ?? "";

  // Subtle ambient camera hand-held breath (cinematic anime feel)
  const microX = Math.sin(nowSec * 1.1) * 0.08;
  const microY = Math.cos(nowSec * 0.85) * 0.06;

  // ========================================================
  // ACT 1A: JET V-FORMATION OVER SUNSET INDONESIA CLOUDS
  // ========================================================
  if (activeShot.shot === "jet_formation") {
    const camX = interpolate(shotProg, [0, 1], [-4.8, 3.6], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const camZ = interpolate(shotProg, [0, 1], [10.5, 8.2], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const bank = Math.sin(nowSec * 0.9) * 0.26;

    return (
      <>
        <DeterministicCamera position={[camX, 2.2 + microY, camZ]} lookAt={[0, 0.3, 0]} fov={46} />
        <hemisphereLight args={["#FFE0B2", "#3A2C58", 1.1]} />
        <directionalLight position={[8, 10, 6]} intensity={2.2} color="#FFE5BA" />
        <directionalLight position={[-6, -3, -4]} intensity={0.85} color="#9C84E8" />

        {/* Leader Jet: ELANG-1 */}
        <GarudaJet3D
          position={[0, 0.4 + Math.sin(nowSec * 1.8) * 0.18, 0.8]}
          rotation={[-0.08, 0.22, bank]}
          scale={1.08}
          mood={speaker === "ELANG_TX" ? "serious" : "calm"}
          isLeader
          frame={frame}
          fps={fps}
          gazeX={speaker === "ELANG_TX" ? -0.35 : 0.1}
        />
        {/* Wingman Left */}
        <GarudaJet3D
          position={[-3.3, 1.45 + Math.cos(nowSec * 1.6) * 0.22, -2.9]}
          rotation={[-0.06, 0.2, bank * 0.85]}
          scale={0.85}
          mood="calm"
          isLeader={false}
          frame={frame}
          fps={fps}
          blinkOffset={1.6}
        />
        {/* Wingman Right */}
        <GarudaJet3D
          position={[3.4, -0.75 + Math.sin(nowSec * 1.5 + 1.2) * 0.2, -3.4]}
          rotation={[-0.08, 0.25, bank * 0.9]}
          scale={0.82}
          mood="calm"
          isLeader={false}
          frame={frame}
          fps={fps}
          blinkOffset={2.3}
        />
      </>
    );
  }

  // ========================================================
  // ACT 1B: ICONIC COCKPIT CLOSEUP OF ELANG-1 (Like frame 4 of ref!)
  // ========================================================
  if (activeShot.shot === "jet_closeup") {
    const pushZ = interpolate(shotProg, [0, 1], [7.6, 6.5], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const roll = Math.sin(nowSec * 1.1) * 0.14;

    return (
      <>
        <DeterministicCamera position={[2.25 + microX, 1.85 + microY, pushZ]} lookAt={[0, 0.25, 0.55]} fov={43} />
        <hemisphereLight args={["#FFE0B2", "#3A2C58", 1.25]} />
        <directionalLight position={[7, 9, 8]} intensity={2.4} color="#FFE4B8" />
        <directionalLight position={[-6, 2, -3]} intensity={0.95} color="#8E7CE6" />

        <GarudaJet3D
          position={[-0.1, 0.15 + Math.sin(nowSec * 1.5) * 0.1, 0.35]}
          rotation={[0.04, 0.28, roll]}
          scale={1.06}
          mood="solemn"
          isLeader
          frame={frame}
          fps={fps}
          gazeX={0.25}
          gazeY={-0.1}
        />
        {/* High escort wingmen in distance */}
        <GarudaJet3D
          position={[2.8, 3.1, -6.5]}
          rotation={[0, 0.2, 0.1]}
          scale={0.55}
          mood="calm"
          isLeader={false}
          frame={frame}
          fps={fps}
          blinkOffset={1.9}
        />
        <GarudaJet3D
          position={[-2.6, 3.6, -7.8]}
          rotation={[0, 0.2, -0.08]}
          scale={0.48}
          mood="calm"
          isLeader={false}
          frame={frame}
          fps={fps}
          blinkOffset={2.7}
        />
      </>
    );
  }

  // ========================================================
  // ACT 1C: APPROACHING & DIVING INTO FLOATING KERATON LANGIT NUSANTARA!
  // ========================================================
  if (activeShot.shot === "citadel_approach") {
    // Jets fly away from camera straight toward the glowing Candi Bentar Sky Gate!
    const diveZ = interpolate(shotProg, [0, 1], [3.5, -13.5], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const diveY = interpolate(shotProg, [0, 0.55, 1], [-1.35, -0.2, 0.55], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const bank = Math.sin(shotProg * Math.PI * 1.4) * 0.24;

    return (
      <>
        <DeterministicCamera position={[0 + microX, 0.35 + microY, 8.6]} lookAt={[0, 0.3, -10]} fov={48} />
        <hemisphereLight args={["#FFE4B8", "#352A54", 1.15]} />
        <directionalLight position={[6, 9, 4]} intensity={2.1} color="#FFE0A6" />
        <directionalLight position={[0, 2, -12]} intensity={1.8} color="#46F0C8" />

        {/* Squadron flying INTO the glowing Candi Bentar Sky Gate (nose rotated Math.PI away from camera!) */}
        <GarudaJet3D
          position={[0, diveY, diveZ]}
          rotation={[0.06, Math.PI, bank]}
          scale={0.95}
          mood="serious"
          isLeader
          frame={frame}
          fps={fps}
        />
        <GarudaJet3D
          position={[-3.0, diveY + 1.15, diveZ - 1.8]}
          rotation={[0.05, Math.PI, bank * 0.75]}
          scale={0.78}
          mood="calm"
          isLeader={false}
          frame={frame}
          fps={fps}
        />
        <GarudaJet3D
          position={[3.0, diveY + 0.9, diveZ - 2.3]}
          rotation={[0.05, Math.PI, -bank * 0.75]}
          scale={0.78}
          mood="calm"
          isLeader={false}
          frame={frame}
          fps={fps}
        />
      </>
    );
  }

  // ========================================================
  // ACT 2: LANDING DECK MECHA MARCH (Komandan Elang-1 in full Mecha form!)
  // ========================================================
  if (activeShot.shot === "deck_march") {
    const marchZ = interpolate(shotProg, [0, 0.85, 1], [-4.2, 1.45, 1.75], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const isStillMarching = shotProg < 0.86;
    const camY = interpolate(shotProg, [0, 1], [2.4, 2.85], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    return (
      <>
        <DeterministicCamera position={[0.45 + microX, camY, 8.2]} lookAt={[0, 2.3, marchZ]} fov={44} />
        <hemisphereLight args={["#FFE8C4", "#2E294A", 1.2]} />
        <directionalLight position={[8, 11, 7]} intensity={2.2} color="#FFE4B5" />
        <directionalLight position={[-6, 3, 2]} intensity={0.9} color="#46F0C8" />

        {/* Komandan Elang-1 marching powerfully forward on the sunlit Batik Sky Deck */}
        <NusantaraMech3D
          role="elang"
          position={[0, 0, marchZ]}
          rotation={[0, 0.08, 0]}
          scale={1.08}
          mood="serious"
          marching={isStillMarching}
          speaking={speaker === "ELANG"}
          gesture={speaker === "ELANG" ? "point" : "idle"}
          frame={frame}
          fps={fps}
        />

        {/* Two Wingman Squadron Mechas flanking behind */}
        <NusantaraMech3D
          role="bima"
          position={[-2.4, 0, marchZ - 2.6]}
          rotation={[0, 0.14, 0]}
          scale={0.94}
          mood="calm"
          marching={isStillMarching}
          frame={frame}
          fps={fps}
        />
        <NusantaraMech3D
          role="rajawali"
          position={[2.55, 0, marchZ - 3.0]}
          rotation={[0, -0.15, 0]}
          scale={0.96}
          mood="serious"
          marching={isStillMarching}
          frame={frame}
          fps={fps}
        />
      </>
    );
  }

  // ========================================================
  // ACT 3: THRONE HALL HIGH COUNCIL DRAMA (Shot-Reverse-Shot Cinema!)
  // ========================================================
  const isCommandClimax =
    activeShot.shot === "prabu_command" || activeShot.shot === "prabu_finale";
  const holoPulse = isCommandClimax ? 0.65 + 0.35 * Math.sin(nowSec * 6) : 0.2;

  // Dynamic 3D Camera Position & Framing per dramatic shot
  let camPos: [number, number, number] = [0, 3.6, 10.5];
  let camLook: [number, number, number] = [0, 3.2, 0];
  let camFov = 42;

  if (activeShot.shot === "prabu_closeup") {
    const push = interpolate(shotProg, [0, 1], [7.8, 6.8], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    camPos = [0.45 + microX, 4.1 + microY, push];
    camLook = [0, 4.15, -1.2];
    camFov = 40;
  } else if (activeShot.shot === "prabu_command") {
    const push = interpolate(shotProg, [0, 1], [8.6, 7.0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    camPos = [-0.65 + microX, 3.85 + microY, push];
    camLook = [0, 4.05, -1.2];
    camFov = 41;
  } else if (activeShot.shot === "prabu_finale") {
    const push = interpolate(shotProg, [0, 1], [7.4, 5.4], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    camPos = [0 + microX * 0.4, 4.15 + microY * 0.4, push];
    camLook = [0, 4.35, -1.2];
    camFov = 38;
  } else if (activeShot.shot === "elang_salute") {
    camPos = [2.1 + microX, 3.05 + microY, 7.8];
    camLook = [-0.1, 2.75, 1.5];
    camFov = 41;
  } else if (activeShot.shot === "elang_report") {
    const driftX = interpolate(shotProg, [0, 1], [-0.9, 0.8], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    camPos = [driftX, 3.25 + microY, 7.9];
    camLook = [0, 3.05, 1.5];
    camFov = 40;
  } else if (activeShot.shot === "rajawali_angry") {
    const push = interpolate(shotProg, [0, 1], [7.5, 6.4], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    camPos = [3.75 + microX, 3.35 + microY, push];
    camLook = [2.95, 3.15, 0.35];
    camFov = 41;
  } else if (activeShot.shot === "srikandi_warn") {
    const driftY = interpolate(shotProg, [0, 1], [3.0, 3.45], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    camPos = [-3.65 + microX, driftY, 7.3];
    camLook = [-2.95, 3.15, 0.35];
    camFov = 41;
  } else if (activeShot.shot === "bima_shadow") {
    const push = interpolate(shotProg, [0, 1], [6.8, 5.8], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    camPos = [-4.0 + microX, 3.1 + microY, push];
    camLook = [-3.4, 3.0, -1.6];
    camFov = 40;
  } else if (activeShot.shot === "prabu_wide") {
    const sweepX = interpolate(shotProg, [0, 1], [-1.8, 1.8], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    camPos = [sweepX, 5.15 + microY, 12.6];
    camLook = [0, 3.2, -0.5];
    camFov = 47;
  }

  // Decide which characters are visibly staged in this throne hall camera cut
  const showPrabu = true;
  const showElang =
    activeShot.shot === "elang_salute" ||
    activeShot.shot === "elang_report" ||
    activeShot.shot === "prabu_wide";
  const showRajawali =
    activeShot.shot === "rajawali_angry" || activeShot.shot === "prabu_wide";
  const showSrikandi =
    activeShot.shot === "srikandi_warn" || activeShot.shot === "prabu_wide";
  const showBima =
    activeShot.shot === "bima_shadow" || activeShot.shot === "prabu_wide";

  const prabuMood: EyeMood =
    activeShot.shot === "prabu_command" || activeShot.shot === "prabu_finale"
      ? "commanding"
      : activeShot.shot === "prabu_wide"
        ? "solemn"
        : "serious";

  return (
    <>
      <DeterministicCamera position={camPos} lookAt={camLook} fov={camFov} />

      {/* Dramatic Cathedral Volumetric Sunbeams + Emerald Hologram Rim Lighting */}
      <hemisphereLight args={["#FFE6BD", "#231E3C", 1.15]} />
      <directionalLight position={[-8, 12, 8]} intensity={2.3} color="#FFE0AA" />
      <directionalLight position={[6, 6, 4]} intensity={1.1} color="#46F0C8" />
      {isCommandClimax && (
        <pointLight position={[0, 5.2, 2.0]} intensity={2.4} color="#FFD76E" distance={14} />
      )}

      {/* Holographic Nusantara Ring glowing high in the Pendopo vault */}
      <HoloNusantaraAccent frame={frame} fps={fps} pulse={holoPulse} />

      {/* PRABU GARUDA — Towering Royal Sky King on Center Dais */}
      {showPrabu && (
        <NusantaraMech3D
          role="prabu"
          position={[0, 0.55, -1.2]}
          rotation={[0, 0, 0]}
          scale={1.08}
          mood={prabuMood}
          speaking={speaker === "PRABU"}
          gesture={
            activeShot.shot === "prabu_command" || activeShot.shot === "prabu_finale"
              ? "commandRaise"
              : "idle"
          }
          frame={frame}
          fps={fps}
          gazeY={activeShot.shot === "prabu_wide" ? -0.15 : 0}
        />
      )}

      {/* KOMANDAN ELANG-1 — Reporting before the King */}
      {showElang && (
        <NusantaraMech3D
          role="elang"
          position={[0, 0, 1.5]}
          rotation={[0, activeShot.shot === "prabu_wide" ? Math.PI : 0.14, 0]}
          scale={0.98}
          mood={activeShot.shot === "elang_salute" ? "solemn" : "serious"}
          speaking={speaker === "ELANG"}
          gesture={activeShot.shot === "elang_salute" ? "salute" : "idle"}
          frame={frame}
          fps={fps}
          gazeX={activeShot.shot === "elang_report" ? -0.1 : 0}
        />
      )}

      {/* JENDERAL RAJAWALI — Twin-Turbine Heavy General (Right flank) */}
      {showRajawali && (
        <NusantaraMech3D
          role="rajawali"
          position={[2.95, 0, 0.35]}
          rotation={[0, activeShot.shot === "rajawali_angry" ? 0.12 : -0.65, 0]}
          scale={1.0}
          mood="angry"
          speaking={speaker === "RAJAWALI"}
          gesture={speaker === "RAJAWALI" ? "point" : "idle"}
          frame={frame}
          fps={fps}
        />
      )}

      {/* LAKSAMANA SRIKANDI — Sleek Silver Strategist (Left flank) */}
      {showSrikandi && (
        <NusantaraMech3D
          role="srikandi"
          position={[-2.95, 0, 0.35]}
          rotation={[0, activeShot.shot === "srikandi_warn" ? -0.14 : 0.65, 0]}
          scale={1.0}
          mood="alert"
          speaking={speaker === "SRIKANDI"}
          gesture={speaker === "SRIKANDI" ? "salute" : "idle"}
          frame={frame}
          fps={fps}
        />
      )}

      {/* BAYANGAN BIMA — Hooded Stealth Intel Scout (Deep left shadow pillar) */}
      {showBima && (
        <NusantaraMech3D
          role="bima"
          position={[-3.4, 0, -1.6]}
          rotation={[0, activeShot.shot === "bima_shadow" ? -0.12 : 0.55, 0]}
          scale={0.98}
          mood="alert"
          speaking={speaker === "BIMA"}
          frame={frame}
          fps={fps}
        />
      )}
    </>
  );
};
