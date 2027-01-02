"use client";

import {useEffect} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";

export default function Motion(){
  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger);
    const media=gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)",()=>{
      const progress=(trigger:Element|string,start="top 96%",end="top 71%")=>({
        trigger,start,end,scrub:.3,invalidateOnRefresh:true
      });
      gsap.to(".intro",{
        yPercent:6,rotationX:3,transformPerspective:1000,ease:"none",
        scrollTrigger:progress(".landing","top top","bottom top")
      });
      document.querySelectorAll("section > .eyebrow, section > h2").forEach(el=>{
        gsap.from(el,{y:28,rotationX:-14,opacity:.3,transformPerspective:800,
          transformOrigin:"left bottom",scrollTrigger:progress(el)});
      });
      document.querySelectorAll(".gallery button").forEach(el=>{
        gsap.from(el,{y:28,opacity:.42,ease:"power2.out",
          scrollTrigger:progress(el,"top 99%","top 76%")});
      });
      document.querySelectorAll("details summary, .stack").forEach(el=>{
        const items=el.matches(".stack")?"h3,p":"small,h3";
        const tl=gsap.timeline({scrollTrigger:progress(el,"top 98%","top 78%")});
        tl.from(el,{opacity:.32,y:16,duration:.6})
          .from(el.querySelectorAll(items),{opacity:0,y:16,rotationX:-10,
            transformPerspective:640,stagger:.044,duration:.45},0);
      });
      gsap.from("footer .wrap > *",{opacity:0,y:48,stagger:.12,
        scrollTrigger:progress("footer","top 99%","bottom 100%")});
      const observer=new ResizeObserver(()=>ScrollTrigger.refresh());
      observer.observe(document.querySelector("main")!);
      return ()=>observer.disconnect();
    });
    return ()=>media.revert();
  },[]);
  return null;
}
