import React, { useMemo } from "react";
import {
  CelBevelPlate,
  CelBox,
  CelCylinder,
  CelLathe,
  CelSphere,
  ExpressiveVisorEyes3D,
  EyeMood,
  NUSANTARA_COLORS,
} from "./CelMaterials";

/**
 * SCULPTED CURVED 3D GARUDA-X STEALTH FIGHTER JET (Episode 1 Remaster — Zero Blocky Boxes!)
 * Features:
 * - LatheGeometry smooth supersonic nose & lifting-body curved fuselage
 * - Stretched elliptical teardrop smoked-glass bubble canopy with curved gold canopy arch + expressive 3D eyes
 * - Smoothly beveled swept stealth delta wings + forward maneuver canards + wingtip nav-light pods
 * - Contoured twin curved engine nacelles with serrated vectoring nozzles + shock-diamond plasma plumes + vapor contrails!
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
  const burnerPulse = 1 + Math.sin(t * 30) * 0.14;
  const trimColor = isLeader ? NUSANTARA_COLORS.goldBright : NUSANTARA_COLORS.emeraldGlow;

  // Smooth aerodynamic fuselage Lathe profile (ordered tail -> nose so Three.js Lathe normals face OUTWARD!)
  const fuselageProfile = useMemo<[number, number][]>(
    () => [
      [0.01, -2.3],
      [0.42, -2.2],
      [0.56, -1.45],
      [0.64, -0.35],
      [0.58, 0.7],
      [0.48, 1.65],
      [0.32, 2.5],
      [0.14, 3.2],
      [0.01, 3.65], // sharp supersonic radome tip
    ],
    []
  );

  // Smooth contoured twin engine nacelle Lathe profile (tail -> intake, outward normals!)
  const nacelleProfile = useMemo<[number, number][]>(
    () => [
      [0.21, -1.3],
      [0.26, -0.95],
      [0.29, 0.1],
      [0.26, 1.05],
      [0.14, 1.35],
    ],
    []
  );

  // Swept stealth delta wing with aerodynamic root blending & raked tip
  const rightWing = useMemo<[number, number][]>(
    () => [
      [0.46, 1.05],
      [1.35, 0.48],
      [3.25, -0.82],
      [3.12, -1.48],
      [1.95, -1.32],
      [0.52, -1.25],
    ],
    []
  );
  const leftWing = useMemo<[number, number][]>(() => rightWing.map(([x, y]) => [-x, y]), [rightWing]);

  // Forward stealth maneuver canards (distinct futuristic 6th-gen Nusantara look!)
  const rightCanard = useMemo<[number, number][]>(
    () => [
      [0.44, 2.05],
      [1.22, 1.48],
      [1.15, 1.18],
      [0.46, 1.38],
    ],
    []
  );
  const leftCanard = useMemo<[number, number][]>(() => rightCanard.map(([x, y]) => [-x, y]), [rightCanard]);

  // Slept horizontal stabilators
  const rightTailH = useMemo<[number, number][]>(
    () => [
      [0.42, -1.52],
      [1.58, -2.28],
      [1.42, -2.68],
      [0.36, -2.3],
    ],
    []
  );
  const leftTailH = useMemo<[number, number][]>(() => rightTailH.map(([x, y]) => [-x, y]), [rightTailH]);

  // Sleek canted stealth vertical tail fin
  const tailFin = useMemo<[number, number][]>(
    () => [
      [0, 0],
      [1.08, 0],
      [0.58, 1.02],
      [0.12, 1.02],
    ],
    []
  );

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* MAIN SCULPTED CURVED LIFTING-BODY FUSELAGE (rotated so Lathe +Y points along +Z nose!) */}
      <CelLathe
        profile={fuselageProfile}
        color={NUSANTARA_COLORS.obsidian}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[1.05, 1.0, 0.62]}
        segments={20}
      />

      {/* Sculpted Dorsal Spine Fairing running cleanly behind canopy */}
      <CelSphere
        radius={0.44}
        scale={[0.92, 0.52, 3.1]}
        color={NUSANTARA_COLORS.obsidianLight}
        position={[0, 0.24, -0.58]}
        hullScale={1.04}
      />

      {/* Sleek Golden Nusantara Spine & Nose Chevrons */}
      <CelBox args={[0.075, 0.04, 1.15]} color={trimColor} position={[0, 0.24, 2.38]} rotation={[0.17, 0, 0]} outline={false} />
      <CelBox args={[0.09, 0.05, 1.8]} color={trimColor} position={[0, 0.46, -0.55]} outline={false} />

      {/* CONTOURED TWIN CURVED ENGINE NACELLES & SUPERSONIC INTAKES */}
      {[-0.58, 0.58].map((nx, idx) => (
        <group key={idx} position={[nx, -0.08, -0.68]}>
          <CelLathe
            profile={nacelleProfile}
            color={NUSANTARA_COLORS.gunmetal}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[1.15, 1, 0.85]}
            segments={16}
          />
          {/* Glowing recessed intake lip ring */}
          <mesh position={[0, 0, 1.28]}>
            <ringGeometry args={[0.12, 0.21, 16]} />
            <meshBasicMaterial color={trimColor} />
          </mesh>
          <mesh position={[0, 0, 1.26]}>
            <circleGeometry args={[0.12, 14]} />
            <meshBasicMaterial color="#0A0E1A" />
          </mesh>
        </group>
      ))}

      {/* TRUE SCULPTED TEARDROP SMOKED-GLASS BUBBLE CANOPY + EXPRESSIVE 3D EYES! */}
      <group position={[0, 0.34, 1.05]}>
        {/* Curved teardrop smoked-glass bubble */}
        <CelSphere
          radius={0.46}
          scale={[0.94, 0.66, 2.25]}
          color={NUSANTARA_COLORS.glassTint}
          hullScale={1.05}
          segments={24}
        />
        {/* Gleaming curved golden canopy rim hoop */}
        <mesh position={[0, -0.05, 0.05]} rotation={[Math.PI / 2, 0, 0]} scale={[0.96, 2.18, 1]}>
          <torusGeometry args={[0.45, 0.032, 10, 28]} />
          <meshBasicMaterial color={trimColor} />
        </mesh>
        {/* Subtle glass reflection glint on top-left of bubble */}
        <mesh position={[-0.18, 0.22, 0.28]} rotation={[-0.25, -0.2, 0.15]} scale={[0.14, 0.05, 0.65]}>
          <sphereGeometry args={[0.4, 12, 10]} />
          <meshBasicMaterial color="#CBEBFF" transparent opacity={0.45} />
        </mesh>

        {/* EXPRESSIVE 3D CARTOON EYES curved cleanly on the front windshield! */}
        <ExpressiveVisorEyes3D
          position={[0, 0.06, 0.88]}
          rotation={[-0.36, 0, 0]}
          scale={0.86}
          mood={mood}
          eyeColor="#F4FAFF"
          frame={frame}
          fps={fps}
          gazeX={gazeX}
          gazeY={gazeY}
          blinkOffset={blinkOffset}
        />
      </group>

      {/* SMOOTHLY BEVELED SWEPT STEALTH DELTA WINGS + FORWARD CANARDS + STABILATORS */}
      <group rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, 0]}>
        <CelBevelPlate points={rightWing} depth={0.07} bevelSize={0.04} bevelThickness={0.035} color={NUSANTARA_COLORS.obsidianLight} />
        <CelBevelPlate points={leftWing} depth={0.07} bevelSize={0.04} bevelThickness={0.035} color={NUSANTARA_COLORS.obsidianLight} />
        <CelBevelPlate points={rightCanard} depth={0.05} bevelSize={0.025} bevelThickness={0.025} color={NUSANTARA_COLORS.gunmetal} />
        <CelBevelPlate points={leftCanard} depth={0.05} bevelSize={0.025} bevelThickness={0.025} color={NUSANTARA_COLORS.gunmetal} />
        <CelBevelPlate points={rightTailH} depth={0.06} bevelSize={0.03} bevelThickness={0.03} color={NUSANTARA_COLORS.obsidian} />
        <CelBevelPlate points={leftTailH} depth={0.06} bevelSize={0.03} bevelThickness={0.03} color={NUSANTARA_COLORS.obsidian} />
      </group>

      {/* Wing Accents: Glowing Gold Leading-Edge Chevrons, Emerald Garuda Roundels & Wingtip Nav Pods */}
      <CelBox args={[1.95, 0.04, 0.12]} color={trimColor} position={[1.82, 0.035, 0.36]} rotation={[0, -0.58, 0]} outline={false} />
      <CelBox args={[1.95, 0.04, 0.12]} color={trimColor} position={[-1.82, 0.035, 0.36]} rotation={[0, 0.58, 0]} outline={false} />
      <CelBox args={[0.42, 0.05, 0.42]} color={NUSANTARA_COLORS.emerald} position={[1.7, 0.04, -0.1]} rotation={[0, Math.PI / 4, 0]} />
      <CelBox args={[0.42, 0.05, 0.42]} color={NUSANTARA_COLORS.emerald} position={[-1.7, 0.04, -0.1]} rotation={[0, Math.PI / 4, 0]} />

      {/* Wingtip Sensor Pods + Glowing Nav Lights + Long Translucent Vapor Contrails! */}
      {[
        { x: 3.22, nav: "#48F5CE" },
        { x: -3.22, nav: "#FF5C77" },
      ].map((tip, i) => (
        <group key={i} position={[tip.x, -0.05, -1.16]}>
          <CelCylinder args={[0.045, 0.055, 0.85, 10]} color={NUSANTARA_COLORS.gunmetalLight} rotation={[Math.PI / 2, 0, 0]} />
          <mesh position={[0, 0, 0.44]}>
            <sphereGeometry args={[0.07, 10, 10]} />
            <meshBasicMaterial color={tip.nav} />
          </mesh>
          {/* Vapor wingtip contrail streaming cleanly behind */}
          <mesh position={[0, 0, -4.4]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.02, 0.09, 7.8, 8]} />
            <meshBasicMaterial color="#FFF3E0" transparent opacity={0.28} />
          </mesh>
        </group>
      ))}

      {/* TWIN CANTED BEVELED VERTICAL STEALTH TAIL FINS */}
      <group position={[0.56, 0.18, -2.02]} rotation={[0, Math.PI / 2, -0.34]}>
        <CelBevelPlate points={tailFin} depth={0.055} bevelSize={0.025} bevelThickness={0.025} color={NUSANTARA_COLORS.obsidianLight} />
      </group>
      <group position={[-0.56, 0.18, -2.02]} rotation={[0, Math.PI / 2, 0.34]}>
        <CelBevelPlate points={tailFin} depth={0.055} bevelSize={0.025} bevelThickness={0.025} color={NUSANTARA_COLORS.obsidianLight} />
      </group>

      {/* TWIN VECTORING NOZZLES + LAYERED SHOCK-DIAMOND PLASMA AFTERBURNERS! */}
      {[-0.42, 0.42].map((ex, i) => (
        <group key={i} position={[ex, -0.06, -2.18]}>
          <CelCylinder args={[0.19, 0.24, 0.46, 16]} color="#252838" rotation={[Math.PI / 2, 0, 0]} />
          {/* Glowing golden nozzle collar ring */}
          <mesh position={[0, 0, -0.22]}>
            <torusGeometry args={[0.21, 0.028, 8, 18]} />
            <meshBasicMaterial color={trimColor} />
          </mesh>
          {/* Outer warm golden-orange flame sheath */}
          <mesh position={[0, 0, -1.02 * burnerPulse]} rotation={[-Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.23, 1.72 * burnerPulse, 14]} />
            <meshBasicMaterial color="#FF9633" transparent opacity={0.78} />
          </mesh>
          {/* Inner cyan-white supersonic plasma core */}
          <mesh position={[0, 0, -0.64 * burnerPulse]} rotation={[-Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.14, 1.05 * burnerPulse, 14]} />
            <meshBasicMaterial color="#A3F9FF" transparent opacity={0.96} />
          </mesh>
          {/* Shock diamond ring */}
          <mesh position={[0, 0, -0.58 * burnerPulse]}>
            <sphereGeometry args={[0.11, 10, 10]} />
            <meshBasicMaterial color="#FFFFFF" transparent opacity={0.85} />
          </mesh>
        </group>
      ))}
    </group>
  );
};
