
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

import {
  Float,
  Sparkles,
  MeshDistortMaterial,
  Stars
} from "@react-three/drei";

import useScenePerformance from "../hooks/useScenePerformance";

function MainObject({ mobile, reducedMotion }) {
  const group = useRef(null);

  useFrame((_, delta) => {
    if (!group.current || reducedMotion) return;

    group.current.rotation.y +=
      Math.min(delta, 0.05) * 0.12;
  });

  return (
    <group ref={group}>
      <Float
        speed={reducedMotion ? 0 : 2}
        rotationIntensity={reducedMotion ? 0 : 0.7}
        floatIntensity={reducedMotion ? 0 : 0.8}
      >
        <mesh>
          <icosahedronGeometry
            args={[1.25, mobile ? 3 : 5]}
          />

          <MeshDistortMaterial
            color="#9875ff"
            roughness={0.12}
            metalness={0.7}
            distort={0.35}
            speed={reducedMotion ? 0 : 2}
          />
        </mesh>

        <mesh rotation={[1.1, 0.4, 0.3]}>
          <torusGeometry
            args={[1.8, 0.012, 12, mobile ? 64 : 120]}
          />
          <meshBasicMaterial color="#c4b5fd" />
        </mesh>

        <mesh rotation={[0.4, 1.2, 0.7]}>
          <torusGeometry
            args={[2.05, 0.009, 12, mobile ? 64 : 120]}
          />
          <meshBasicMaterial color="#ffffff" />
        </mesh>

        <mesh position={[1.7, 0.9, 0.4]}>
          <sphereGeometry args={[0.13, 16, 16]} />

          <meshStandardMaterial
            color="#ffffff"
            emissive="#8b5cf6"
            emissiveIntensity={2}
          />
        </mesh>

        <mesh position={[-1.6, -0.9, 0.5]}>
          <sphereGeometry args={[0.09, 16, 16]} />

          <meshStandardMaterial
            color="#a78bfa"
            emissive="#8b5cf6"
            emissiveIntensity={2}
          />
        </mesh>
      </Float>
    </group>
  );
}

export default function Scene() {
  const {
    containerRef,
    mobile,
    reducedMotion,
    frameloop,
    dpr
  } = useScenePerformance();

  return (
    <div
      ref={containerRef}
      className="scene-container"
      aria-hidden="true"
    >
      <Canvas
        camera={{
          position: [0, 0, 5],
          fov: 45
        }}
        dpr={dpr}
        frameloop={frameloop}
        gl={{
          antialias: !mobile,
          alpha: true,
          powerPreference: "high-performance"
        }}
      >
        <ambientLight intensity={0.8} />

        <directionalLight
          position={[3, 4, 5]}
          intensity={2.5}
        />

        <pointLight
          position={[-3, -2, 2]}
          intensity={25}
          color="#8b5cf6"
        />

        <pointLight
          position={[3, 2, -2]}
          intensity={15}
          color="#60a5fa"
        />

        <Stars
          radius={60}
          depth={40}
          count={mobile ? 350 : 1000}
          factor={3}
          speed={reducedMotion ? 0 : 1}
          fade
        />

        <Sparkles
          count={mobile ? 50 : 140}
          scale={[10, 8, 8]}
          size={2.5}
          speed={reducedMotion ? 0 : 0.4}
          opacity={0.8}
          color="#c4b5fd"
        />

        <MainObject
          mobile={mobile}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  );
}
