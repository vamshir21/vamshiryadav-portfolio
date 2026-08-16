import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useSignal } from "../signal";

const vertex = /* glsl */ `
  varying vec3 vPos;
  void main() {
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragment = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  uniform vec3 uColor;
  varying vec3 vPos;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  void main() {
    float h = vPos.y * 0.5 + 0.5;
    float radial = length(vPos.xz);
    float cone = 1.0 - smoothstep(0.0, 0.52, radial);
    float shaft = pow(cone, 1.35) * (1.0 - h * 0.55);
    float dust = hash(vec2(radial * 18.0, h * 40.0 + uTime * 0.15));
    dust = smoothstep(0.82, 1.0, dust) * 0.35;
    float pulse = 0.85 + 0.15 * sin(uTime * 1.7);
      float alpha = (shaft * 0.42 + dust * shaft) * pulse * uIntensity;
      alpha *= smoothstep(0.0, 0.08, h) * smoothstep(1.0, 0.45, h);
      gl_FragColor = vec4(uColor, clamp(alpha, 0.0, 0.7));
  }
`;

export function VolumetricBeam() {
  const { intensity } = useSignal();
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vertex,
        fragmentShader: fragment,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        uniforms: {
          uTime: { value: 0 },
          uIntensity: { value: 1 },
          uColor: { value: new THREE.Color("#ffe08a") },
        },
      }),
    []
  );

  useFrame((_, dt) => {
    mat.uniforms.uTime.value += dt;
    mat.uniforms.uIntensity.value = THREE.MathUtils.lerp(
      mat.uniforms.uIntensity.value,
      intensity,
      0.08
    );
  });

  return (
    <mesh position={[2.35, 4.6, -1.2]} rotation={[0.18, 0, -0.08]} material={mat}>
      <cylinderGeometry args={[0.08, 2.6, 9.5, 48, 1, true]} />
    </mesh>
  );
}

export function Dust() {
  const ref = useRef<THREE.Points>(null);
  const geo = useMemo(() => {
    const n = 900;
    const positions = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 28;
      positions[i * 3 + 1] = Math.random() * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 22 - 4;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return g;
  }, []);

  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.y += dt * 0.012;
  });

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial
        size={0.035}
        color="#f4eee3"
        transparent
        opacity={0.45}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

export function City() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const count = 70;

  useLayoutEffect(() => {
    if (!mesh.current) return;
    const dummy = new THREE.Object3D();
    let i = 0;
    for (; i < count; i++) {
      const x = (Math.random() - 0.5) * 36;
      const z = -6 - Math.random() * 28;
      const h = 0.6 + Math.random() ** 1.4 * 5.2;
      dummy.position.set(x, h / 2 - 0.05, z);
      dummy.scale.set(0.35 + Math.random() * 0.9, h, 0.35 + Math.random() * 0.9);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]} castShadow receiveShadow>
      <boxGeometry />
      <meshStandardMaterial color="#0a0b0e" roughness={0.88} metalness={0.25} />
    </instancedMesh>
  );
}
