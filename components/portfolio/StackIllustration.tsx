import { useState } from "react";
import { PanelsTopLeft, ShieldCheck, Server, BrainCircuit, Cloud, Database, Pause, Play } from "lucide-react";

const layers = [
  { y: 194, color: "#82eaff", left: "Frontend", right: "Security", Left: PanelsTopLeft, Right: ShieldCheck },
  { y: 326, color: "#b5a1ff", left: "Backend", right: "AI", Left: Server, Right: BrainCircuit },
  { y: 458, color: "#79cbff", left: "Data", right: "Cloud", Left: Database, Right: Cloud }
];

function Dashboard(){
  return <g strokeWidth="1.5">
    <ellipse cy="2" rx="76" ry="23" fill="#4ffcff" opacity=".2" filter="url(#stack-light)"/>
    <g transform="translate(-104 -160) skewY(14)">
      <rect width="164" height="120" rx="10" fill="url(#panel)" stroke="#8fefff"/>
      <path d="M0 19H164M32 19V120" opacity=".38"/>
      {["#ff94bc","#ffda8e","#67ffd7"].map((c,i)=><circle key={c} cx={11+i*9} cy="10" r="2.7" fill={c} stroke="none"/>)}
      <rect x="49" y="7" width="99" height="6" rx="3" fill="#405574" stroke="none"/>
      {[31,48,65,82,99].map((y,i)=><g key={y} opacity={i===0?1:.5}>
        <rect x="9" y={y} width="13" height="8" rx="2" fill={i===0?"currentColor":"none"}/>
      </g>)}
      <path d="M45 32H83" stroke="#e3fcff" strokeWidth="4"/>
      <path d="M45 47H149M45 62H149M45 77H149" opacity=".18"/>
      <path d="M45 71L61 60L75 65L90 45L107 55L126 39L148 33V78H45Z" stroke="none" fill="url(#chart)"/>
      <path d="M45 71L61 60L75 65L90 45L107 55L126 39L148 33" strokeWidth="2.8" stroke="#67f6ed"/>
      <circle cx="148" cy="33" r="4" className="stack-led" fill="#c2ffff"/>
      {[10,15,7,19,12,21,14,9,17,22,13].map((h,i)=><rect key={i} x={45+9*i} y={109-h} width="5.5" height={h} rx="1.5" fill="#94afff" stroke="none" className="stack-bar" style={{animationDelay:-i*.34+"s"}}/>)}
    </g>
    <g transform="translate(5 -73) skewY(-18)">
      <rect width="103" height="91" rx="9" fill="#10162d" stroke="#afa2ff"/>
      <path d="M0 18H103" opacity=".3"/>
      <path d="M10 9H28" stroke="#c297ff" strokeWidth="4"/>
      {[0,1,2,3,4,5].map(i=><g key={i} transform={"translate(12 "+(29+i*10)+")"} strokeWidth="3">
        <path d="M0 0h2" opacity=".35"/>
        <path d={"M"+(i===0||i===5?10:17)+" 0h"+[22,17,25,16,33,9][i]} stroke={i%2?"#78eafa":"#d1a6ff"}/>
        {i<5&&<path d={"M55 0h"+[21,14,25,10,18][i]} stroke="#8ba4cf"/>}
      </g>)}
      <path d="M37 75v7" stroke="#e3ffff" className="stack-led" strokeWidth="3"/>
    </g>
    <g transform="translate(102 -95)">
      <path d="M0 -25L23 -15V2Q22 21 0 32Q-22 21 -23 2V-15Z" fill="#0b3c4e" stroke="#91fff2" strokeWidth="2"/>
      <path d="M-10 1L-3 9L11 -7" stroke="#92ffea" strokeWidth="5"/>
    </g>
  </g>
}

function Network(){
  const nodes=[[-50,-12],[-42,15],[-17,-30],[-12,2],[0,28],[17,-17],[35,11],[53,-9]];
  return <g transform="translate(0 4)">
    <ellipse rx="65" ry="28" fill="#a162ff" opacity=".35" filter="url(#stack-light)"/>
    <ellipse rx="72" ry="30" strokeDasharray="4 8" opacity=".6" className="stack-ring"/>
    {[[0,1],[0,2],[0,3],[1,3],[1,4],[2,3],[2,5],[3,4],[3,5],[3,6],[4,6],[5,6],[5,7],[6,7]].map(([a,b])=>
      <path key={a+"-"+b} d={"M"+nodes[a]+"L"+nodes[b]} stroke="#e4d5ff" strokeOpacity=".68" strokeWidth="1.8"/>)}
    {nodes.map(([x,y],i)=><g key={x} transform={"translate("+x+" "+y+")"}>
      <circle r="9" fill="#c78fff" filter="url(#stack-light)" className="stack-led" style={{animationDelay:-i*.37+"s"}}/>
      <circle r={i===3?7:4} fill="#fff5ff" stroke="#d0abff" strokeWidth="2"/>
    </g>)}
  </g>
}

function Storage(){
  return <g>
    {[-1,1].map(side=><g key={side} transform={"scale("+side+" 1) translate(38 -21) skewY(-19)"}>
      {[0,16,32].map((y,i)=><g key={y} transform={"translate(0 "+y+")"}>
        <rect width="57" height="14" rx="3" fill="#0c1c33" stroke="#87b6fe"/>
        <path d="M7 7H25" stroke="#7291b2" strokeWidth="3"/>
        <circle cx="46" cy="7" r="2" fill="#9afaff" className="stack-led" style={{animationDelay:-i*.5+"s"}}/>
      </g>)}
    </g>)}
    {[20,3,-14].map(y=><g key={y} transform={"translate(0 "+y+")"}>
      <path d="M-31 0v15a31 11 0 0 0 62 0V0" fill="url(#cylinder)" strokeWidth="1.6"/>
      <ellipse rx="31" ry="11" fill="#245b8b" stroke="#b2ecff" strokeWidth="1.8"/>
      <path d="M-21 14l5 2" stroke="#dcffff" strokeWidth="2.6"/>
    </g>)}
  </g>
}

function Surface({level}: {level:number}) {
  if(level===0) return <g strokeOpacity=".6"><rect x="-58" y="-58" width="116" height="116" rx="10"/><rect x="-48" y="-48" width="96" height="96" rx="8"/></g>;
  if(level===1) return <g>
    {[0,90,180,270].map(a=><g key={a} transform={"rotate("+a+")"}>
      {[-24,-12,0,12,24].map(x=><path key={x} d={"M"+x+" 37v25"} opacity=".78"/>)}
    </g>)}
    <rect x="-39" y="-39" width="78" height="78" rx="9" fill="#261f51" strokeWidth="3"/>
    <rect x="-27" y="-27" width="54" height="54" rx="6" fill="currentColor" opacity=".48"/>
  </g>;
  return <g>{[-55,-40,40,55].map(y=><path key={y} d={"M-52 "+y+"h104"} strokeDasharray="4 6" opacity=".55"/>)}</g>;
}

export default function StackIllustration() {
  const [active,select] = useState<string | null>(null);
  const [paused,setPaused] = useState(false);
  return <div className={"stack-art"+(paused?" is-paused":"")}>
    <svg viewBox="0 0 620 594" role="img" aria-label="Full-stack engineering. Frontend and security connect to backend services and AI, supported by data storage and cloud infrastructure." fill="none" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id="panel" x2=".45" y2="1"><stop stopColor="#23476a"/><stop offset="1" stopColor="#0b182f"/></linearGradient>
        <linearGradient id="chart" x2="0" y2="1"><stop stopColor="#60fce7" stopOpacity=".68"/><stop offset="1" stopColor="#60fce7" stopOpacity=".03"/></linearGradient>
        <linearGradient id="cylinder"><stop stopColor="#14335c"/><stop offset=".28" stopColor="#4885b7"/><stop offset=".75" stopColor="#14335c"/><stop offset="1" stopColor="#091b39"/></linearGradient>
        <linearGradient id="stack-side">
          <stop stopColor="#132039"/><stop offset=".48" stopColor="#354969"/><stop offset=".51" stopColor="#1b2943"/><stop offset="1" stopColor="#101729"/>
        </linearGradient>
        <linearGradient id="stack-top" x2=".8" y2="1">
          <stop stopColor="#415575"/><stop offset=".52" stopColor="#121b33"/><stop offset="1" stopColor="#283b59"/>
        </linearGradient>
        <pattern id="stack-dots" width="21" height="21" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1" fill="#a0c8f9" opacity=".24"/></pattern>
        <radialGradient id="stack-fade"><stop offset=".45" stopColor="white"/><stop offset="1" stopColor="white" stopOpacity="0"/></radialGradient>
        <mask id="stack-mask"><ellipse cx="310" cy="291" rx="308" ry="289" fill="url(#stack-fade)"/></mask>
        <filter id="stack-light" x="-50%" y="-100%" width="200%" height="300%"><feGaussianBlur stdDeviation="5"/></filter>
      </defs>
      <rect width="620" height="594" fill="url(#stack-dots)" mask="url(#stack-mask)"/>
      <g stroke="#84b8f6" opacity=".19">
        <ellipse cx="310" cy="475" rx="166" ry="78" strokeDasharray="3 8"/>
        <ellipse cx="310" cy="475" rx="152" ry="70"/>
        {[-1,1].map(side=><path key={side} transform={"translate(310 0) scale("+side+" 1)"} d="M0 36L160 116V465L0 554" strokeDasharray="5 9"/>)}
      </g>
      <g className="stack-float">
        {[2,1,0].map(i=>{
          const {y,color}=layers[i];
          return <g key={i} className="stack-level" opacity={!active||active===layers[i].left||active===layers[i].right?1:.32} transform={"translate(310 "+y+")"} color={color} stroke="currentColor">
            <path d="M-137 0V19Q-137 25 -128 30L-10 92Q0 97 10 92L128 30Q137 25 137 19V0" fill="url(#stack-side)" strokeOpacity=".65"/>
            <path d="M-136 14L-9 81Q0 86 9 81L136 14" opacity=".65" strokeWidth="3" filter="url(#stack-light)"/>
            <path d="M-136 14L-9 81Q0 86 9 81L136 14" strokeWidth="1.4"/>
            <g transform="matrix(.85 .445 -.85 .445 0 0)" strokeWidth="2">
              <rect x="-84" y="-84" width="168" height="168" rx="13" fill="url(#stack-top)"/>
              <rect x="-80" y="-80" width="160" height="160" rx="10" fill="currentColor" opacity=".1"/>
              <Surface level={i}/>
            </g>
            {i===0?<Dashboard/>:i===1?<Network/>:<Storage/>}
            {[0,1,2].map(n=><circle key={n} cx={93+n*9} cy={31-n*4.7} r="2.1" stroke="none" fill="currentColor" className="stack-led" style={{animationDelay: (i*.7+n*.18)+"s"}}/>)}
            {i!==0 && [-103,103].map(x=><g key={x}>
              <path d={"M"+x+" -64v64"} strokeDasharray="3 5" opacity=".55"/>
              <path d={"M"+x+" -64v64"} pathLength="100" strokeWidth="3" className="stack-flow" style={{animationDelay:(i*.85+(x > 0 ? .35 : 0))+"s"}}/>
            </g>)}
          </g>
        })}
      </g>
      {layers.map(({left,right,color,y},i)=>{
        const cy=126+i*169;
        return <g key={left} color={color}>
          {[false,true].map(reverse=>{
            const name=reverse?right:left;
            const line="M137 "+cy+"H151L180 "+(y+4)+"H198";
            return <g key={name} opacity={active && active!==name ? .25:1}>
              <g transform={reverse?"translate(620 0) scale(-1 1)":undefined} stroke="currentColor">
                <path d={line} opacity=".43" strokeWidth="1.5"/>
                <path d={line} pathLength="100" strokeWidth="3" className="stack-flow" style={{animationDelay:(i*.85+(reverse ? .42 : 0))+"s",animationDirection:reverse?"reverse":"normal"}}/>
                <circle cx="198" cy={y+4} r="4" fill="#0d1626" strokeWidth="2"/>
              </g>

            </g>
          })}
        </g>
      })}
    </svg>
    {layers.map(({left,right,Left,Right,color},i)=>[false,true].map(reverse=>{
      const Icon=reverse?Right:Left;
      const name=reverse?right:left;
      const tech=[["React · Next.js","OAuth · JWT"],["Java · Python","LangGraph"],["SQL · MongoDB","AWS · Azure"]][i][Number(reverse)];
      return <button key={name} type="button" className={"stack-skill"+(reverse?" right":"")} style={{top:(126+i*169)/594*100+"%",color}} aria-pressed={active===name} onClick={()=>select(active===name?null:name)}>
        <Icon strokeWidth={1.65}/><strong>{name}</strong><span>{tech}</span>
      </button>
    }))}
    <button type="button" className="stack-toggle" onClick={()=>setPaused(v=>!v)} aria-label={paused?"Play illustration":"Pause illustration"}>
      {paused?<Play size={15}/>:<Pause size={15}/>}
    </button>
  </div>;
}
