import React, { useMemo } from "react";
import * as THREE from "three";

/**
 * Shared 4-band crisp cel-shading gradient map (NearestFilter, no mipmaps)
 * Delivers rich Borderlands / Sky Kingdom stepped anime lighting with crisp shadow cutoffs!
 */
let cachedGradient: THREE.DataTexture | null = null;

export const getCelGradientMap = (): THREE.DataTexture => {
  if (cachedGradient) return cachedGradient;
  const data = new Uint8Array([
    82, 82, 98, 255,
    154, 156, 172, 255,
    224, 224, 232, 255,
    255, 253, 248, 255,
  ]);
  const tex = new THREE.DataTexture(data, 4, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  cachedGradient = tex;
  return tex;
};

export const INK_COLOR = "#141022";

export const NUSANTARA_COLORS = {
  obsidian: "#333852",
  obsidianLight: "#4B5275",
  gunmetal: "#566280",
  gunmetalLight: "#7280A3",
  gold: "#E8AA3B",
  goldBright: "#FFDA73",
  emerald: "#1B8F74",
  emeraldGlow: "#48F5CE",
  crimson: "#D13B55",
  silver: "#D4DAE6",
  silverDark: "#8992AA",
  bronze: "#8E6B47",
  bronzeLight: "#BE9362",
  hoodViolet: "#342947",
  visorDark: "#121724",
  glassTint: "#1C2942",
};

/**
 * Cel-shaded Box with crisp dark ink panel-line edges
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
    const e = new THREE.EdgesGeometry(b, 22);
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
 * Smooth Curved Cel-Shaded Sphere / Ellipsoid with inverted-hull comic ink outline!
 * Ideal for teardrop glass canopies, sculpted domed helmets, shoulder/knee joints, and curved intakes.
 */
export const CelSphere: React.FC<{
  radius?: number;
  scale?: [number, number, number];
  color: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  emissive?: string;
  emissiveIntensity?: number;
  hullScale?: number;
  outline?: boolean;
  segments?: number;
}> = ({
  radius = 0.5,
  scale = [1, 1, 1],
  color,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  emissive = "#000000",
  emissiveIntensity = 0,
  hullScale = 1.055,
  outline = true,
  segments = 24,
}) => {
  const grad = useMemo(() => getCelGradientMap(), []);
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {outline && (
        <mesh scale={[hullScale, hullScale, hullScale]}>
          <sphereGeometry args={[radius, segments, 18]} />
          <meshBasicMaterial color={INK_COLOR} side={THREE.BackSide} />
        </mesh>
      )}
      <mesh>
        <sphereGeometry args={[radius, segments, 18]} />
        <meshToonMaterial
          color={color}
          gradientMap={grad}
          emissive={emissive}
          emissiveIntensity={emissiveIntensity}
        />
      </mesh>
    </group>
  );
};

/**
 * Smooth Rounded Aerospace Capsule Limb with inverted-hull comic ink outline!
 */
export const CelCapsule: React.FC<{
  radius: number;
  length: number;
  color: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
  hullPad?: number;
}> = ({
  radius,
  length,
  color,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = [1, 1, 1],
  hullPad = 0.036,
}) => {
  const grad = useMemo(() => getCelGradientMap(), []);
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh>
        <capsuleGeometry args={[radius + hullPad, length, 8, 18]} />
        <meshBasicMaterial color={INK_COLOR} side={THREE.BackSide} />
      </mesh>
      <mesh>
        <capsuleGeometry args={[radius, length, 8, 18]} />
        <meshToonMaterial color={color} gradientMap={grad} />
      </mesh>
    </group>
  );
};

/**
 * Smooth Sculpted Lathe Profile (Aerodynamic Nose Cones, Curved Jet Fuselages, Jet Engine Nacelles!)
 */
export const CelLathe: React.FC<{
  profile: [number, number][]; // [radius, y] pairs
  color: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
  segments?: number;
  hullScale?: number;
  outline?: boolean;
}> = ({
  profile,
  color,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = [1, 1, 1],
  segments = 24,
  hullScale = 1.045,
  outline = true,
}) => {
  const grad = useMemo(() => getCelGradientMap(), []);
  const geom = useMemo(() => {
    const pts = profile.map(([r, y]) => new THREE.Vector2(r, y));
    return new THREE.LatheGeometry(pts, segments);
  }, [profile, segments]);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {outline && (
        <mesh geometry={geom} scale={[hullScale, 1.015, hullScale]}>
          <meshBasicMaterial color={INK_COLOR} side={THREE.BackSide} />
        </mesh>
      )}
      <mesh geometry={geom}>
        <meshToonMaterial color={color} gradientMap={grad} />
      </mesh>
    </group>
  );
};

/**
 * Smoothly Beveled Extruded Armor / Stealth Wing Plate with crisp dark outline!
 */
export const CelBevelPlate: React.FC<{
  points: [number, number][];
  depth: number;
  color: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
  bevelSize?: number;
  bevelThickness?: number;
  emissive?: string;
  emissiveIntensity?: number;
  outline?: boolean;
}> = ({
  points,
  depth,
  color,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = [1, 1, 1],
  bevelSize = 0.04,
  bevelThickness = 0.04,
  emissive = "#000000",
  emissiveIntensity = 0,
  outline = true,
}) => {
  const grad = useMemo(() => getCelGradientMap(), []);
  const { geom, hullGeom, edges } = useMemo(() => {
    const shape = new THREE.Shape();
    points.forEach(([x, y], idx) => {
      if (idx === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    });
    shape.closePath();

    const g = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelThickness,
      bevelSize,
      bevelSegments: 3,
    });
    g.translate(0, 0, -depth / 2);

    const h = new THREE.ExtrudeGeometry(shape, {
      depth: depth + 0.05,
      bevelEnabled: true,
      bevelThickness: bevelThickness + 0.032,
      bevelSize: bevelSize + 0.032,
      bevelSegments: 2,
    });
    h.translate(0, 0, -(depth + 0.05) / 2);

    const e = new THREE.EdgesGeometry(g, 28);
    return { geom: g, hullGeom: h, edges: e };
  }, [points, depth, bevelSize, bevelThickness]);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {outline && (
        <mesh geometry={hullGeom}>
          <meshBasicMaterial color={INK_COLOR} side={THREE.BackSide} />
        </mesh>
      )}
      <mesh geometry={geom}>
        <meshToonMaterial
          color={color}
          gradientMap={grad}
          emissive={emissive}
          emissiveIntensity={emissiveIntensity}
        />
      </mesh>
      {outline && (
        <lineSegments geometry={edges}>
          <lineBasicMaterial color={INK_COLOR} transparent opacity={0.65} />
        </lineSegments>
      )}
    </group>
  );
};

/**
 * Cel-shaded Cylinder with crisp ink outlines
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
  const segs = args[3] ?? 18;
  return (
    <group position={position} rotation={rotation}>
      {outline && (
        <mesh scale={[1.055, 1.02, 1.055]}>
          <cylinderGeometry args={[args[0], args[1], args[2], segs]} />
          <meshBasicMaterial color={INK_COLOR} side={THREE.BackSide} />
        </mesh>
      )}
      <mesh>
        <cylinderGeometry args={[args[0], args[1], args[2], segs]} />
        <meshToonMaterial
          color={color}
          gradientMap={grad}
          emissive={emissive}
          emissiveIntensity={emissiveIntensity}
        />
      </mesh>
    </group>
  );
};

export type EyeMood = "calm" | "serious" | "angry" | "solemn" | "alert" | "commanding";

/**
 * SIGNATURE EXPRESSIVE 3D CARTOON EYES ON CURVED COCKPIT CANOPY & MECH VISORS!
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
      ? 0.78
      : 0.3;

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {[-0.24, 0.24].map((ex, idx) => {
        const isLeft = idx === 0;
        const tilt = isLeft ? -browAngle : browAngle;
        return (
          <group key={idx} position={[ex, 0, 0]}>
            <mesh scale={[1.04, Math.max(0.08, blinkOpen), 0.38]}>
              <sphereGeometry args={[0.175, 18, 14]} />
              <meshStandardMaterial
                color={eyeColor}
                emissive={eyeColor}
                emissiveIntensity={irisGlow}
                roughness={0.18}
              />
            </mesh>
            {blinkOpen > 0.25 && (
              <group position={[gazeX * 0.055, gazeY * 0.04, 0.058]}>
                <mesh scale={[1, 1, 0.42]}>
                  <sphereGeometry args={[0.078, 14, 12]} />
                  <meshBasicMaterial color={pupilColor} />
                </mesh>
                <mesh position={[-0.025, 0.032, 0.028]}>
                  <sphereGeometry args={[0.026, 8, 8]} />
                  <meshBasicMaterial color="#FFFFFF" />
                </mesh>
              </group>
            )}
            <mesh
              position={[0, 0.145 - lidDrop * 0.55 - (1 - blinkOpen) * 0.12, 0.062]}
              rotation={[0, 0, tilt]}
            >
              <boxGeometry args={[0.38, 0.11, 0.06]} />
              <meshBasicMaterial color={INK_COLOR} />
            </mesh>
            <mesh position={[0, -0.155, 0.045]}>
              <boxGeometry args={[0.34, 0.04, 0.05]} />
              <meshBasicMaterial color={INK_COLOR} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};
