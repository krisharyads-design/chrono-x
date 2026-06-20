'use client';

import React, { useMemo } from 'react';
import { Gear } from './Watch3D';

export const GearsTunnel3D: React.FC = () => {
  const rows = 10;
  const gearsPerRow = 4;
  const tunnelRadius = 2.4; // Distance of gears from the central camera path

  const gearData = useMemo(() => {
    const data = [];
    for (let r = 0; r < rows; r++) {
      // Space out gears along Z axis from -20 to +22
      const z = -20 + r * 3; 
      // Spiral offset so they aren't perfectly aligned
      const baseAngle = r * 0.45; 
      
      for (let g = 0; g < gearsPerRow; g++) {
        const angle = baseAngle + (g * 2 * Math.PI) / gearsPerRow;
        const x = Math.cos(angle) * tunnelRadius;
        const y = Math.sin(angle) * tunnelRadius;
        
        // Alternate sizes, colors, and directions
        const gearRadius = 0.5 + (r % 3) * 0.18;
        const teethCount = Math.max(12, Math.floor(gearRadius * 36));
        const speed = (g % 2 === 0 ? 1 : -1) * (0.35 + (r % 3) * 0.15);
        const color = r % 3 === 0 ? '#D4AF37' : r % 3 === 1 ? '#BEBEBE' : '#CD7F32';

        data.push({
          id: `${r}-${g}`,
          position: [x, y, z] as [number, number, number],
          radius: gearRadius,
          teethCount,
          color,
          speed,
          rotation: [0, 0, angle] as [number, number, number],
        });
      }
    }
    return data;
  }, [rows, gearsPerRow, tunnelRadius]);

  return (
    <group>
      {/* Volumetric light inside tunnel */}
      <pointLight position={[0, 0, 0]} intensity={3.5} color="#D4AF37" distance={15} decay={1.5} />
      <pointLight position={[0, 0, -10]} intensity={2.5} color="#BEBEBE" distance={15} decay={1.5} />
      <pointLight position={[0, 0, 10]} intensity={2.5} color="#CD7F32" distance={15} decay={1.5} />

      {gearData.map((g) => (
        <Gear
          key={g.id}
          position={g.position}
          radius={g.radius}
          teethCount={g.teethCount}
          thickness={0.12}
          color={g.color}
          speed={g.speed}
          rotation={g.rotation}
        />
      ))}
      
      {/* Cylindrical metal framing bands outlining the tunnel */}
      {Array.from({ length: 8 }).map((_, i) => {
        const z = -22 + i * 4;
        return (
          <mesh key={i} position={[0, 0, z]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[tunnelRadius * 1.15, 0.04, 6, 20]} />
            <meshPhysicalMaterial 
              color="#1C1D1F" 
              metalness={0.9} 
              roughness={0.4} 
              clearcoat={0.3} 
            />
          </mesh>
        );
      })}
    </group>
  );
};
