import React, { useMemo } from "react";
import * as THREE from "three";

/**
 * Shared 3-band crisp cel-shading gradient map (NearestFilter, no mipmaps)
 * Produces the iconic stylized Borderlands / Sky Kingdom stepped toon look!
 */
let cachedGradient: THREE.DataTexture | null = null;

export const getCelGradientMap = (): THREE.DataTexture => {
  if (cachedGradient) return cachedGradient;
  // 4-step warm toon ramp: deep shadow -> mid shadow -> lit -> bright rim
  const data = new Uint8Array([
    85, 85, 98, 255,
    158, 158, 170, 255,
    226, 224, 230, 255,
    255, 252, 246, 255,
  ]);
  const tex = new THREE.DataTexture(data, 4, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  cachedGradient = tex;
  return tex;
};

export const INK_COLOR = "#161124";

export const NUSANTARA_COLORS = {
  obsidian: "#2A2C40",
  obsidianLight: "#3F435E",
  gunmetal: "#4A5268",
  gold: "#E6A93C",
  goldBright: "#FFD76E",
  emerald: "#1F8A70",
  emeraldGlow: "#46F0C8",
  crimson: "#C73A50",
  silver: "#C8CDD9",
  silverDark: "#878EA3",
  bronze: "#8A6B4A",
  bronzeLight: "#B58D60",
  hoodViolet: "#362C47",
  visorDark: "#141926",
};

/**
 * Cel-shaded Box with crisp dark ink panel-line outlines
 */
export const CelBox: React.FC<{
  args: [number, number, number];
  color: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  emissive?: string;
  emissiveIntensity?: number;
  outline?: boolean;
}> = ({
  args,
  color,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  emissive = "#000000",
  emissiveIntensity = 0,
  outline = true,
}) => {
  const grad = useMemo(() => getCelGradientMap(), []);
  const edgesGeom = useMemo(() => {
    const b = new THREE.BoxGeometry(args[0], args[1], args[2]);
    const e = new THREE.EdgesGeometry(b, 20);
    b.dispose();
    return e;
  }, [args[0], args[1], args[2]]);

  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <boxGeometry args={args} />
        <meshToonMaterial
          color={color}
          gradientMap={grad}
          emissive={emissive}
          emissiveIntensity={emissiveIntensity}
        />
      </mesh>
      {outline && (
        <lineSegments geometry={edgesGeom}>
          <lineBasicMaterial color={INK_COLOR} />
        </lineSegments>
      )}
    </group>
  );
};

/**
 * Cel-shaded Cylinder / Prism with crisp ink outlines
 */
export const CelCylinder: React.FC<{
  args: [number, number, number, number?];
  color: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  emissive?: string;
  emissiveIntensity?: number;
  outline?: boolean;
}> = ({
  args,
  color,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  emissive = "#000000",
  emissiveIntensity = 0,
  outline = true,
}) => {
  const grad = useMemo(() => getCelGradientMap(), []);
  const segs = args[3] ?? 12;
  const edgesGeom = useMemo(() => {
    const g = new THREE.CylinderGeometry(args[0], args[1], args[2], segs);
    const e = new THREE.EdgesGeometry(g, 24);
    g.dispose();
    return e;
  }, [args[0], args[1], args[2], segs]);

  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <cylinderGeometry args={[args[0], args[1], args[2], segs]} />
        <meshToonMaterial
          color={color}
          gradientMap={grad}
          emissive={emissive}
          emissiveIntensity={emissiveIntensity}
        />
      </mesh>
      {outline && (
        <lineSegments geometry={edgesGeom}>
          <lineBasicMaterial color={INK_COLOR} />
        </lineSegments>
      )}
    </group>
  );
};

/**
 * Cel-shaded Extruded Wing / Armor Fin Plate with crisp dark outlines
 */
export const CelExtrude: React.FC<{
  points: [number, number][];
  depth: number;
  color: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  emissive?: string;
  emissiveIntensity?: number;
}> = ({
  points,
  depth,
  color,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  emissive = "#000000",
  emissiveIntensity = 0,
}) => {
  const grad = useMemo(() => getCelGradientMap(), []);
  const { geom, edges } = useMemo(() => {
    const shape = new THREE.Shape();
    points.forEach(([x, y], idx) => {
      if (idx === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    });
    shape.closePath();
    const g = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: false,
    });
    g.translate(0, 0, -depth / 2);
    const e = new THREE.EdgesGeometry(g, 20);
    return { geom: g, edges: e };
  }, [points, depth]);

  return (
    <group position={position} rotation={rotation}>
      <mesh geometry={geom}>
        <meshToonMaterial
          color={color}
          gradientMap={grad}
          emissive={emissive}
          emissiveIntensity={emissiveIntensity}
        />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color={INK_COLOR} />
      </lineSegments>
    </group>
  );
};

export type EyeMood = "calm" | "serious" | "angry" | "solemn" | "alert" | "commanding";

/**
 * SIGNATURE EXPRESSIVE 3D CARTOON EYES ON COCKPIT CANOPY / MECH VISOR!
 * Matches the exact iconic style of konten pesawat.mp4 (rounded expressive eyes + tilted brow eyelids + periodic blink!)
 */
export const ExpressiveVisorEyes3D: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  mood: EyeMood;
  eyeColor?: string;
  pupilColor?: string;
  frame: number;
  fps: number;
  gazeX?: number;
  gazeY?: number;
  blinkOffset?: number;
}> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  mood,
  eyeColor = "#F7FBFF",
  pupilColor = "#141828",
  frame,
  fps,
  gazeX = 0,
  gazeY = 0,
  blinkOffset = 0.6,
}) => {
  const sec = frame / fps + blinkOffset;
  const cycle = sec % 3.4;
  let blinkOpen = 1;
  if (cycle < 0.16) {
    const u = cycle / 0.16;
    blinkOpen = 1 - (u < 0.5 ? u * 2 : (1 - u) * 2) * 0.92;
  }

  // Eyelid tilt angle based on character emotion
  const browAngle =
    mood === "angry"
      ? 0.34
      : mood === "commanding"
        ? 0.24
        : mood === "serious"
          ? 0.14
          : mood === "solemn"
            ? -0.22
            : mood === "alert"
              ? -0.08
              : 0.04;

  const lidDrop =
    mood === "angry"
      ? 0.12
      : mood === "commanding"
        ? 0.11
        : mood === "serious"
          ? 0.08
          : mood === "solemn"
            ? 0.1
            : mood === "alert"
              ? -0.02
              : 0.05;

  const irisGlow =
    eyeColor === "#FFD659" || eyeColor === "#4AF2D0" || eyeColor === "#FF8A3D"
      ? 0.75
      : 0.25;

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Left & Right Eye sockets */}
      {[-0.24, 0.24].map((ex, idx) => {
        const isLeft = idx === 0;
        const tilt = isLeft ? -browAngle : browAngle;
        return (
          <group key={idx} position={[ex, 0, 0]}>
            {/* Eye sclera white/glowing oval */}
            <mesh scale={[1, Math.max(0.08, blinkOpen), 0.35]}>
              <sphereGeometry args={[0.17, 16, 12]} />
              <meshStandardMaterial
                color={eyeColor}
                emissive={eyeColor}
                emissiveIntensity={irisGlow}
                roughness={0.2}
              />
            </mesh>
            {/* Dark iris + pupil */}
            {blinkOpen > 0.25 && (
              <group position={[gazeX * 0.055, gazeY * 0.04, 0.052]}>
                <mesh scale={[1, 1, 0.4]}>
                  <sphereGeometry args={[0.075, 14, 12]} />
                  <meshBasicMaterial color={pupilColor} />
                </mesh>
                {/* Specular catchlight */}
                <mesh position={[-0.025, 0.03, 0.025]}>
                  <sphereGeometry args={[0.024, 8, 8]} />
                  <meshBasicMaterial color="#FFFFFF" />
                </mesh>
              </group>
            )}
            {/* Articulated dark armored upper eyelid / eyebrow bar */}
            <mesh
              position={[0, 0.145 - lidDrop * 0.55 - (1 - blinkOpen) * 0.12, 0.055]}
              rotation={[0, 0, tilt]}
            >
              <boxGeometry args={[0.37, 0.11, 0.06]} />
              <meshBasicMaterial color={INK_COLOR} />
            </mesh>
            {/* Subtle lower eyelid rim */}
            <mesh position={[0, -0.155, 0.04]}>
              <boxGeometry args={[0.34, 0.04, 0.05]} />
              <meshBasicMaterial color={INK_COLOR} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};
