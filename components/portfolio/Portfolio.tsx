"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Award, BrainCircuit, Cloud, Code2, Download, Github, GraduationCap, Layers3, Linkedin, Mail, MapPin, Menu, Smartphone, X } from "lucide-react";
import { devclip, experience, profile, projects, skills, type Category, type Project } from "./content";

const OrbitScene = dynamic(() => import("./OrbitScene"), { ssr: false, loading: () => <div className="orbit-host"><div className="orb-fallback"><i/><i/><i/><b/></div></div> });
const categories: ("All" | Category)[] = ["All", "AI & Cloud", "Full-stack", "Frontend", "Mobile", "Open source"];
const nav = [["Work", "#projects"], ["Experience", "#experience"], ["Skills", "#skills"], ["About", "#about"]];
const skillIcons = [BrainCircuit, Code2, Layers3, Cloud, Smartphone];

function Tags({ items }: { items: string[] }) {
  return <div className="tags">{items.map(item => <span key={item}>{item}</span>)}</div>;
}

function External({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

function ClipDemo() {
  const [index,select] = useState(0);
  const count = devclip.images.length;
  const label = devclip.captions?.[index];
  return <article id="devclip" className="dev-show">
    <div className="dev-info">
      <p className="eyebrow">Featured project · Windows 10 & 11</p>
      <h3>DevClip</h3>
      <p>I built a Windows clipboard manager with local search and AI tools. Select a message and DevClip rewrites it in place. With Ask Screen, you can select a coding problem and get an explanation without switching windows.</p>
      <Tags items={devclip.stack}/>
      <div className="actions"><External href={devclip.live!} className="button primary">Open product tour <ArrowUpRight size={16}/></External><External href={devclip.github!} className="button secondary"><Github size={17}/> Source</External></div>
    </div>
    <div className="clip-viewer" role="group" aria-label="DevClip screenshots" onKeyDown={event=>{
      if(event.key==="ArrowRight" || event.key==="ArrowLeft"){
        event.preventDefault();
        select(i=>(i+count+(event.key==="ArrowRight"?1:-1))%count);
      }
    }}>
      <a className="clip-stage" href={devclip.images[index]} target="_blank" rel="noopener noreferrer" aria-label={"Open original DevClip image: "+label}>
        <img src={devclip.images[index]} alt={"DevClip · "+label} loading="lazy"/>
      </a>
      <div className="clip-controls">
        <button className="icon-btn" onClick={()=>select((index+count-1)%count)} aria-label="Previous DevClip image"><ArrowLeft size={18}/></button>
        <span aria-live="polite">{label} · {index+1} / {count}</span>
        <button className="icon-btn" onClick={()=>select((index+1)%count)} aria-label="Next DevClip image"><ArrowRight size={18}/></button>
      </div>
      <div className="clip-strip">{devclip.images.map((image,i)=>
        <button key={image} aria-label={"Show "+devclip.captions?.[i]} aria-pressed={i===index} onClick={()=>select(i)}>
          <img loading="lazy" src={image} alt=""/>
        </button>)}</div>
    </div>
  </article>;
}

function Cover({project}: {project:Project}) {
  return <img src={project.images[0]} alt={project.title + " · " + project.captions?.[0]} loading="lazy"/>;
}

function ProjectGallery({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (!project || !dialog.current) return;
    const element = dialog.current;
    setIndex(0);
    element.showModal();
    element.scrollTop = 0;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { element.close(); document.body.style.overflow = previousOverflow; };
  }, [project]);
  useEffect(() => {
    if (!project || project.images.length < 2) return;
    const move = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") setIndex(i => (i + 1) % project.images.length);
      if (event.key === "ArrowLeft") setIndex(i => (i - 1 + project.images.length) % project.images.length);
    };
    window.addEventListener("keydown", move);
    return () => window.removeEventListener("keydown", move);
  }, [project]);
  return <dialog ref={dialog} className="gallery" aria-labelledby="gallery-title" onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    {project && <div className="gallery-content">
      <div className="gallery-head"><div><p className="eyebrow">{project.subtitle}</p><h2 id="gallery-title">{project.title}</h2></div><button className="icon-btn" autoFocus onClick={onClose} aria-label="Close project"><X /></button></div>
      {project.images.length > 0 &&
        <><div className="gallery-image">
          <img src={project.images[index] ?? project.images[0]} alt={project.title+" · "+project.captions?.[index]}/>
        </div>
        <div className="image-meta"><span>{project.captions?.[index]}</span><External href={project.images[index] ?? project.images[0]}>Open original ↗</External></div></>}
      {project.images.length > 1 && <div className="gallery-controls">
        <button className="icon-btn" onClick={() => setIndex(i => (i - 1 + project.images.length) % project.images.length)} aria-label="Previous screenshot"><ArrowLeft /></button>
        <span aria-live="polite">{index + 1} / {project.images.length}</span>
        <button className="icon-btn" onClick={() => setIndex(i => (i + 1) % project.images.length)} aria-label="Next screenshot"><ArrowRight /></button>
      </div>}
      <p>{project.description}</p><Tags items={project.stack}/>
      <div className="actions">
        {project.github && <External href={project.github} className="button secondary"><Github size={17}/> Source code</External>}
        {project.live && <External href={project.live} className="button primary">{project.liveLabel ?? "Live demo"} <ArrowUpRight size={17}/></External>}
      </div>
    </div>}
  </dialog>;
}

export function Portfolio() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const [menu, setMenu] = useState(false);
  const shown = projects.filter(p => filter === "All" || p.category === filter);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="site-header"><div className="header-inner">
      <a href="#home" className="brand" aria-label="Om Prakash Yadav home"><span className="brand-mark">op<span>.</span></span><span className="brand-name">Om Prakash<br/><small>Software Engineer</small></span></a>
      <button className="icon-btn menu-toggle" onClick={() => setMenu(v => !v)} aria-expanded={menu} aria-controls="site-nav" aria-label={menu ? "Close menu" : "Open menu"}>{menu ? <X/> : <Menu/>}</button>
      <nav id="site-nav" className={menu ? "nav is-open" : "nav"} aria-label="Main navigation">
        {nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMenu(false)}>{label}</a>)}
        <a href="#contact" className="nav-contact" onClick={() => setMenu(false)}>Get in touch <ArrowUpRight size={15}/></a>
      </nav>
    </div></header>
    <main id="main">
      <section id="home" className="hero wrap">
        <div className="hero-copy">
          <div className="availability"><span/> Available for new opportunities</div>
          <h1>Om Prakash<br/><em>Yadav<span>.</span></em></h1>
          <p className="hero-name">Software & AI Engineer</p>
          <p className="hero-description">I build tools for developers, from AI runbooks across 28 AWS services at Tessell to DevClip, my open-source Windows clipboard manager.</p>
          <div className="actions"><a href="#devclip" className="button primary">Explore DevClip <ArrowDown size={18}/></a><a href={profile.resume} className="button secondary" download="Om_Prakash_Yadav_Resume.pdf"><Download size={17}/> Resume</a></div>
          <div className="hero-social"><span><MapPin size={16}/> Bengaluru, India</span><External href={profile.github}><Github size={19}/><span className="sr-only">GitHub</span></External><External href={profile.linkedin}><Linkedin size={19}/><span className="sr-only">LinkedIn</span></External></div>
        </div>
        <div className="hero-art">
          <OrbitScene/>
        </div>
      </section>
      <section className="wrap proof" aria-label="Career highlights">
        <div><strong>2+<span> yrs</span></strong><p>Professional experience</p></div><div><strong>28</strong><p>AWS services at Tessell</p></div><div><strong>25<span>%</span></strong><p>Load-time reduction at Deloitte</p></div><div><strong>2</strong><p>Deloitte delivery awards</p></div>
      </section>
      <section id="projects" className="wrap section">
        <div className="section-heading"><div><h2>Selected projects<span>.</span></h2></div><p>Production products, open-source tools and personal projects — across AI, cloud, web and mobile.</p></div>
        <ClipDemo/>
        <h3 className="more-projects">More projects</h3>
        <div className="filters" aria-label="Filter projects">{categories.map(cat => <button key={cat} aria-pressed={filter === cat} onClick={() => setFilter(cat)}>{cat}</button>)}</div>
        <div className="project-grid">{shown.filter(item=>item.images.length).map((project) => <article key={project.title} className="project-card">
          <button className={"project-visual " + project.tone + (project.mobile ? " mobile" : "")} onClick={() => setSelected(project)} aria-label={"View " + project.title + " project details"}>
            <Cover project={project}/><span className="project-open"><ArrowUpRight size={20}/></span>
          </button>
          <div className="project-copy"><p className="eyebrow">{project.subtitle}</p><h3>{project.title}</h3><p>{project.description}</p><Tags items={project.stack}/><button className="text-link" onClick={() => setSelected(project)}>View project <ArrowUpRight size={16}/></button></div>
        </article>)}</div>
        {shown.filter(item=>!item.images.length).map(project=>
          <article key={project.title} className="project-copy project-row">
            <p className="eyebrow">{project.subtitle}</p><h3>{project.title}</h3>
            <p>{project.description}</p><Tags items={project.stack}/>
            <div className="actions">
              {project.live && <External href={project.live} className="text-link">{project.liveLabel ?? "Live demo"} <ArrowUpRight size={16}/></External>}
              {project.github && <External href={project.github} className="text-link">Source code <Github size={16}/></External>}
            </div>
          </article>)}
        <External href={profile.github} className="button secondary all-work"><Github size={18}/> More on GitHub <ArrowUpRight size={16}/></External>
      </section>
      <section id="experience" className="wrap section">
        <div className="section-heading"><div><p className="eyebrow">Career journey</p><h2>Experience<span>.</span></h2></div><p>Real product ownership, measurable improvements and collaboration across teams.</p></div>
        <div className="timeline">{experience.map((item) => <article key={item.company} className="timeline-item">
          <div className="timeline-meta"><p className="eyebrow">{item.dates}</p><p>{item.location}</p></div>
          <div className="timeline-content"><h3>{item.company}</h3><h4>{item.role}</h4><p className="timeline-summary">{item.summary}</p><details><summary>What I delivered <span>+</span></summary><ul>{item.highlights.map(h => <li key={h}>{h}</li>)}</ul></details><Tags items={item.stack}/></div>
        </article>)}</div>
      </section>
      <section id="skills" className="wrap section">
        <div className="section-heading"><div><p className="eyebrow">Technical toolkit</p><h2>Skills<span>.</span></h2></div><p>Tools and technologies I work with across the product lifecycle.</p></div>
        <div className="skills-grid">{skills.map((group, i) => { const Icon = skillIcons[i]; return <article className="skill-card" key={group.title}><Icon size={25}/><h3>{group.title}</h3><p>{group.note}</p><Tags items={group.items}/></article>; })}</div>
      </section>
      <section id="about" className="wrap section">
        <div className="section-heading"><div><p className="eyebrow">Beyond the code</p><h2>About me<span>.</span></h2></div></div>
        <div className="about-grid"><article className="about-card"><img src="/om.jpg" alt="Om Prakash Yadav" loading="lazy"/><div><h3>Engineer by training.<br/>Builder by choice.</h3><p>I graduated from NIT Durgapur in Mechanical Engineering and pursued a career in software development. I enjoy solving ambiguous problems, building maintainable systems, and turning powerful technology into products people can use.</p></div></article>
        <div className="about-extra"><article><GraduationCap/><div><h3>NIT Durgapur</h3><p>B.Tech, Mechanical Engineering · 2024</p><p>Web Development Head, ISTE student chapter · 2021–2023</p><details className="education-details"><summary>Earlier education</summary><p>Jawahar Navodaya Vidyalaya, Purulia · CBSE Class 12 (2020): 90.8% · Class 10 (2018): 9.8 CGPA</p></details></div></article><article><Award/><div><h3>Recognition</h3><p>Applause Award & Spot Award, Deloitte USI</p><p>Tessell hackathon: #1 Most Ships to Production, 3rd overall</p></div></article></div></div>
      </section>
      <section id="contact" className="wrap section contact"><div><p className="eyebrow">Let's connect</p><h2>Let's build something<br/>meaningful<span>.</span></h2><p>Open to software engineering, AI engineering and full-stack opportunities.</p></div><div className="contact-actions"><a className="button primary" href={"mailto:" + profile.email}><Mail size={20}/> Get in touch <ArrowUpRight size={16}/></a><a className="email" href={"mailto:" + profile.email}>{profile.email}</a><div className="actions"><External href={profile.linkedin} className="button secondary"><Linkedin size={18}/> LinkedIn</External><External href={profile.github} className="button secondary"><Github size={18}/> GitHub</External></div></div></section>
    </main>
    <footer className="wrap footer"><span>© 2026 Om Prakash Yadav</span><a href="#home">Back to top ↑</a></footer>
    <ProjectGallery project={selected} onClose={() => setSelected(null)}/>
  </>;
}
