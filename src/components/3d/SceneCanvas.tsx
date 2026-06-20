'use client';

import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';
import { Watch3D } from './Watch3D';
import { GearsTunnel3D } from './GearsTunnel3D';
import { Vault3D } from './Vault3D';
import { scrollStore } from './ScrollStore';
import { GoldDust } from './SceneCanvasComponents';

// --- MAIN CANVAS SCENE CONTROLLER ---
const SceneController: React.FC<{
  configuratorState: { materialPreset: string; strapStyle: 'metal' | 'sport' | 'leather'; dialColor: string };
}> = ({ configuratorState }) => {
  const mainWatchGroupRef = useRef<THREE.Group>(null);
  const tunnelGroupRef = useRef<THREE.Group>(null);
  const vaultGroupRef = useRef<THREE.Group>(null);
  
  // Local states for animations
  const [explodeProgress, setExplodeProgress] = useState(0);
  const [vaultOpenProgress, setVaultOpenProgress] = useState(0);

  useFrame((state, delta) => {
    const { camera } = state;
    const p = scrollStore.progress;
    const mx = scrollStore.mouseX;
    const my = scrollStore.mouseY;
    const time = state.clock.getElapsedTime();

    // --- 1. RESPONSIVE VIEWPORT POSITIONING ---
    const isDesktop = state.viewport.width > 6.5;
    const rightShift = isDesktop ? state.viewport.width * 0.165 : 0;
    
    // Volumetric scaling (looks proper and fills screen elegantly)
    const baseScale = isDesktop ? 1.38 : 1.15;

    // --- 2. CAMERA PARALLAX ---
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, mx * 0.6, 0.08);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, -my * 0.6, 0.08);

    // Optimize visibility
    if (mainWatchGroupRef.current) {
      const isVisible = (p >= 0 && p < 5.0) || (p >= 6.0 && p < 7.5) || (p >= 9.2);
      mainWatchGroupRef.current.visible = isVisible;
    }

    if (tunnelGroupRef.current) {
      const isVisible = p >= 4.9 && p < 6.1;
      tunnelGroupRef.current.visible = isVisible;
    }

    if (vaultGroupRef.current) {
      const isVisible = p >= 8.0 && p < 9.5;
      vaultGroupRef.current.visible = isVisible;
    }

    // --- 3. ANIMATING SCENE PARTS BY SCROLL PROGRESS ---

    // A. HERO SECTION (0 to 1) - Elegant elliptical swaying pan (safe 2.5D rotation)
    if (p >= 0 && p < 1.0) {
      if (mainWatchGroupRef.current) {
        mainWatchGroupRef.current.position.set(rightShift, 0, 0);
        mainWatchGroupRef.current.scale.setScalar(baseScale);
        
        mainWatchGroupRef.current.rotation.y = Math.sin(time * 0.15) * 0.35 + mx * 0.22;
        mainWatchGroupRef.current.rotation.x = Math.cos(time * 0.15) * 0.08 + my * 0.18;
        mainWatchGroupRef.current.rotation.z = 0;
      }
      setExplodeProgress(0);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, 5.0, 0.08);
    }

    // B. THE REVEAL (1 to 2) - Zoom close and tilt dial slightly towards camera
    else if (p >= 1.0 && p < 2.0) {
      const t = p - 1.0;
      if (mainWatchGroupRef.current) {
        const watchX = rightShift + THREE.MathUtils.lerp(0, 0.35, t);
        const watchY = THREE.MathUtils.lerp(0, -0.22, t);
        const watchZ = THREE.MathUtils.lerp(0, 2.4, t);
        mainWatchGroupRef.current.position.set(watchX, watchY, watchZ);
        mainWatchGroupRef.current.scale.setScalar(baseScale);

        mainWatchGroupRef.current.rotation.y = THREE.MathUtils.lerp(0, 0.42, t) + mx * 0.15;
        mainWatchGroupRef.current.rotation.x = THREE.MathUtils.lerp(0, 0.22, t) + my * 0.15;
      }
      setExplodeProgress(0);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, 5.0, 0.08);
    }

    // C. EXPLODED PRODUCT (2 to 3) - Straighten watch face for vertical Z-axis separation
    else if (p >= 2.0 && p < 3.0) {
      const t = p - 2.0;
      if (mainWatchGroupRef.current) {
        const watchX = rightShift + THREE.MathUtils.lerp(0.35, 0, t);
        const watchY = THREE.MathUtils.lerp(-0.22, 0, t);
        const watchZ = THREE.MathUtils.lerp(2.4, -0.2, t);
        mainWatchGroupRef.current.position.set(watchX, watchY, watchZ);
        mainWatchGroupRef.current.scale.setScalar(baseScale);

        mainWatchGroupRef.current.rotation.y = THREE.MathUtils.lerp(0.42, 0.0, t) + mx * 0.12;
        mainWatchGroupRef.current.rotation.x = THREE.MathUtils.lerp(0.22, 0.12, t) + my * 0.12;
      }
      setExplodeProgress(THREE.MathUtils.lerp(0, 1.0, t));
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, 5.0, 0.08);
    }

    // D. PRECISION ENGINEERING (3 to 4) - Reassemble and tilt slightly to winder crown
    else if (p >= 3.0 && p < 4.0) {
      const t = p - 3.0;
      if (mainWatchGroupRef.current) {
        mainWatchGroupRef.current.scale.setScalar(baseScale);
        
        const watchX = rightShift + THREE.MathUtils.lerp(0, 1.25, t);
        const watchY = THREE.MathUtils.lerp(0, 0.25, t);
        const watchZ = THREE.MathUtils.lerp(-0.2, 1.8, t);
        mainWatchGroupRef.current.position.set(watchX, watchY, watchZ);

        mainWatchGroupRef.current.rotation.y = THREE.MathUtils.lerp(0.0, 0.52, t) + mx * 0.1;
        mainWatchGroupRef.current.rotation.x = THREE.MathUtils.lerp(0.12, 0.1, t) + my * 0.1;
      }
      setExplodeProgress(THREE.MathUtils.lerp(1.0, 0, t));
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, 5.0, 0.08);
    }

    // E. MATERIAL EXPERIENCE (4 to 5) - Wave watch left and right to display PBR reflection sweeps
    else if (p >= 4.0 && p < 5.0) {
      const t = p - 4.0;
      if (mainWatchGroupRef.current) {
        const watchX = rightShift + THREE.MathUtils.lerp(1.25, 0, t);
        const watchY = THREE.MathUtils.lerp(0.25, 0, t);
        const watchZ = THREE.MathUtils.lerp(1.8, 0.4, t);
        mainWatchGroupRef.current.position.set(watchX, watchY, watchZ);
        mainWatchGroupRef.current.scale.setScalar(baseScale * 1.05);

        mainWatchGroupRef.current.rotation.y = THREE.MathUtils.lerp(0.52, -0.42, t) + mx * 0.2;
        mainWatchGroupRef.current.rotation.x = THREE.MathUtils.lerp(0.1, 0.2, t) + my * 0.2;
      }
      setExplodeProgress(0);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, 5.0, 0.08);
    }

    // F. WATCH IN MOTION - GEARS TUNNEL (5 to 6)
    else if (p >= 5.0 && p < 6.0) {
      const t = p - 5.0;
      if (mainWatchGroupRef.current) {
        mainWatchGroupRef.current.scale.setScalar(THREE.MathUtils.lerp(baseScale * 1.05, 0, Math.min(t * 5, 1)));
      }
      
      const camZ = THREE.MathUtils.lerp(22, -18, t);
      camera.position.z = camZ;
      camera.position.x = Math.sin(t * Math.PI * 2) * 0.12 + mx * 0.2;
      camera.position.y = Math.cos(t * Math.PI * 2) * 0.12 + my * 0.2;
      
      if (tunnelGroupRef.current) {
        tunnelGroupRef.current.rotation.z = time * 0.12;
      }
      setExplodeProgress(0);
    }

    // G. FLOATING FEATURES (6 to 7) - Re-emerges on the right
    else if (p >= 6.0 && p < 7.0) {
      const t = p - 6.0;
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, 5.0, 0.08);

      if (mainWatchGroupRef.current) {
        mainWatchGroupRef.current.scale.setScalar(THREE.MathUtils.lerp(0, baseScale, Math.min(t * 3, 1)));
        mainWatchGroupRef.current.position.set(rightShift, 0, 0);

        mainWatchGroupRef.current.rotation.y = Math.sin(time * 0.12) * 0.35 + mx * 0.25;
        mainWatchGroupRef.current.rotation.x = Math.cos(time * 0.12) * 0.08 + my * 0.2;
      }
      setExplodeProgress(0);
    }

    // H. THE COLLECTION (7 to 8)
    else if (p >= 7.0 && p < 8.0) {
      const t = p - 7.0;
      if (mainWatchGroupRef.current) {
        mainWatchGroupRef.current.scale.setScalar(THREE.MathUtils.lerp(baseScale, 0, Math.min(t * 4, 1)));
      }
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, 5.0, 0.08);
      setExplodeProgress(0);
    }

    // I. THE VAULT (8 to 9) - Slide Vault in on the right
    else if (p >= 8.0 && p < 9.0) {
      const t = p - 8.0;
      
      if (vaultGroupRef.current) {
        vaultGroupRef.current.position.x = rightShift;
        vaultGroupRef.current.position.z = THREE.MathUtils.lerp(-10.0, 0, t);
      }

      const doorOpen = Math.min(Math.max((t - 0.2) / 0.7, 0), 1);
      setVaultOpenProgress(doorOpen);

      camera.position.z = THREE.MathUtils.lerp(camera.position.z, 4.2, 0.08);
      setExplodeProgress(0);
    }

    // J. CUSTOMIZE (9 to 10) - Customizer interactive sway
    else if (p >= 9.0 && p < 10.0) {
      const t = p - 9.0;
      
      if (vaultGroupRef.current) {
        vaultGroupRef.current.position.z = THREE.MathUtils.lerp(0, -10.0, t * 3);
      }

      if (mainWatchGroupRef.current) {
        mainWatchGroupRef.current.scale.setScalar(THREE.MathUtils.lerp(0, baseScale * 1.15, Math.min(t * 3, 1)));
        
        const watchX = rightShift + THREE.MathUtils.lerp(0, 0.15, t);
        const watchY = THREE.MathUtils.lerp(0, 0.15, t);
        const watchZ = THREE.MathUtils.lerp(0, 0.8, t);
        mainWatchGroupRef.current.position.set(watchX, watchY, watchZ);

        mainWatchGroupRef.current.rotation.y = Math.sin(time * 0.1) * 0.35 + mx * 0.2;
        mainWatchGroupRef.current.rotation.x = Math.cos(time * 0.1) * 0.06 + my * 0.15;
      }
      setExplodeProgress(0);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, 5.0, 0.08);
    }

    // K. BUY SECTION (10 to 11) - Decays the floating sway into a static profile angle seamlessly (no flickering)
    else if (p >= 10.0) {
      const t = Math.min(p - 10.0, 1.0); // 0 to 1
      if (mainWatchGroupRef.current) {
        const watchX = rightShift + THREE.MathUtils.lerp(0.15, 0.3, t);
        const watchY = THREE.MathUtils.lerp(0.15, 0.18, t);
        const watchZ = THREE.MathUtils.lerp(0.8, 1.1, t);
        mainWatchGroupRef.current.position.set(watchX, watchY, watchZ);
        mainWatchGroupRef.current.scale.setScalar(baseScale * 1.15);

        const swayY = Math.sin(time * 0.1) * 0.35;
        const swayX = Math.cos(time * 0.1) * 0.06;
        const spinDecay = 1.0 - t;
        
        mainWatchGroupRef.current.rotation.y = (swayY * spinDecay) + THREE.MathUtils.lerp(0, -0.42, t) + THREE.MathUtils.lerp(mx * 0.2, mx * 0.15, t);
        mainWatchGroupRef.current.rotation.x = (swayX * spinDecay) + THREE.MathUtils.lerp(0, 0.22, t) + THREE.MathUtils.lerp(my * 0.15, my * 0.15, t);
      }
      setExplodeProgress(0);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, 5.0, 0.08);
    }
  });

  return (
    <>
      {/* 1. Main Composed Watch */}
      <group ref={mainWatchGroupRef} position={[0, 0, 0]}>
        <React.Suspense fallback={null}>
          <Watch3D 
            materialPreset={configuratorState.materialPreset}
            strapStyle={configuratorState.strapStyle}
            dialColor={configuratorState.dialColor}
            explodeProgress={explodeProgress}
            rotationSpeed={0}
          />
        </React.Suspense>
      </group>

      {/* 2. Gears Tunnel Group */}
      <group ref={tunnelGroupRef} position={[0, 0, 0]}>
        <GearsTunnel3D />
      </group>

      {/* 3. Emerging Watch Vault Group */}
      <group ref={vaultGroupRef} position={[0, 0, -10]}>
        <Vault3D openProgress={vaultOpenProgress} />
      </group>
    </>
  );
};

// --- LIGHTING RIG AND AMBIENT ENVIRONMENT ---
const LightingRig: React.FC = () => {
  const sweepLightRef = useRef<THREE.DirectionalLight>(null);

  useFrame((state) => {
    if (sweepLightRef.current) {
      const time = state.clock.getElapsedTime();
      sweepLightRef.current.position.x = Math.sin(time * 0.6) * 7;
      sweepLightRef.current.position.y = Math.cos(time * 0.6) * 5;
    }
  });

  return (
    <>
      <ambientLight intensity={0.15} />

      <spotLight 
        position={[3, 6, 7]} 
        intensity={10.0} 
        angle={0.35} 
        penumbra={0.9} 
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0001}
      />

      <directionalLight position={[-5, 3, 4]} intensity={4.5} color="#FFE699" />
      <directionalLight position={[-6, 3, -5]} intensity={6.0} color="#FFFFFF" />
      <directionalLight position={[6, 3, -5]} intensity={6.0} color="#E2B93C" />

      <directionalLight 
        ref={sweepLightRef} 
        position={[0, 5, 8]} 
        intensity={8.0} 
        color="#FFFFFF" 
      />
    </>
  );
};

// --- ROOT CANVAS COMPONENT ---
interface SceneCanvasProps {
  configuratorState: { materialPreset: string; strapStyle: 'metal' | 'sport' | 'leather'; dialColor: string };
}

export default function SceneCanvas({ configuratorState }: SceneCanvasProps) {
  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-10 bg-black">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, 5], fov: 45, near: 0.1, far: 50 }}
      >
        <color attach="background" args={['#000000']} />
        <Environment preset="studio" />
        <LightingRig />
        <GoldDust count={80} />
        <SceneController configuratorState={configuratorState} />
      </Canvas>
    </div>
  );
}
