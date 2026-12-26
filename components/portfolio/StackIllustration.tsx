import { useState } from "react";
import { PanelsTopLeft, ShieldCheck, Server, BrainCircuit, Cloud, Database, Pause, Play } from "lucide-react";

const layers = [
  { y: 138, color: "#82eaff", left: "Frontend", right: "Security", Left: PanelsTopLeft, Right: ShieldCheck },
  { y: 242, color: "#b5a1ff", left: "Backend", right: "AI", Left: Server, Right: BrainCircuit },
  { y: 346, color: "#79cbff", left: "Data", right: "Cloud", Left: Database, Right: Cloud }
];

function Surface({level}: {level:number}) {
  if(level===0) return <g>
    <rect x="-62" y="-54" width="124" height="108" rx="9" fill="#0a2037" strokeWidth="2"/>
    <path d="M-62 -33H62" opacity=".65"/>
    {[-50,-41,-32].map(x=><circle key={x} cx={x} cy="-43" r="2.4" fill="currentColor" stroke="none"/>)}
    <path d="M-17 -8L-36 10L-17 28M17 -8L36 10L17 28M7 -15L-7 35" strokeWidth="6" stroke="#cdfaff"/>
  </g>;
  if(level===1) return <g>
    {[0,90,180,270].map(a=><g key={a} transform={"rotate("+a+")"}>
      {[-24,-12,0,12,24].map(x=><path key={x} d={"M"+x+" 37v25"} opacity=".78"/>)}
    </g>)}
    <rect x="-39" y="-39" width="78" height="78" rx="9" fill="#261f51" strokeWidth="3"/>
    <rect x="-27" y="-27" width="54" height="54" rx="6" fill="currentColor" opacity=".48"/>
  </g>;
  return <g>{[-44,0,44].map(y=><g key={y} transform={"translate(0 "+y+")"}>
    <rect x="-58" y="-15" width="116" height="30" rx="6" fill="#0b243b"/>
    <path d="M-45 0H8" strokeWidth="4" opacity=".7"/>
    <circle cx="43" r="4" fill="currentColor"/>
  </g>)}</g>;
}

export default function StackIllustration() {
  const [paused,setPaused] = useState(false);
  return <div className={"stack-art"+(paused?" is-paused":"")}>
    <svg viewBox="0 0 620 500" role="img" aria-label="Full-stack engineering. Frontend and security connect to backend services and AI, supported by data storage and cloud infrastructure." fill="none" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id="stack-side">
          <stop stopColor="#132039"/><stop offset=".48" stopColor="#354969"/><stop offset=".51" stopColor="#1b2943"/><stop offset="1" stopColor="#101729"/>
        </linearGradient>
        <linearGradient id="stack-top" x2=".8" y2="1">
          <stop stopColor="#415575"/><stop offset=".52" stopColor="#121b33"/><stop offset="1" stopColor="#283b59"/>
        </linearGradient>
        <pattern id="stack-dots" width="21" height="21" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1" fill="#a0c8f9" opacity=".24"/></pattern>
        <radialGradient id="stack-fade"><stop offset=".45" stopColor="white"/><stop offset="1" stopColor="white" stopOpacity="0"/></radialGradient>
        <mask id="stack-mask"><ellipse cx="310" cy="250" rx="308" ry="249" fill="url(#stack-fade)"/></mask>
        <filter id="stack-light" x="-50%" y="-100%" width="200%" height="300%"><feGaussianBlur stdDeviation="5"/></filter>
      </defs>
      <rect width="620" height="500" fill="url(#stack-dots)" mask="url(#stack-mask)"/>
      <g className="stack-float">
        {[2,1,0].map(i=>{
          const {y,color}=layers[i];
          return <g key={i} transform={"translate(310 "+y+")"} color={color} stroke="currentColor">
            <path d="M-137 0V19Q-137 25 -128 30L-10 92Q0 97 10 92L128 30Q137 25 137 19V0" fill="url(#stack-side)" strokeOpacity=".65"/>
            <path d="M-136 14L-9 81Q0 86 9 81L136 14" opacity=".65" strokeWidth="3" filter="url(#stack-light)"/>
            <path d="M-136 14L-9 81Q0 86 9 81L136 14" strokeWidth="1.4"/>
            <g transform="matrix(.85 .445 -.85 .445 0 0)" strokeWidth="2">
              <rect x="-84" y="-84" width="168" height="168" rx="13" fill="url(#stack-top)"/>
              <rect x="-80" y="-80" width="160" height="160" rx="10" fill="currentColor" opacity=".1"/>
              <Surface level={i}/>
            </g>
            {[0,1,2].map(n=><circle key={n} cx={93+n*9} cy={31-n*4.7} r="2.1" stroke="none" fill="currentColor" className="stack-led" style={{animationDelay: (i*.7+n*.18)+"s"}}/>)}
            {i!==0 && [-103,103].map(x=><g key={x}>
              <path d={"M"+x+" -64v64"} strokeDasharray="3 5" opacity=".55"/>
              <path d={"M"+x+" -64v64"} pathLength="100" strokeWidth="3" className="stack-flow" style={{animationDelay:(i*.85+(x > 0 ? .35 : 0))+"s"}}/>
            </g>)}
          </g>
        })}
      </g>
      {layers.map(({left,right,Left,Right,color,y},i)=>{
        const cy=105+i*142;
        return <g key={left} color={color}>
          {[false,true].map(reverse=>{
            const Icon=reverse?Right:Left;
            const line="M115 "+cy+"H143L180 "+(y+4)+"H198";
            return <g key={String(reverse)}>
              <g transform={reverse?"translate(620 0) scale(-1 1)":undefined} stroke="currentColor">
                <path d={line} opacity=".43" strokeWidth="1.5"/>
                <path d={line} pathLength="100" strokeWidth="3" className="stack-flow" style={{animationDelay:(i*.85+(reverse ? .42 : 0))+"s",animationDirection:reverse?"reverse":"normal"}}/>
                <circle cx="198" cy={y+4} r="4" fill="#0d1626" strokeWidth="2"/>
              </g>
              <g transform={"translate("+(reverse?552:68)+" "+cy+")"}>
                <Icon x="-17" y="-28" width="34" height="34" strokeWidth="1.6"/>
                <text y="35" textAnchor="middle" fontSize="21" fontWeight="550" letterSpacing="-.5" fill="#e3ebfa">{reverse?right:left}</text>
              </g>
            </g>
          })}
        </g>
      })}
    </svg>
    <button type="button" className="stack-toggle" onClick={()=>setPaused(v=>!v)} aria-label={paused?"Play illustration":"Pause illustration"}>
      {paused?<Play size={15}/>:<Pause size={15}/>}
    </button>
  </div>;
}
