"use client";
import {useFrame} from "@react-three/fiber";
import {useMemo, useRef} from "react";
import {Color, Float32BufferAttribute, SphereGeometry, CatmullRomCurve3, Group, Vector3, MathUtils} from "three";

type V = [number,number,number];
const skin="#bd7149", hair="#14141e", beard="#241b20", sage="#65837c", cloth="#819c93";

function Oval({at,size,color,angle=0}:{at:V;size:V;color:string;angle?:number}){
  return <mesh position={at} scale={size} rotation-z={angle}>
    <sphereGeometry args={[1,32,24]}/>
    <meshStandardMaterial color={color} roughness={.69}/>
  </mesh>
}

function Line({path,r,color}:{path:V[];r:number;color:string}){
  const curve=useMemo(()=>new CatmullRomCurve3(path.map(p=>new Vector3(...p))),[path]);
  return <mesh>
    <tubeGeometry args={[curve,18,r,10,false]}/>
    <meshStandardMaterial color={color}/>
  </mesh>
}

// A swept lock tapers towards the tip, with a separate ridge for the part.
function Lock({start,end,rise,weight}:{start:V;end:V;rise:number;weight:number}){
  const geometry=useMemo(()=>{
    const pos:number[]=[], indices:number[]=[];
    for(let i=0;i<=24;i++){
      const t=i/24;
      const mid=Math.sin(t*Math.PI);
      const radius=weight*Math.pow(Math.max(.001,mid),.63);
      for(let j=0;j<16;j++){
        const a=j*Math.PI/8;
        pos.push(MathUtils.lerp(start[0],end[0],t),
          MathUtils.lerp(start[1],end[1],t)+mid*rise+Math.cos(a)*radius,
          MathUtils.lerp(start[2],end[2],t)+mid*.12+Math.sin(a)*radius);
        const k=i*16+j,n=i*16+(j+1)%16;
        if(i)indices.push(k-16,n-16,k,k,n-16,n);
      }
    }
    return {pos:new Float32Array(pos),indices:new Uint16Array(indices)};
  },[start,end,rise,weight]);
  return <mesh>
    <bufferGeometry onUpdate={g=>g.computeVertexNormals()}>
      <bufferAttribute attach="attributes-position" args={[geometry.pos,3]}/>
      <bufferAttribute attach="index" args={[geometry.indices,1]}/>
    </bufferGeometry>
    <meshStandardMaterial color={hair} roughness={.56} side={2}/>
  </mesh>
}

// Colour a continuous jaw surface to keep the beard flush with the cheeks.
function sculptHead(g:SphereGeometry){
  const points=g.attributes.position;
  const colors=new Float32Array(points.count*3);
  const complexion=new Color("#c17c54"), stubble=new Color("#2a1e21");
  const tone=new Color();
  for(let i=0;i<points.count;i++){
    const x=points.getX(i), y=points.getY(i), z=points.getZ(i);
    const jaw=Math.max(0,-y);
    const px=x*.848*(1+.115*jaw);
    const pz=z*(.798+.23*jaw);
    const line=-.524+.54*Math.pow(Math.abs(px),2.55)+.058*Math.cos(10*px);
    const blend=MathUtils.smoothstep(line-y,-.075,.096);
    const mouth=1-MathUtils.smoothstep(Math.hypot(px,(y+.555)*1.95),.22,.35);
    tone.copy(complexion).lerp(stubble,blend*(1-.82*mouth)).toArray(colors,i*3);
    points.setXYZ(i,px,y*1.034,pz);
  }
  g.setAttribute("color",new Float32BufferAttribute(colors,3));
  g.computeVertexNormals();
}

function Face({eyes}:{eyes:React.RefObject<Group|null>}){
  return <>
    <mesh>
      <sphereGeometry args={[1,128,112]} onUpdate={sculptHead}/>
      <meshStandardMaterial vertexColors roughness={.76}/>
    </mesh>
    {[-1,1].map(d=><group key={d} scale-x={d}>
      <Oval at={[.816,-.09,0]} size={[.148,.237,.115]} color={skin} angle={-.19}/>
      <Oval at={[.86,-.075,.085]} size={[.071,.13,.04]} color="#95412e"/>
      <Oval at={[.744,.27,.02]} size={[.122,.356,.36]} color={hair}/>
      <Line path={[[.14,.146,.774],[.29,.20,.748],[.45,.208,.675],[.561,.166,.59]]} r={.047} color={hair}/>
      <Oval at={[.138,-.465,.794]} size={[.188,.056,.056]} color={beard} angle={-.23}/>
    </group>)}
    <group ref={eyes}>
      {[-1,1].map(d=><group key={d} position={[d*.327,-.027,.745]} rotation-y={d*.34}>
        <Oval at={[0,0,0]} size={[.144,.129,.057]} color="#fff5e7"/>
        <Oval at={[0,0,.032]} size={[.099,.118,.049]} color="#382321"/>
        <Oval at={[0,.001,.063]} size={[.072,.093,.036]} color="#100f16"/>
        <Oval at={[-.04,.052,.095]} size={[.027,.028,.012]} color="#ffffff"/>
      </group>)}
    </group>
    <Oval at={[0,-.232,.842]} size={[.123,.113,.124]} color="#c47750"/>
    <Line path={[[-.224,-.562,.761],[-.11,-.602,.767],[0,-.605,.766],[.135,-.59,.759],[.23,-.54,.76]]} r={.022} color="#512529"/>
    <Oval at={[0,-.633,.743]} size={[.123,.022,.019]} color="#a94d41"/>
    <Oval at={[0,.557,-.108]} size={[.916,.636,.838]} color={hair}/>
    <Oval at={[-.169,.784,.222]} size={[.763,.447,.607]} color={hair} angle={.23}/>
    <Oval at={[.567,.655,.188]} size={[.371,.368,.558]} color={hair} angle={-.42}/>
    <Lock start={[-.88,.22,.37]} end={[.58,.83,.32]} rise={.406} weight={.215}/>
    <Lock start={[-.747,.278,.525]} end={[.556,.731,.47]} rise={.235} weight={.166}/>
    <Lock start={[-.605,.289,.665]} end={[.498,.724,.525]} rise={.11} weight={.105}/>
    <Lock start={[-.4,.363,.736]} end={[.52,.724,.474]} rise={.07} weight={.079}/>
    <Lock start={[.28,.79,.484]} end={[.865,.294,.368]} rise={.093} weight={.14}/>
  </>
}

function Jacket(){
  return <>
    <Oval at={[0,-.514,0]} size={[.346,.498,.312]} color={skin}/>
    <Oval at={[0,-1.387,0]} size={[1.035,.865,.554]} color={sage}/>
    <Oval at={[0,-.978,.351]} size={[.371,.342,.146]} color="#fafafa"/>
    {[-1,1].map(d=><group key={d} scale-x={d}>
      <Oval at={[.49,-1.4,.178]} size={[.523,.784,.392]} color={cloth} angle={-.205}/>
      <Oval at={[.39,-.849,.392]} size={[.171,.373,.093]} color={sage} angle={-.627}/>
      <Oval at={[.922,-1.336,.05]} size={[.322,.704,.375]} color={cloth} angle={.334}/>
      <Oval at={[1.035,-1.682,.299]} size={[.335,.335,.409]} color={sage}/>
    </group>)}
    <Oval at={[0,-1.242,.55]} size={[.046,.046,.024]} color="#273332"/>
    <Oval at={[-.34,-1.81,.523]} size={[.927,.241,.241]} color={skin} angle={.103}/>
    <Oval at={[-.904,-1.791,.49]} size={[.436,.278,.29]} color={sage} angle={-.12}/>
    <Oval at={[.801,-1.444,.437]} size={[.192,.311,.121]} color={skin} angle={-.433}/>
    <Oval at={[.263,-1.602,.713]} size={[.911,.207,.213]} color={skin} angle={-.114}/>
    <Oval at={[.832,-1.693,.675]} size={[.487,.282,.274]} color={cloth} angle={-.129}/>
    <Oval at={[-.45,-1.535,.73]} size={[.223,.158,.152]} color={skin}/>
    <mesh position={[-.265,-1.55,.72]} rotation-z={1.45}>
      <cylinderGeometry args={[.218,.218,.15,32]}/><meshStandardMaterial color="#17243d"/>
    </mesh>
    <Oval at={[-.265,-1.49,.918]} size={[.146,.145,.044]} color="#939eac"/>
    <Oval at={[-.265,-1.49,.94]} size={[.126,.125,.04]} color="#141d30"/>
    <Line path={[[-.312,-1.452,.981],[-.265,-1.49,.982],[-.209,-1.439,.981]]} r={.009} color="#91d4ff"/>
  </>
}

export default function Om({playing}:{playing:boolean}){
  const head=useRef<Group>(null!), eyes=useRef<Group>(null!), body=useRef<Group>(null!);
  const time=useRef(0);
  useFrame((_,delta)=>{
    if(!playing)return;
    const dt=Math.min(.05,delta), t=time.current+=dt;
    const scroll=Math.min(1,Math.max(0,window.scrollY/window.innerHeight));
    body.current.rotation.y=MathUtils.damp(body.current.rotation.y,-.18+.08*Math.sin(t*.68)+scroll*.9,5,dt);
    body.current.position.y=.31+.027*Math.sin(t*2.1);
    head.current.rotation.y=.052+.12*Math.sin(t*1.04)-scroll*.42;
    head.current.rotation.x=.035*Math.sin(t*2.1)+scroll*.25;
    head.current.rotation.z=.056+.036*Math.sin(t*1.45);
    eyes.current.scale.y=1-.96*Math.pow(Math.max(0,Math.cos(t*1.87+2)),100);
  });
  return <group ref={body} position={[0,.31,0]} rotation-y={-.18} scale={.89}>
    <Jacket/>
    <group ref={head} position={[0,.418,0]} rotation-z={.056}>
      <Face eyes={eyes}/>
    </group>
  </group>
}


