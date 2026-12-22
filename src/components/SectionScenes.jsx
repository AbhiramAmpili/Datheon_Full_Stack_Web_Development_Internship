
import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

import {
  Float,
  Sparkles,
  Environment
} from "@react-three/drei";

import useScenePerformance from "../hooks/useScenePerformance";

function AboutObject({ mobile, reducedMotion }) {
  const group = useRef(null);

  useFrame((_, delta) => {
    if (group.current && !reducedMotion) {
      group.current.rotation.y +=
        Math.min(delta, 0.05) * 0.25;
    }
  });

  return (
    <group ref={group}>
      <Float
        speed={reducedMotion ? 0 : 1.5}
        floatIntensity={reducedMotion ? 0 : 0.7}
        rotationIntensity={reducedMotion ? 0 : 1}
      >
        <mesh>
          <icosahedronGeometry
            args={[1, mobile ? 2 : 4]}
          />

          <meshPhysicalMaterial
            color="#c4c9dc"
            metalness={1}
            roughness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.05}
          />
        </mesh>

        <mesh rotation={[1, 0.4, 0.2]}>
          <torusGeometry
            args={[1.55, 0.018, 12, 80]}
          />
          <meshBasicMaterial color="#ffffff" />
        </mesh>

        <mesh rotation={[0.4, 1, 0.8]}>
          <torusGeometry
            args={[1.85, 0.012, 12, 80]}
          />
          <meshBasicMaterial color="#8b5cf6" />
        </mesh>
      </Float>
    </group>
  );
}

const positions = [
  [1.5, 0, 0],
  [-1.5, 0, 0],
  [0, 1.5, 0],
  [0, -1.5, 0],
  [1, 1, 0],
  [-1, -1, 0]
];

function SkillsObject({ mobile, reducedMotion }) {
  const group = useRef(null);

  useFrame((_, delta) => {
    if (group.current && !reducedMotion) {
      group.current.rotation.y +=
        Math.min(delta, 0.05) * 0.25;
    }
  });

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry
          args={[0.65, mobile ? 2 : 3]}
        />

        <meshPhysicalMaterial
          color="#c4b5fd"
          metalness={0.8}
          roughness={0.16}
          clearcoat={1}
        />
      </mesh>

      {positions.map((position, index) => (
        <Float
          key={index}
          speed={reducedMotion ? 0 : 1.5 + index * 0.2}
          floatIntensity={reducedMotion ? 0 : 0.5}
          rotationIntensity={reducedMotion ? 0 : 1}
        >
          <mesh position={position}>
            <sphereGeometry
              args={[0.18, mobile ? 12 : 24, mobile ? 12 : 24]}
            />

            <meshStandardMaterial
              color={
                index % 2 === 0
                  ? "#c4b5fd"
                  : "#60a5fa"
              }
              metalness={0.8}
              roughness={0.15}
              emissive="#8b5cf6"
              emissiveIntensity={0.5}
            />
          </mesh>
        </Float>
      ))}

      <mesh rotation={[1, 0.5, 0.3]}>
        <torusGeometry args={[2, 0.012, 12, 80]} />
        <meshBasicMaterial color="#a78bfa" />
      </mesh>
    </group>
  );
}

function ContactObject({ mobile, reducedMotion }) {
  const group = useRef(null);

  useFrame((_, delta) => {
    if (group.current && !reducedMotion) {
      group.current.rotation.y +=
        Math.min(delta, 0.05) * 0.35;
    }
  });

  return (
    <group ref={group}>
      <Float
        speed={reducedMotion ? 0 : 2}
        rotationIntensity={reducedMotion ? 0 : 0.6}
        floatIntensity={reducedMotion ? 0 : 1}
      >
        <mesh>
          <torusKnotGeometry
            args={[
              0.85,
              0.25,
              mobile ? 80 : 160,
              mobile ? 12 : 24
            ]}
          />

          <meshPhysicalMaterial
            color="#d5caff"
            metalness={1}
            roughness={0.07}
            clearcoat={1}
            clearcoatRoughness={0.04}
          />
        </mesh>

        <mesh scale={1.6}>
          <torusGeometry
            args={[1, 0.012, 12, 80]}
          />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </Float>
    </group>
  );
}

function ScrollRig({ reducedMotion }) {
  useFrame(({ camera }, delta) => {
    if (reducedMotion) return;

    const maxScroll =
      document.documentElement.scrollHeight -
      window.innerHeight;

    const progress =
      maxScroll > 0
        ? window.scrollY / maxScroll
        : 0;

    const desiredX =
      Math.sin(progress * Math.PI * 2) * 0.18;

    const desiredY =
      Math.cos(progress * Math.PI * 2) * 0.12;

    const smoothing = Math.min(delta * 2, 1);

    camera.position.x +=
      (desiredX - camera.position.x) * smoothing;

    camera.position.y +=
      (desiredY - camera.position.y) * smoothing;

    camera.lookAt(0, 0, 0);
  });

  return null;
}

export default function SectionScene({
  type = "about"
}) {
  const {
    containerRef,
    mobile,
    reducedMotion,
    frameloop,
    dpr
  } = useScenePerformance();

  const objectProps = {
    mobile,
    reducedMotion
  };

  return (
    <div
      ref={containerRef}
      className={`section-scene scene-${type}`}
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
        <ScrollRig reducedMotion={reducedMotion} />

        <Suspense fallback={null}>
          <Environment preset="studio" />
        </Suspense>

        <ambientLight intensity={0.5} />

        <directionalLight
          position={[4, 5, 5]}
          intensity={2}
        />

        <pointLight
          position={[-3, 2, 2]}
          color="#8b5cf6"
          intensity={20}
        />

        <pointLight
          position={[3, -2, 3]}
          color="#60a5fa"
          intensity={12}
        />

        {type === "about" && (
          <AboutObject {...objectProps} />
        )}

        {type === "skills" && (
          <SkillsObject {...objectProps} />
        )}

        {type === "contact" && (
          <ContactObject {...objectProps} />
        )}

        <Sparkles
          count={mobile ? 25 : 60}
          scale={5}
          size={2}
          speed={reducedMotion ? 0 : 0.3}
          color="#c4b5fd"
        />
      </Canvas>
    </div>
  );
}
