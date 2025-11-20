/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Torus, Cylinder, Stars, Environment, Box } from '@react-three/drei';
import * as THREE from 'three';

// Represents Data Nodes (Users)
const DataNode = ({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) => {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.getElapsedTime();
      ref.current.position.y = position[1] + Math.sin(t * 2 + position[0]) * 0.2;
      // Gentle rotation
      ref.current.rotation.x = t * 0.2;
      ref.current.rotation.z = t * 0.1;
    }
  });

  return (
    <Sphere ref={ref} args={[1, 32, 32]} position={position} scale={scale}>
      <MeshDistortMaterial
        color={color}
        envMapIntensity={1}
        clearcoat={1}
        clearcoatRoughness={0}
        metalness={0.5}
        roughness={0.2}
        distort={0.2} // Less distortion for a more solid/medical look
        speed={1}
      />
    </Sphere>
  );
};

// Represents Network Connections (DePIN)
const NetworkRing = () => {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current) {
       const t = state.clock.getElapsedTime();
       ref.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.2) * 0.1;
       ref.current.rotation.z = t * 0.1;
    }
  });

  return (
    <Torus ref={ref} args={[3.5, 0.03, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
      <meshStandardMaterial color="#E6B8A2" emissive="#E6B8A2" emissiveIntensity={0.5} transparent opacity={0.3} wireframe={false} />
    </Torus>
  );
}

export const HeroScene: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 opacity-80 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#fff" />
        <spotLight position={[-10, 10, 5]} intensity={1} color="#E6B8A2" />

        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
          {/* Main Node - Representing the Hub/Company */}
          <DataNode position={[0, 0, 0]} color="#D4A373" scale={1.1} /> 
          <NetworkRing />
        </Float>
        
        {/* Satellite Nodes - Users/Devices */}
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
           <DataNode position={[-3.5, 1.5, -2]} color="#E6B8A2" scale={0.4} /> 
           <DataNode position={[3.5, -1.5, -3]} color="#E6B8A2" scale={0.5} />
           <DataNode position={[2, 2.5, -4]} color="#F4E4DC" scale={0.3} />
           <DataNode position={[-2, -2.5, -1]} color="#F4E4DC" scale={0.35} />
        </Float>

        <Environment preset="lobby" />
        {/* Softer background particles */}
        <Stars radius={100} depth={50} count={500} factor={3} saturation={0} fade speed={0.5} />
      </Canvas>
    </div>
  );
};

// Represents "Heliostar" Product Concept (Cylindrical/Medical Device Aesthetic)
export const QuantumComputerScene: React.FC = () => {
  return (
    <div className="w-full h-full absolute inset-0">
      <Canvas camera={{ position: [0, 0, 5.5], fov: 40 }}>
        <ambientLight intensity={1.2} />
        <spotLight position={[5, 5, 5]} angle={0.4} penumbra={0.5} intensity={2} color="#ffffff" />
        <pointLight position={[-5, -2, -5]} intensity={1} color="#E6B8A2" />
        <Environment preset="city" />
        
        <Float rotationIntensity={0.2} floatIntensity={0.2} speed={0.8}>
          <group rotation={[0.1, -0.2, 0]} position={[0, -0.5, 0]}>
            
            {/* Main Body - Metallic Rose Gold Cylinder */}
            <Cylinder args={[0.8, 0.9, 2.5, 64]} position={[0, 0, 0]}>
              <meshPhysicalMaterial 
                color="#E6B8A2" // Rose Gold
                metalness={0.7} 
                roughness={0.2} 
                clearcoat={0.8}
                clearcoatRoughness={0.1}
              />
            </Cylinder>

            {/* Top Dome / Emitter */}
            <Sphere args={[0.8, 64, 32, 0, Math.PI * 2, 0, Math.PI * 0.5]} position={[0, 1.25, 0]}>
                <meshPhysicalMaterial 
                    color="#2D2424" 
                    metalness={0.9} 
                    roughness={0.1} 
                />
            </Sphere>

             {/* Light Emitter Core - Glowing */}
             <Sphere args={[0.3, 32, 32]} position={[0, 1.4, 0.4]}>
                <meshStandardMaterial color="#ff4444" emissive="#ff0000" emissiveIntensity={3} toneMapped={false} />
             </Sphere>

            {/* Accent Ring - Gold */}
            <Torus args={[0.82, 0.02, 16, 100]} position={[0, 1.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
               <meshStandardMaterial color="#D4A373" metalness={1} roughness={0.1} />
            </Torus>

            {/* Display Interface Area */}
            <Box args={[0.8, 1.2, 0.1]} position={[0, 0.1, 0.81]}>
                <meshStandardMaterial color="#111" metalness={0.8} roughness={0.2} />
            </Box>
             {/* UI Glow */}
            <Box args={[0.7, 1.1, 0.05]} position={[0, 0.1, 0.85]}>
                 <meshStandardMaterial color="#4aa" emissive="#4aa" emissiveIntensity={0.5} transparent opacity={0.1} />
            </Box>

            {/* Base Stand */}
            <Cylinder args={[1.1, 1.2, 0.2, 64]} position={[0, -1.35, 0]}>
               <meshStandardMaterial color="#F4E4DC" metalness={0.3} roughness={0.5} />
            </Cylinder>
            
          </group>
        </Float>
      </Canvas>
    </div>
  );
}