import {projects as catalog} from "../portfolio/content";
import { ArrowUpRight, Shield } from "lucide-react";
import React, { JSX, useState } from "react";
import { type ShowcaseProject } from "../ProjectShowcase";
import ProjectModal from "../ProjectModal";

import { FaReact, FaAngular, FaNodeJs } from "react-icons/fa";
import { SiTypescript, SiRust, SiTauri, SiPython, SiRedux, SiFlutter, SiDart, SiBootstrap, SiSitecore, SiMongodb, SiExpress } from "react-icons/si";
import { TbApi } from "react-icons/tb";

export const techIconMap: Record<string, JSX.Element> = {
  react: <FaReact className="text-cyan-300" />,
  angular: <FaAngular className="text-red-600" />,
  redux: <SiRedux className="text-purple-500" />,
  ts: <SiTypescript className="text-blue-500" />,
  api: <TbApi className="text-blue-400" />,
  jwt: <Shield className="text-green-500" />,
  flutter: <SiFlutter className="text-blue-400" />,
  dart: <SiDart className="text-blue-500" />,
  bootstrap: <SiBootstrap className="text-purple-600" />,
  sitecore: <SiSitecore className="text-red-500" />,
  mongodb: <SiMongodb className="text-green-500" />,
  nodejs: <FaNodeJs className="text-green-600" />,
  express: <SiExpress className="text-gray-600" />,
  tauri: <SiTauri className="text-amber-400" />,
  rust: <SiRust className="text-orange-600" />,
  python: <SiPython className="text-yellow-500" />,
};

type Project = ShowcaseProject & {category:string; summary:string};
const projects: Project[] = [
  {
    title: "Tessell CloudOps",
    category: "AI agents · Desktop",
    summary: "Engineers can query cloud resources and approve runbook steps across 28 AWS services.",
    description: "I built the React and Rust workflows that connect live cloud queries to an inventory of AWS and Azure resources. The chat streams answers while engineers navigate. For suggested changes, they can edit parameters, preview the effect with a dry run, and approve each step. Execution history records what ran.",
    thumbnail: "/cloudops/estate.webp",
    images: [
      "/cloudops/home.webp",
      "/cloudops/estate.webp",
      "/cloudops/resources.webp",
      "/cloudops/topology.webp",
      "/cloudops/chat.webp",
    ],
    techStack: ["react", "ts", "tauri", "rust", "python"],
    gradient: "#2ab4e7, #0b1026",
  },
  {
    title: "Patient portal",
    category: "Healthcare · Web",
    summary: "Patients can find a doctor, schedule visits and retrieve reports in one place.",
    description: "I connected a React and Redux interface to Node.js and Express APIs. The app uses MongoDB for storage and JWT authentication for access to appointments and reports.",
    thumbnail: "https://user-images.githubusercontent.com/100460788/215819644-9abea62e-87aa-4fc9-9dbb-2dec52ea1c65.png",
    images: [
      "https://user-images.githubusercontent.com/100460788/215819644-9abea62e-87aa-4fc9-9dbb-2dec52ea1c65.png",
      "https://user-images.githubusercontent.com/100460788/215819655-f6bba72e-2fb0-4487-af0c-cc692c86cfa1.png",
      "https://user-images.githubusercontent.com/100460788/215819662-c8a1ca12-d7f3-465b-b0dd-22f6361777ae.png",
      "https://user-images.githubusercontent.com/100460788/215819659-ddf130ff-97b1-4a22-9f2b-0d561cff2630.png",
      "https://user-images.githubusercontent.com/100460788/215819675-274806ae-eb74-4ac0-bce4-51c9ede2bc7f.png",
      "https://user-images.githubusercontent.com/100460788/215819668-9e12eb1b-412f-4f27-b4ee-0eb807a19d2a.png",
    ],
    techStack: ["react", "redux", "nodejs", "express", "mongodb", "jwt", "bootstrap"],
    gradient: "#10b981, #059669",
    github: "https://github.com/om-prakash-yadav/Hospital-Management-System-User-Side",
    live: "https://hospital-management-system-user-sid.vercel.app/",
  },
  {
    title: "Liquid Glass Nav",
    category: "Open source · Flutter",
    summary: "A customizable navigation package with haptics and badges, downloaded over 160 times.",
    description: "I packaged the navigation bar as a reusable Flutter component. Developers can switch animations, customize the glass effect and attach notification badges without rebuilding the navigation layout.",
    thumbnail: "https://raw.githubusercontent.com/om-prakash-yadav/liquid-glass-navigation/main/screenshots/badges.png",
    images: [
      "https://raw.githubusercontent.com/om-prakash-yadav/liquid-glass-navigation/main/screenshots/gradient.png",
      "https://raw.githubusercontent.com/om-prakash-yadav/liquid-glass-navigation/main/screenshots/badges.png",
      "https://raw.githubusercontent.com/om-prakash-yadav/liquid-glass-navigation/main/screenshots/minimal.png",
    ],
    techStack: ["flutter", "dart"],
    gradient: "#a78bfa, #7c3aed",
    github: "https://github.com/om-prakash-yadav/liquid-glass-navigation",
    live: "https://pub.dev/packages/liquid_glass_nav",
  },
  {
    title: "Passion Browser",
    category: "Mobile · Flutter",
    summary: "An Android browser with built-in ad blocking and light and dark themes.",
    description: "A modern, feature-rich web browser built with Flutter, featuring built-in ad blocking and Material Design 3 UI with dark/light themes.",
    thumbnail: "https://raw.githubusercontent.com/om-prakash-yadav/passion-browser/main/.github/assets/home%20page.jpg",
    images: [
      "https://raw.githubusercontent.com/om-prakash-yadav/passion-browser/main/.github/assets/home%20page.jpg",
      "https://raw.githubusercontent.com/om-prakash-yadav/passion-browser/main/.github/assets/light%20theme%20of%20home%20page.jpg",
      "https://raw.githubusercontent.com/om-prakash-yadav/passion-browser/main/.github/assets/App%20mode.jpg",
      "https://raw.githubusercontent.com/om-prakash-yadav/passion-browser/main/.github/assets/quick%20menu.jpg",
      "https://raw.githubusercontent.com/om-prakash-yadav/passion-browser/main/.github/assets/settings.jpg",
    ],
    techStack: ["flutter", "dart"],
    gradient: "#86efac, #10b981",
    github: "https://github.com/om-prakash-yadav/passion-browser",
    live: "https://github.com/om-prakash-yadav/passion-browser/releases/tag/1.0.0",
  },
  {
    title: "Homekich",
    category: "Food delivery · Mobile",
    summary: "Customers can order food from local chefs, pay and track deliveries.",
    description: "I built the Flutter app for a marketplace that connects home cooks with customers. The ordering flow includes payment integration and real-time delivery updates.",
    thumbnail: "/homekich/1.png",
    isMobileApp: true,
    images: [
      "/homekich/1.png",
      "/homekich/2.png",
      "/homekich/3.png",
      "/homekich/4.png",
      "/homekich/5.png",
      "/homekich/6.png",
    ],
    techStack: ["flutter", "dart", "api"],
    gradient: "#60a5fa, #3b82f6",
    live: "https://www.homekich.com/",
  },
  {
    title: "Wikolo",
    category: "Social · Mobile",
    summary: "A cross-platform social feed with optimized image loading and infinite scroll.",
    description: "Production-ready Flutter application delivering seamless social media experience across iOS and Android. Architected and developed high-performance mobile app with real-time features, state management using Provider/Bloc, and RESTful API integration. Implemented responsive UI/UX with custom animations, infinite scroll feeds, and optimized image loading. Built scalable architecture with clean code principles, achieving smooth 60fps performance and <2s app launch time.",
    thumbnail: "/wikolo/No-1.png",
    isMobileApp: true,
    images: [
      "/wikolo/No-1.png",
      "/wikolo/No-2.png",
      "/wikolo/No-3.png",
      "/wikolo/No-4.png",
      "/wikolo/No-6.png",
      "/wikolo/15.png",
    ],
    techStack: ["flutter", "dart", "api"],
    gradient: "#f59e0b, #ef4444",
    live: "https://wikolo.com/",
  },
  {
    title: "Henry Schein",
    category: "Commerce · Web",
    summary: "Reusable React components cut load times by 25% for a healthcare commerce platform.",
    description: "At Deloitte USI, I built modules for a healthcare suite serving over a million customers. I developed JWT-secured REST APIs and reusable React components. The shared components reduced load times by 25% and cut developer onboarding time by 40%.",
    thumbnail: "/henry-schein.png",
    techStack: ["react", "redux", "nodejs", "express", "jwt"],
    gradient: "#51fbfb, rgb(13, 1, 60)",
  },
];

const additional:Project[]=catalog
  .filter(p=>["DockMind","DevClip","Cube","Rook’s Move","ResuMake"].includes(p.title))
  .map(p=>({...p,category:p.subtitle,techStack:p.stack,gradient:p.tone,
    thumbnail:p.images[0]??"",summary:p.summary??"Check delivery notes against purchase orders with offline capture and human review."}));
const selectedWork=[projects[0],projects[6],projects[1],projects[2],...additional,...projects.slice(3,6)];

export function Projects(){
  const [selected,setSelected]=useState<Project|null>(null);
  const [expanded,setExpanded]=useState(false);
  return <section className="wrap" id="projects">
    <div className="eyebrow">01 / Portfolio</div>
    <h2>Selected <em>work</em></h2>
    <div className="gallery" id="work-grid">{selectedWork.slice(0,expanded?selectedWork.length:4).map(p=>
      <button key={p.title} aria-haspopup="dialog" onClick={()=>setSelected(p)}>
        <div className="preview">
          {p.videos?<video muted playsInline preload="metadata" src={p.videos[0]+"#t=1.5"}/>:!p.thumbnail?<strong>{p.title}</strong>:<img loading="lazy" src={p.thumbnail} alt="" onError={e=>{e.currentTarget.hidden=true}}/>}
        </div>
        <small>{p.category}</small>
        <h3>{p.title}<ArrowUpRight size={20}/></h3>
        <p>{p.summary}</p>
      </button>)}</div>
    <button className="expand" aria-expanded={expanded} aria-controls="work-grid" onClick={()=>setExpanded(!expanded)}>
      {expanded?"Show fewer projects":`Show all ${selectedWork.length} projects`} <span>{expanded?"−":"+"}</span>
    </button>
    {selected&&<ProjectModal {...selected} onClose={()=>setSelected(null)}/>}
  </section>
}
