'use client';

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

// --- HELPER FOR MATERIAL PRESETS ---
export const getMaterialProps = (preset: string) => {
  switch (preset) {
    case 'Gold':
      return {
        color: new THREE.Color('#DFB84C'),
        metalness: 1.0,
        roughness: 0.18,
        clearcoat: 0.8,
        clearcoatRoughness: 0.05,
      };
    case 'Midnight':
      return {
        color: new THREE.Color('#1B1C1E'),
        metalness: 0.95,
        roughness: 0.28,
        clearcoat: 0.6,
        clearcoatRoughness: 0.1,
      };
    case 'Platinum':
      return {
        color: new THREE.Color('#E6E8EA'),
        metalness: 1.0,
        roughness: 0.15,
        clearcoat: 0.9,
        clearcoatRoughness: 0.03,
      };
    case 'Titanium':
    default:
      return {
        color: new THREE.Color('#A3A5AA'),
        metalness: 0.92,
        roughness: 0.35,
        clearcoat: 0.4,
        clearcoatRoughness: 0.15,
      };
  }
};

// --- DIAL COLOR HELPER ---
const getDialColorHex = (color: string) => {
  switch (color) {
    case 'black':
      return '#0A0A0C';
    case 'silver':
      return '#C2C4C6';
    case 'platinum':
      return '#E5E8EB';
    case 'gold':
      return '#D4AF37';
    case 'blue':
      return '#0C1C30';
    case 'emerald':
      return '#052414';
    default:
      return '#0A0A0C';
  }
};

// --- SPORT STRAP COLOR HELPER ---
const getSportStrapColor = (preset: string, dialColor: string) => {
  if (dialColor === 'blue') return '#11223A';
  if (dialColor === 'emerald') return '#072011';
  if (preset === 'Gold') return '#1A1A1A';
  return '#242528';
};

// --- LEATHER COLOR HELPER ---
const getLeatherColor = (preset: string, dialColor: string) => {
  if (preset === 'Midnight') return '#212224';
  if (dialColor === 'emerald') return '#182C1E';
  if (dialColor === 'blue') return '#1A293E';
  return '#5C3826';
};

// --- PROCEDURAL GEAR COMPONENT ---
interface GearProps {
  radius: number;
  teethCount: number;
  thickness: number;
  color: string | THREE.Color;
  speed: number;
  position: [number, number, number];
  rotation?: [number, number, number];
}

export const Gear: React.FC<GearProps> = ({
  radius,
  teethCount,
  thickness,
  color,
  speed,
  position,
  rotation = [0, 0, 0]
}) => {
  const gearRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (gearRef.current) {
      gearRef.current.rotation.z += speed * delta;
    }
  });

  const toothWidth = useMemo(() => (2 * Math.PI * radius) / teethCount * 0.5, [radius, teethCount]);
  const toothHeight = useMemo(() => radius * 0.1, [radius]);

  return (
    <group ref={gearRef} position={position} rotation={rotation}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[radius * 0.94, radius * 0.94, thickness, 32]} />
        <meshPhysicalMaterial metalness={1.0} roughness={0.25} color={color} />
      </mesh>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[radius * 0.2, radius * 0.2, thickness + 0.01, 16]} />
        <meshPhysicalMaterial metalness={1.0} roughness={0.2} color={color} />
      </mesh>
      {Array.from({ length: 4 }).map((_, i) => (
        <mesh key={i} rotation={[0, 0, (i * Math.PI) / 2]} castShadow>
          <boxGeometry args={[radius * 1.8, radius * 0.08, thickness * 0.9]} />
          <meshPhysicalMaterial metalness={1.0} roughness={0.3} color={color} />
        </mesh>
      ))}
      {Array.from({ length: teethCount }).map((_, i) => {
        const angle = (i * 2 * Math.PI) / teethCount;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        return (
          <mesh key={i} position={[x, y, 0]} rotation={[0, 0, angle]} castShadow>
            <boxGeometry args={[toothHeight, toothWidth, thickness]} />
            <meshPhysicalMaterial metalness={1.0} roughness={0.25} color={color} />
          </mesh>
        );
      })}
    </group>
  );
};

// --- WATCH MOVEMENT (INTERNAL GEARS & ROTOR) ---
interface MovementProps {
  explodeProgress: number;
}

const WatchMovement: React.FC<MovementProps> = ({ explodeProgress }) => {
  const zOffset = -0.4 * explodeProgress - 0.08;
  const rotorRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (rotorRef.current) {
      const time = state.clock.getElapsedTime();
      rotorRef.current.rotation.z = Math.sin(time * 0.5) * 1.5 + Math.cos(time * 1.3) * 0.3;
    }
  });

  return (
    <group position={[0, 0, zOffset]}>
      {/* Plate */}
      <mesh position={[0, 0, -0.05]} castShadow receiveShadow>
        <cylinderGeometry args={[1.15, 1.15, 0.06, 32]} />
        <meshPhysicalMaterial color="#161719" metalness={0.9} roughness={0.4} />
      </mesh>

      {/* Internal gears */}
      <Gear
        radius={0.38}
        teethCount={14}
        thickness={0.04}
        color="#DFB84C"
        speed={0.1}
        position={[0, 0, 0.05 * explodeProgress]}
      />

      <Gear
        radius={0.25}
        teethCount={10}
        thickness={0.03}
        color="#CD7F32"
        speed={-0.15}
        position={[0.5, 0.2, 0.02 + 0.18 * explodeProgress]}
      />

      <Gear
        radius={0.3}
        teethCount={12}
        thickness={0.03}
        color="#8A8D92"
        speed={-0.12}
        position={[-0.45, -0.3, 0.01 - 0.1 * explodeProgress]}
      />

      {/* Rotor */}
      <group ref={rotorRef} position={[0, 0, -0.09]}>
        <mesh castShadow>
          <cylinderGeometry args={[1.05, 1.05, 0.03, 32, 1, false, 0, Math.PI]} />
          <meshPhysicalMaterial
            color="#090A0B"
            metalness={0.95}
            roughness={0.15}
            clearcoat={0.8}
          />
        </mesh>
        <mesh position={[0, 0.45, 0.017]} rotation={[0, 0, Math.PI / 2]}>
          <boxGeometry args={[0.06, 0.35, 0.005]} />
          <meshPhysicalMaterial color="#DFB84C" metalness={1.0} roughness={0.1} />
        </mesh>
        <mesh castShadow>
          <cylinderGeometry args={[0.12, 0.12, 0.06, 16]} />
          <meshPhysicalMaterial color="#8A8D92" metalness={1.0} roughness={0.05} />
        </mesh>
      </group>
    </group>
  );
};

// --- MAIN COMPOSED WATCH COMPONENT USING GLTF MODEL ---
interface Watch3DProps {
  materialPreset: string;
  strapStyle: 'metal' | 'sport' | 'leather';
  dialColor: string;
  explodeProgress?: number;
  rotationSpeed?: number;
}

export const Watch3D: React.FC<Watch3DProps> = ({
  materialPreset,
  strapStyle,
  dialColor,
  explodeProgress = 0,
  rotationSpeed = 0.1
}) => {
  const watchRef = useRef<THREE.Group>(null);
  
  // Load watch model from local public folder
  const { scene } = useGLTF('/watches/watch.glb') as any;

  // Clone scene so multiple watch instances can coexist without scene-graph fighting
  const clonedScene = useMemo(() => {
    const clone = scene.clone();
    clone.traverse((child: any) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        if (child.material) {
          child.material = child.material.clone();
        }
      }
    });
    return clone;
  }, [scene]);

  // Dynamically update materials and visibility of meshes based on configurator states
  useMemo(() => {
    const metalProps = getMaterialProps(materialPreset);
    const dialColorHex = getDialColorHex(dialColor);
    const rubberColor = getSportStrapColor(materialPreset, dialColor);
    const leatherColor = getLeatherColor(materialPreset, dialColor);

    clonedScene.traverse((child: any) => {
      if (!child.isMesh) return;

      const matName = child.material.name;

      // 1. Case & Bezel Frame
      if (matName === 'Bezel Frame') {
        child.material.color.copy(metalProps.color);
        child.material.metalness = metalProps.metalness;
        child.material.roughness = metalProps.roughness;
        child.material.clearcoat = metalProps.clearcoat;
        child.material.clearcoatRoughness = metalProps.clearcoatRoughness;
      }
      // 2. Watch Dial/Face
      else if (matName === 'Watch Face') {
        child.material.color.set(dialColorHex);
        child.material.metalness = 0.3;
        child.material.roughness = 0.2;
        child.material.clearcoat = 0.65;
        child.material.clearcoatRoughness = 0.05;
      }
      // 3. Hands
      else if (matName === 'Hand Metal') {
        child.material.color.copy(metalProps.color);
        child.material.metalness = metalProps.metalness;
        child.material.roughness = metalProps.roughness * 0.8;
      }
      else if (matName === 'Hand Color' || matName === 'Hand Color Gold' || matName === 'Hand Color Green' || matName === 'Hand Color Red') {
        // Sweep second hand gold accent
        child.material.color.set('#D4AF37');
        child.material.metalness = 1.0;
        child.material.roughness = 0.05;
      }
      // 4. Buttons and pushers
      else if (matName === 'Button Metal' || matName === 'Clasp DGG') {
        child.material.color.copy(metalProps.color);
        child.material.metalness = metalProps.metalness;
        child.material.roughness = metalProps.roughness * 0.7;
      }
      // 5. Crystal Glass Face
      else if (matName === 'Glass Face') {
        child.material.color.set('#F4F8FF');
        child.material.transmission = 0.98;
        child.material.transparent = true;
        child.material.opacity = 1;
        child.material.roughness = 0.01;
        child.material.ior = 1.77; // Sapphire Glass index of refraction
        child.material.thickness = 0.15;
      }
      // 6. Straps configuration
      else if (matName === 'Band Plastic' || matName === 'Band Plastic Gold' || matName === 'Band Plastic Green' || matName === 'Band Plastic Red') {
        if (strapStyle === 'metal') {
          child.material.color.copy(metalProps.color);
          child.material.metalness = metalProps.metalness;
          child.material.roughness = metalProps.roughness;
          child.material.clearcoat = metalProps.clearcoat;
        } else if (strapStyle === 'sport') {
          child.material.color.set(rubberColor);
          child.material.metalness = 0.05;
          child.material.roughness = 0.8;
          child.material.clearcoat = 0.1;
        } else {
          // Hide when leather is chosen
          child.material.color.set(leatherColor);
          child.material.metalness = 0.0;
          child.material.roughness = 0.9;
        }
      }
      else if (matName === 'Band Carbon Fiber' || matName === 'Band Carbon Fiber Gold' || matName === 'Band Carbon Fiber Green' || matName === 'Band Carbon Fiber Red') {
        if (strapStyle === 'leather') {
          // Style carbon fiber weave as premium tech leather
          child.material.color.set(leatherColor);
          child.material.metalness = 0.0;
          child.material.roughness = 0.92;
        } else {
          // Make it match metal/rubber styles
          child.material.color.set(strapStyle === 'metal' ? metalProps.color : rubberColor);
          child.material.metalness = strapStyle === 'metal' ? 0.9 : 0.1;
          child.material.roughness = 0.6;
        }
      }

      // Visibility toggles
      if (child.name === 'Band Plastic') {
        child.visible = strapStyle === 'metal' || strapStyle === 'sport';
      }
      if (child.name === 'Band Carbon Fiber') {
        child.visible = strapStyle === 'leather';
      }
    });
  }, [clonedScene, materialPreset, strapStyle, dialColor]);

  // Watch hands and floating parts references
  const hourHandRef = useRef<THREE.Object3D | null>(null);
  const minuteHandRef = useRef<THREE.Object3D | null>(null);
  const secondHandRef = useRef<THREE.Object3D | null>(null);
  const settingHandRef = useRef<THREE.Object3D | null>(null);

  const glassFaceRef = useRef<THREE.Object3D | null>(null);
  const bezelFrameRef = useRef<THREE.Object3D | null>(null);
  const watchFaceRef = useRef<THREE.Object3D | null>(null);
  const backplateRef = useRef<THREE.Object3D | null>(null);
  const handsGroupRef = useRef<THREE.Object3D | null>(null);

  // Parse nodes and cache original positions for animation offsets
  const originalPositions = useMemo(() => {
    const positions: { [name: string]: THREE.Vector3 } = {};
    clonedScene.traverse((child: any) => {
      if (child.isMesh || child.name === 'Hands') {
        positions[child.name] = child.position.clone();
      }

      if (child.name === 'Hand Hours') hourHandRef.current = child;
      if (child.name === 'Hand Minutes') minuteHandRef.current = child;
      if (child.name === 'Hand Seconds') secondHandRef.current = child;
      if (child.name === 'Hand Setting') settingHandRef.current = child;

      if (child.name === 'Glass Face') glassFaceRef.current = child;
      if (child.name === 'Bezel Frame') bezelFrameRef.current = child;
      if (child.name === 'Watch Face') watchFaceRef.current = child;
      if (child.name === 'Backplate Khronos') backplateRef.current = child;
      if (child.name === 'Hands') handsGroupRef.current = child;
    });
    return positions;
  }, [clonedScene]);

  // Trigger frame-by-frame updates (hands sweep, scroll-driven Z-explosion)
  useFrame((state, delta) => {
    // A. Main Showcase Rotation
    if (watchRef.current && rotationSpeed > 0 && explodeProgress === 0) {
      watchRef.current.rotation.y += rotationSpeed * delta;
    }

    // B. Clock Sweeps (Rotates around local Z-axis of clock dials)
    const now = new Date();
    const hours = now.getHours() % 12;
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const ms = now.getMilliseconds();

    const secAngle = -((seconds + ms / 1000) * (2 * Math.PI)) / 60;
    const minAngle = -((minutes + seconds / 60) * (2 * Math.PI)) / 60;
    const hourAngle = -((hours + minutes / 60) * (2 * Math.PI)) / 12;

    if (secondHandRef.current) secondHandRef.current.rotation.z = secAngle;
    if (minuteHandRef.current) minuteHandRef.current.rotation.z = minAngle;
    if (hourHandRef.current) hourHandRef.current.rotation.z = hourAngle;

    if (settingHandRef.current) {
      settingHandRef.current.rotation.z = -state.clock.getElapsedTime() * 0.4;
    }

    // C. Exploded View separations along the local Z axis
    if (glassFaceRef.current && originalPositions['Glass Face']) {
      glassFaceRef.current.position.z = originalPositions['Glass Face'].z + 1.4 * explodeProgress;
    }
    if (bezelFrameRef.current && originalPositions['Bezel Frame']) {
      bezelFrameRef.current.position.z = originalPositions['Bezel Frame'].z + 0.5 * explodeProgress;
    }
    if (handsGroupRef.current && originalPositions['Hands']) {
      handsGroupRef.current.position.z = originalPositions['Hands'].z + 0.3 * explodeProgress;
    }
    if (watchFaceRef.current && originalPositions['Watch Face']) {
      watchFaceRef.current.position.z = originalPositions['Watch Face'].z + 0.25 * explodeProgress;
    }
    if (backplateRef.current && originalPositions['Backplate Khronos']) {
      backplateRef.current.position.z = originalPositions['Backplate Khronos'].z - 1.2 * explodeProgress;
    }
  });

  return (
    <group ref={watchRef} scale={[0.55, 0.55, 0.55]} rotation={[0, 0, 0]}>
      {/* 1. Render the main 3D GLTF Watch */}
      <primitive object={clonedScene} />

      {/* 2. Render procedural movement gears internally during explode view */}
      {explodeProgress > 0.05 && (
        <group scale={[1.8, 1.8, 1.8]} position={[0, 0, 0]}>
          <WatchMovement explodeProgress={explodeProgress} />
        </group>
      )}
    </group>
  );
};

// --- PRELOAD THE MODEL TO AVOID LOAD FLICKERS ---
useGLTF.preload('/watches/watch.glb');
