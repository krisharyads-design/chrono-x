'use client';

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// --- GOLD DUST FLOATING PARTICLES ---
interface GoldDustProps {
  count?: number;
}

export const GoldDust: React.FC<GoldDustProps> = ({ count = 200 }) => {
  const pointsRef = useRef<THREE.Points>(null);

  // Generate random floating particles
  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);

    // Deterministic pseudo-random number generator to ensure render purity
    let seed = 777;
    const lcg = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    for (let i = 0; i < count; i++) {
      // Spread in a large bounding box
      positions[i * 3] = (lcg() - 0.5) * 8;
      positions[i * 3 + 1] = (lcg() - 0.5) * 8;
      positions[i * 3 + 2] = (lcg() - 0.5) * 6; // slightly shallower depth

      // Very slow drift speed
      velocities[i * 3] = (lcg() - 0.5) * 0.04;
      velocities[i * 3 + 1] = (lcg() - 0.5) * 0.04;
      velocities[i * 3 + 2] = (lcg() - 0.5) * 0.04;
    }
    return { positions, velocities };
  }, [count]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < count; i++) {
        positions[i * 3] += particles.velocities[i * 3] * delta;
        positions[i * 3 + 1] += particles.velocities[i * 3 + 1] * delta;
        positions[i * 3 + 2] += particles.velocities[i * 3 + 2] * delta;

        // Boundary wrapping check
        if (Math.abs(positions[i * 3]) > 4) positions[i * 3] = -positions[i * 3];
        if (Math.abs(positions[i * 3 + 1]) > 4) positions[i * 3 + 1] = -positions[i * 3 + 1];
        if (Math.abs(positions[i * 3 + 2]) > 3) positions[i * 3 + 2] = -positions[i * 3 + 2];
      }
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
      // Gentle system-wide rotation
      pointsRef.current.rotation.y += 0.015 * delta;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particles.positions, 3]}
        />
      </bufferGeometry>
      {/* Luxury additive glow material for particles */}
      <pointsMaterial
        color="#D4AF37"
        size={0.038}
        sizeAttenuation={true}
        transparent={true}
        opacity={0.65}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};
