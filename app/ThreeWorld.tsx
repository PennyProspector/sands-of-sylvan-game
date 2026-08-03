"use client";

import { Canvas, ThreeEvent, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Html, Sparkles } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const trees = [
  [-11, -9], [-8, -10], [-5, -10], [-2, -11], [2, -11], [6, -10], [10, -9],
  [-13, -5], [-12, -1], [-12, 4], [-10, 8], [-7, 10], [-3, 11], [2, 11],
  [7, 10], [11, 8], [13, 5], [13, 0], [12, -5], [-8, 7], [9, -6], [-7, -6],
] as const;

const stones = [
  [-2.7, 1.2], [-1.8, 2.4], [-.4, 2.9], [1.1, 2.7], [2.3, 1.9],
  [2.8, .5], [2.5, -1], [1.5, -2.2], [0, -2.8], [-1.5, -2.4], [-2.5, -1.2],
] as const;

function Tree({ x, z, scale = 1 }: { x: number; z: number; scale?: number }) {
  return <group position={[x, 0, z]} scale={scale}>
    <mesh position={[0, 1.2, 0]} castShadow><cylinderGeometry args={[.28, .38, 2.4, 7]} /><meshStandardMaterial color="#493422" roughness={1} /></mesh>
    <mesh position={[0, 3.1, 0]} castShadow><coneGeometry args={[1.45, 3.2, 7]} /><meshStandardMaterial color="#255c3b" roughness={.92} /></mesh>
    <mesh position={[0, 4.25, 0]} castShadow><coneGeometry args={[1.05, 2.5, 7]} /><meshStandardMaterial color="#367950" roughness={.9} /></mesh>
  </group>;
}

function CrystalTree() {
  return <group position={[0, 0, 0]}>
    <mesh position={[0, 2.3, 0]} castShadow><cylinderGeometry args={[.6, .92, 4.6, 9]} /><meshStandardMaterial color="#59402d" roughness={.88} /></mesh>
    <mesh position={[0, 5.1, 0]} castShadow><icosahedronGeometry args={[2.65, 2]} /><meshStandardMaterial color="#7758ae" emissive="#5d3e98" emissiveIntensity={1.5} roughness={.38} /></mesh>
    <mesh position={[-1.7, 4.7, .2]} castShadow><icosahedronGeometry args={[1.35, 1]} /><meshStandardMaterial color="#8b6ac2" emissive="#6747a0" emissiveIntensity={1.2} /></mesh>
    <mesh position={[1.65, 4.8, -.1]} castShadow><icosahedronGeometry args={[1.4, 1]} /><meshStandardMaterial color="#9a79ce" emissive="#6c4da6" emissiveIntensity={1.25} /></mesh>
    <pointLight position={[0, 5, 0]} color="#b994ff" intensity={45} distance={15} />
    <Sparkles count={45} scale={[6, 6, 6]} size={2.4} speed={.35} color="#e2d2ff" />
  </group>;
}

function MeetingHall() {
  return <group position={[8, 0, 3]}>
    <mesh position={[0, .35, 0]} castShadow receiveShadow><boxGeometry args={[4.4, .7, 3.6]} /><meshStandardMaterial color="#b7aa88" roughness={.9} /></mesh>
    <mesh position={[0, 1.7, 0]} castShadow><boxGeometry args={[3.6, 2.1, 2.9]} /><meshStandardMaterial color="#d4c9aa" roughness={.82} /></mesh>
    <mesh position={[0, 3, 0]} castShadow rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[2.85, 1.7, 4]} /><meshStandardMaterial color="#73664d" roughness={.92} /></mesh>
    <mesh position={[0, 1.2, 1.5]}><boxGeometry args={[.8, 1.7, .16]} /><meshStandardMaterial color="#392b25" /></mesh>
    {[-1.4, 1.4].map((x) => <mesh key={x} position={[x, 1.3, 1.5]}><boxGeometry args={[.55, .7, .14]} /><meshStandardMaterial color="#8fd2d0" emissive="#5a9595" emissiveIntensity={.5} /></mesh>)}
  </group>;
}

function Hero({ onDiscover, found, clickTarget }: { onDiscover: (id: string) => void; found: string[]; clickTarget: [number, number] | null }) {
  const group = useRef<THREE.Group>(null);
  const target = useRef(new THREE.Vector3(0, 0, 7));
  const keys = useRef<Record<string, boolean>>({});
  const { camera } = useThree();

  useEffect(() => {
    const down = (e: KeyboardEvent) => { keys.current[e.key.toLowerCase()] = true; };
    const up = (e: KeyboardEvent) => { keys.current[e.key.toLowerCase()] = false; };
    addEventListener("keydown", down); addEventListener("keyup", up);
    return () => { removeEventListener("keydown", down); removeEventListener("keyup", up); };
  }, []);
  useEffect(() => {
    if (clickTarget) target.current.set(clickTarget[0], 0, clickTarget[1]);
  }, [clickTarget]);

  useFrame((_, delta) => {
    if (!group.current) return;
    const direction = new THREE.Vector3(
      Number(keys.current.d || keys.current.arrowright) - Number(keys.current.a || keys.current.arrowleft),
      0,
      Number(keys.current.s || keys.current.arrowdown) - Number(keys.current.w || keys.current.arrowup),
    );
    if (direction.lengthSq()) target.current.copy(group.current.position).add(direction.normalize().multiplyScalar(2.3));
    const travel = target.current.clone().sub(group.current.position);
    if (travel.length() > .08) {
      group.current.position.add(travel.normalize().multiplyScalar(Math.min(4.3 * delta, travel.length())));
      group.current.rotation.y = Math.atan2(travel.x, travel.z);
    }
    group.current.position.x = THREE.MathUtils.clamp(group.current.position.x, -12, 12);
    group.current.position.z = THREE.MathUtils.clamp(group.current.position.z, -10, 10);
    const camTarget = group.current.position.clone().add(new THREE.Vector3(15, 19, 15));
    camera.position.lerp(camTarget, 1 - Math.pow(.001, delta));
    camera.lookAt(group.current.position.x, 0, group.current.position.z);
    const spots = [{ id: "staff", p: new THREE.Vector3(0, 0, 0) }, { id: "loom", p: new THREE.Vector3(8, 0, 3) }, { id: "stag", p: new THREE.Vector3(-7, 0, 3) }];
    spots.forEach((spot) => {
      if (!found.includes(spot.id) && group.current!.position.distanceTo(spot.p) < 1.55) onDiscover(spot.id);
    });
  });

  return <group ref={group} position={[0, 0, 7]}>
    <mesh position={[0, .72, 0]} castShadow><capsuleGeometry args={[.28, .72, 5, 8]} /><meshStandardMaterial color="#6e4d82" roughness={.65} /></mesh>
    <mesh position={[0, 1.45, 0]} castShadow><sphereGeometry args={[.32, 14, 12]} /><meshStandardMaterial color="#edcfb2" roughness={.78} /></mesh>
    <mesh position={[-.34, .92, -.08]} rotation={[0, .35, -.45]}><circleGeometry args={[.62, 16]} /><meshStandardMaterial color="#bbdddc" transparent opacity={.72} side={THREE.DoubleSide} /></mesh>
    <mesh position={[.34, .92, -.08]} rotation={[0, -.35, .45]}><circleGeometry args={[.62, 16]} /><meshStandardMaterial color="#bbdddc" transparent opacity={.72} side={THREE.DoubleSide} /></mesh>
    <pointLight position={[0, 1, 0]} color="#d6c3ff" intensity={4} distance={3} />
  </group>;
}

function World({ onDiscover, found }: { onDiscover: (id: string) => void; found: string[] }) {
  const [pointer, setPointer] = useState<[number, number] | null>(null);
  const handleGround = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setPointer([e.point.x, e.point.z]);
  };
  return <>
    <color attach="background" args={["#b8d4cd"]} /><fog attach="fog" args={["#b8d4cd", 22, 48]} />
    <ambientLight intensity={1.6} /><directionalLight position={[9, 18, 7]} intensity={3.2} color="#fff2d1" castShadow shadow-mapSize={[2048, 2048]} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow onPointerDown={handleGround}>
      <planeGeometry args={[34, 30, 1, 1]} /><meshStandardMaterial color="#4f8b5f" roughness={1} />
    </mesh>
    <mesh rotation={[-Math.PI / 2, 0, -.18]} position={[0, .025, 2]} receiveShadow onPointerDown={handleGround}>
      <planeGeometry args={[4.2, 29]} /><meshStandardMaterial color="#b69a69" roughness={1} />
    </mesh>
    <mesh rotation={[-Math.PI / 2, 0, .1]} position={[-7, .04, 1]}>
      <planeGeometry args={[2.6, 30]} /><meshStandardMaterial color="#5ca8b0" roughness={.34} metalness={.08} />
    </mesh>
    {trees.map(([x, z], index) => <Tree key={index} x={x} z={z} scale={.85 + (index % 4) * .08} />)}
    {stones.map(([x, z], index) => <mesh key={index} position={[x, .22, z]} castShadow><cylinderGeometry args={[.3, .42, .44, 7]} /><meshStandardMaterial color="#8e8a7e" roughness={1} /></mesh>)}
    <CrystalTree /><MeetingHall />
    <group position={[-7, .15, 3]}><mesh castShadow><icosahedronGeometry args={[.6, 1]} /><meshStandardMaterial color="#d5e1df" emissive="#9fb8bd" emissiveIntensity={.4} /></mesh></group>
    {!found.includes("staff") && <Html position={[0, 7.8, 0]} center><div className="world-label">The Great Tree</div></Html>}
    {!found.includes("loom") && <Html position={[8, 4.6, 3]} center><div className="world-label">Hall of Wisdom</div></Html>}
    {!found.includes("stag") && <Html position={[-7, 1.6, 3]} center><div className="world-label">Silver hoofprints</div></Html>}
    {pointer && <mesh position={[pointer[0], .08, pointer[1]]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[.25, .38, 24]} /><meshBasicMaterial color="#f0d88a" transparent opacity={.8} /></mesh>}
    <Hero onDiscover={onDiscover} found={found} clickTarget={pointer} />
    <ContactShadows position={[0, .06, 0]} opacity={.32} scale={34} blur={2.2} far={20} />
    <Environment preset="forest" environmentIntensity={.32} />
  </>;
}

export function ThreeWorld({ onDiscover, found }: { onDiscover: (id: string) => void; found: string[] }) {
  return <Canvas shadows dpr={[1, 1.5]} camera={{ position: [15, 19, 22], fov: 42, near: .1, far: 100 }}>
    <World onDiscover={onDiscover} found={found} />
  </Canvas>;
}
