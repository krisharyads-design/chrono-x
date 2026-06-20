'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Watch3D, getMaterialProps } from './Watch3D';

interface Vault3DProps {
  openProgress: number; // 0 (closed) to 1 (fully open)
}

export const Vault3D: React.FC<Vault3DProps> = ({ openProgress }) => {
  const leftDoorRef = useRef<THREE.Group>(null);
  const rightDoorRef = useRef<THREE.Group>(null);
  const innerWatchRef = useRef<THREE.Group>(null);
  const handleRefL = useRef<THREE.Group>(null);
  const handleRefR = useRef<THREE.Group>(null);

  // Smoothly interpolate rotations and positions based on openProgress
  // We can let the parent drive it, or we can use useFrame to smoothly interpolate towards the target openProgress
  useFrame((state, delta) => {
    // Left door swings open around its hinge (Y-axis rotation from 0 to -Math.PI / 1.7)
    if (leftDoorRef.current) {
      leftDoorRef.current.rotation.y = THREE.MathUtils.lerp(
        leftDoorRef.current.rotation.y,
        -openProgress * (Math.PI / 1.8),
        0.1
      );
    }
    // Right door swings open around its hinge (Y-axis rotation from 0 to Math.PI / 1.8)
    if (rightDoorRef.current) {
      rightDoorRef.current.rotation.y = THREE.MathUtils.lerp(
        rightDoorRef.current.rotation.y,
        openProgress * (Math.PI / 1.8),
        0.1
      );
    }

    // Handles rotate when opening (safes rotating handle)
    if (handleRefL.current) {
      handleRefL.current.rotation.z = THREE.MathUtils.lerp(
        handleRefL.current.rotation.z,
        openProgress * Math.PI * 2,
        0.1
      );
    }
    if (handleRefR.current) {
      handleRefR.current.rotation.z = THREE.MathUtils.lerp(
        handleRefR.current.rotation.z,
        -openProgress * Math.PI * 2,
        0.1
      );
    }

    // The watch inside floats and slowly rotates
    if (innerWatchRef.current) {
      // Moves forward as doors open (z goes from -3.0 to 0.8)
      const targetZ = THREE.MathUtils.lerp(-3.0, 0.8, openProgress);
      innerWatchRef.current.position.z = THREE.MathUtils.lerp(
        innerWatchRef.current.position.z,
        targetZ,
        0.08
      );
      
      innerWatchRef.current.rotation.y += 0.4 * delta;
      innerWatchRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.15;
    }
  });

  const steelMatProps = getMaterialProps('Titanium');
  const goldMatProps = getMaterialProps('Gold');

  // Vault Door Dimensions
  const doorWidth = 2.1;
  const doorHeight = 4.5;
  const doorThickness = 0.18;

  const renderDoorDetails = (isLeft: boolean, handleRef: React.RefObject<THREE.Group | null>) => {
    const dir = isLeft ? 1 : -1;
    return (
      <group position={[dir * (doorWidth / 2), 0, 0]}>
        {/* Door Main Body */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[doorWidth, doorHeight, doorThickness]} />
          <meshPhysicalMaterial 
            color="#141518" 
            metalness={0.95} 
            roughness={0.25} 
            clearcoat={0.3} 
          />
        </mesh>

        {/* Heavy metal border frame */}
        <mesh position={[0, 0, doorThickness / 2 + 0.01]} castShadow>
          <boxGeometry args={[doorWidth * 0.9, doorHeight * 0.92, 0.02]} />
          <meshPhysicalMaterial {...steelMatProps} roughness={0.3} />
        </mesh>

        {/* safe lock rotating handle wheel */}
        <group ref={handleRef} position={[dir * -0.5, 0, doorThickness / 2 + 0.04]}>
          <mesh castShadow>
            <torusGeometry args={[0.3, 0.05, 12, 32]} />
            <meshPhysicalMaterial {...goldMatProps} />
          </mesh>
          {/* Spokes */}
          {[0, Math.PI / 3, (2 * Math.PI) / 3].map((angle, i) => (
            <mesh key={i} rotation={[0, 0, angle]} castShadow>
              <cylinderGeometry args={[0.025, 0.025, 0.7, 12]} />
              <meshPhysicalMaterial {...goldMatProps} />
            </mesh>
          ))}
          {/* Center cap */}
          <mesh castShadow rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 0.15, 16]} />
            <meshPhysicalMaterial {...steelMatProps} />
          </mesh>
        </group>

        {/* Decorative rivets/bolts around the edge */}
        {Array.from({ length: 8 }).map((_, i) => {
          const y = -1.8 + i * 0.52;
          return (
            <group key={i}>
              <mesh position={[dir * -0.9, y, doorThickness / 2 + 0.02]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.03, 0.03, 0.04, 12]} />
                <meshPhysicalMaterial {...steelMatProps} />
              </mesh>
              <mesh position={[dir * 0.9, y, doorThickness / 2 + 0.02]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.03, 0.03, 0.04, 12]} />
                <meshPhysicalMaterial {...steelMatProps} />
              </mesh>
            </group>
          );
        })}

        {/* Lock Bolts that slide out (retract slightly as doors open) */}
        {Array.from({ length: 4 }).map((_, i) => {
          const y = -1.2 + i * 0.8;
          // Retract bolts as progress increases
          const boltX = dir * (doorWidth / 2 + 0.08 - openProgress * 0.18);
          return (
            <mesh key={i} position={[boltX, y, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.08, 0.08, 0.35, 16]} />
              <meshPhysicalMaterial {...steelMatProps} color="#BEBEBE" roughness={0.1} />
            </mesh>
          );
        })}
      </group>
    );
  };

  return (
    <group>
      {/* 1. Behind the Vault: High-Intensity Glowing Backplate & Light */}
      <group position={[0, 0, -2.5]}>
        {/* Glow Plate */}
        <mesh>
          <planeGeometry args={[12, 10]} />
          <meshBasicMaterial color="#FFB800" toneMapped={false} transparent opacity={0.15 * openProgress} />
        </mesh>
        
        {/* Volumetric glow floods screen as openProgress > 0.2 */}
        {openProgress > 0.1 && (
          <pointLight 
            position={[0, 0, 1]} 
            intensity={8.0 * openProgress} 
            color="#D4AF37" 
            distance={20} 
            decay={1.2} 
            castShadow
          />
        )}
      </group>

      {/* 2. Left Vault Door (Pivot at Hinge x = -2.2) */}
      <group ref={leftDoorRef} position={[-2.2, 0, 0]}>
        {renderDoorDetails(true, handleRefL)}
      </group>

      {/* 3. Right Vault Door (Pivot at Hinge x = 2.2) */}
      <group ref={rightDoorRef} position={[2.2, 0, 0]}>
        {renderDoorDetails(false, handleRefR)}
      </group>

      {/* 4. Emerging Platinum Watch from the golden vault depths */}
      <group ref={innerWatchRef} position={[0, 0, -3.0]} scale={[1.3, 1.3, 1.3]}>
        <React.Suspense fallback={null}>
          <Watch3D 
            materialPreset="Platinum" 
            strapStyle="metal" 
            dialColor="platinum" 
            explodeProgress={0}
            rotationSpeed={0.0} 
          />
        </React.Suspense>
        {/* Small floating ring aura around the watch */}
        <mesh rotation={[Math.PI / 2.5, 0, 0]}>
          <torusGeometry args={[1.7, 0.015, 8, 48]} />
          <meshBasicMaterial color="#D4AF37" transparent opacity={0.4 * openProgress} />
        </mesh>
      </group>
    </group>
  );
};
