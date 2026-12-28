import React, { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function BarberChair() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * 0.35) * 0.22 + state.pointer.x * 0.25;
    groupRef.current.rotation.x = state.pointer.y * 0.08;
  });

  const leatherMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#292522',
        roughness: 0.4,
        metalness: 0.16,
      }),
    []
  );

  const chromeMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#F4EBDD',
        roughness: 0.2,
        metalness: 0.88,
      }),
    []
  );

  const accentMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#C6A66B',
        emissive: '#C6A66B',
        emissiveIntensity: 0.45,
        roughness: 0.24,
        metalness: 0.6,
      }),
    []
  );

  return (
    <group ref={groupRef} position={[0, -0.35, 0]} scale={0.95}>
      <mesh position={[0, -1.15, 0]} material={chromeMat}>
        <cylinderGeometry args={[0.85, 0.95, 0.08, 36]} />
      </mesh>
      <mesh position={[0, -1.1, 0]} material={accentMat}>
        <torusGeometry args={[0.88, 0.02, 12, 48]} />
      </mesh>
      <mesh position={[0, -0.7, 0]} material={chromeMat}>
        <cylinderGeometry args={[0.14, 0.18, 0.85, 24]} />
      </mesh>

      <mesh position={[0, -0.22, 0.05]} material={leatherMat}>
        <boxGeometry args={[1.15, 0.22, 1.05]} />
      </mesh>
      <mesh position={[0, -0.32, 0.05]} material={chromeMat}>
        <boxGeometry args={[1.2, 0.06, 1.1]} />
      </mesh>

      <mesh position={[0, 0.45, -0.44]} rotation={[-0.14, 0, 0]} material={leatherMat}>
        <boxGeometry args={[1.05, 1.12, 0.2]} />
      </mesh>
      <mesh position={[0, 1.12, -0.54]} rotation={[-0.14, 0, 0]} material={chromeMat}>
        <cylinderGeometry args={[0.04, 0.04, 0.26, 16]} />
      </mesh>
      <mesh position={[0, 1.28, -0.56]} rotation={[-0.14, 0, 0]} material={leatherMat}>
        <boxGeometry args={[0.56, 0.26, 0.16]} />
      </mesh>

      {[-0.64, 0.64].map((x) => (
        <group key={x} position={[x, 0.08, 0.05]}>
          <mesh material={chromeMat} position={[0, -0.16, 0]}>
            <boxGeometry args={[0.07, 0.34, 0.07]} />
          </mesh>
          <mesh material={leatherMat} position={[0, 0.04, 0.02]}>
            <boxGeometry args={[0.14, 0.09, 0.86]} />
          </mesh>
        </group>
      ))}

      <mesh position={[0, -0.52, 0.66]} rotation={[0.4, 0, 0]} material={chromeMat}>
        <boxGeometry args={[0.08, 0.52, 0.08]} />
      </mesh>
      <mesh position={[0, -0.78, 0.82]} material={chromeMat}>
        <boxGeometry args={[0.85, 0.06, 0.28]} />
      </mesh>
    </group>
  );
}

function FloatingScissors({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.z = Math.sin(state.clock.getElapsedTime() * 0.8) * 0.2 + 0.4;
    ref.current.rotation.y = state.clock.getElapsedTime() * 0.45;
  });

  return (
    <Float speed={2.2} rotationIntensity={0.4} floatIntensity={0.6}>
      <group ref={ref} position={position} scale={0.75}>
        <mesh position={[0, 0.24, 0.015]} rotation={[0, 0, 0.26]}>
          <boxGeometry args={[0.07, 0.95, 0.02]} />
          <meshStandardMaterial color="#F4EBDD" metalness={0.92} roughness={0.14} />
        </mesh>
        <mesh position={[0, 0.24, -0.015]} rotation={[0, 0, -0.26]}>
          <boxGeometry args={[0.07, 0.95, 0.02]} />
          <meshStandardMaterial color="#C6A66B" metalness={0.85} roughness={0.18} />
        </mesh>
        <mesh position={[-0.2, -0.35, 0]}>
          <torusGeometry args={[0.13, 0.025, 12, 28]} />
          <meshStandardMaterial color="#F4EBDD" metalness={0.88} roughness={0.2} />
        </mesh>
        <mesh position={[0.2, -0.35, 0]}>
          <torusGeometry args={[0.13, 0.025, 12, 28]} />
          <meshStandardMaterial color="#C6A66B" metalness={0.85} roughness={0.2} />
        </mesh>
      </group>
    </Float>
  );
}

function FloatingClippers({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.7) * 0.15;
    ref.current.rotation.y = -state.clock.getElapsedTime() * 0.35;
  });

  return (
    <Float speed={1.9} rotationIntensity={0.35} floatIntensity={0.55}>
      <group ref={ref} position={position} rotation={[0.2, -0.4, -0.3]} scale={0.75}>
        <mesh>
          <boxGeometry args={[0.28, 0.82, 0.2]} />
          <meshStandardMaterial color="#292522" metalness={0.5} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0, 0.105]}>
          <boxGeometry args={[0.14, 0.52, 0.02]} />
          <meshStandardMaterial
            color="#C6A66B"
            emissive="#C6A66B"
            emissiveIntensity={0.45}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[0, 0.48, 0]}>
          <boxGeometry args={[0.32, 0.16, 0.14]} />
          <meshStandardMaterial color="#F4EBDD" metalness={0.9} roughness={0.16} />
        </mesh>
      </group>
    </Float>
  );
}

function FloatingComb({ position }: { position: [number, number, number] }) {
  const teeth = useMemo(() => Array.from({ length: 9 }, (_, i) => -0.32 + i * 0.08), []);
  return (
    <Float speed={2.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <group position={position} rotation={[0.4, 0.3, 0.6]} scale={0.72}>
        <mesh position={[0, 0.08, 0]}>
          <boxGeometry args={[0.78, 0.08, 0.04]} />
          <meshStandardMaterial color="#C6A66B" metalness={0.65} roughness={0.25} />
        </mesh>
        {teeth.map((x) => (
          <mesh key={x} position={[x, -0.08, 0]}>
            <boxGeometry args={[0.025, 0.26, 0.03]} />
            <meshStandardMaterial color="#F4EBDD" metalness={0.65} roughness={0.25} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

const Static3DFallback: React.FC = () => (
  <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl border border-[#8B7355]/40 bg-gradient-to-br from-[#292522] via-[#111315] to-[#292522] p-6">
    <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#C6A66B]/20 blur-3xl" />
    <div className="absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[#8B7355]/25 blur-3xl" />
    <img
      src="/images/gallery/salon-interior-1.jpg"
      alt="SMART SALON Luxury Interior"
      className="h-full w-full rounded-2xl object-cover opacity-90 shadow-2xl"
    />
  </div>
);

function detectWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export const BarberScene3D: React.FC = () => {
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    setWebglSupported(detectWebGLSupport());
  }, []);

  if (!webglSupported) {
    return <Static3DFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<Static3DFallback />}>
      <div className="relative h-full w-full overflow-hidden rounded-3xl border border-[#8B7355]/40 bg-gradient-to-b from-[#292522]/80 to-[#111315] shadow-[0_25px_70px_rgba(0,0,0,0.65)]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(198,166,107,0.18),transparent_65%)]" />

        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.4, 4.4], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.7} />
          <directionalLight position={[4, 6, 4]} intensity={1.5} color="#F4EBDD" />
          <pointLight position={[-3.5, 2, 2.5]} intensity={2.4} color="#C6A66B" />
          <pointLight position={[3, -1.5, -2]} intensity={1.6} color="#8B7355" />
          <spotLight
            position={[0, 5, 2]}
            angle={0.45}
            penumbra={0.8}
            intensity={2.0}
            color="#C6A66B"
          />

          <Suspense fallback={null}>
            <BarberChair />
            <FloatingScissors position={[-1.45, 0.85, 0.4]} />
            <FloatingClippers position={[1.45, 0.65, 0.25]} />
            <FloatingComb position={[1.25, -0.75, 0.55]} />
            <Sparkles
              count={36}
              scale={4.5}
              size={2.0}
              speed={0.3}
              opacity={0.55}
              color="#C6A66B"
            />
          </Suspense>
        </Canvas>

        <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-[#F4EBDD]/80">
          <span>Interactive 3D Lounge Preview</span>
          <span className="rounded-full border border-[#C6A66B]/45 bg-[#111315]/80 px-2.5 py-0.5 text-[#C6A66B]">
            Move cursor to tilt
          </span>
        </div>
      </div>
    </WebGLErrorBoundary>
  );
};
