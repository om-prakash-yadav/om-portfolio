"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";

const orbitSpecs = [[2.05, 0.3, 0.2], [2.36, -0.8, 0.65], [2.66, 1.05, -0.55]];
const accents = ["#b6ff9d", "#8bd9f9", "#a99dff"];

function Network() {
  const rig = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const nodes = useRef<(THREE.Mesh | null)[]>([]);
  const rings = useMemo(() => orbitSpecs.map(([radius, x, z]) => {
    const rotation = new THREE.Euler(x, 0, z);
    return Array.from({ length: 129 }, (_, i) => {
      const angle = i / 128 * Math.PI * 2;
      return new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius).applyEuler(rotation);
    });
  }), []);
  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    if (!rig.current || !core.current) return;
    rig.current.rotation.y = t * 0.17;
    rig.current.rotation.x = THREE.MathUtils.lerp(rig.current.rotation.x, pointer.y * 0.19 + 0.12, .045);
    rig.current.rotation.z = THREE.MathUtils.lerp(rig.current.rotation.z, pointer.x * 0.14, .045);
    core.current.rotation.y = t * .32; core.current.rotation.x = t * .15;
    nodes.current.forEach((node, i) => {
      if (!node) return;
      const [radius, x, z] = orbitSpecs[i % 3];
      const a = t * (0.38 + (i % 3) * 0.12) + i * Math.PI * 2 / 7;
      node.position.set(Math.cos(a) * radius, 0, Math.sin(a) * radius).applyEuler(new THREE.Euler(x, 0, z));
    });
  });

  return <group ref={rig}>
    <ambientLight intensity={1.1} />
    <pointLight color="#b6ff9d" position={[2, 4, 3]} intensity={28} />
    <pointLight color="#819cff" position={[-3, -1, 2]} intensity={15} />
    <mesh ref={core}>
      <icosahedronGeometry args={[1.16, 2]} />
      <meshStandardMaterial color="#203e34" metalness={.65} roughness={.28} emissive="#0d251c" emissiveIntensity={.6} />
    </mesh>
    <mesh><icosahedronGeometry args={[1.20, 2]} /><meshBasicMaterial color="#b6ff9d" wireframe transparent opacity={.29} /></mesh>
    {rings.map((points, i) => <group key={i}>
      <lineLoop><bufferGeometry><bufferAttribute attach="attributes-position" args={[new Float32Array(points.flatMap(p => [p.x,p.y,p.z])), 3]} /></bufferGeometry><lineBasicMaterial color={accents[i]} transparent opacity={.48} /></lineLoop>
      <mesh position={points[13 + i * 24]}><sphereGeometry args={[.035, 12, 12]} /><meshBasicMaterial color={accents[i]} /></mesh>
    </group>)}
    {Array.from({length: 9}, (_, i) => <mesh key={i} ref={node => { nodes.current[i] = node; }}>
      <sphereGeometry args={[i % 3 === 0 ? .10 : .06, 16, 16]} />
      <meshStandardMaterial color={accents[i % 3]} emissive={accents[i % 3]} emissiveIntensity={.85} roughness={.35} />
    </mesh>)}
  </group>;
}

function StaticOrbit() {
  return <div className="orb-fallback"><i /><i /><i /><b /></div>;
}
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <StaticOrbit/> : this.props.children; }
}

export default function OrbitScene() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(true);
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      if (motion.matches) { setEnabled(false); return; }
      try { const gl = document.createElement("canvas").getContext("webgl2"); setEnabled(!!gl); gl?.getExtension("WEBGL_lose_context")?.loseContext(); } catch { setEnabled(false); }
    };
    update(); motion.addEventListener("change", update);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (host.current) observer.observe(host.current);
    return () => { motion.removeEventListener("change", update); observer.disconnect(); };
  }, []);
  return <div ref={host} className="orbit-host" aria-hidden="true">
    {!enabled ? <StaticOrbit/> : <SceneBoundary>
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 3.8, 7.8], fov: 45 }} frameloop={visible ? "always" : "never"} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }} fallback={<StaticOrbit/>}>
        <Network />
      </Canvas></SceneBoundary>}
  </div>;
}
