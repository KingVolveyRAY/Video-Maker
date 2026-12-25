import React, { useMemo } from "react";
import * as THREE from "three";
import {
  CelBox,
  CelCylinder,
  CelExtrude,
  ExpressiveVisorEyes3D,
  EyeMood,
  INK_COLOR,
  NUSANTARA_COLORS,
} from "./CelMaterials";

export type MechRole = "prabu" | "elang" | "rajawali" | "srikandi" | "bima";

/**
 * Inverted-hull thick comic-ink silhouette box (gives real thick Borderlands outlines in WebGL!)
 */
const InkBox: React.FC<{
  args: [number, number, number];
  color: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  emissive?: string;
  emissiveIntensity?: number;
  hull?: number;
}> = ({
  args,
  color,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  emissive = "#000000",
  emissiveIntensity = 0,
  hull = 0.052,
}) => (
  <group position={position} rotation={rotation}>
    <mesh>
      <boxGeometry args={[args[0] + hull, args[1] + hull, args[2] + hull]} />
      <meshBasicMaterial color={INK_COLOR} side={THREE.BackSide} />
    </mesh>
    <CelBox
      args={args}
      color={color}
      emissive={emissive}
      emissiveIntensity={emissiveIntensity}
    />
  </group>
);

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
      emissiveIntensity={0.45}
      rotation={[0, 0, Math.PI / 4]}
    />
    <CelBox args={[0.16, 0.05, 0.1]} color={NUSANTARA_COLORS.goldBright} position={[0, -0.02, 0.01]} outline={false} />
    <CelBox args={[0.05, 0.12, 0.1]} color={NUSANTARA_COLORS.goldBright} position={[0, 0.04, 0.01]} outline={false} />
    <CelBox args={[0.05, 0.09, 0.1]} color={NUSANTARA_COLORS.goldBright} position={[-0.07, 0.03, 0.01]} rotation={[0, 0, 0.22]} outline={false} />
    <CelBox args={[0.05, 0.09, 0.1]} color={NUSANTARA_COLORS.goldBright} position={[0.07, 0.03, 0.01]} rotation={[0, 0, -0.22]} outline={false} />
  </group>
);

/**
 * ARTICULATED 3D CEL-SHADED INDONESIAN JET-MECHA WARRIOR (Sleek Aerospace V-Taper Edition!)
 * Sculpted V-tapered stealth chest, angular jet-mask faceplate (no blocky mouth bar!),
 * layered pauldrons, spinning VTOL turbines, folded fighter wings, and grounded contact shadow!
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
  const speakBob = speaking ? Math.sin(t * 14) * 0.03 + Math.sin(t * 9) * 0.018 : 0;
  const headNod = speaking ? Math.sin(t * 7.5) * 0.065 : Math.sin(t * 1.4) * 0.022;
  const headYaw = speaking ? Math.sin(t * 3.8) * 0.075 : 0;

  const marchCycle = marching ? Math.sin(t * 5.2) : 0;
  const marchStepY = marching ? Math.abs(Math.sin(t * 5.2)) * 0.12 : 0;
  const isKneeling = gesture === "kneel";

  const cfg = useMemo(() => {
    switch (role) {
      case "prabu":
        return {
          body: NUSANTARA_COLORS.obsidian,
          secondary: "#333852",
          trim: NUSANTARA_COLORS.gold,
          accent: NUSANTARA_COLORS.emeraldGlow,
          eye: "#FFD659",
          torsoW: 1.56,
          torsoH: 1.44,
          shoulderW: 0.64,
          heightScale: 1.16,
        };
      case "rajawali":
        return {
          body: "#4B4756",
          secondary: NUSANTARA_COLORS.bronze,
          trim: NUSANTARA_COLORS.gold,
          accent: "#FF8A3D",
          eye: "#FF9F45",
          torsoW: 1.44,
          torsoH: 1.34,
          shoulderW: 0.62,
          heightScale: 1.05,
        };
      case "srikandi":
        return {
          body: NUSANTARA_COLORS.silver,
          secondary: "#6A718C",
          trim: NUSANTARA_COLORS.gold,
          accent: "#66E6FF",
          eye: "#A8F0FF",
          torsoW: 1.02,
          torsoH: 1.32,
          shoulderW: 0.44,
          heightScale: 1.04,
        };
      case "bima":
        return {
          body: NUSANTARA_COLORS.hoodViolet,
          secondary: "#241E33",
          trim: "#9D88C9",
          accent: NUSANTARA_COLORS.emeraldGlow,
          eye: "#5CF5E3",
          torsoW: 1.12,
          torsoH: 1.3,
          shoulderW: 0.48,
          heightScale: 0.98,
        };
      case "elang":
      default:
        return {
          body: NUSANTARA_COLORS.gunmetal,
          secondary: NUSANTARA_COLORS.obsidian,
          trim: NUSANTARA_COLORS.gold,
          accent: NUSANTARA_COLORS.emeraldGlow,
          eye: "#F0FAFF",
          torsoW: 1.24,
          torsoH: 1.34,
          shoulderW: 0.52,
          heightScale: 1.0,
        };
    }
  }, [role]);

  // Tapered heroic V-chest polygon (wide shoulders narrowing down to athletic stealth waist!)
  const vChestShape: [number, number][] = useMemo(() => {
    const hw = cfg.torsoW * 0.52;
    const ww = cfg.torsoW * 0.34;
    const h = cfg.torsoH;
    return [
      [-ww, 0],
      [ww, 0],
      [hw, h * 0.62],
      [hw * 0.88, h],
      [-hw * 0.88, h],
      [-hw, h * 0.62],
    ];
  }, [cfg.torsoW, cfg.torsoH]);

  // Sleek folded fighter wing polygon
  const foldedWing: [number, number][] = [
    [0, 0],
    [1.42, 0.82],
    [1.56, 0.32],
    [0.58, -1.08],
    [0, -0.74],
  ];

  // Angled stealth chin-mask polygon (sleek fighter faceplate beneath visor eyes!)
  const chinMask: [number, number][] = [
    [-0.34, 0.14],
    [0.34, 0.14],
    [0.24, -0.18],
    [0, -0.27],
    [-0.24, -0.18],
  ];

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
        <circleGeometry args={[1.15, 24]} />
        <meshBasicMaterial color="#0A0816" transparent opacity={0.42} />
      </mesh>

      {/* LEGS */}
      <group position={[0, 1.56, 0]}>
        <InkBox args={[cfg.torsoW * 0.72, 0.34, 0.68]} color={cfg.secondary} />
        {/* Royal Emerald Waist Tabard */}
        <CelBox args={[0.34, 0.72, 0.1]} color={NUSANTARA_COLORS.emerald} position={[0, -0.38, 0.36]} />
        <CelBox args={[0.38, 0.08, 0.12]} color={cfg.trim} position={[0, -0.7, 0.36]} outline={false} />

        {/* Left Leg */}
        <group position={[-0.36, -0.18, 0]} rotation={[isKneeling ? -0.7 : marchCycle * 0.44, 0, 0]}>
          <InkBox args={[0.38, 0.72, 0.44]} color={cfg.body} position={[0, -0.34, 0]} />
          <InkBox args={[0.44, 0.78, 0.52]} color={cfg.secondary} position={[0, -1.04, 0.04]} />
          <CelBox args={[0.3, 0.24, 0.12]} color={cfg.trim} position={[0, -0.7, 0.3]} rotation={[0.15, 0, 0]} outline={false} />
          <InkBox args={[0.5, 0.28, 0.78]} color={cfg.body} position={[0, -1.42, 0.14]} />
        </group>

        {/* Right Leg */}
        <group position={[0.36, -0.18, 0]} rotation={[isKneeling ? 0.55 : -marchCycle * 0.44, 0, 0]}>
          <InkBox args={[0.38, 0.72, 0.44]} color={cfg.body} position={[0, -0.34, 0]} />
          <InkBox args={[0.44, 0.78, 0.52]} color={cfg.secondary} position={[0, -1.04, 0.04]} />
          <CelBox args={[0.3, 0.24, 0.12]} color={cfg.trim} position={[0, -0.7, 0.3]} rotation={[0.15, 0, 0]} outline={false} />
          <InkBox args={[0.5, 0.28, 0.78]} color={cfg.body} position={[0, -1.42, 0.14]} />
        </group>

        {/* Srikandi Sleek Metallic Coat-Tassets */}
        {role === "srikandi" && (
          <group>
            <CelBox args={[0.12, 1.38, 0.62]} color={cfg.body} position={[-0.6, -0.68, -0.05]} rotation={[0, 0, -0.14]} />
            <CelBox args={[0.12, 1.38, 0.62]} color={cfg.body} position={[0.6, -0.68, -0.05]} rotation={[0, 0, 0.14]} />
          </group>
        )}
      </group>

      {/* UPPER BODY & TAPERED V-CHEST TORSO */}
      <group position={[0, 1.76 + breathY, 0]} rotation={[isKneeling ? 0.18 : 0, 0, 0]}>
        {/* Sculpted V-Tapered Stealth Chest */}
        <CelExtrude points={vChestShape} depth={0.86} color={cfg.body} position={[0, 0, 0]} />

        {/* Angled Armored Pectoral Plates (layered aerospace detail!) */}
        <CelBox
          args={[cfg.torsoW * 0.42, 0.54, 0.24]}
          color={cfg.secondary}
          position={[-cfg.torsoW * 0.24, 0.96, 0.38]}
          rotation={[0.08, 0.16, 0.08]}
        />
        <CelBox
          args={[cfg.torsoW * 0.42, 0.54, 0.24]}
          color={cfg.secondary}
          position={[cfg.torsoW * 0.24, 0.96, 0.38]}
          rotation={[0.08, -0.16, -0.08]}
        />
        {/* Golden V-Collar Trim */}
        <CelBox args={[cfg.torsoW * 0.92, 0.11, 0.92]} color={cfg.trim} position={[0, cfg.torsoH - 0.08, 0.02]} outline={false} />
        {/* Athletic armored abs ribs */}
        <CelBox args={[cfg.torsoW * 0.48, 0.16, 0.18]} color={cfg.secondary} position={[0, 0.44, 0.4]} />
        <CelBox args={[cfg.torsoW * 0.42, 0.16, 0.18]} color={cfg.secondary} position={[0, 0.22, 0.38]} />

        {/* Glowing Garuda Diamond Emblem on Chest */}
        <GarudaChestCrest
          position={[0, 0.96, 0.54]}
          scale={role === "prabu" ? 1.15 : 0.92}
          accent={role === "rajawali" ? "#D67A34" : NUSANTARA_COLORS.emerald}
        />

        {/* RAJAWALI: TWIN ROTATING CIRCULAR VTOL TURBINE FANS */}
        {role === "rajawali" && (
          <group>
            {[-0.86, 0.86].map((tx, idx) => (
              <group key={idx} position={[tx, 1.12, 0.26]}>
                <CelCylinder
                  args={[0.42, 0.42, 0.34, 14]}
                  color={NUSANTARA_COLORS.bronzeLight}
                  rotation={[Math.PI / 2, 0, 0]}
                />
                <CelCylinder
                  args={[0.32, 0.32, 0.38, 14]}
                  color={NUSANTARA_COLORS.visorDark}
                  rotation={[Math.PI / 2, 0, 0]}
                />
                <group rotation={[0, 0, t * (idx === 0 ? 5.8 : -5.8)]}>
                  {[0, 1, 2, 3].map((b) => (
                    <CelBox
                      key={b}
                      args={[0.56, 0.07, 0.06]}
                      color={NUSANTARA_COLORS.goldBright}
                      position={[0, 0, 0.18]}
                      rotation={[0, 0, (b * Math.PI) / 4]}
                      outline={false}
                    />
                  ))}
                </group>
                <mesh position={[0, 0, 0.21]}>
                  <sphereGeometry args={[0.09, 10, 10]} />
                  <meshBasicMaterial color="#FF9F45" />
                </mesh>
              </group>
            ))}
          </group>
        )}

        {/* PRABU GARUDA: GOLDEN SHOULDER JET-STACKS & ROYAL EMERALD CAPE */}
        {role === "prabu" && (
          <group>
            {[-1.08, 1.08].map((sx, idx) => (
              <group key={idx} position={[sx, 1.46, -0.04]} rotation={[0, 0, idx === 0 ? 0.22 : -0.22]}>
                <InkBox args={[0.78, 0.44, 0.72]} color={NUSANTARA_COLORS.obsidian} />
                <CelBox args={[0.82, 0.1, 0.76]} color={NUSANTARA_COLORS.goldBright} position={[0, 0.2, 0]} outline={false} />
                {[-0.22, 0, 0.22].map((vx, k) => (
                  <mesh key={k} position={[vx, 0, 0.38]}>
                    <circleGeometry args={[0.09, 10]} />
                    <meshBasicMaterial color={NUSANTARA_COLORS.goldBright} />
                  </mesh>
                ))}
              </group>
            ))}
            <CelBox args={[1.65, 2.35, 0.08]} color={NUSANTARA_COLORS.emerald} position={[0, 0.2, -0.58]} rotation={[0.12, 0, 0]} />
          </group>
        )}

        {/* SRIKANDI: HIGH AERODYNAMIC SILVER WING-COLLAR */}
        {role === "srikandi" && (
          <group position={[0, 1.46, -0.12]}>
            <CelBox args={[0.16, 0.92, 0.48]} color={NUSANTARA_COLORS.silver} position={[-0.64, 0.26, 0]} rotation={[0.16, 0.25, 0.36]} />
            <CelBox args={[0.16, 0.92, 0.48]} color={NUSANTARA_COLORS.silver} position={[0.64, 0.26, 0]} rotation={[0.16, -0.25, -0.36]} />
            <CelBox args={[1.22, 0.1, 0.14]} color={NUSANTARA_COLORS.goldBright} position={[0, -0.06, 0.22]} outline={false} />
          </group>
        )}

        {/* FOLDED STEALTH JET WINGS ON BACK */}
        {(role === "elang" || role === "prabu") && (
          <group position={[0, 1.04, -0.56]}>
            <group position={[0.42, 0, 0]} rotation={[0.12, -0.32, 0.18]}>
              <CelExtrude points={foldedWing} depth={0.12} color={cfg.secondary} />
            </group>
            <group position={[-0.42, 0, 0]} rotation={[0.12, 0.32, -0.18]} scale={[-1, 1, 1]}>
              <CelExtrude points={foldedWing} depth={0.12} color={cfg.secondary} />
            </group>
          </group>
        )}

        {/* LEFT ARM (Angled Layered Pauldron!) */}
        <group position={[-(cfg.torsoW / 2 + cfg.shoulderW * 0.44), 1.22, 0]} rotation={[leftArmRotX, 0, 0.12]}>
          <InkBox args={[cfg.shoulderW, 0.52, 0.62]} color={cfg.secondary} rotation={[0, 0, 0.22]} />
          <CelBox args={[cfg.shoulderW + 0.06, 0.09, 0.66]} color={cfg.trim} position={[0, 0.22, 0]} rotation={[0, 0, 0.22]} outline={false} />
          <InkBox args={[0.36, 0.68, 0.4]} color={cfg.body} position={[0, -0.56, 0]} />
          <InkBox args={[0.44, 0.72, 0.46]} color={cfg.secondary} position={[0, -1.24, 0.06]} />
          <CelBox args={[0.32, 0.26, 0.32]} color={cfg.body} position={[0, -1.72, 0.08]} />
        </group>

        {/* RIGHT ARM */}
        <group position={[cfg.torsoW / 2 + cfg.shoulderW * 0.44, 1.22, 0]} rotation={[rightArmRotX, 0, rightArmRotZ]}>
          <InkBox args={[cfg.shoulderW, 0.52, 0.62]} color={cfg.secondary} rotation={[0, 0, -0.22]} />
          <CelBox args={[cfg.shoulderW + 0.06, 0.09, 0.66]} color={cfg.trim} position={[0, 0.22, 0]} rotation={[0, 0, -0.22]} outline={false} />
          <InkBox args={[0.36, 0.68, 0.4]} color={cfg.body} position={[0, -0.56, 0]} />
          <InkBox args={[0.44, 0.72, 0.46]} color={cfg.secondary} position={[0, -1.24, 0.06]} />
          <CelBox args={[0.32, 0.26, 0.32]} color={cfg.body} position={[0, -1.72, 0.08]} />
        </group>

        {/* SCULPTED AEROSPACE MECHA HELMET + EXPRESSIVE 3D VISOR EYES (NO BLOCKY MOUTH BAR!) */}
        <group position={[0, 1.84 + speakBob, 0.06]} rotation={[headNod, headYaw, 0]}>
          <CelCylinder args={[0.21, 0.27, 0.34, 8]} color="#252838" position={[0, -0.32, 0]} />

          {/* Upper Helmet Cranium */}
          <InkBox
            args={[role === "prabu" ? 0.94 : 0.82, role === "prabu" ? 0.58 : 0.54, 0.8]}
            color={cfg.body}
            position={[0, 0.14, 0]}
          />
          {/* Sleek Side Ear-Fins / Antennae */}
          <CelBox args={[0.1, 0.44, 0.24]} color={cfg.secondary} position={[-(role === "prabu" ? 0.52 : 0.45), 0.18, 0.02]} rotation={[-0.22, 0, 0.12]} />
          <CelBox args={[0.1, 0.44, 0.24]} color={cfg.secondary} position={[role === "prabu" ? 0.52 : 0.45, 0.18, 0.02]} rotation={[-0.22, 0, -0.12]} />

          {/* Dark Recessed Visor Band */}
          <CelBox
            args={[role === "prabu" ? 0.84 : 0.74, 0.36, 0.16]}
            color={NUSANTARA_COLORS.visorDark}
            position={[0, 0.11, 0.38]}
          />
          {/* Angled Brow Ridge Crest */}
          <CelBox
            args={[role === "prabu" ? 0.96 : 0.84, 0.09, 0.86]}
            color={cfg.trim}
            position={[0, 0.36, 0.02]}
            outline={false}
          />

          {/* Sculpted Tapered Fighter-Jet Chin Guard Faceplate (replaces flat cyan mouth rectangle!) */}
          <CelExtrude
            points={chinMask}
            depth={0.54}
            color={cfg.secondary}
            position={[0, -0.14, 0.22]}
          />
          {/* Subtle glowing vocal-pulse side vents on jawline when speaking */}
          {[-0.23, 0.23].map((vx, i) => (
            <CelBox
              key={i}
              args={[0.07, 0.05, 0.06]}
              color={speaking ? cfg.accent : "#38405C"}
              emissive={speaking ? cfg.accent : "#000000"}
              emissiveIntensity={speaking ? 0.85 + Math.sin(t * 22) * 0.25 : 0}
              position={[vx, -0.18, 0.5]}
              outline={false}
            />
          ))}

          {/* EXPRESSIVE 3D CARTOON EYES INSIDE VISOR */}
          <ExpressiveVisorEyes3D
            position={[0, 0.12, 0.48]}
            scale={role === "prabu" ? 0.9 : 0.82}
            mood={mood}
            eyeColor={cfg.eye}
            frame={frame}
            fps={fps}
            gazeX={gazeX}
            gazeY={gazeY}
            blinkOffset={role === "prabu" ? 0.4 : role === "elang" ? 1.2 : 2.1}
          />

          {/* PRABU GARUDA: MAJESTIC 5-SPIRE GOLDEN MAHKOTA GARUDA CROWN */}
          {role === "prabu" && (
            <group position={[0, 0.48, 0.02]}>
              <InkBox args={[1.04, 0.22, 0.88]} color={NUSANTARA_COLORS.gold} />
              <CelBox args={[0.24, 0.72, 0.18]} color={NUSANTARA_COLORS.goldBright} position={[0, 0.38, 0.36]} />
              <CelBox args={[0.2, 0.56, 0.16]} color={NUSANTARA_COLORS.gold} position={[-0.38, 0.32, 0.32]} rotation={[0, 0, 0.26]} />
              <CelBox args={[0.2, 0.56, 0.16]} color={NUSANTARA_COLORS.gold} position={[0.38, 0.32, 0.32]} rotation={[0, 0, -0.26]} />
              <CelBox args={[0.16, 0.44, 0.2]} color={NUSANTARA_COLORS.gold} position={[-0.52, 0.24, -0.1]} rotation={[0, 0, 0.34]} />
              <CelBox args={[0.16, 0.44, 0.2]} color={NUSANTARA_COLORS.gold} position={[0.52, 0.24, -0.1]} rotation={[0, 0, -0.34]} />
              <CelBox
                args={[0.2, 0.2, 0.12]}
                color={NUSANTARA_COLORS.emeraldGlow}
                emissive={NUSANTARA_COLORS.emeraldGlow}
                emissiveIntensity={0.85}
                position={[0, 0.22, 0.46]}
                rotation={[0, 0, Math.PI / 4]}
              />
            </group>
          )}

          {/* BIMA: ANGULAR ARMORED STEALTH HOOD */}
          {role === "bima" && (
            <group position={[0, 0.14, -0.02]}>
              <InkBox args={[1.14, 0.94, 0.96]} color="#2A213B" position={[0, 0.12, -0.16]} />
              <CelBox args={[1.18, 0.22, 0.58]} color="#352B4A" position={[0, 0.52, 0.22]} rotation={[0.24, 0, 0]} />
              <CelBox args={[0.16, 0.9, 0.54]} color="#2A213B" position={[-0.54, 0.08, 0.18]} />
              <CelBox args={[0.16, 0.9, 0.54]} color="#2A213B" position={[0.54, 0.08, 0.18]} />
            </group>
          )}
        </group>
      </group>
    </group>
  );
};
