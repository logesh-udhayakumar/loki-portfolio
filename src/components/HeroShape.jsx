import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';

const FloatingShape = () => {
  const meshRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = time * 0.2;
    meshRef.current.rotation.y = time * 0.3;
  });

  return (
    <Sphere args={[1, 100, 200]} scale={2.5} ref={meshRef}>
      <MeshDistortMaterial color="#7928ca" attach="material" distort={0.4} speed={1.5} roughness={0.2} />
    </Sphere>
  );
};

const HeroShape = () => (
  <Canvas camera={{ position: [0, 0, 5.5] }}>
    <ambientLight intensity={0.5} />
    <directionalLight position={[10, 10, 5]} intensity={1} />
    <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#ff0080" />
    <FloatingShape />
    <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
  </Canvas>
);

export default HeroShape;
