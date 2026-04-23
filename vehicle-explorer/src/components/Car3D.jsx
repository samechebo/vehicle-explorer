import { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF, Float, Sparkles, Environment } from '@react-three/drei';

function CarModel({ color }) {
  const { scene } = useGLTF('/ergoninane-fast-74.glb');
  const ref = useRef();

  // Cambia el color dinámicamente
  scene.traverse((child) => {
    if (child.isMesh && child.material) {
      child.material = child.material.clone();
      // Solo colorea partes de carrocería (no vidrios ni ruedas)
      if (!child.material.transparent) {
        child.material.color.set(color || '#ffc832');
        child.material.metalness = 0.8;
        child.material.roughness = 0.15;
      }
    }
  });

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.3;
    }
  });

  return (
    <primitive
      ref={ref}
      object={scene}
      scale={1.5}
      position={[0, -0.5, 0]}
    />
  );
}

function Loader() {
  return (
    <mesh>
      <boxGeometry args={[0.5, 0.5, 0.5]} />
      <meshStandardMaterial color="#ffc832" wireframe />
    </mesh>
  );
}

export default function Car3D({ color, height = 380 }) {
  return (
    <div style={{
      width: '100%', height,
      borderRadius: 16, overflow: 'hidden',
    }}>
      <Canvas
        camera={{ position: [3, 1.5, 5], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 8, 5]} intensity={1.5} />
        <directionalLight position={[-5, 3, -3]} intensity={0.5} color="#00d4ff" />
        <pointLight position={[0, 0, 0]} intensity={0.8} color={color || '#ffc832'} distance={5} />

        <Suspense fallback={<Loader />}>
          <Float speed={1.5} floatIntensity={0.3}>
            <CarModel color={color} />
          </Float>
          <Sparkles count={40} scale={6} size={1.5} speed={0.3} color={color || '#ffc832'} opacity={0.4} />
          <Environment preset="city" />
        </Suspense>

        <OrbitControls
          enableZoom={true}
          enablePan={false}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2}
          minDistance={3}
          maxDistance={10}
        />
      </Canvas>
    </div>
  );
}