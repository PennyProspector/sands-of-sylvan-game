"use client";

import { Canvas, ThreeEvent, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Html, Sparkles } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { AreaId } from "@/lib/sylvan";

type SpotId = "lemmy" | "satchel" | "trinket" | "trader" | "roots" | "water" | "fire" | "gate" | "stormAnchor" | "riverPattern" | "constellation" | "finderStone" | "bridgeRiddle" | "krak" | "northOutcome" | "southOutcome" | "yar" | "riverBends" | "standingStone" | "oakTablet" | "cosmicWhisper" | "teamFailure" | "threefoldPlan" | "vesperLeader" | "dayTrial" | "nightTrial" | "crystalJoining" | "elara" | "pondoraHarmony" | "agReveal" | "talla" | "lanternSeeds" | "staffAwakening" | "oldOnesVision" | "eldersReflection" | "epilogueLoom";
type Area = AreaId;
type TravelerLook = { presentation: "male" | "female"; skin: string; hair: string; outfit: string; wings: string };

const areaKey: Record<Area, number> = { meeting: 1, storm: 2, shallows: 3, finder: 4, bridge: 5, torrenMeadow: 6, northMeadow: 7, southStones: 8, yarHut: 9, hiddenRiver: 10, highHills: 11, oakPath: 12, greatOak: 13, razorBank: 14, razorCrossing: 15, vesperGate: 16, horizonDunes: 17, pondoraBend: 18, mosslightShelter: 19, greatReturn: 20 };

function makeCollectibles(area: Area) {
  const key = areaKey[area];
  const points: { id: string; position: readonly [number, number, number]; label: string }[] = [];
  for (let index = 0; index < 12; index++) {
    const x = (((index * 29 + key * 17) % 104) - 52);
    const z = (((index * 43 + key * 11) % 84) - 42);
    points.push({ id: `ag-${area}-${index}`, position: [x, 0, z], label: "Ag glimmer" });
  }
  for (let index = 0; index < 8; index++) {
    const x = (((index * 41 + key * 23) % 98) - 49);
    const z = (((index * 31 + key * 19) % 78) - 39);
    points.push({ id: `find-${area}-${index}`, position: [x, 0, z], label: "Wandering find" });
  }
  const relicPositions: Record<Area, readonly [number, number, number]> = {
    meeting: [-34, 0, 27], storm: [32, 0, 35], shallows: [-40, 0, 31], finder: [39, 0, -29],
    bridge: [-37, 0, 32], torrenMeadow: [42, 0, 30], northMeadow: [39, 0, -29], southStones: [-37, 0, 32], yarHut: [38, 0, 30],
    hiddenRiver: [-41,0,30], highHills: [40,0,-30], oakPath: [-39,0,31], greatOak: [40,0,30], razorBank: [-40,0,-30], razorCrossing: [39,0,-30],
    vesperGate: [-40,0,30], horizonDunes: [40,0,-30], pondoraBend: [-39,0,31], mosslightShelter: [40,0,-30], greatReturn: [40,0,30],
  };
  points.push({ id: `relic-${area}`, position: relicPositions[area], label: "Relic memory" });
  return points;
}

const treePositions = [
  [-14, -11], [-10, -12], [-6, -13], [-2, -13], [3, -13], [8, -12], [13, -10],
  [-15, -6], [-15, -1], [-15, 5], [-12, 10], [-8, 12], [-3, 13], [3, 13],
  [9, 12], [14, 8], [15, 3], [15, -3], [12, -7], [-11, 7], [11, -7], [-9, -8],
] as const;

const ringStones = Array.from({ length: 12 }, (_, index) => {
  const angle = (index / 12) * Math.PI * 2;
  return [Math.cos(angle) * 4.2, Math.sin(angle) * 4.2] as const;
});

const spots: { id: SpotId; position: [number, number, number]; label: string }[] = [
  { id: "lemmy", position: [-2.8, 0, 1.5], label: "Elder Lemmy" },
  { id: "satchel", position: [5.9, 0, 5.9], label: "Travel satchel" },
  { id: "trinket", position: [-8.2, 0, 1.8], label: "Something glimmers" },
  { id: "trader", position: [5.7, 0, -5.3], label: "Festival supplies" },
  { id: "roots", position: [-8.2, 0, -3.8], label: "First Thicket soil" },
  { id: "water", position: [-8.4, 0, 5.8], label: "Lake reflection" },
  { id: "fire", position: [7.8, 0, 5.2], label: "Mountain flame" },
  { id: "gate", position: [8.6, 0, -4.5], label: "Eastern path" },
];

const storyRegions: Record<Exclude<Area, "meeting" | "northMeadow" | "southStones">, readonly { id: SpotId; position: readonly [number, number, number]; label: string }[]> = {
  storm: [{ id: "stormAnchor", position: [27, 0, -21], label: "Sheltering anchor tree" }],
  shallows: [{ id: "riverPattern", position: [31, 0, -25], label: "The current's rhythm" }],
  finder: [
    { id: "constellation", position: [-17, 0, 9], label: "Constellation parchment" },
    { id: "finderStone", position: [39, 0, -31], label: "An unexplained stone" },
  ],
  bridge: [{ id: "bridgeRiddle", position: [35, 0, -27], label: "Obsidian bridge riddle" }],
  torrenMeadow: [{ id: "krak", position: [22, 0, -14], label: "A desert traveler" }],
  yarHut: [{ id: "yar", position: [28, 0, -18], label: "Yar waits inside" }],
  hiddenRiver: [{ id: "riverBends", position: [35, 0, -28], label: "The fifth river bend" }],
  highHills: [{ id: "standingStone", position: [-34, 0, -25], label: "Ancient standing stone" }],
  oakPath: [{ id: "oakTablet", position: [32, 0, -27], label: "Tablet of the Old Ones" }],
  greatOak: [{ id: "cosmicWhisper", position: [30, 0, -23], label: "The Great Elder Oak" }],
  razorBank: [{ id: "teamFailure", position: [34, 0, -27], label: "The immovable Grave-Stones" }],
  razorCrossing: [{ id: "threefoldPlan", position: [35, 0, -28], label: "The final Grave-Stone" }],
  vesperGate: [{ id: "vesperLeader", position: [30, 0, -24], label: "Vesper Sky-Weaver" }],
  horizonDunes: [
    { id: "dayTrial", position: [-34, 0, -25], label: "Crystal of Day" },
    { id: "nightTrial", position: [34, 0, -25], label: "Crystal of Night" },
    { id: "crystalJoining", position: [0, 0, 30], label: "Ma Yan's anchor" },
  ],
  pondoraBend: [
    { id: "elara", position: [-30, 0, -24], label: "Elara of Pondora" },
    { id: "pondoraHarmony", position: [3, 0, 7], label: "The reflecting pool" },
    { id: "agReveal", position: [35, 0, -27], label: "Silver beneath the current" },
  ],
  mosslightShelter: [
    { id: "talla", position: [-28, 0, -22], label: "Talla of Mosslight" },
    { id: "lanternSeeds", position: [34, 0, -27], label: "The Echoing Hollow" },
  ],
  greatReturn: [
    { id: "staffAwakening", position: [0, 0, -8], label: "The Great Circle" },
    { id: "oldOnesVision", position: [-30, 0, 23], label: "A path among the stars" },
    { id: "eldersReflection", position: [28, 0, -20], label: "The three Elders" },
    { id: "epilogueLoom", position: [32, 0, 25], label: "An ancient binding" },
  ],
};

const northSpots = [{ id: "northOutcome", position: [-38, 0, -34], label: "The grass gathers here" }] as const;
const southSpots = [{ id: "southOutcome", position: [41, 0, 31], label: "Torren boundary marker" }] as const;

const outerTrees = Array.from({ length: 150 }, (_, index) => {
  const angle = index * 2.399963;
  const radius = 18 + (index % 13) * 3.15;
  return [Math.cos(angle) * radius, Math.sin(angle) * radius, .68 + (index % 5) * .08] as const;
});

const eastTrees = Array.from({ length: 190 }, (_, index) => {
  const x = ((index * 37) % 116) - 58;
  const z = ((index * 61) % 94) - 47;
  const awayFromRoad = Math.abs(z + x * .55) > 6;
  return awayFromRoad ? [x, z, .65 + (index % 6) * .07] as const : null;
}).filter(Boolean) as readonly (readonly [number, number, number])[];

function Tree({ x, z, scale = 1 }: { x: number; z: number; scale?: number }) {
  return (
    <group position={[x, 0, z]} scale={scale}>
      <mesh position={[0, 1.35, 0]} castShadow><cylinderGeometry args={[.28, .44, 2.7, 8]} /><meshStandardMaterial color="#4b3421" roughness={1} /></mesh>
      <mesh position={[0, 3.2, 0]} castShadow><coneGeometry args={[1.55, 3.25, 8]} /><meshStandardMaterial color="#1f5739" roughness={.95} /></mesh>
      <mesh position={[0, 4.5, 0]} castShadow><coneGeometry args={[1.15, 2.6, 8]} /><meshStandardMaterial color="#357451" roughness={.92} /></mesh>
    </group>
  );
}

function CrystalTree() {
  const crown = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (crown.current) crown.current.rotation.y = Math.sin(clock.elapsedTime * .15) * .08;
  });
  return (
    <group position={[0, 0, 0]}>
      <mesh position={[0, 2.5, 0]} castShadow><cylinderGeometry args={[.62, 1.05, 5, 11]} /><meshStandardMaterial color="#55402e" roughness={.9} /></mesh>
      <group ref={crown} position={[0, 5.1, 0]}>
        {[[0, .4, 0, 2.4], [-1.8, 0, .25, 1.5], [1.8, .1, -.15, 1.55], [0, .1, 1.6, 1.35], [.1, .2, -1.55, 1.4]].map(([x,y,z,s], index) => (
          <mesh key={index} position={[x,y,z]} castShadow><icosahedronGeometry args={[s, 1]} /><meshStandardMaterial color={index % 2 ? "#9674c8" : "#7660b4"} emissive="#62449c" emissiveIntensity={1.25} roughness={.38} /></mesh>
        ))}
      </group>
      <pointLight position={[0, 6, 0]} color="#c5a7ff" intensity={55} distance={17} />
      <Sparkles count={85} scale={[7, 8, 7]} size={2.8} speed={.28} color="#f1e5ff" />
    </group>
  );
}

function Lemmy() {
  return (
    <group position={[-2.8, 0, 1.5]}>
      <mesh position={[0, .8, 0]} castShadow><capsuleGeometry args={[.28, .8, 6, 10]} /><meshStandardMaterial color="#d8d1b9" roughness={.75} /></mesh>
      <mesh position={[0, 1.55, 0]} castShadow><sphereGeometry args={[.31, 16, 14]} /><meshStandardMaterial color="#e5c6a8" roughness={.78} /></mesh>
      <mesh position={[-.38, 1, -.05]} rotation={[0, .35, -.45]}><circleGeometry args={[.72, 22]} /><meshStandardMaterial color="#eee6d1" transparent opacity={.64} side={THREE.DoubleSide} /></mesh>
      <mesh position={[.38, 1, -.05]} rotation={[0, -.35, .45]}><circleGeometry args={[.72, 22]} /><meshStandardMaterial color="#eee6d1" transparent opacity={.64} side={THREE.DoubleSide} /></mesh>
      <pointLight position={[0, 1.2, 0]} intensity={5} distance={4} color="#fff0bf" />
    </group>
  );
}

function HumanoidFairy({ look, scale=1 }: { look: TravelerLook; scale?: number }) {
  const feminine = look.presentation === "female";
  return <group scale={scale}>
    <mesh position={[0,1.02,0]} castShadow><capsuleGeometry args={[.23,.55,8,12]} /><meshStandardMaterial color={look.outfit} roughness={.7} /></mesh>
    {feminine && <mesh position={[0,.72,0]} castShadow><coneGeometry args={[.42,.68,10]} /><meshStandardMaterial color={look.outfit} roughness={.75} /></mesh>}
    {[-1,1].map(side=><group key={`leg-${side}`} position={[side*.16,.34,0]} rotation={[0,0,side*.04]}><mesh><capsuleGeometry args={[.09,.48,6,9]} /><meshStandardMaterial color="#493d35" /></mesh><mesh position={[0,-.34,.08]}><boxGeometry args={[.18,.12,.34]} /><meshStandardMaterial color="#342c28" /></mesh></group>)}
    {[-1,1].map(side=><group key={`arm-${side}`} position={[side*.34,1.03,0]} rotation={[0,0,side*.18]}><mesh><capsuleGeometry args={[.075,.48,6,9]} /><meshStandardMaterial color={look.skin} /></mesh><mesh position={[0,-.32,0]}><sphereGeometry args={[.09,10,8]} /><meshStandardMaterial color={look.skin} /></mesh></group>)}
    <mesh position={[0,1.63,0]} castShadow><sphereGeometry args={[.29,18,15]} /><meshStandardMaterial color={look.skin} roughness={.72} /></mesh>
    <mesh position={[0,1.78,-.08]}><sphereGeometry args={[.3,16,12,0,Math.PI*2,0,Math.PI/2]} /><meshStandardMaterial color={look.hair} roughness={.9} /></mesh>
    {[-1,1].map(side=><mesh key={`ear-${side}`} position={[side*.31,1.65,0]} rotation={[0,0,-side*Math.PI/2]}><coneGeometry args={[.09,.28,8]} /><meshStandardMaterial color={look.skin} /></mesh>)}
    {[-1,1].map(side=><mesh key={`eye-${side}`} position={[side*.1,1.67,.27]}><sphereGeometry args={[.028,8,6]} /><meshBasicMaterial color="#252423" /></mesh>)}
    {[-1,1].flatMap(side=>[0,1].map(level=><mesh key={`wing-${side}-${level}`} position={[side*(.38+level*.08),1.1-level*.24,-.2]} rotation={[0,-side*.45,side*(.72-level*.22)]} scale={[level?.62:.72,level?1.35:1.55,1]}><circleGeometry args={[level?.48:.68,24]} /><meshStandardMaterial color={look.wings} transparent opacity={.64} side={THREE.DoubleSide} emissive={look.wings} emissiveIntensity={.14} /></mesh>))}
  </group>;
}

function Companion({ offset, color, wing, name, id, leaderPosition, leaderFacing, taskPosition, onInteract }: {
  offset: [number, number]; color: string; wing: string; name: string; id: string;
  leaderPosition: React.MutableRefObject<THREE.Vector3>; leaderFacing: React.MutableRefObject<number>;
  taskPosition?: readonly [number, number, number];
  onInteract: (id: string) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const desired = useRef(new THREE.Vector3());
  useFrame(({ clock }, delta) => {
    if (!group.current) return;
    if (taskPosition) {
      desired.current.set(taskPosition[0] + offset[0], 0, taskPosition[2] + offset[1]);
    } else {
      const facing = leaderFacing.current;
      const side = offset[0] * Math.cos(facing) + offset[1] * Math.sin(facing);
      const behind = -offset[0] * Math.sin(facing) + offset[1] * Math.cos(facing);
      desired.current.set(leaderPosition.current.x + side, 0, leaderPosition.current.z + behind);
    }
    const travel = desired.current.clone().sub(group.current.position);
    if (travel.lengthSq() > .0025) {
      group.current.position.lerp(desired.current, 1 - Math.pow(.0015, delta));
      group.current.rotation.y = Math.atan2(travel.x, travel.z);
    }
    group.current.position.y = Math.sin(clock.elapsedTime * 2.2 + offset[0]) * .035;
  });
  return <group
    ref={group}
    position={taskPosition ? [taskPosition[0] + offset[0], 0, taskPosition[2] + offset[1]] : [offset[0], 0, 8 + offset[1]]}
    onPointerDown={(event) => { event.stopPropagation(); onInteract(id); }}
  >
    <HumanoidFairy look={{presentation:name==="Remy"?"female":"male",skin:"#e8c8aa",hair:name==="Sef"?"#4d4b51":"#60402d",outfit:color,wings:wing}} scale={.92} />
    <Html position={[0,2.05,0]} center distanceFactor={16} style={{pointerEvents:"auto"}}>
      <button type="button" className="world-label companion-name companion-talk" onClick={(event) => { event.stopPropagation(); onInteract(id); }}>
        {name}<span>{taskPosition ? "Needs help" : "Talk"}</span>
      </button>
    </Html>
  </group>;
}

function Hall() {
  return (
    <group position={[7.4, 0, 4.3]} rotation={[0, -.45, 0]}>
      <mesh position={[0, .32, 0]} castShadow receiveShadow><boxGeometry args={[4.2, .64, 3.3]} /><meshStandardMaterial color="#a99d80" roughness={.95} /></mesh>
      {[-1.55, 1.55].map((x) => <mesh key={x} position={[x, 1.4, 1.25]} castShadow><cylinderGeometry args={[.28, .35, 2.3, 8]} /><meshStandardMaterial color="#c8bea5" /></mesh>)}
      <mesh position={[0, 1.35, 0]} castShadow><boxGeometry args={[3.5, 2.1, 2.6]} /><meshStandardMaterial color="#d4c9aa" roughness={.9} /></mesh>
      <mesh position={[0, 2.8, 0]} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[2.65, 1.6, 4]} /><meshStandardMaterial color="#625641" roughness={1} /></mesh>
      <mesh position={[0, 1.1, 1.35]}><boxGeometry args={[.85, 1.65, .13]} /><meshStandardMaterial color="#30231f" /></mesh>
    </group>
  );
}

function InteractionMarker({ spot, found, available, completed }: { spot: { id: string; position: readonly [number, number, number]; label: string }; found: string[]; available: boolean; completed: boolean }) {
  const hidden = completed || ((spot.id === "roots" || spot.id === "water" || spot.id === "fire") && found.includes(spot.id));
  if (hidden) return null;
  return (
    <group position={spot.position}>
      <Sparkles count={available ? 13 : 5} scale={[1.2, 2, 1.2]} size={available ? 4 : 2} speed={.5} color={available ? "#f4d985" : "#93a39c"} />
      {!spot.id.startsWith("ag-") && !spot.id.startsWith("find-") && <Html position={[0, 2.1, 0]} center distanceFactor={13}><div className={`world-label ${available ? "" : "muted"}`}>{spot.label}</div></Html>}
    </group>
  );
}

function Hero({ target, onInteract, enabled, areaSpots, area, traveler, positionRef, facingRef }: { target: [number, number] | null; onInteract: (id: string) => void; enabled: (id: string) => boolean; areaSpots: readonly { id: string; position: readonly [number, number, number]; label: string }[]; area: Area; traveler: TravelerLook; positionRef: React.MutableRefObject<THREE.Vector3>; facingRef: React.MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  const destination = useRef(new THREE.Vector3(0, 0, 8));
  const keys = useRef<Record<string, boolean>>({});
  const cooldown = useRef<string | null>(null);
  const { camera } = useThree();

  useEffect(() => {
    const down = (event: KeyboardEvent) => { keys.current[event.key.toLowerCase()] = true; };
    const up = (event: KeyboardEvent) => { keys.current[event.key.toLowerCase()] = false; };
    addEventListener("keydown", down); addEventListener("keyup", up);
    return () => { removeEventListener("keydown", down); removeEventListener("keyup", up); };
  }, []);
  useEffect(() => { if (target) destination.current.set(target[0], 0, target[1]); }, [target]);

  useFrame((_, delta) => {
    if (!group.current) return;
    const direction = new THREE.Vector3(
      Number(keys.current.d || keys.current.arrowright) - Number(keys.current.a || keys.current.arrowleft),
      0,
      Number(keys.current.s || keys.current.arrowdown) - Number(keys.current.w || keys.current.arrowup),
    );
    if (direction.lengthSq()) destination.current.copy(group.current.position).add(direction.normalize().multiplyScalar(2.4));
    const travel = destination.current.clone().sub(group.current.position);
    if (travel.length() > .07) {
      group.current.position.add(travel.normalize().multiplyScalar(Math.min(4.1 * delta, travel.length())));
      group.current.rotation.y = Math.atan2(travel.x, travel.z);
    }
    const bounds = area === "meeting" ? [45, 38] : [58, 48];
    group.current.position.x = THREE.MathUtils.clamp(group.current.position.x, -bounds[0], bounds[0]);
    group.current.position.z = THREE.MathUtils.clamp(group.current.position.z, -bounds[1], bounds[1]);
    positionRef.current.copy(group.current.position);
    facingRef.current = group.current.rotation.y;
    camera.position.lerp(group.current.position.clone().add(new THREE.Vector3(14, 17, 17)), 1 - Math.pow(.002, delta));
    camera.lookAt(group.current.position.x, .5, group.current.position.z);
    const near = areaSpots.find((spot) => enabled(spot.id) && group.current!.position.distanceTo(new THREE.Vector3(...spot.position)) < 1.55);
    if (near && cooldown.current !== near.id) {
      cooldown.current = near.id;
      onInteract(near.id);
    }
    if (!near) cooldown.current = null;
  });

  return (
    <group ref={group} position={[0, 0, 8]}>
      <HumanoidFairy look={traveler} />
      <pointLight position={[0, 1, 0]} color="#ddc8ff" intensity={4} distance={3.5} />
    </group>
  );
}

function World({ area, eastFound, chapterEight, collectedFinds, found, metLemmy, hasSatchel, hasTrinket, traded, questComplete, objectiveId, onInteract, traveler }: { area: Area; eastFound: string[]; chapterEight: string[]; collectedFinds: string[]; found: string[]; metLemmy: boolean; hasSatchel: boolean; hasTrinket: boolean; traded: boolean; questComplete: boolean; objectiveId: string; onInteract: (id: string) => void; traveler: TravelerLook }) {
  const [target, setTarget] = useState<[number, number] | null>(null);
  const heroPosition = useRef(new THREE.Vector3(0, 0, 8));
  const heroFacing = useRef(0);
  const enabled = useMemo(() => (id: string) => {
    if (id.startsWith("ag-") || id.startsWith("find-") || id.startsWith("relic-")) return hasSatchel;
    if (area === "finder") return id === "constellation" ? !chapterEight.includes("constellation") : id === "finderStone" && chapterEight.includes("constellation");
    if (area === "horizonDunes") {
      if (id === "dayTrial") return !chapterEight.includes("dayCrystal");
      if (id === "nightTrial") return !chapterEight.includes("nightCrystal");
      return chapterEight.includes("dayCrystal") && chapterEight.includes("nightCrystal");
    }
    if (area === "pondoraBend") return id === "elara" ? !chapterEight.includes("metElara") : id === "pondoraHarmony" ? chapterEight.includes("metElara") && !chapterEight.includes("pondoraHarmony") : chapterEight.includes("pondoraHarmony");
    if (area === "mosslightShelter") return id === "talla" ? !chapterEight.includes("metTalla") : chapterEight.includes("metTalla");
    if (area === "greatReturn") return id === "staffAwakening" ? !chapterEight.includes("staffAwakened") : id === "oldOnesVision" ? chapterEight.includes("staffAwakened") && !chapterEight.includes("oldOnesVision") : id === "eldersReflection" ? chapterEight.includes("oldOnesVision") && !chapterEight.includes("eldersReflected") : chapterEight.includes("eldersReflected");
    if (area !== "meeting" && area !== "finder" && area !== "northMeadow" && area !== "southStones") return true;
    if (area === "northMeadow") return id === "northOutcome";
    if (area === "southStones") return id === "southOutcome";
    if (id === "lemmy" || id === "gate") return true;
    if (id === "satchel") return metLemmy;
    if (id === "trinket") return hasSatchel;
    if (id === "trader") return hasTrinket && !traded;
    return traded;
  }, [area, chapterEight, eastFound, hasSatchel, hasTrinket, metLemmy, traded]);
  const completed = (id: string) => collectedFinds.includes(id) || eastFound.includes(id) || (id === "satchel" && hasSatchel) || (id === "trinket" && (hasTrinket || traded)) || (id === "trader" && traded);
  const storySpots = (area === "meeting" ? spots : area === "northMeadow" ? northSpots : area === "southStones" ? southSpots : storyRegions[area]) as readonly { id: string; position: readonly [number, number, number]; label: string }[];
  const areaSpots = [...storySpots, ...makeCollectibles(area)];
  const taskGuide = useMemo(() => {
    const sefTasks = ["riverPattern", "constellation", "finderStone", "bridgeRiddle", "oakTablet", "cosmicWhisper", "nightTrial", "pondoraHarmony", "epilogueLoom"];
    const maYanTasks = ["stormAnchor", "teamFailure", "threefoldPlan", "crystalJoining", "agReveal", "staffAwakening"];
    if (sefTasks.includes(objectiveId)) return "Sef";
    if (maYanTasks.includes(objectiveId)) return "Ma Yan";
    return "Remy";
  }, [objectiveId]);
  const taskSpot = areaSpots.find((spot) => spot.id === objectiveId)?.position;
  const handleGround = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setTarget([event.point.x, event.point.z]);
  };
  return (
    <>
      <color attach="background" args={[area === "meeting" ? "#91b8ad" : area === "storm" ? "#56636e" : area === "shallows" ? "#60777d" : area === "bridge" ? "#b39b79" : area === "yarHut" ? "#7c8267" : area === "finder" || area === "torrenMeadow" ? "#baa06f" : area === "northMeadow" ? "#aaa989" : "#c0ad8d"]} /><fog attach="fog" args={[area === "meeting" ? "#91b8ad" : area === "storm" ? "#56636e" : area === "shallows" ? "#60777d" : area === "bridge" ? "#b39b79" : area === "yarHut" ? "#7c8267" : area === "finder" || area === "torrenMeadow" ? "#baa06f" : area === "northMeadow" ? "#aaa989" : "#c0ad8d", 25, 58]} />
      <ambientLight intensity={1.45} /><hemisphereLight args={["#e6f5ef", "#263f2d", 1.5]} />
      <directionalLight position={[9, 18, 8]} intensity={3.2} color="#fff0c8" castShadow shadow-mapSize={[2048, 2048]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow onPointerDown={handleGround}>
        <planeGeometry args={area === "meeting" ? [100, 86] : [124, 104]} /><meshStandardMaterial color={area === "meeting" ? "#467d54" : area === "storm" ? "#49634f" : area === "shallows" ? "#526d59" : area === "finder" || area === "bridge" || area === "torrenMeadow" ? "#aa8955" : area === "northMeadow" ? "#7f8f4e" : "#9a845c"} roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, area === "meeting" ? -.11 : -.5]} position={area === "meeting" ? [2.8, .025, -2] : [13, .025, -11]} receiveShadow onPointerDown={handleGround}>
        <planeGeometry args={area === "meeting" ? [3.2, 92] : [5.2, 132]} /><meshStandardMaterial color={area === "meeting" ? "#b49a6d" : "#b7a371"} roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, area === "meeting" ? .08 : -.42]} position={area === "meeting" ? [-8.2, .04, 1] : [2, .04, -18]} onPointerDown={handleGround}>
        <planeGeometry args={area === "meeting" ? [2.8, 90] : [3.8, 126]} /><meshStandardMaterial color="#4f9da6" roughness={.3} metalness={.08} />
      </mesh>
      {area === "storm" && <>
        <group position={[27,0,-21]}>{[-2,-1,0,1,2].map((x)=><Tree key={x} x={x*1.35} z={Math.abs(x)*.45} scale={.95+Math.abs(x)*.08} />)}</group>
        <Sparkles count={260} scale={[115,16,90]} size={1.3} speed={2.4} color="#d6e6ef" />
      </>}
      {area === "shallows" && <>
        <mesh rotation={[-Math.PI/2,0,.18]} position={[8,.08,-8]}><planeGeometry args={[18,126]} /><meshStandardMaterial color="#263f4b" metalness={.25} roughness={.22} /></mesh>
        {Array.from({length:12},(_,index)=><mesh key={index} position={[-9+index*3.1,.3,8-index*3]} rotation={[0,index*.4,0]}><dodecahedronGeometry args={[1.05]} /><meshStandardMaterial color="#747b78" roughness={1} /></mesh>)}
      </>}
      {(area === "finder" || area === "torrenMeadow") && <>
        {Array.from({length:18},(_,index)=><mesh key={index} position={[((index*23)%108)-54,.6,((index*37)%88)-44]} rotation={[0,index*.37,0]}><coneGeometry args={[4+(index%3),1.4+(index%2),9]} /><meshStandardMaterial color={index%2?"#c49d59":"#b5894c"} roughness={1} /></mesh>)}
        {area === "finder" && <mesh position={[39,.7,-31]}><dodecahedronGeometry args={[.75]} /><meshStandardMaterial color="#788798" emissive="#5276ad" emissiveIntensity={1.2} /></mesh>}
      </>}
      {area === "bridge" && <>
        <mesh position={[12,-1,-8]} rotation={[0,-.5,0]}><boxGeometry args={[20,2.8,110]} /><meshStandardMaterial color="#48372f" roughness={1} /></mesh>
        <mesh position={[26,.7,-21]} rotation={[0,-.5,0]}><boxGeometry args={[7,1.1,31]} /><meshStandardMaterial color="#211d25" metalness={.45} roughness={.3} /></mesh>
        <mesh position={[35,4,-27]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[2.2,.35,12,36]} /><meshStandardMaterial color="#6ba9db" emissive="#377bd0" emissiveIntensity={2} /></mesh>
      </>}
      {area === "torrenMeadow" && <>
        {Array.from({length:70},(_,index)=><mesh key={index} position={[((index*17)%108)-54,.3,((index*29)%88)-44]}><coneGeometry args={[.1,.6,5]} /><meshStandardMaterial color="#a6a052" /></mesh>)}
      </>}
      {area === "yarHut" && <>
        <group position={[28,0,-18]} rotation={[0,-.25,0]}>
          <mesh position={[0,1.5,0]} castShadow><boxGeometry args={[7,3,5]} /><meshStandardMaterial color="#7a6043" roughness={1} /></mesh>
          <mesh position={[0,3.7,0]} rotation={[0,Math.PI/4,0]} castShadow><coneGeometry args={[4.8,2.1,4]} /><meshStandardMaterial color="#40372c" roughness={1} /></mesh>
          <mesh position={[0,1.1,2.55]}><boxGeometry args={[1.4,2.2,.2]} /><meshStandardMaterial color="#2f241c" /></mesh>
          <pointLight position={[0,1.8,3]} intensity={18} distance={8} color="#ffc56a" />
        </group>
        <group position={[10,0,-3]}>{[-2,-1,0,1,2].map(x=><Tree key={x} x={x*2} z={Math.abs(x)} scale={.9} />)}</group>
      </>}
      {area === "hiddenRiver" && <>
        <mesh rotation={[-Math.PI/2,0,-.62]} position={[2,.09,-4]}><planeGeometry args={[8,138]} /><meshStandardMaterial color="#3d8792" metalness={.12} roughness={.28} /></mesh>
        {Array.from({length:5},(_,index)=><mesh key={index} position={[-32+index*16,.35,24-index*12]} rotation={[0,index*.55,0]}><cylinderGeometry args={[1.1,1.45,.7,10]} /><meshStandardMaterial color="#77766c" roughness={1} /></mesh>)}
      </>}
      {area === "highHills" && <>
        {Array.from({length:22},(_,index)=><mesh key={index} position={[((index*29)%110)-55,.8,((index*41)%86)-43]}><coneGeometry args={[5+(index%4),1.6+(index%3),10]} /><meshStandardMaterial color="#8e805e" roughness={1} /></mesh>)}
        <mesh position={[-34,2.4,-25]} rotation={[0,.22,.08]} castShadow><boxGeometry args={[1.4,4.8,1.1]} /><meshStandardMaterial color="#69665d" roughness={1} /></mesh>
      </>}
      {area === "oakPath" && <>
        {Array.from({length:15},(_,index)=><mesh key={index} position={[-36+index*5.1,.18,28-index*3.6]} rotation={[-Math.PI/2,0,index*.17]}><circleGeometry args={[1.35,7]} /><meshStandardMaterial color={index%3===0?"#9982b5":"#77756c"} emissive={index%3===0?"#50336e":"#000"} emissiveIntensity={.8} /></mesh>)}
        <mesh position={[32,1.35,-27]}><boxGeometry args={[2.5,2.7,.45]} /><meshStandardMaterial color="#77736b" roughness={1} /></mesh>
      </>}
      {area === "greatOak" && <>
        <group position={[30,0,-23]} scale={2.8}><CrystalTree /></group>
        <pointLight position={[30,12,-23]} intensity={90} distance={35} color="#b999ef" />
      </>}
      {(area === "razorBank" || area === "razorCrossing") && <>
        <mesh rotation={[-Math.PI/2,0,.12]} position={[8,.09,-9]}><planeGeometry args={[20,140]} /><meshStandardMaterial color="#284f61" metalness={.3} roughness={.2} /></mesh>
        {[-8,8,24].map((x,index)=><mesh key={x} position={[x,2,-22-index*3]} rotation={[0,.25+index*.2,Math.PI/2]} castShadow><cylinderGeometry args={[1.7,2.1,8,8]} /><meshStandardMaterial color="#56565a" roughness={.9} /></mesh>)}
        {area === "razorCrossing" && <mesh position={[12,.8,-24]} rotation={[0,.12,0]}><boxGeometry args={[8,1.6,38]} /><meshStandardMaterial color="#4e4d52" roughness={.82} /></mesh>}
      </>}
      {(area === "vesperGate" || area === "horizonDunes") && <>
        <Sparkles count={320} scale={[120,24,96]} size={1.6} speed={.7} color={area === "vesperGate" ? "#d6c1ff" : "#fff2ce"} />
        {Array.from({length:20},(_,index)=><mesh key={index} position={[((index*29)%108)-54,.7,((index*37)%88)-44]} rotation={[0,index*.31,0]}><coneGeometry args={[4+(index%3),1.5+(index%2),9]} /><meshStandardMaterial color={index%2?"#8b6c91":"#b08b62"} emissive={index%2?"#3d1f58":"#4d3720"} emissiveIntensity={.35} roughness={1} /></mesh>)}
        {area === "vesperGate" && <group position={[30,0,-24]}><mesh position={[0,4,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[3.4,.28,12,40]} /><meshStandardMaterial color="#c9a9ff" emissive="#7544c7" emissiveIntensity={2.5} /></mesh><pointLight position={[0,5,0]} color="#a06cff" intensity={60} distance={25} /></group>}
        {area === "horizonDunes" && <>
          <mesh position={[-34,3,-25]} rotation={[0,0,.08]}><octahedronGeometry args={[2.1]} /><meshStandardMaterial color="#fffbe8" emissive="#fff0a8" emissiveIntensity={3} /></mesh>
          <mesh position={[34,3,-25]} rotation={[0,0,-.08]}><octahedronGeometry args={[2.1]} /><meshStandardMaterial color="#6b3d91" emissive="#7d42ba" emissiveIntensity={3} /></mesh>
          <pointLight position={[-34,4,-25]} intensity={85} distance={28} color="#fff2c1" /><pointLight position={[34,4,-25]} intensity={70} distance={28} color="#9f5ee2" />
        </>}
      </>}
      {area === "pondoraBend" && <>
        <mesh rotation={[-Math.PI/2,0,-.55]} position={[4,.1,-3]}><planeGeometry args={[15,142]} /><meshStandardMaterial color="#277f91" metalness={.18} roughness={.2} /></mesh>
        {Array.from({length:18},(_,index)=><group key={index} position={[((index*31)%108)-54,0,((index*47)%88)-44]}><Tree x={0} z={0} scale={.75+(index%4)*.12} /></group>)}
        <mesh position={[3,.15,7]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[8,48]} /><meshStandardMaterial color="#73c4c5" metalness={.35} roughness={.12} /></mesh>
        {Array.from({length:16},(_,index)=><mesh key={index} position={[29+(index%4)*2,.25,-31+Math.floor(index/4)*2]}><dodecahedronGeometry args={[.25]} /><meshStandardMaterial color="#dce4e7" emissive="#b7d2dc" emissiveIntensity={1.5} metalness={.8} /></mesh>)}
      </>}
      {area === "mosslightShelter" && <>
        {Array.from({length:30},(_,index)=><group key={index} position={[((index*31)%112)-56,0,((index*43)%90)-45]}><Tree x={0} z={0} scale={.72+(index%5)*.09} /></group>)}
        <Sparkles count={260} scale={[118,12,92]} size={1.4} speed={.35} color="#c8ef9b" />
        <group position={[-28,0,-22]}>
          <mesh position={[0,1.2,0]}><cylinderGeometry args={[2.8,3.4,2.4,10]} /><meshStandardMaterial color="#5e7043" roughness={1} /></mesh>
          <mesh position={[0,3.2,0]}><coneGeometry args={[3.8,2.3,10]} /><meshStandardMaterial color="#384c2e" roughness={1} /></mesh>
          <pointLight position={[0,2.2,2]} intensity={35} distance={13} color="#b9f36d" />
        </group>
        <group position={[34,0,-27]}>{Array.from({length:9},(_,index)=><mesh key={index} position={[(index%3)*1.8-1.8,.8+Math.floor(index/3)*1.1,0]}><sphereGeometry args={[.22,12,8]} /><meshStandardMaterial color="#d9f3a5" emissive="#aee65f" emissiveIntensity={3} /></mesh>)}</group>
      </>}
      {area === "greatReturn" && <>
        <group position={[0,0,-8]} scale={2.7}><CrystalTree /></group>
        <mesh rotation={[-Math.PI/2,0,0]} position={[0,.06,-8]}><ringGeometry args={[8,11,48]} /><meshStandardMaterial color="#756c61" roughness={1} /></mesh>
        <Sparkles count={420} scale={[118,28,94]} size={1.7} speed={.55} color="#d9bdff" />
        <pointLight position={[0,14,-8]} intensity={120} distance={42} color="#c5a0ff" />
        <group position={[32,1,25]}>{Array.from({length:9},(_,index)=><mesh key={index} position={[(index%3)*1.2,Math.floor(index/3)*1.1,0]} rotation={[0,0,index*.2]}><torusGeometry args={[.7,.12,8,20]} /><meshStandardMaterial color="#9d7446" emissive="#6b3fa0" emissiveIntensity={.8} metalness={.7} /></mesh>)}</group>
      </>}
      {area === "northMeadow" && <>
        {Array.from({length:60},(_,index)=><mesh key={index} position={[((index*17)%108)-54,.32,((index*29)%88)-44]} rotation={[0,index*.7,0]}><coneGeometry args={[.12,.65,5]} /><meshStandardMaterial color={index%2?"#b9b764":"#d0c878"} emissive="#6c6b33" emissiveIntensity={.22} /></mesh>)}
        <mesh position={[-38,.7,-34]} rotation={[0,.3,0]} castShadow><boxGeometry args={[2.4,1.4,1.1]} /><meshStandardMaterial color="#716e61" roughness={1} /></mesh>
      </>}
      {area === "southStones" && <>
        {Array.from({length:18},(_,index)=>{const t=index/17;return <mesh key={index} position={[-44+t*88,.8,-34+t*65]} rotation={[0,index*.22,0]} castShadow><boxGeometry args={[.7,1.6+(index%3)*.45,.65]} /><meshStandardMaterial color="#847d6d" roughness={1} /></mesh>})}
        <mesh position={[41,1.5,31]} castShadow><boxGeometry args={[1.1,3,.9]} /><meshStandardMaterial color="#645f57" emissive="#51462f" emissiveIntensity={.3} /></mesh>
      </>}
      {area === "meeting" && <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, .05, 0]} receiveShadow onPointerDown={handleGround}>
        <ringGeometry args={[4.7, 6.1, 48]} /><meshStandardMaterial color="#82785f" roughness={1} />
      </mesh>
      {treePositions.map(([x, z], index) => <Tree key={index} x={x} z={z} scale={.82 + (index % 4) * .09} />)}
      {ringStones.map(([x, z], index) => <mesh key={index} position={[x, .5, z]} castShadow><cylinderGeometry args={[.34, .46, 1, 8]} /><meshStandardMaterial color="#8d897d" roughness={1} /></mesh>)}
      <CrystalTree /><Hall /><Lemmy />
      <group position={[5.9, .24, 5.9]} rotation={[0, -.5, 0]}>
        <mesh castShadow><boxGeometry args={[.8, .65, .34]} /><meshStandardMaterial color="#765234" roughness={.9} /></mesh>
        <mesh position={[0, .42, 0]}><torusGeometry args={[.28, .05, 8, 18, Math.PI]} /><meshStandardMaterial color="#b19058" /></mesh>
        <mesh position={[-.5, .2, 0]} rotation={[0,0,.45]}><boxGeometry args={[.08, 1.25, .08]} /><meshStandardMaterial color="#5b3e29" /></mesh>
      </group>
      <group position={[-8.2, .18, 1.8]}><mesh castShadow><sphereGeometry args={[.2, 16, 12]} /><meshStandardMaterial color="#55a6a9" emissive="#397f88" emissiveIntensity={1.3} metalness={.25} /></mesh></group>
      <group position={[5.7, 0, -5.3]}>
        <mesh position={[0,.55,0]} castShadow><boxGeometry args={[2.5,1.1,1.15]} /><meshStandardMaterial color="#7f5939" roughness={.95} /></mesh>
        <mesh position={[0,1.18,0]} castShadow><boxGeometry args={[2.8,.14,1.35]} /><meshStandardMaterial color="#d0b278" /></mesh>
        <mesh position={[-.7,1.38,0]}><dodecahedronGeometry args={[.22]} /><meshStandardMaterial color="#d9b66c" /></mesh>
        <mesh position={[0,1.35,0]}><torusGeometry args={[.22,.07,8,16]} /><meshStandardMaterial color="#8d6b3f" /></mesh>
        <mesh position={[.7,1.35,0]}><boxGeometry args={[.38,.08,.5]} /><meshStandardMaterial color="#e4d6b0" /></mesh>
      </group>
      <group position={[-8.2, .2, -3.8]}><mesh castShadow><dodecahedronGeometry args={[.42]} /><meshStandardMaterial color="#496a3c" emissive="#314d2a" emissiveIntensity={.4} /></mesh></group>
      <group position={[-8.4, .2, 5.8]}><mesh rotation={[-Math.PI / 2,0,0]}><ringGeometry args={[.24,.43,24]} /><meshBasicMaterial color="#c3edf0" /></mesh></group>
      <group position={[7.8, .25, 5.2]}><mesh><octahedronGeometry args={[.48]} /><meshStandardMaterial color="#e36c34" emissive="#ff7a32" emissiveIntensity={2.2} /></mesh><pointLight intensity={7} distance={4} color="#ff8840" /></group>
      <group position={[8.6, 0, -4.5]}>
        {[-1, 1].map((side) => <mesh key={side} position={[side * 1.05, 1.5, 0]} castShadow><boxGeometry args={[.65, 3, .75]} /><meshStandardMaterial color={questComplete ? "#a18cba" : "#77756d"} emissive={questComplete ? "#5a3d82" : "#000000"} emissiveIntensity={questComplete ? .7 : 0} /></mesh>)}
      </group>
      </>}
      {(area === "meeting" ? outerTrees : eastTrees).map(([x,z,scale], index) => <Tree key={`outer-${index}`} x={x} z={z} scale={scale} />)}
      {area !== "meeting" && <>
        <Companion offset={taskGuide === "Ma Yan" ? [-2.6,1.8] : [-2.2,2.4]} color="#566b3d" wing="#b8d09a" name="Ma Yan" id="companion-maYan" leaderPosition={heroPosition} leaderFacing={heroFacing} taskPosition={taskGuide === "Ma Yan" ? taskSpot : undefined} onInteract={onInteract} />
        <Companion offset={taskGuide === "Sef" ? [2.6,1.8] : [2.2,2.6]} color="#405f78" wing="#b8d9e7" name="Sef" id="companion-sef" leaderPosition={heroPosition} leaderFacing={heroFacing} taskPosition={taskGuide === "Sef" ? taskSpot : undefined} onInteract={onInteract} />
        <Companion offset={taskGuide === "Remy" ? [2.6,1.8] : [0,4.7]} color="#704b83" wing="#d4c9ee" name="Remy" id="companion-remy" leaderPosition={heroPosition} leaderFacing={heroFacing} taskPosition={taskGuide === "Remy" ? taskSpot : undefined} onInteract={onInteract} />
      </>}
      {areaSpots.map((spot) => <InteractionMarker key={spot.id} spot={spot} found={found} available={enabled(spot.id)} completed={completed(spot.id)} />)}
      {areaSpots.filter((spot) => spot.id === objectiveId).map((spot) => (
        <group key="guide" position={spot.position}>
          <mesh position={[0, 3.4, 0]}><coneGeometry args={[.22,.7,8]} /><meshBasicMaterial color="#ffe28a" transparent opacity={.9} /></mesh>
          <pointLight position={[0,2.6,0]} color="#ffd76b" intensity={12} distance={6} />
          <Sparkles count={35} scale={[1.4,5,1.4]} size={4} speed={.65} color="#ffe49a" />
        </group>
      ))}
      {target && <mesh position={[target[0], .08, target[1]]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[.23, .37, 28]} /><meshBasicMaterial color="#f2d782" transparent opacity={.85} /></mesh>}
      <Hero key={area} target={target} onInteract={onInteract} enabled={enabled} areaSpots={areaSpots} area={area} traveler={traveler} positionRef={heroPosition} facingRef={heroFacing} />
      <ContactShadows position={[0, .06, 0]} opacity={.32} scale={area === "meeting" ? 100 : 124} blur={2.4} far={22} />
      <Environment preset="forest" environmentIntensity={.28} />
    </>
  );
}

export function ThreeWorld(props: { area: Area; eastFound: string[]; chapterEight: string[]; collectedFinds: string[]; found: string[]; metLemmy: boolean; hasSatchel: boolean; hasTrinket: boolean; traded: boolean; questComplete: boolean; objectiveId: string; onInteract: (id: string) => void; traveler: TravelerLook }) {
  return <Canvas shadows dpr={[1, 1.5]} camera={{ position: [14, 17, 24], fov: 42, near: .1, far: 100 }}><World {...props} /></Canvas>;
}
