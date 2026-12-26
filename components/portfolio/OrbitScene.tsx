"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";


function Network() {
  const rig = useRef<THREE.Group>(null);
  const field = useMemo(() => {
    const vertices: number[] = [], colors: number[] = [];
    const tau = Math.PI * 2;
    // Sweep a twisting elliptical bundle along a closed trefoil.
    function spine(t: number) {
      return new THREE.Vector3(Math.sin(t)+2*Math.sin(2*t), Math.cos(t)-2*Math.cos(2*t), -1.22*Math.sin(3*t));
    }
    const frames = Array.from({ length: 421 }, (_, j) => {
      const t = j / 420 * tau, center = spine(t);
      const tangent = spine(t+.001).sub(spine(t-.001)).normalize();
      const normal = new THREE.Vector3(-tangent.y,tangent.x,0).normalize();
      const side = tangent.clone().cross(normal);
      return {t, center, normal, side};
    });
    for (let i=0; i<100; i++) {
      const a = i * tau / 100;
      const outer = i % 9 === 0;
      for(const {t,center,normal,side} of frames) {
        const twist = a + 3*t + .6*Math.sin(4*t);
        const r = (outer ? .88 : .59) * (1+.23*Math.sin(5*t+a));
        const p = center.clone().addScaledVector(normal,r*Math.cos(twist)).addScaledVector(side,r*.76*Math.sin(twist));
        vertices.push(p.x,p.y,p.z);
        const mix = .5+.5*Math.sin(2*t + a*.6);
        const light = (.24+.76*Math.pow(.5+.5*Math.cos(twist-1),2)) * (outer ? .38 : 1);
        colors.push((.12+.82*mix)*light,(.96-.62*mix)*light,light);
      }
    }
    const indices:number[]=[];
    for(let i=0;i<100;i++) for(let j=0;j<420;j++) indices.push(i*421+j,i*421+j+1);
    return { points:new Float32Array(vertices), colors:new Float32Array(colors), indices:new Uint16Array(indices) };
  },[]);
  useFrame(({clock,pointer,viewport})=>{
    if(!rig.current)return;
    const t=clock.elapsedTime, g=rig.current;
    g.scale.setScalar(Math.min(viewport.width,viewport.height)/7.85);
    g.rotation.x += (.18*Math.cos(t*.45)+pointer.y*.64-g.rotation.x)*.055;
    g.rotation.y += (.38*Math.sin(t*.37)+pointer.x*.78-g.rotation.y)*.055;
    g.rotation.z = .32+t*.105;
  });
  return <group ref={rig}>
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[field.points,3]}/>
        <bufferAttribute attach="attributes-color" args={[field.colors,3]}/>
        <bufferAttribute attach="index" args={[field.indices,1]}/>
      </bufferGeometry>
      <lineBasicMaterial vertexColors transparent opacity={.43} blending={THREE.AdditiveBlending} depthWrite={false}/>
    </lineSegments>
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[field.points,3]}/>
        <bufferAttribute attach="attributes-color" args={[field.colors,3]}/>
      </bufferGeometry>
      <pointsMaterial size={.012} vertexColors transparent opacity={.6} blending={THREE.AdditiveBlending} depthWrite={false}/>
    </points>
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
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 11], fov: 45 }} frameloop={visible ? "always" : "never"} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }} fallback={<StaticOrbit/>}>
        <Network />
      </Canvas></SceneBoundary>}
  </div>;
}
