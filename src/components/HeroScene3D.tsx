import { Component, type ErrorInfo, type ReactNode, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Line } from '@react-three/drei';
import * as THREE from 'three';

interface NodeDef {
  id: string;
  position: [number, number, number];
  radius: number;
  color: string;
  glass?: boolean;
}

const NETWORK_NODES: NodeDef[] = [
  { id: 'core', position: [0, 0, 0], radius: 0.56, color: '#4779A8', glass: true },
  { id: 'n1', position: [1.55, 0.72, 0.35], radius: 0.22, color: '#142B49' },
  { id: 'n2', position: [-1.42, 0.88, -0.25], radius: 0.2, color: '#4779A8', glass: true },
  { id: 'n3', position: [1.28, -0.95, -0.4], radius: 0.19, color: '#6D9BC4', glass: true },
  { id: 'n4', position: [-1.35, -0.82, 0.48], radius: 0.23, color: '#203F63' },
  { id: 'n5', position: [0.15, 1.55, 0.2], radius: 0.17, color: '#4779A8' },
  { id: 'n6', position: [-0.2, -1.52, -0.18], radius: 0.18, color: '#142B49' },
  { id: 'n7', position: [0.85, 0.18, -1.2], radius: 0.14, color: '#8BB2D6', glass: true },
  { id: 'n8', position: [-0.9, -0.15, 1.15], radius: 0.15, color: '#4779A8', glass: true },
];

const CONNECTIONS: Array<[number, number]> = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [0, 5],
  [0, 6],
  [0, 7],
  [0, 8],
  [1, 5],
  [5, 2],
  [2, 4],
  [4, 6],
  [6, 3],
  [3, 1],
  [1, 7],
  [2, 8],
  [3, 7],
  [4, 8],
];

function NetworkAssembly({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  const linePoints = useMemo(() => {
    return CONNECTIONS.map(([a, b]) => [
      new THREE.Vector3(...NETWORK_NODES[a].position),
      new THREE.Vector3(...NETWORK_NODES[b].position),
    ]);
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    if (!reducedMotion) {
      const targetRotY = state.pointer.x * 0.28 + state.clock.elapsedTime * 0.08;
      const targetRotX = -state.pointer.y * 0.18 + Math.sin(state.clock.elapsedTime * 0.25) * 0.05;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        Math.min(delta * 2.5, 0.08)
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        Math.min(delta * 2.5, 0.08)
      );
    }

    if (ringARef.current && !reducedMotion) {
      ringARef.current.rotation.z += delta * 0.06;
    }
    if (ringBRef.current && !reducedMotion) {
      ringBRef.current.rotation.z -= delta * 0.045;
    }
  });

  return (
    <group ref={groupRef} scale={1.08}>
      {/* Connecting filaments */}
      {linePoints.map((pts, idx) => (
        <Line
          key={`line-${idx}`}
          points={pts}
          color={idx < 8 ? '#4779A8' : '#94B3D1'}
          lineWidth={idx < 8 ? 1.3 : 0.85}
          transparent
          opacity={idx < 8 ? 0.42 : 0.26}
        />
      ))}

      {/* Subtle architectural orbital rings */}
      <mesh ref={ringARef} rotation={[Math.PI * 0.38, 0.25, 0]}>
        <torusGeometry args={[1.95, 0.014, 16, 96]} />
        <meshStandardMaterial color="#4779A8" transparent opacity={0.38} roughness={0.25} metalness={0.6} />
      </mesh>

      <mesh ref={ringBRef} rotation={[-Math.PI * 0.32, 0.5, 0.3]}>
        <torusGeometry args={[2.32, 0.01, 16, 96]} />
        <meshStandardMaterial color="#142B49" transparent opacity={0.2} roughness={0.35} metalness={0.5} />
      </mesh>

      {/* Core inner geometric facet */}
      <mesh rotation={[0.4, 0.6, 0]}>
        <octahedronGeometry args={[0.31, 0]} />
        <meshStandardMaterial
          color="#142B49"
          roughness={0.2}
          metalness={0.75}
          transparent
          opacity={0.92}
        />
      </mesh>

      {/* Glass outer core shell */}
      <Float
        speed={reducedMotion ? 0 : 1.4}
        rotationIntensity={reducedMotion ? 0 : 0.12}
        floatIntensity={reducedMotion ? 0 : 0.18}
      >
        <mesh>
          <sphereGeometry args={[0.56, 48, 48]} />
          <meshPhysicalMaterial
            color="#D8E8F8"
            transparent
            opacity={0.42}
            roughness={0.08}
            metalness={0.08}
            transmission={0.55}
            thickness={0.7}
            ior={1.35}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </mesh>
      </Float>

      {/* Network satellite nodes */}
      {NETWORK_NODES.slice(1).map((node, index) => (
        <Float
          key={node.id}
          speed={reducedMotion ? 0 : 1.2 + (index % 3) * 0.25}
          rotationIntensity={0}
          floatIntensity={reducedMotion ? 0 : 0.2}
        >
          <group position={node.position}>
            <mesh>
              <sphereGeometry args={[node.radius, 32, 32]} />
              {node.glass ? (
                <meshPhysicalMaterial
                  color={node.color}
                  transparent
                  opacity={0.78}
                  roughness={0.12}
                  metalness={0.18}
                  clearcoat={1}
                  clearcoatRoughness={0.1}
                />
              ) : (
                <meshStandardMaterial color={node.color} roughness={0.28} metalness={0.55} />
              )}
            </mesh>
            {/* Thin halo ring around alternate nodes */}
            {index % 2 === 0 && (
              <mesh rotation={[Math.PI * 0.45, index * 0.4, 0]}>
                <torusGeometry args={[node.radius + 0.08, 0.01, 12, 48]} />
                <meshStandardMaterial color="#4779A8" transparent opacity={0.45} />
              </mesh>
            )}
          </group>
        </Float>
      ))}
    </group>
  );
}

function SceneFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <svg
        viewBox="0 0 420 420"
        className="h-full w-full max-w-[440px]"
        role="img"
        aria-label="Abstract organizational network illustration"
      >
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#4779A8" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#4779A8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="210" cy="210" r="170" fill="url(#coreGlow)" />
        <ellipse
          cx="210"
          cy="210"
          rx="165"
          ry="72"
          fill="none"
          stroke="#4779A8"
          strokeOpacity="0.32"
          strokeWidth="1.2"
          transform="rotate(-22 210 210)"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="185"
          ry="82"
          fill="none"
          stroke="#142B49"
          strokeOpacity="0.16"
          strokeWidth="1"
          transform="rotate(28 210 210)"
        />
        {[
          [210, 210, 315, 145],
          [210, 210, 110, 140],
          [210, 210, 305, 290],
          [210, 210, 112, 285],
          [210, 210, 218, 95],
          [210, 210, 198, 325],
          [315, 145, 218, 95],
          [218, 95, 110, 140],
          [110, 140, 112, 285],
          [112, 285, 198, 325],
          [198, 325, 305, 290],
          [305, 290, 315, 145],
        ].map(([x1, y1, x2, y2], idx) => (
          <line
            key={idx}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#4779A8"
            strokeOpacity="0.32"
            strokeWidth="1.2"
          />
        ))}
        <circle cx="210" cy="210" r="42" fill="#D8E8F8" fillOpacity="0.7" stroke="#4779A8" strokeOpacity="0.45" />
        <polygon points="210,185 232,210 210,235 188,210" fill="#142B49" />
        <circle cx="315" cy="145" r="16" fill="#142B49" />
        <circle cx="110" cy="140" r="15" fill="#4779A8" />
        <circle cx="305" cy="290" r="14" fill="#6D9BC4" />
        <circle cx="112" cy="285" r="17" fill="#203F63" />
        <circle cx="218" cy="95" r="12" fill="#4779A8" />
        <circle cx="198" cy="325" r="13" fill="#142B49" />
      </svg>
    </div>
  );
}

class WebGLErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Gracefully fall back to the static SVG network diagram
  }

  render() {
    if (this.state.hasError) {
      return <SceneFallback />;
    }
    return this.props.children;
  }
}

export function HeroScene3D({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <WebGLErrorBoundary>
      <div className="relative h-full w-full" aria-hidden="true">
        <Canvas
          camera={{ position: [0, 0, 5.9], fov: 40 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.78} />
          <directionalLight position={[6, 6, 6]} intensity={1.45} color="#FFFFFF" />
          <directionalLight position={[-5, -3, 4]} intensity={0.75} color="#9DC0E0" />
          <pointLight position={[0, 3, 2]} intensity={0.9} color="#6D9BC4" />
          <NetworkAssembly reducedMotion={reducedMotion} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
