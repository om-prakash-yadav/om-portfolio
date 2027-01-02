"use client";
import {useEffect,useRef,useState} from "react";
import {ArrowUpRight,ArrowLeft,ArrowRight,X} from "lucide-react";
import type {ShowcaseProject} from "./ProjectShowcase";

const names:Record<string,string>={
  ts:"TypeScript",nodejs:"Node.js",jwt:"JWT",mongodb:"MongoDB",api:"REST APIs"
};

export default function ProjectModal({title,description,techStack,images,videos,captions,thumbnail,github,live,onClose}:
  ShowcaseProject & {onClose:()=>void}){
  const dialog=useRef<HTMLDialogElement>(null);
  const [index,setIndex]=useState(0);
  const [error,setError]=useState(false);
  const slides=videos??(images?.length?images:thumbnail?[thumbnail]:[]);
  const step=(delta:number)=>{
    setError(false);
    setIndex(i=>(i+delta+slides.length)%slides.length);
  };
  useEffect(()=>{
    const element=dialog.current!;
    element.showModal();
    return ()=>element.close();
  },[]);
  return <dialog ref={dialog} aria-labelledby="project-title" onCancel={onClose}
    onClick={e=>{if(e.target===dialog.current)onClose()}}
    onKeyDown={e=>{
      if(e.key==="ArrowRight")step(1);
      if(e.key==="ArrowLeft")step(-1);
    }}>
    <article>
      <div className="dialog-bar">
        <h2 id="project-title">{title}</h2>
        <button aria-label="Close project" onClick={onClose}><X/></button>
      </div>
      {slides.length>0&&<div className="slide">
        {videos?<video controls muted playsInline autoPlay key={index} aria-label={captions?.[index]} src={slides[index]}/>:error?<p>Screenshot unavailable</p>:<img key={index} src={slides[index]} alt={title+" screenshot "+(index+1)} onError={()=>setError(true)}/>}
      </div>}
      {slides.length>1&&<div className="paging">
        <button aria-label="Previous slide" onClick={()=>step(-1)}><ArrowLeft/></button>
        <small aria-live="polite">{captions?.[index]} {index+1} / {slides.length}</small>
        <button aria-label="Next slide" onClick={()=>step(1)}><ArrowRight/></button>
      </div>}
      <p>{description}</p>
      <div className="tools">{techStack.map(t=><span key={t}>{names[t]??t[0].toUpperCase()+t.slice(1)}</span>)}</div>
      {(live||github)&&<div className="resources">
        {live&&<a href={live} target="_blank" rel="noopener noreferrer">View project <ArrowUpRight size={16}/></a>}
        {github&&<a href={github} target="_blank" rel="noopener noreferrer">Source code <ArrowUpRight size={16}/></a>}
      </div>}
    </article>
  </dialog>
}
