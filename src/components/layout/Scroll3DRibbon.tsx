import { useRef, useEffect, useMemo } from 'react'; // <--- useMemo yahan react se import hoga
import { Canvas, useFrame } from '@react-three/fiber';
import { useLocation } from 'react-router-dom';
import * as THREE from 'three';

function ContinuousStrand() {
  const meshRef = useRef<THREE.Mesh>(null!);
  const targetScrollY = useRef(0);
  const currentScrollY = useRef(0);

  // Smooth extended CatmullRomCurve3 (THREE.useMemo ki jagah useMemo)
  const curve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(-3.5, 14, -2),
      new THREE.Vector3(3.8, 7, -1),
      new THREE.Vector3(-3.2, 0, -2),
      new THREE.Vector3(3.5, -7, -1),
      new THREE.Vector3(-3.0, -14, -2),
      new THREE.Vector3(2.8, -21, -1),
      new THREE.Vector3(-2.5, -28, -2),
      new THREE.Vector3(2.0, -35, -1),
    ]);
  }, []);

  const geometry = useMemo(() => {
    return new THREE.TubeGeometry(curve, 180, 0.12, 16, false);
  }, [curve]);

  useEffect(() => {
    const handleScroll = () => {
      targetScrollY.current = window.scrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (meshRef.current) {
      currentScrollY.current += (targetScrollY.current - currentScrollY.current) * 0.05;
      const scrollOffset = currentScrollY.current * 0.0025;

      meshRef.current.position.y = scrollOffset;
      meshRef.current.rotation.y = time * 0.1 + scrollOffset * 0.5;
      meshRef.current.rotation.z = Math.sin(time * 0.3) * 0.04;
    }
  });

  return (
    <mesh ref={meshRef} geometry={geometry}>
      <meshPhysicalMaterial
        color="#9333ea"
        emissive="#a855f7"
        emissiveIntensity={0.5}
        roughness={0.2}
        metalness={0.7}
        clearcoat={0.8}
        clearcoatRoughness={0.1}
      />
    </mesh>
  );
}

function FloatingParticles() {
  const pointsRef = useRef<THREE.Points>(null!);
  const targetScrollY = useRef(0);
  const currentScrollY = useRef(0);
  const count = 250;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      pos[i] = (Math.random() - 0.5) * 14;
      pos[i + 1] = (Math.random() - 0.5) * 50;
      pos[i + 2] = (Math.random() - 0.5) * 8;
    }
    return pos;
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      targetScrollY.current = window.scrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (pointsRef.current) {
      currentScrollY.current += (targetScrollY.current - currentScrollY.current) * 0.05;
      const scrollOffset = currentScrollY.current * 0.0018;

      pointsRef.current.position.y = scrollOffset;
      pointsRef.current.rotation.y = time * 0.03;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#c084fc"
        transparent
        opacity={0.45}
        sizeAttenuation
      />
    </points>
  );
}

export function Scroll3DRibbon() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 50 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        className="w-full h-full"
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[10, 10, 10]} intensity={1.2} color="#ffffff" />
        <pointLight position={[-10, -5, -5]} color="#c084fc" intensity={1.5} />
        
        <ContinuousStrand />
        <FloatingParticles />
      </Canvas>
    </div>
  );
}