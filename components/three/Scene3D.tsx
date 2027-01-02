"use client";
import Om from "./Om";
import {Canvas, useFrame} from "@react-three/fiber";
import {useLayoutEffect, useRef} from "react";
import {Group, InstancedMesh, Object3D} from "three";
import {RoundedBoxGeometry} from "three/addons/geometries/RoundedBoxGeometry.js";
import {count, slice, roll, tilt} from "./form";
import {extend, type ThreeElement} from "@react-three/fiber";

extend({RoundedBoxGeometry});
declare module "@react-three/fiber" {
  interface ThreeElements { roundedBoxGeometry: ThreeElement<typeof RoundedBoxGeometry> }
}

function Ring({mode,playing}:{mode:number;playing:boolean}){
  const mesh=useRef<InstancedMesh>(null!);
  const rotor=useRef<Group>(null!);
  useLayoutEffect(()=>{
    const part=new Object3D();
    for(let i=0;i<count;i++){
      const {a,twist,radius,z,width,depth}=slice(i,mode);
      part.position.set(radius*Math.cos(a),radius*Math.sin(a),z);
      part.rotation.set(0,twist,a,"ZYX");
      part.scale.set(width,1,depth);
      part.updateMatrix();
      mesh.current.setMatrixAt(i,part.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate=true;
    mesh.current.computeBoundingSphere();
  },[mode]);
  useFrame((_,dt)=>{
    if(playing) rotor.current.rotation.z+=Math.min(dt,.05)*.155;
  });
  return <group rotation-z={roll}><group rotation-x={tilt}>
    <group ref={rotor}>
      <instancedMesh ref={mesh} args={[undefined,undefined,count]}>
        <roundedBoxGeometry args={[1,.046,1,2,.022]}/>
        <meshStandardMaterial color="#1242fa" metalness={.28} roughness={.28}/>
      </instancedMesh>
    </group>
  </group></group>
}

export default function Scene3D({mode,playing,ready}:{mode:number;playing:boolean;ready:()=>void}){
  return <Canvas flat dpr={[1,1.75]} camera={{position:[0,0,8],fov:32}}
    frameloop={playing?"always":"demand"} onCreated={ready}>
    <hemisphereLight args={["#eef5ff","#4656bf",1.15]}/>
    <directionalLight position={[-3,5,3]} intensity={mode===0?3:3.7}/>
    <directionalLight position={[3,1,-2]} color="#bcdcff" intensity={5}/>
    <directionalLight position={[1,-3,1]} color={mode===0?"#ffe5de":"#657fff"} intensity={mode===0?.52:1.6}/>
    {mode===0 ? <>
      <group position={[0,.07,-1.44]} scale={1.075} rotation={[-.5,-.38,-.61]}>
        <Ring mode={0} playing={playing}/>
      </group>
      <Om playing={playing}/>
    </> : <Ring mode={mode-1} playing={playing}/>}
  </Canvas>
}
