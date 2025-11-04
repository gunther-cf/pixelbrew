import React, { useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Text } from '@react-three/drei';
import * as THREE from 'three';
import { REGIONS } from '@shared/mock-data';
import { useAppStore } from '@/pages/HomePage';
function Globe() {
  const meshRef = useRef<THREE.Mesh>(null!);
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.001;
    }
  });
  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1.5, 32, 32]} />
      <meshStandardMaterial color="#003300" wireframe />
    </mesh>
  );
}
function Marker({ position, name }: { position: [number, number, number]; name: string }) {
  const [hovered, setHovered] = useState(false);
  const selectCoffeeByRegion = useAppStore(s => s.selectCoffeeByRegion);
  return (
    <group position={position}>
      <mesh
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => selectCoffeeByRegion(name.toLowerCase())}
        scale={hovered ? 1.2 : 1}
      >
        <boxGeometry args={[0.05, 0.05, 0.2]} />
        <meshStandardMaterial color={hovered ? '#FF00FF' : '#00FFFF'} emissive={hovered ? '#FF00FF' : '#00FFFF'} />
      </mesh>
      {hovered && (
        <Text
          position={[0, 0.15, 0]}
          fontSize={0.1}
          color="#00FF00"
          font="/fonts/PressStart2P-Regular.ttf"
          anchorX="center"
          anchorY="middle"
        >
          {name}
        </Text>
      )}
    </group>
  );
}
export function InteractiveGlobe() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 3], fov: 50 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.2} />
          <pointLight position={[5, 5, 5]} intensity={1} />
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          <Globe />
          {REGIONS.map(region => (
            <Marker key={region.id} position={region.coordinates} name={region.name} />
          ))}
          <OrbitControls enableZoom={true} enablePan={false} minDistance={2.5} maxDistance={5} />
        </Suspense>
      </Canvas>
    </div>
  );
}