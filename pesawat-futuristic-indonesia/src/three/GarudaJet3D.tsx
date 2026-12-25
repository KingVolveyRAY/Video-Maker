import React from "react";
import { CelBox, CelCylinder, CelExtrude, ExpressiveVisorEyes3D, EyeMood, NUSANTARA_COLORS } from "./CelMaterials";

/**
 * 3D CEL-SHADED GARUDA-X STEALTH FIGHTER JET (Futuristic Indonesia 2099!)
 * Modeled directly after konten pesawat.mp4's iconic sleek black-gold fighter jets
 * with expressive blinking cartoon eyes right on the glass cockpit canopy + twin plasma afterburners!
 */
export const GarudaJet3D: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  mood?: EyeMood;
  frame: number;
  fps: number;
  gazeX?: number;
  gazeY?: number;
  isLeader?: boolean;
  blinkOffset?: number;
}> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  mood = "serious",
  frame,
  fps,
  gazeX = 0,
  gazeY = 0,
  isLeader = true,
  blinkOffset = 0.5,
}) => {
  const t = frame / fps;
  const burnerPulse = 1 + Math.sin(t * 28) * 0.14;
  const trimColor = isLeader ? NUSANTARA_COLORS.gold : NUSANTARA_COLORS.emeraldGlow;

  // Swept stealth delta wing 2D polygon
  const rightWing: [number, number][] = [
    [0.42, 0.85],
    [2.95, -0.95],
    [2.85, -1.45],
    [0.55, -1.15],
  ];
  const leftWing: [number, number][] = rightWing.map(([x, y]) => [-x, y]);

  // Horizontal tailplane stabilizers
  const rightTailH: [number, number][] = [
    [0.4, -1.55],
    [1.45, -2.35],
    [1.3, -2.65],
    [0.35, -2.28],
  ];
  const leftTailH: [number, number][] = rightTailH.map(([x, y]) => [-x, y]);

  // Vertical canted twin stealth tail fins
  const tailFin: [number, number][] = [
    [0, 0],
    [0.95, 0],
    [0.55, 0.92],
    [0.08, 0.92],
  ];

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Main Fuselage Spine (nose points toward +Z!) */}
      <CelBox args={[0.92, 0.44, 3.6]} color={NUSANTARA_COLORS.obsidian} position={[0, 0, -0.2]} />
      {/* Tapered Stealth Nose Cone pointing toward +Z */}
      <CelCylinder
        args={[0.04, 0.46, 1.85, 6]}
        color={NUSANTARA_COLORS.obsidianLight}
        position={[0, -0.02, 2.52]}
        rotation={[Math.PI / 2, 0, 0]}
      />
      {/* Golden Nusantara Nose Trim Stripes */}
      <CelBox args={[0.16, 0.08, 1.1]} color={trimColor} position={[0, 0.19, 2.15]} rotation={[0.16, 0, 0]} outline={false} />
      <CelBox args={[0.96, 0.07, 2.6]} color={trimColor} position={[0, 0.06, -0.15]} outline={false} />

      {/* Side Air Intakes (stealth chine ducts) */}
      <CelBox args={[0.42, 0.38, 1.95]} color={NUSANTARA_COLORS.gunmetal} position={[-0.64, -0.06, 0.05]} />
      <CelBox args={[0.42, 0.38, 1.95]} color={NUSANTARA_COLORS.gunmetal} position={[0.64, -0.06, 0.05]} />
      {/* Glowing intake vents */}
      <CelBox args={[0.26, 0.22, 0.08]} color={NUSANTARA_COLORS.visorDark} position={[-0.64, -0.06, 1.04]} outline={false} />
      <CelBox args={[0.26, 0.22, 0.08]} color={NUSANTARA_COLORS.visorDark} position={[0.64, -0.06, 1.04]} outline={false} />

      {/* BUBBLE COCKPIT CANOPY HOUSING */}
      <group position={[0, 0.34, 0.92]}>
        <CelBox args={[0.74, 0.38, 1.45]} color={NUSANTARA_COLORS.visorDark} position={[0, 0, 0]} />
        {/* Golden canopy rim arch */}
        <CelBox args={[0.78, 0.07, 1.48]} color={trimColor} position={[0, -0.17, 0]} outline={false} />
        {/* EXPRESSIVE CARTOON EYES ON THE COCKPIT CANOPY (facing forward +Z!) */}
        <ExpressiveVisorEyes3D
          position={[0, 0.02, 0.74]}
          rotation={[-0.22, 0, 0]}
          scale={0.84}
          mood={mood}
          eyeColor="#F4FAFF"
          frame={frame}
          fps={fps}
          gazeX={gazeX}
          gazeY={gazeY}
          blinkOffset={blinkOffset}
        />
      </group>

      {/* SWEPT STEALTH DELTA WINGS (laid flat in X-Z plane) */}
      <group rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 0]}>
        <CelExtrude points={rightWing} depth={0.11} color={NUSANTARA_COLORS.obsidianLight} />
        <CelExtrude points={leftWing} depth={0.11} color={NUSANTARA_COLORS.obsidianLight} />
        <CelExtrude points={rightTailH} depth={0.09} color={NUSANTARA_COLORS.obsidian} />
        <CelExtrude points={leftTailH} depth={0.09} color={NUSANTARA_COLORS.obsidian} />
      </group>

      {/* Glowing Gold/Emerald Garuda Wing Stripes */}
      <CelBox args={[1.65, 0.04, 0.14]} color={trimColor} position={[1.65, 0.04, 0.45]} rotation={[0, -0.58, 0]} outline={false} />
      <CelBox args={[1.65, 0.04, 0.14]} color={trimColor} position={[-1.65, 0.04, 0.45]} rotation={[0, 0.58, 0]} outline={false} />
      {/* Emerald Nusantara roundel squares on wings */}
      <CelBox args={[0.38, 0.05, 0.38]} color={NUSANTARA_COLORS.emerald} position={[1.55, 0.045, 0.05]} rotation={[0, Math.PI / 4, 0]} />
      <CelBox args={[0.38, 0.05, 0.38]} color={NUSANTARA_COLORS.emerald} position={[-1.55, 0.045, 0.05]} rotation={[0, Math.PI / 4, 0]} />

      {/* TWIN CANTED VERTICAL STEALTH TAIL FINS */}
      <group position={[0.48, 0.18, -1.95]} rotation={[0, Math.PI / 2, -0.34]}>
        <CelExtrude points={tailFin} depth={0.09} color={NUSANTARA_COLORS.obsidianLight} />
      </group>
      <group position={[-0.48, 0.18, -1.95]} rotation={[0, Math.PI / 2, 0.34]}>
        <CelExtrude points={tailFin} depth={0.09} color={NUSANTARA_COLORS.obsidianLight} />
      </group>

      {/* TWIN ENGINE EXHAUST NOZZLES + GLOWING AFTERBURNERS (-Z rear) */}
      {[-0.28, 0.28].map((ex, i) => (
        <group key={i} position={[ex, -0.02, -2.08]}>
          <CelCylinder args={[0.19, 0.23, 0.4, 8]} color="#252836" rotation={[Math.PI / 2, 0, 0]} />
          {/* Outer glowing plasma cone */}
          <mesh position={[0, 0, -0.62 * burnerPulse]} rotation={[-Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.18, 1.15 * burnerPulse, 10]} />
            <meshBasicMaterial color="#FF9F38" transparent opacity={0.82} />
          </mesh>
          {/* Inner bright cyan-white core */}
          <mesh position={[0, 0, -0.38 * burnerPulse]} rotation={[-Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.11, 0.68 * burnerPulse, 10]} />
            <meshBasicMaterial color="#96F7FF" transparent opacity={0.95} />
          </mesh>
        </group>
      ))}
    </group>
  );
};
