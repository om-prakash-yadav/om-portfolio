"use client";
import dynamic from "next/dynamic";
import {useEffect,useRef,useState} from "react";
import {ArrowLeft, ArrowRight, Pause, Play} from "lucide-react";
import {forms, count, slice, roll, tilt} from "./form";

const Scene=dynamic(()=>import("./Scene3D"),{ssr:false});

// Project the same sections into SVG while the renderer is loading or unavailable.
function Poster({mode}:{mode:number}){
  const {cos,sin}=Math;
  const plates=Array.from({length:count},(_,i)=>{
    const {a,twist,radius,z,width,depth}=slice(i,mode);
    const points=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>{
      const r=radius+(u*width*cos(twist)+v*depth*sin(twist))/2;
      const x=r*cos(a), y=r*sin(a)*cos(tilt)-(z+(v*depth*cos(twist)-u*width*sin(twist))/2)*sin(tilt);
      return [100*(x*cos(roll)-y*sin(roll)),-100*(x*sin(roll)+y*cos(roll))].map(n=>n.toFixed(1)).join(",");
    });
    return {points:points.join(" "),z:radius*sin(a)*sin(tilt)+z*cos(tilt),i};
  }).sort((a,b)=>a.z-b.z);
  return <svg viewBox="-225 -225 450 450"><defs><linearGradient id="cobalt" x2=".35" y2="1">
    <stop stopColor="#548aff"/><stop offset=".35" stopColor="#164eff"/><stop offset="1" stopColor="#02155c"/>
  </linearGradient></defs>{plates.map(p=><polygon key={p.i} points={p.points} fill="url(#cobalt)" stroke="#082798" strokeWidth="4" strokeLinejoin="round"/>)}</svg>
}

export default function Sculpture(){
  const [mode,setMode]=useState(0);
  const [visible,setVisible]=useState(false);
  const [playing,setPlaying]=useState(false);
  const [supported,setSupported]=useState(false);
  const [ready,setReady]=useState(false);
  const ref=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const gl=document.createElement("canvas").getContext("webgl2");
    setSupported(!!gl);
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    const motion=matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion=()=>setPlaying(!motion.matches);
    updateMotion();
    motion.addEventListener("change",updateMotion);
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting));
    observer.observe(ref.current!);
    return ()=>{
      observer.disconnect();
      motion.removeEventListener("change",updateMotion);
    };
  },[]);
  const step=(n:number)=>setMode(i=>(i+n+forms.length)%forms.length);
  return <>
    <div ref={ref} className="art" role="img" aria-label={mode===0?"Animated 3D portrait of Om Prakash":forms[mode]}>
      <div className="object">
        {!ready&&(mode===0?<img className="portrait" src="/om.jpg" alt=""/>:<Poster mode={mode-1}/>)}
        {supported&&<Scene mode={mode} playing={visible&&playing} ready={()=>setReady(true)}/>}
      </div>
    </div>
    <div className="controls">
      <span aria-live="polite">Fig. 0{mode+1} <b/> {forms[mode]}</span>
      <button aria-label="Previous sculpture" onClick={()=>step(-1)}><ArrowLeft/></button>
      {ready&&<button aria-label={playing?"Pause animation":"Play animation"} onClick={()=>setPlaying(!playing)}>{playing?<Pause/>:<Play/>}</button>}
      <button aria-label="Next sculpture" onClick={()=>step(1)}><ArrowRight/></button>
    </div>
  </>
}
