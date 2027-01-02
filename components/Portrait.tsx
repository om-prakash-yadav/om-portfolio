"use client";

import {useEffect, useRef} from "react";

const clamp=(n:number)=>Math.min(1,Math.max(0,n));

export default function Portrait(){
  const video=useRef<HTMLVideoElement>(null);

  useEffect(()=>{
    const movie=video.current!;
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    let target=0, progress=0, raf=0, last=0, requested=-1;

    // The local edit has 96 independently decodable frames at 24 fps.
    // Finish each seek before dispatching the newest scroll position.
    function seek(){
      if(reduced.matches || movie.readyState<1 || movie.seeking) return;
      const frame=Math.round(progress*95);
      if(requested===frame)return;
      requested=frame;
      // Follow the turn, then ease back as the subject returns to center.
      const drift=clamp(Math.min((frame-30)/20,(78-frame)/28));
      movie.style.setProperty("--drift",String(.62*drift*drift*(3-2*drift)));
      movie.currentTime=frame/24;
    }

    function render(now:number){
      raf=0;
      const dt=Math.min(64,now-last);
      last=now;
      progress+=(target-progress)*(1-Math.exp(-dt/78));
      if(Math.abs(progress-target)<.0008)progress=target;
      seek();
      if(progress!==target)raf=requestAnimationFrame(render);
    }

    function update(){
      const y=Math.max(0,window.scrollY);
      const viewport=window.innerHeight;
      const max=Math.max(1,document.documentElement.scrollHeight-viewport);
      // The turn starts on the first scroll, then the smile unfolds through the work.
      const turn=Math.min(viewport,max);
      target=.68*clamp(y/turn)+.32*clamp((y-turn)/Math.max(1,max-turn));
      if(!raf&&!reduced.matches){
        last=performance.now();
        raf=requestAnimationFrame(render);
      }
    }
    const observer=new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll",update,{passive:true});
    window.addEventListener("resize",update);
    reduced.addEventListener("change",update);
    movie.addEventListener("loadedmetadata",seek);
    movie.addEventListener("seeked",seek);
    update();
    return ()=>{
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("scroll",update);
      window.removeEventListener("resize",update);
      reduced.removeEventListener("change",update);
      movie.removeEventListener("loadedmetadata",seek);
      movie.removeEventListener("seeked",seek);
    };
  },[]);

  return <div className="film" aria-hidden>
      <video ref={video} muted playsInline preload="auto" disablePictureInPicture
        src="/portrait-scroll.mp4?v=bf7bd28a" onError={e=>e.currentTarget.hidden=true}/>
  </div>;
}
