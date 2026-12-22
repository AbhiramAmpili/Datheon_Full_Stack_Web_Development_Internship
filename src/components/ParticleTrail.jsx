
import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const PARTICLE_COUNT = 90;

function TrailParticles() {
  const pointsRef = useRef(null);

  const pointer = useRef(new THREE.Vector3(0, 0, 0));
  const positions = useRef(
    new Float32Array(PARTICLE_COUNT * 3)
  );

  useEffect(() => {
    function handlePointerMove(event) {
      pointer.current.x =
        (event.clientX / window.innerWidth - 0.5) * 7;

      pointer.current.y =
        -(event.clientY / window.innerHeight - 0.5) * 4;
    }

    window.addEventListener("pointermove", handlePointerMove);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;

    const array = positions.current;
    const speed = Math.min(delta * 9, 1);

    // Newest particle follows the cursor.
    array[0] += (pointer.current.x - array[0]) * speed;
    array[1] += (pointer.current.y - array[1]) * speed;
    array[2] += (0 - array[2]) * speed;

    // Older particles follow the particle ahead.
    for (let i = 1; i < PARTICLE_COUNT; i++) {
      const index = i * 3;
      const previous = (i - 1) * 3;

      array[index] +=
        (array[previous] - array[index]) *
        Math.min(delta * 5, 1);

      array[index + 1] +=
        (array[previous + 1] - array[index + 1]) *
        Math.min(delta * 5, 1);

      array[index + 2] +=
        (array[previous + 2] - array[index + 2]) *
        Math.min(delta * 5, 1);
    }

    const geometry = pointsRef.current.geometry;
    geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions.current, 3]}
          count={PARTICLE_COUNT}
          itemSize={3}
        />
      </bufferGeometry>

      <pointsMaterial
        color="#a78bfa"
        size={0.045}
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

export default function ParticleTrail() {
  return (
    <div className="particle-trail">
      <Canvas
        camera={{
          position: [0, 0, 5],
          fov: 50
        }}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true
        }}
      >
        <TrailParticles />
      </Canvas>
    </div>
  );
}
