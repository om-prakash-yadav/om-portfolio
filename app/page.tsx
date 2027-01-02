"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight, Download, Menu, X, MapPin, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { Projects } from "@/components/navPages/Projects";
import Experience from "@/components/navPages/Experience";
import Skills from "@/components/navPages/Skills";
import Motion from "@/components/Motion";
import Portrait from "@/components/Portrait";

const email = "mailto:omprakashnitdgp@gmail.com";
const links = ["Projects", "Experience", "Skills", "Contact"];

function Socials(){
  return <div className="socials">
    <a href="https://github.com/om-prakash-yadav" aria-label="GitHub"><FaGithub/></a>
    <a href="https://www.linkedin.com/in/omprakash-nitdgp/" aria-label="LinkedIn"><FaLinkedinIn/></a>
    <a href={email} aria-label="Email"><Mail size={21}/></a>
  </div>
}

export default function HomePage(){
  const [open,setOpen] = useState(false);
  const [active,setActive] = useState("");
  useEffect(()=>{
    const sections=links.map(link=>document.getElementById(link.toLowerCase())!);
    const update=()=>{
      const threshold=innerHeight*(matchMedia("(max-width:740px) and (orientation:portrait)").matches ? .58 : .32);
      const atEnd=scrollY+innerHeight>=document.documentElement.scrollHeight-2;
      setActive(atEnd?"contact":sections.filter(el=>el.getBoundingClientRect().top<=threshold).pop()?.id??"");
    };
    update();
    window.addEventListener("scroll",update,{passive:true});
    window.addEventListener("resize",update);
    return ()=>{
      window.removeEventListener("scroll",update);
      window.removeEventListener("resize",update);
    };
  },[]);
  return <main id="home">
    <Portrait/>
    <Motion/>
    <header className="wrap" onKeyDown={e=>{if(e.key==="Escape")setOpen(false)}} onClick={e=>{if((e.target as Element).closest("a"))setOpen(false)}}>
        <a className="brand" href="#home" aria-label="Om Prakash home">
          <svg viewBox="0 0 48 40" width="44" fill="none" stroke="currentColor" strokeWidth="6">
            <g transform="skewX(-13) translate(7 0)"><ellipse cx="11" cy="20" rx="10" ry="13"/><path d="M22 36V7h10a8 8 0 0 1 0 16H22"/></g>
          </svg>Om Prakash
        </a>
        <nav className={open?"show":""}>{links.map(label=><a key={label} aria-current={active===label.toLowerCase()?"location":undefined} href={"#"+label.toLowerCase()}>{label}</a>)}</nav>
        <a className="talk" href={email}>Let’s talk <ArrowUpRight size={17}/></a>
        <button className="hamburger" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </header>
    <div className="landing">
      <div className="hero wrap">
        <div className="intro">
          <div className="eyebrow"><i/> Full-Stack AI Engineer</div>
          <h1>Om Prakash<br/><em>Yadav</em><span>.</span></h1>
          <p>I build full-stack AI applications. At <strong>Tessell</strong>, I built agents that help engineers investigate cloud incidents and review fixes.</p>
          <div className="actions">
            <a href="#projects">Explore projects <ArrowDown size={18}/></a>
            <a href="/resume.pdf" download="Om-Prakash-Yadav.pdf">Download CV <Download size={17}/></a>
          </div>
        </div>
        <div className="meta"><Socials/><span><MapPin size={15}/> Bangalore, IN</span></div>
      </div>
    </div>
    <Projects/>
    <Experience/>
    <Skills/>
    <footer id="contact"><div className="wrap">
      <div className="eyebrow">04 / Contact</div>
      <h2>Let’s <em>talk.</em></h2>
      <a href={email}>{email.slice(7)} <ArrowUpRight/></a>
      <div className="end"><Socials/><a href="#home">Back to top <ArrowUp size={16}/></a></div>
    </div></footer>
  </main>
}
