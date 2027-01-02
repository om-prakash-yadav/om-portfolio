import {Blocks, BrainCircuit, Cloud, Database, Monitor, ScanLine} from "lucide-react";

const skills=[
  {icon:BrainCircuit,title:"AI agents",text:"LangChain, LangGraph, tool calling, MCP and human approval workflows"},
  {icon:ScanLine,title:"Retrieval & evaluation",text:"RAG, embeddings, vector search, structured outputs, LangSmith and Langfuse"},
  {icon:Blocks,title:"Backend engineering",text:"Python, FastAPI, Node.js, Express, Rust, REST APIs and server-sent events"},
  {icon:Monitor,title:"Product interfaces",text:"React, TypeScript, Next.js, Angular, Tauri and Flutter"},
  {icon:Database,title:"Data systems",text:"PostgreSQL, MongoDB and Redis"},
  {icon:Cloud,title:"Cloud & delivery",text:"AWS, Azure, Docker, Kubernetes, Terraform and GitHub Actions"}
];

export default function Skills(){
  return <section className="wrap" id="skills">
    <div className="eyebrow">03 / Skills</div>
    <h2>Engineering <em>stack</em></h2>
    {skills.map(({icon:Icon,title,text})=><div className="stack" key={title}>
      <Icon aria-hidden size={23}/>
      <div><h3>{title}</h3><p>{text}</p></div>
    </div>)}
    <details>
      <summary><h3>More tools & frameworks</h3></summary>
      <ul>
        <li>Models and APIs · OpenAI, Azure OpenAI, Claude, Hugging Face</li>
        <li>Web · JavaScript, HTML, CSS, Redux, Material UI, Ant Design, Tailwind CSS, Sass, Bootstrap, Styled Components</li>
        <li>Services · Java, Spring Boot, Flask, Django, Mongoose</li>
        <li>Testing · Jest, Pytest, JUnit, WebDriver</li>
        <li>Platforms and tooling · React Native, GCP, Git, GitHub, Linux, Vite, Webpack</li>
      </ul>
    </details>
  </section>
}
