import React, { useMemo } from "react";
import {
  CelBevelPlate,
  CelBox,
  CelCapsule,
  CelCylinder,
  CelSphere,
  ExpressiveVisorEyes3D,
  EyeMood,
  NUSANTARA_COLORS,
} from "./CelMaterials";

export type MechRole = "prabu" | "elang" | "rajawali" | "srikandi" | "bima";

/**
 * Glowing Nusantara Garuda Diamond Crest on Mech Chest
 */
const GarudaChestCrest: React.FC<{
  position?: [number, number, number];
  scale?: number;
  accent?: string;
}> = ({ position = [0, 0, 0], scale = 1, accent = NUSANTARA_COLORS.emerald }) => (
  <group position={position} scale={scale}>
    <CelBox args={[0.42, 0.42, 0.06]} color={NUSANTARA_COLORS.goldBright} rotation={[0, 0, Math.PI / 4]} />
    <CelBox
      args={[0.29, 0.29, 0.08]}
      color={accent}
      emissive={accent}
      emissiveIntensity={0.5}
      rotation={[0, 0, Math.PI / 4]}
    />
    <CelBox args={[0.16, 0.05, 0.1]} color={NUSANTARA_COLORS.goldBright} position={[0, -0.02, 0.01]} outline={false} />
    <CelBox args={[0.05, 0.12, 0.1]} color={NUSANTARA_COLORS.goldBright} position={[0, 0.04, 0.01]} outline={false} />
    <CelBox args={[0.05, 0.09, 0.1]} color={NUSANTARA_COLORS.goldBright} position={[-0.07, 0.03, 0.01]} rotation={[0, 0, 0.22]} outline={false} />
    <CelBox args={[0.05, 0.09, 0.1]} color={NUSANTARA_COLORS.goldBright} position={[0.07, 0.03, 0.01]} rotation={[0, 0, -0.22]} outline={false} />
  </group>
);

/**
 * SCULPTED CURVED AEROSPACE 3D NUSANTARA MECHA WARRIORS (Episode 1 Remaster — Smooth Curves + Beveled Armor!)
 * Replaces boxy primitives with:
 * - Sculpted curved aero-dome helmets (CelSphere cranium + recessed dark curved visor + beveled stealth chin-mask!)
 * - Beveled V-tapered aerospace chest plates (CelBevelPlate)
 * - Rounded CelCapsule limbs & CelSphere armored shoulder/elbow/knee joints!
 */
export const NusantaraMech3D: React.FC<{
  role: MechRole;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  mood: EyeMood;
  speaking?: boolean;
  marching?: boolean;
  gesture?: "idle" | "salute" | "commandRaise" | "point" | "kneel";
  frame: number;
  fps: number;
  gazeX?: number;
  gazeY?: number;
}> = ({
  role,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  mood,
  speaking = false,
  marching = false,
  gesture = "idle",
  frame,
  fps,
  gazeX = 0,
  gazeY = 0,
}) => {
  const t = frame / fps;

  const breathY = Math.sin(t * 2.4) * 0.04;
  const speakBob = speaking ? Math.sin(t * 14) * 0.032 + Math.sin(t * 9) * 0.018 : 0;
  const headNod = speaking ? Math.sin(t * 7.5) * 0.068 : Math.sin(t * 1.4) * 0.022;
  const headYaw = speaking ? Math.sin(t * 3.8) * 0.08 : 0;

  const marchCycle = marching ? Math.sin(t * 5.2) : 0;
  const marchStepY = marching ? Math.abs(Math.sin(t * 5.2)) * 0.12 : 0;
  const isKneeling = gesture === "kneel";

  const cfg = useMemo(() => {
    switch (role) {
      case "prabu":
        return {
          body: NUSANTARA_COLORS.obsidian,
          secondary: "#343A57",
          trim: NUSANTARA_COLORS.goldBright,
          accent: NUSANTARA_COLORS.emeraldGlow,
          eye: "#FFD659",
          torsoW: 1.56,
          torsoH: 1.44,
          shoulderR: 0.42,
          heightScale: 1.16,
        };
      case "rajawali":
        return {
          body: "#4B4759",
          secondary: NUSANTARA_COLORS.bronze,
          trim: NUSANTARA_COLORS.gold,
          accent: "#FF8A3D",
          eye: "#FF9F45",
          torsoW: 1.46,
          torsoH: 1.34,
          shoulderR: 0.44,
          heightScale: 1.05,
        };
      case "srikandi":
        return {
          body: NUSANTARA_COLORS.silver,
          secondary: "#6C7491",
          trim: NUSANTARA_COLORS.goldBright,
          accent: "#66E6FF",
          eye: "#A8F0FF",
          torsoW: 1.04,
          torsoH: 1.34,
          shoulderR: 0.32,
          heightScale: 1.04,
        };
      case "bima":
        return {
          body: NUSANTARA_COLORS.hoodViolet,
          secondary: "#231C33",
          trim: "#A48FD4",
          accent: NUSANTARA_COLORS.emeraldGlow,
          eye: "#5CF5E3",
          torsoW: 1.14,
          torsoH: 1.3,
          shoulderR: 0.34,
          heightScale: 0.98,
        };
      case "elang":
      default:
        return {
          body: NUSANTARA_COLORS.gunmetal,
          secondary: NUSANTARA_COLORS.obsidian,
          trim: NUSANTARA_COLORS.goldBright,
          accent: NUSANTARA_COLORS.emeraldGlow,
          eye: "#F0FAFF",
          torsoW: 1.24,
          torsoH: 1.34,
          shoulderR: 0.36,
          heightScale: 1.0,
        };
    }
  }, [role]);

  // Smooth beveled V-tapered stealth chest polygon
  const vChestShape: [number, number][] = useMemo(() => {
    const hw = cfg.torsoW * 0.52;
    const ww = cfg.torsoW * 0.32;
    const h = cfg.torsoH;
    return [
      [-ww, 0],
      [ww, 0],
      [hw, h * 0.62],
      [hw * 0.86, h],
      [-hw * 0.86, h],
      [-hw, h * 0.62],
    ];
  }, [cfg.torsoW, cfg.torsoH]);

  // Sculpted beveled pec shield plate
  const pecPlate: [number, number][] = useMemo(
    () => [
      [0, -0.22],
      [0.44, -0.14],
      [0.48, 0.24],
      [0.06, 0.3],
    ],
    []
  );

  // Swept beveled back jet wing
  const foldedWing: [number, number][] = useMemo(
    () => [
      [0, 0],
      [1.48, 0.86],
      [1.62, 0.34],
      [0.62, -1.12],
      [0, -0.74],
    ],
    []
  );

  // Curved-bevel stealth fighter chin guard mask
  const chinMask: [number, number][] = useMemo(
    () => [
      [-0.32, 0.14],
      [0.32, 0.14],
      [0.22, -0.16],
      [0, -0.26],
      [-0.22, -0.16],
    ],
    []
  );

  // Swept Javanese Garuda golden crown wing-horn shape for Prabu Garuda
  const crownWing: [number, number][] = useMemo(
    () => [
      [0, 0],
      [0.58, 0.18],
      [0.84, 0.68],
      [0.44, 0.46],
      [0.18, 0.62],
      [0, 0.26],
    ],
    []
  );

  const rightArmRotX =
    gesture === "commandRaise"
      ? -1.18 + (speaking ? Math.sin(t * 7) * 0.08 : 0)
      : gesture === "salute"
        ? -0.92
        : gesture === "point"
          ? -1.02
          : -marchCycle * 0.42;
  const rightArmRotZ =
    gesture === "salute" ? 0.56 : gesture === "commandRaise" ? -0.18 : -0.12;
  const leftArmRotX = gesture === "commandRaise" ? -0.32 : marchCycle * 0.42;

  return (
    <group
      position={[position[0], position[1] + marchStepY + (isKneeling ? -0.58 : 0), position[2]]}
      rotation={rotation}
      scale={scale * cfg.heightScale}
    >
      {/* Ground Contact Shadow Disc */}
      <mesh position={[0, 0.03 - marchStepY, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.18, 24]} />
        <meshBasicMaterial color="#0A0816" transparent opacity={0.44} />
      </mesh>

      {/* LEGS (Rounded Aerospace Capsule Limbs + Spherical Knee Armor!) */}
      <group position={[0, 1.56, 0]}>
        <CelSphere radius={0.48} scale={[cfg.torsoW * 0.78, 0.45, 0.72]} color={cfg.secondary} />
        {/* Royal Emerald Waist Tabard */}
        <CelBevelPlate
          points={[[-0.18, 0], [0.18, 0], [0.14, -0.72], [0, -0.84], [-0.14, -0.72]]}
          depth={0.07}
          bevelSize={0.02}
          bevelThickness={0.02}
          color={NUSANTARA_COLORS.emerald}
          position={[0, -0.05, 0.36]}
        />

        {/* Left & Right Articulated Curved Legs */}
        {[-0.36, 0.36].map((lx, idx) => {
          const isLeft = idx === 0;
          const legRot = isKneeling ? (isLeft ? -0.7 : 0.55) : isLeft ? marchCycle * 0.44 : -marchCycle * 0.44;
          return (
            <group key={idx} position={[lx, -0.18, 0]} rotation={[legRot, 0, 0]}>
              <CelCapsule radius={0.21} length={0.46} color={cfg.body} position={[0, -0.36, 0]} />
              {/* Rounded knee cap */}
              <CelSphere radius={0.22} scale={[1.05, 1.0, 1.15]} color={cfg.trim} position={[0, -0.68, 0.1]} />
              <CelCapsule radius={0.24} length={0.54} color={cfg.secondary} position={[0, -1.06, 0.03]} />
              {/* Aerodynamic Armored Boot */}
              <CelSphere radius={0.28} scale={[1.0, 0.62, 1.48]} color={cfg.body} position={[0, -1.42, 0.14]} />
            </group>
          );
        })}

        {/* Srikandi Graceful Curved Coat-Tassets */}
        {role === "srikandi" && (
          <group>
            <CelBevelPlate
              points={[[0, 0], [0.22, -1.35], [-0.08, -1.42], [-0.12, 0]]}
              depth={0.54}
              bevelSize={0.025}
              bevelThickness={0.025}
              color={cfg.body}
              position={[-0.6, 0, -0.04]}
            />
            <CelBevelPlate
              points={[[0, 0], [0.12, 0], [0.08, -1.42], [-0.22, -1.35]]}
              depth={0.54}
              bevelSize={0.025}
              bevelThickness={0.025}
              color={cfg.body}
              position={[0.6, 0, -0.04]}
            />
          </group>
        )}
      </group>

      {/* UPPER BODY & BEVELED V-TAPERED TORSO */}
      <group position={[0, 1.76 + breathY, 0]} rotation={[isKneeling ? 0.18 : 0, 0, 0]}>
        <CelBevelPlate
          points={vChestShape}
          depth={0.78}
          bevelSize={0.06}
          bevelThickness={0.06}
          color={cfg.body}
        />

        {/* Sculpted Angled Beveled Pectoral Armor Shields */}
        <CelBevelPlate
          points={pecPlate}
          depth={0.14}
          bevelSize={0.03}
          bevelThickness={0.03}
          color={cfg.secondary}
          position={[0.04, 0.96, 0.44]}
          rotation={[0.06, -0.18, 0]}
        />
        <CelBevelPlate
          points={pecPlate}
          depth={0.14}
          bevelSize={0.03}
          bevelThickness={0.03}
          color={cfg.secondary}
          position={[-0.04, 0.96, 0.44]}
          rotation={[0.06, 0.18, 0]}
          scale={[-1, 1, 1]}
        />

        {/* Curved Golden Neck Collar Arch */}
        <mesh position={[0, cfg.torsoH - 0.04, 0.06]} rotation={[Math.PI / 2, 0, 0]} scale={[1.15, 0.85, 1]}>
          <torusGeometry args={[cfg.torsoW * 0.34, 0.065, 10, 22]} />
          <meshBasicMaterial color={cfg.trim} />
        </mesh>

        {/* Contoured Abdomen Ribs */}
        <CelCapsule radius={0.14} length={cfg.torsoW * 0.32} color={cfg.secondary} position={[0, 0.44, 0.36]} rotation={[0, 0, Math.PI / 2]} />
        <CelCapsule radius={0.13} length={cfg.torsoW * 0.28} color={cfg.secondary} position={[0, 0.2, 0.34]} rotation={[0, 0, Math.PI / 2]} />

        {/* Glowing Garuda Diamond Emblem on Chest */}
        <GarudaChestCrest
          position={[0, 0.98, 0.56]}
          scale={role === "prabu" ? 1.15 : 0.94}
          accent={role === "rajawali" ? "#D67A34" : NUSANTARA_COLORS.emerald}
        />

        {/* RAJAWALI: SCULPTED SHROUDED CIRCULAR VTOL JET-NACELLE TURBINES! */}
        {role === "rajawali" && (
          <group>
            {[-0.86, 0.86].map((tx, idx) => (
              <group key={idx} position={[tx, 1.14, 0.28]}>
                <CelCylinder args={[0.45, 0.42, 0.34, 24]} color={NUSANTARA_COLORS.bronzeLight} rotation={[Math.PI / 2, 0, 0]} />
                <CelCylinder args={[0.34, 0.34, 0.38, 22]} color={NUSANTARA_COLORS.visorDark} rotation={[Math.PI / 2, 0, 0]} outline={false} />
                {/* Glowing intake shroud ring */}
                <mesh position={[0, 0, 0.18]}>
                  <torusGeometry args={[0.36, 0.04, 10, 24]} />
                  <meshBasicMaterial color="#FF9F45" />
                </mesh>
                {/* 6 Spinning Curved Turbine Blades */}
                <group rotation={[0, 0, t * (idx === 0 ? 6.2 : -6.2)]}>
                  {[0, 1, 2, 3, 4, 5].map((b) => (
                    <CelBox
                      key={b}
                      args={[0.58, 0.065, 0.05]}
                      color={NUSANTARA_COLORS.goldBright}
                      position={[0, 0, 0.17]}
                      rotation={[0, 0, (b * Math.PI) / 3]}
                      outline={false}
                    />
                  ))}
                </group>
                <mesh position={[0, 0, 0.21]}>
                  <sphereGeometry args={[0.1, 12, 12]} />
                  <meshBasicMaterial color="#FFAA4D" />
                </mesh>
              </group>
            ))}
          </group>
        )}

        {/* PRABU GARUDA: SCULPTED CURVED SHOULDER WING-MANTLES + ROYAL EMERALD CAPE */}
        {role === "prabu" && (
          <group>
            {[-1.08, 1.08].map((sx, idx) => (
              <group key={idx} position={[sx, 1.46, -0.02]} rotation={[0, 0, idx === 0 ? 0.24 : -0.24]}>
                <CelSphere radius={0.44} scale={[1.15, 0.65, 0.96]} color={NUSANTARA_COLORS.obsidian} />
                <mesh position={[0, 0.14, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
                  <torusGeometry args={[0.36, 0.045, 8, 20]} />
                  <meshBasicMaterial color={NUSANTARA_COLORS.goldBright} />
                </mesh>
                {[-0.22, 0, 0.22].map((vx, k) => (
                  <mesh key={k} position={[vx, -0.02, 0.42]}>
                    <circleGeometry args={[0.085, 12]} />
                    <meshBasicMaterial color={NUSANTARA_COLORS.goldBright} />
                  </mesh>
                ))}
              </group>
            ))}
            <CelBevelPlate
              points={[[-0.86, 1.35], [0.86, 1.35], [1.18, -1.15], [-1.18, -1.15]]}
              depth={0.07}
              bevelSize={0.025}
              bevelThickness={0.025}
              color={NUSANTARA_COLORS.emerald}
              position={[0, 0.12, -0.62]}
              rotation={[0.12, 0, 0]}
            />
          </group>
        )}

        {/* SRIKANDI: SWEPT BEVELED CRESCENT SILVER WING-COLLAR */}
        {role === "srikandi" && (
          <group position={[0, 1.44, -0.12]}>
            <CelBevelPlate
              points={[[0, 0], [0.22, 0.12], [0.58, 1.05], [0.16, 0.84], [-0.04, 0.24]]}
              depth={0.14}
              bevelSize={0.025}
              bevelThickness={0.025}
              color={NUSANTARA_COLORS.silver}
              position={[0.42, -0.05, 0]}
              rotation={[0.16, -0.22, -0.18]}
            />
            <CelBevelPlate
              points={[[0, 0], [0.22, 0.12], [0.58, 1.05], [0.16, 0.84], [-0.04, 0.24]]}
              depth={0.14}
              bevelSize={0.025}
              bevelThickness={0.025}
              color={NUSANTARA_COLORS.silver}
              position={[-0.42, -0.05, 0]}
              rotation={[0.16, 0.22, 0.18]}
              scale={[-1, 1, 1]}
            />
          </group>
        )}

        {/* BEVELED FOLDED STEALTH JET WINGS ON BACK */}
        {(role === "elang" || role === "prabu") && (
          <group position={[0, 1.04, -0.56]}>
            <group position={[0.44, 0, 0]} rotation={[0.12, -0.34, 0.18]}>
              <CelBevelPlate points={foldedWing} depth={0.09} bevelSize={0.03} bevelThickness={0.03} color={cfg.secondary} />
            </group>
            <group position={[-0.44, 0, 0]} rotation={[0.12, 0.34, -0.18]} scale={[-1, 1, 1]}>
              <CelBevelPlate points={foldedWing} depth={0.09} bevelSize={0.03} bevelThickness={0.03} color={cfg.secondary} />
            </group>
          </group>
        )}

        {/* LEFT & RIGHT CURVED ARMORED ARMS (Spherical Pauldron + Capsule Bicep & Forearm!) */}
        {[
          { side: -1, rotX: leftArmRotX, rotZ: 0.14 },
          { side: 1, rotX: rightArmRotX, rotZ: rightArmRotZ },
        ].map(({ side, rotX, rotZ }, idx) => (
          <group
            key={idx}
            position={[side * (cfg.torsoW / 2 + cfg.shoulderR * 0.65), 1.24, 0]}
            rotation={[rotX, 0, rotZ]}
          >
            {/* Sculpted Rounded Shoulder Pauldron Dome */}
            <CelSphere radius={cfg.shoulderR} scale={[1.15, 0.92, 1.05]} color={cfg.secondary} />
            <mesh position={[0, 0.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[cfg.shoulderR * 0.98, 0.038, 8, 20]} />
              <meshBasicMaterial color={cfg.trim} />
            </mesh>
            {/* Rounded upper arm */}
            <CelCapsule radius={0.18} length={0.44} color={cfg.body} position={[0, -0.54, 0]} />
            {/* Spherical elbow joint */}
            <CelSphere radius={0.18} color={cfg.trim} position={[0, -0.88, 0]} />
            {/* Contoured armored gauntlet forearm */}
            <CelCapsule radius={0.22} length={0.48} color={cfg.secondary} position={[0, -1.26, 0.05]} />
            {/* Fist */}
            <CelSphere radius={0.18} color={cfg.body} position={[0, -1.68, 0.07]} />
          </group>
        ))}

        {/* SCULPTED CURVED AEROSPACE DOME HELMET + EXPRESSIVE 3D VISOR EYES! */}
        <group position={[0, 1.88 + speakBob, 0.06]} rotation={[headNod, headYaw, 0]}>
          <CelCylinder args={[0.2, 0.26, 0.34, 14]} color="#242838" position={[0, -0.34, 0]} />

          {/* Smooth Sculpted Jet-Pilot Helmet Dome (NO flat square box!) */}
          <CelSphere
            radius={role === "prabu" ? 0.56 : 0.49}
            scale={[1.04, 0.94, 1.02]}
            color={cfg.body}
            position={[0, 0.14, -0.02]}
            hullScale={1.06}
            segments={24}
          />

          {/* Swept Side Aero Ear-Fins */}
          <CelBevelPlate
            points={[[0, -0.18], [0.16, 0.06], [0.06, 0.38], [-0.08, 0.14]]}
            depth={0.08}
            bevelSize={0.02}
            bevelThickness={0.02}
            color={cfg.trim}
            position={[-(role === "prabu" ? 0.56 : 0.49), 0.14, 0.0]}
            rotation={[0, -Math.PI / 2, 0]}
          />
          <CelBevelPlate
            points={[[0, -0.18], [0.16, 0.06], [0.06, 0.38], [-0.08, 0.14]]}
            depth={0.08}
            bevelSize={0.02}
            bevelThickness={0.02}
            color={cfg.trim}
            position={[role === "prabu" ? 0.56 : 0.49, 0.14, 0.0]}
            rotation={[0, Math.PI / 2, 0]}
          />

          {/* Curved Recessed Dark Smoked Visor Shield */}
          <CelSphere
            radius={role === "prabu" ? 0.48 : 0.42}
            scale={[1.02, 0.46, 0.85]}
            color={NUSANTARA_COLORS.visorDark}
            position={[0, 0.13, 0.22]}
            outline={false}
          />

          {/* Sculpted Tapered Beveled Fighter Chin-Guard Mask */}
          <CelBevelPlate
            points={chinMask}
            depth={0.44}
            bevelSize={0.035}
            bevelThickness={0.035}
            color={cfg.secondary}
            position={[0, -0.14, 0.25]}
          />

          {/* Subtle glowing jawline comms vents when speaking */}
          {[-0.22, 0.22].map((vx, i) => (
            <mesh key={i} position={[vx, -0.16, 0.49]}>
              <sphereGeometry args={[0.042, 10, 10]} />
              <meshBasicMaterial color={speaking ? cfg.accent : "#3B4360"} />
            </mesh>
          ))}

          {/* EXPRESSIVE 3D CARTOON EYES INSIDE CURVED VISOR */}
          <ExpressiveVisorEyes3D
            position={[0, 0.13, role === "prabu" ? 0.57 : 0.52]}
            scale={role === "prabu" ? 0.92 : 0.84}
            mood={mood}
            eyeColor={cfg.eye}
            frame={frame}
            fps={fps}
            gazeX={gazeX}
            gazeY={gazeY}
            blinkOffset={role === "prabu" ? 0.4 : role === "elang" ? 1.2 : 2.1}
          />

          {/* PRABU GARUDA: SWEPT WINGED GOLDEN MAHKOTA GARUDA CROWN + EMERALD GEM */}
          {role === "prabu" && (
            <group position={[0, 0.42, 0.06]}>
              {/* Curved golden diadem circlet */}
              <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1.05, 0.96, 1]}>
                <torusGeometry args={[0.52, 0.075, 10, 26]} />
                <meshBasicMaterial color={NUSANTARA_COLORS.gold} />
              </mesh>
              {/* Sweeping winged Nusantara gold crest left & right */}
              <CelBevelPlate points={crownWing} depth={0.1} bevelSize={0.025} bevelThickness={0.025} color={NUSANTARA_COLORS.goldBright} position={[0.08, 0.04, 0.32]} />
              <CelBevelPlate points={crownWing} depth={0.1} bevelSize={0.025} bevelThickness={0.025} color={NUSANTARA_COLORS.goldBright} position={[-0.08, 0.04, 0.32]} scale={[-1, 1, 1]} />
              {/* Center tall spire */}
              <CelBevelPlate
                points={[[-0.14, 0], [0.14, 0], [0, 0.84]]}
                depth={0.12}
                bevelSize={0.025}
                bevelThickness={0.025}
                color={NUSANTARA_COLORS.goldBright}
                position={[0, 0.06, 0.36]}
              />
              {/* Faceted Glowing Emerald Octahedron Crown Jewel! */}
              <mesh position={[0, 0.24, 0.48]} scale={[0.16, 0.22, 0.14]}>
                <octahedronGeometry args={[1, 0]} />
                <meshStandardMaterial
                  color={NUSANTARA_COLORS.emeraldGlow}
                  emissive={NUSANTARA_COLORS.emeraldGlow}
                  emissiveIntensity={0.95}
                />
              </mesh>
            </group>
          )}

          {/* BIMA: SCULPTED CURVED STEALTH COWL HOOD */}
          {role === "bima" && (
            <group position={[0, 0.12, -0.05]}>
              <CelSphere radius={0.68} scale={[1.02, 1.05, 1.05]} color="#251C36" position={[0, 0.08, -0.14]} />
              {/* Angled hood brow peak */}
              <CelBevelPlate
                points={[[-0.58, 0], [0.58, 0], [0, 0.34]]}
                depth={0.55}
                bevelSize={0.03}
                bevelThickness={0.03}
                color="#33284A"
                position={[0, 0.46, 0.24]}
                rotation={[0.25, 0, 0]}
              />
            </group>
          )}
        </group>
      </group>
    </group>
  );
};
