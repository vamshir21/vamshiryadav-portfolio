import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerspectiveCamera, Stars, useTexture } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette, Noise } from "@react-three/postprocessing";
import * as THREE from "three";
import { City, Dust } from "./world";
import { useSignal } from "../signal";

const LAYERS = 11;

function WireBat() {
  const group = useRef<THREE.Group>(null);
  const { intensity } = useSignal();
  const mouse = useRef({ x: 0, y: 0 });
  const tex = useTexture("/bat-wire.png");

  useMemo(() => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.anisotropy = 8;
    tex.needsUpdate = true;
  }, [tex]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    const heroP = Math.min(window.scrollY / Math.max(window.innerHeight * 0.9, 1), 1);
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      mouse.current.x * (0.42 - heroP * 0.12) + Math.sin(t * 0.22) * 0.05 + heroP * 0.35,
      0.06
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -mouse.current.y * 0.14 + Math.sin(t * 0.18) * 0.03,
      0.06
    );
    group.current.scale.setScalar(3.35 * (0.98 + intensity * 0.02));
    group.current.position.x = 0;
    group.current.position.y = 6.15;
    group.current.position.z = -1.1;

    const fan = 0.14 + heroP * 0.38 + Math.sin(t * 0.4) * 0.04 + (intensity - 1) * 0.1;
    group.current.children.forEach((child, i) => {
      const u = i / (LAYERS - 1) - 0.5;
      const mid = i === Math.floor(LAYERS / 2);
      child.rotation.y = u * fan;
      child.position.z = u * (0.4 + heroP * 0.55);
      const mat = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
      const heroOp = mid ? 0.95 : 0.16 + (1 - Math.abs(u) * 2) * 0.14;
      const restOp = mid ? 0.72 : 0.1;
      mat.opacity = THREE.MathUtils.lerp(heroOp, restOp, heroP);
    });
  });

  return (
    <group ref={group} position={[0, 6.15, -1.1]}>
      {Array.from({ length: LAYERS }, (_, i) => {
        const u = i / (LAYERS - 1) - 0.5;
        const mid = i === Math.floor(LAYERS / 2);
        return (
          <mesh key={i} position={[0, 0, u * 0.4]} rotation={[0, u * 0.16, 0]}>
            <planeGeometry args={[4.4, 4.4]} />
            <meshBasicMaterial
              map={tex}
              transparent
              opacity={mid ? 0.92 : 0.14 + (1 - Math.abs(u) * 2) * 0.12}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              side={THREE.DoubleSide}
              toneMapped={false}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function Rig() {
  const { camera } = useThree();
  const look = useRef(new THREE.Vector3(1.15, 6.3, -1.3));
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame(() => {
    const heroP = Math.min(window.scrollY / Math.max(window.innerHeight * 0.9, 1), 1);
    const x = mouse.current.x;
    const y = mouse.current.y;
    const radius = THREE.MathUtils.lerp(8.2, 9.2, heroP);
    const yaw = heroP * 0.28 + x * 0.12;
    const camX = Math.sin(yaw) * radius;
    const camZ = Math.cos(yaw) * radius;
    const camY = 6.15 + y * 0.22;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, camX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, camY, 0.05);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, camZ, 0.05);
    look.current.set(x * 0.15, 6.15, -1.1);
    camera.lookAt(look.current);
  });

  return null;
}

function Scene() {
  return (
    <>
      <color attach="background" args={["#000000"]} />
      <fog attach="fog" args={["#050506", 24, 54]} />
      <ambientLight intensity={0.06} />
      <Stars radius={90} depth={50} count={1600} factor={2.8} saturation={0} fade speed={0.35} />
      <Suspense fallback={null}>
        <WireBat />
      </Suspense>
      <Dust />
      <City />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -6]}>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color="#050506" roughness={1} />
      </mesh>
      <Rig />
      <EffectComposer enableNormalPass={false}>
        <Bloom luminanceThreshold={0.18} intensity={0.55} mipmapBlur />
        <Noise opacity={0.02} />
        <Vignette eskil={false} offset={0.2} darkness={0.84} />
      </EffectComposer>
    </>
  );
}

export function CanvasBackdrop() {
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduced) return <div className="canvas-fallback" />;

  return (
    <div className="canvas-wrap">
      <Canvas dpr={[1, 1.7]} gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}>
        <PerspectiveCamera makeDefault position={[0, 6.15, 8.2]} fov={40} />
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
