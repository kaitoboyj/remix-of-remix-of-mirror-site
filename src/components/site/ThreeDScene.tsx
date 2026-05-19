import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, OrbitControls, PerspectiveCamera, Sphere, MeshWobbleMaterial, Points, PointMaterial } from "@react-three/drei";
import { useRef, useMemo, useState } from "react";
import * as THREE from "three";

function RotatingShape() {
  const mesh = useRef<THREE.Mesh>(null!);
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    mesh.current.rotation.x = Math.cos(t / 4) / 2;
    mesh.current.rotation.y = Math.sin(t / 4) / 2;
    mesh.current.rotation.z = Math.sin(t / 4) / 2;
    mesh.current.position.y = (1 + Math.sin(t / 1.5)) / 10;
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <mesh ref={mesh}>
        <torusKnotGeometry args={[1, 0.3, 128, 32]} />
        <MeshDistortMaterial
          color="#9b87f5"
          speed={3}
          distort={0.4}
          radius={1}
        />
      </mesh>
    </Float>
  );
}

function StarField() {
  const count = 5000;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 20 + Math.random() * 50;
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);
      
      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);
    }
    return pos;
  }, []);

  const pointsRef = useRef<THREE.Points>(null!);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.01;
    pointsRef.current.rotation.x = t * 0.005;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <PointMaterial
        transparent
        color="#ffffff"
        size={0.08}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.6}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Galaxy() {
  const count = 6000;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const colorInside = new THREE.Color("#D946EF");
    const colorOutside = new THREE.Color("#9b87f5");

    for (let i = 0; i < count; i++) {
      const branchAngle = (i % 4) * ((2 * Math.PI) / 4);
      const distance = Math.random() * 15;
      const spinAngle = distance * 0.8;
      
      const x = Math.cos(branchAngle + spinAngle) * distance + (Math.random() - 0.5) * 3;
      const y = (Math.random() - 0.5) * 2;
      const z = Math.sin(branchAngle + spinAngle) * distance + (Math.random() - 0.5) * 3;
      
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
    }
    return pos;
  }, []);

  const pointsRef = useRef<THREE.Points>(null!);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.08;
    // Pulse effect
    const s = 1 + Math.sin(t * 0.5) * 0.1;
    pointsRef.current.scale.set(s, s, s);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <PointMaterial
        transparent
        color="#D946EF"
        size={0.12}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.8}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function ShootingStar() {
  const mesh = useRef<THREE.Mesh>(null!);
  const [active, setActive] = useState(false);
  const speed = useMemo(() => 0.2 + Math.random() * 0.3, []);
  
  useFrame((state) => {
    if (!active) {
      if (Math.random() < 0.005) {
        setActive(true);
        mesh.current.position.set(
          (Math.random() - 0.5) * 40,
          (Math.random() - 0.5) * 40,
          -20
        );
      }
      return;
    }

    mesh.current.position.x += speed * 5;
    mesh.current.position.y -= speed * 5;
    mesh.current.position.z += speed * 2;

    if (mesh.current.position.x > 30 || mesh.current.position.y < -30) {
      setActive(false);
    }
  });

  return (
    <mesh ref={mesh} visible={active}>
      <sphereGeometry args={[0.08, 16, 16]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.8} />
      <pointLight intensity={2} distance={5} color="#ffffff" />
    </mesh>
  );
}

function FloatingCrystal({ position, speed, color }: { position: [number, number, number], speed: number, color: string }) {
  const mesh = useRef<THREE.Mesh>(null!);
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime() * speed;
    mesh.current.position.y = position[1] + Math.sin(t) * 0.5;
    mesh.current.position.x = position[0] + Math.cos(t * 0.5) * 0.2;
    mesh.current.rotation.x = t * 0.2;
    mesh.current.rotation.y = t * 0.3;
  });

  return (
    <mesh ref={mesh} position={position}>
      <octahedronGeometry args={[0.3, 0]} />
      <MeshWobbleMaterial color={color} factor={0.4} speed={2} />
    </mesh>
  );
}

export function ThreeDScene() {
  const crystals = useMemo(() => [
    { pos: [5, 2, -5] as [number, number, number], speed: 1, color: "#9b87f5" },
    { pos: [-4, -3, -2] as [number, number, number], speed: 1.2, color: "#D946EF" },
    { pos: [2, -4, -8] as [number, number, number], speed: 0.8, color: "#0EA5E9" },
    { pos: [-6, 4, -4] as [number, number, number], speed: 1.1, color: "#F43F5E" },
    { pos: [0, 6, -10] as [number, number, number], speed: 0.9, color: "#8B5CF6" },
  ], []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <Canvas dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <PerspectiveCamera makeDefault position={[0, 0, 15]} fov={60} />
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#9b87f5" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#D946EF" />
        
        <RotatingShape />
        <Galaxy />
        <StarField />
        
        <ShootingStar />
        <ShootingStar />
        <ShootingStar />
        
        {crystals.map((c, i) => (
          <FloatingCrystal key={i} position={c.pos} speed={c.speed} color={c.color} />
        ))}
        
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.2} />
      </Canvas>
    </div>
  );
}
