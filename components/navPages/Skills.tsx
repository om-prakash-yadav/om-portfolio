"use client";
import { FaGitAlt, FaGithub, FaReact, FaAngular, FaSass, FaBootstrap, FaNodeJs, FaJava, FaAws, FaDocker } from "react-icons/fa";
import { RiCss3Fill, RiHtml5Fill, RiTailwindCssFill, RiNextjsFill, RiFlutterFill } from "react-icons/ri";
import { SiRedux, SiTypescript, SiJavascript, SiWebpack, SiVite, SiJest, SiReacttable, SiMongodb, SiExpress, SiMongoose, SiRust, SiTauri, SiPython, SiPostgresql, SiSpringboot, SiKubernetes, SiTerraform, SiOpenai, SiAnthropic, SiLangchain, SiRedis, SiFastapi, SiFlask, SiDjango, SiMui, SiAntdesign, SiJunit5, SiPytest, SiGooglecloud, SiGithubactions, SiLinux, SiHuggingface, SiPydantic } from "react-icons/si";
import { VscAzure } from "react-icons/vsc";
import { TbApi, TbBrandReactNative } from "react-icons/tb";
import { Workflow, FileSearch, Database, Plug, Wrench, Activity, Radar, ShieldCheck, Users, Gauge } from "lucide-react";
import SkillCard from "../SkillCard";
import { jetbrainsMono } from "@/app/font";

const skillCategories = [
    {
        title: "GenAI & LLMs",
        skills: [
            { name: "OpenAI", icon: <SiOpenai />, hoverColor: "group-hover:text-emerald-500" },
            { name: "Azure OpenAI", icon: <VscAzure />, hoverColor: "group-hover:text-sky-500" },
            { name: "Claude", icon: <SiAnthropic />, hoverColor: "group-hover:text-orange-400" },
            { name: "Hugging Face", icon: <SiHuggingface />, hoverColor: "group-hover:text-yellow-400" },
            { name: "RAG Pipelines", icon: <FileSearch />, hoverColor: "group-hover:text-teal-500" },
            { name: "Embeddings & Vector Search", icon: <Database />, hoverColor: "group-hover:text-indigo-500" },
            { name: "Structured Output", icon: <SiPydantic />, hoverColor: "group-hover:text-pink-500" },
        ]
    },
    {
        title: "Agentic Systems",
        skills: [
            { name: "LangChain", icon: <SiLangchain />, hoverColor: "group-hover:text-teal-500" },
            { name: "LangGraph", icon: <Workflow />, hoverColor: "group-hover:text-emerald-500" },
            { name: "Tool / Function Calling", icon: <Wrench />, hoverColor: "group-hover:text-amber-500" },
            { name: "Model Context Protocol", icon: <Plug />, hoverColor: "group-hover:text-violet-500" },
            { name: "Multi-Agent Orchestration", icon: <Users />, hoverColor: "group-hover:text-rose-500" },
        ]
    },
    {
        title: "LLMOps, Evals & Guardrails",
        skills: [
            { name: "LangSmith", icon: <Activity />, hoverColor: "group-hover:text-teal-500" },
            { name: "Langfuse", icon: <Radar />, hoverColor: "group-hover:text-sky-500" },
            { name: "LLM Evaluation", icon: <Gauge />, hoverColor: "group-hover:text-orange-500" },
            { name: "Guardrails & PII Safety", icon: <ShieldCheck />, hoverColor: "group-hover:text-green-500" },
        ]
    },
    {
        title: "Languages",
        skills: [
            { name: "Python", icon: <SiPython />, hoverColor: "group-hover:text-yellow-500" },
            { name: "TypeScript", icon: <SiTypescript />, hoverColor: "group-hover:text-sky-500" },
            { name: "JavaScript (ES6+)", icon: <SiJavascript />, hoverColor: "group-hover:text-yellow-400" },
            { name: "Java", icon: <FaJava />, hoverColor: "group-hover:text-red-500" },
            { name: "Rust", icon: <SiRust />, hoverColor: "group-hover:text-orange-600" },
            { name: "HTML5", icon: <RiHtml5Fill />, hoverColor: "group-hover:text-orange-500" },
            { name: "CSS3", icon: <RiCss3Fill />, hoverColor: "group-hover:text-blue-500" },
        ]
    },
    {
        title: "Frontend",
        skills: [
            { name: "React.js", icon: <FaReact />, hoverColor: "group-hover:text-cyan-300" },
            { name: "Angular", icon: <FaAngular />, hoverColor: "group-hover:text-red-600" },
            { name: "Next.js", icon: <RiNextjsFill />, hoverColor: "group-hover:text-black dark:group-hover:text-white" },
            { name: "Redux", icon: <SiRedux />, hoverColor: "group-hover:text-purple-500" },
            { name: "Material UI", icon: <SiMui />, hoverColor: "group-hover:text-blue-500" },
            { name: "Ant Design", icon: <SiAntdesign />, hoverColor: "group-hover:text-red-500" },
        ]
    },
    {
        title: "Backend & APIs",
        skills: [
            { name: "FastAPI", icon: <SiFastapi />, hoverColor: "group-hover:text-teal-500" },
            { name: "Flask", icon: <SiFlask />, hoverColor: "group-hover:text-gray-600 dark:group-hover:text-white" },
            { name: "Django", icon: <SiDjango />, hoverColor: "group-hover:text-green-700" },
            { name: "Node.js", icon: <FaNodeJs />, hoverColor: "group-hover:text-green-600" },
            { name: "Express.js", icon: <SiExpress />, hoverColor: "group-hover:text-gray-600 dark:group-hover:text-white" },
            { name: "Spring Boot", icon: <SiSpringboot />, hoverColor: "group-hover:text-green-500" },
            { name: "REST APIs", icon: <TbApi />, hoverColor: "group-hover:text-blue-400" },
        ]
    },
    {
        title: "Databases",
        skills: [
            { name: "PostgreSQL", icon: <SiPostgresql />, hoverColor: "group-hover:text-sky-600" },
            { name: "Redis", icon: <SiRedis />, hoverColor: "group-hover:text-red-500" },
            { name: "MongoDB", icon: <SiMongodb />, hoverColor: "group-hover:text-green-500" },
            { name: "Mongoose", icon: <SiMongoose />, hoverColor: "group-hover:text-red-800" },
        ]
    },
    {
        title: "Cloud & DevOps",
        skills: [
            { name: "AWS", icon: <FaAws />, hoverColor: "group-hover:text-amber-500" },
            { name: "Azure", icon: <VscAzure />, hoverColor: "group-hover:text-sky-500" },
            { name: "GCP", icon: <SiGooglecloud />, hoverColor: "group-hover:text-blue-500" },
            { name: "Docker", icon: <FaDocker />, hoverColor: "group-hover:text-sky-500" },
            { name: "Kubernetes", icon: <SiKubernetes />, hoverColor: "group-hover:text-blue-500" },
            { name: "Terraform", icon: <SiTerraform />, hoverColor: "group-hover:text-violet-500" },
            { name: "CI/CD (GitHub Actions)", icon: <SiGithubactions />, hoverColor: "group-hover:text-blue-400" },
            { name: "Linux / Unix", icon: <SiLinux />, hoverColor: "group-hover:text-yellow-500" },
        ]
    },
    {
        title: "Testing",
        skills: [
            { name: "Jest", icon: <SiJest />, hoverColor: "group-hover:text-red-700" },
            { name: "Pytest", icon: <SiPytest />, hoverColor: "group-hover:text-sky-600" },
            { name: "JUnit", icon: <SiJunit5 />, hoverColor: "group-hover:text-green-600" },
        ]
    },
    {
        title: "Mobile & Desktop",
        skills: [
            { name: "React Native", icon: <TbBrandReactNative />, hoverColor: "group-hover:text-cyan-400" },
            { name: "Flutter", icon: <RiFlutterFill />, hoverColor: "group-hover:text-blue-400" },
            { name: "Tauri", icon: <SiTauri />, hoverColor: "group-hover:text-amber-400" },
        ]
    },
    {
        title: "Styling & UI",
        skills: [
            { name: "Tailwind CSS", icon: <RiTailwindCssFill />, hoverColor: "group-hover:text-cyan-400" },
            { name: "Bootstrap", icon: <FaBootstrap />, hoverColor: "group-hover:text-purple-600" },
            { name: "Sass/SCSS", icon: <FaSass />, hoverColor: "group-hover:text-pink-400" },
            { name: "Styled Components", icon: <SiReacttable />, hoverColor: "group-hover:text-pink-300" },
        ]
    },
    {
        title: "Tools & Build Systems",
        skills: [
            { name: "Git", icon: <FaGitAlt />, hoverColor: "group-hover:text-orange-600" },
            { name: "GitHub", icon: <FaGithub />, hoverColor: "group-hover:text-gray-500" },
            { name: "Webpack", icon: <SiWebpack />, hoverColor: "group-hover:text-blue-500" },
            { name: "Vite", icon: <SiVite />, hoverColor: "group-hover:text-purple-400" },
        ]
    }
];

export default function SkillsSection() {
    return (
        <section id="skills" className={` ${jetbrainsMono.className} flex flex-col gap-10 py-16 px-4`}>
            <div className="flex flex-col items-center justify-center gap-2">
                <h1 data-3d-heading className="text-4xl md:text-6xl text-center font-bold">
                    My Skills
                </h1>
                <p className="text-muted-foreground text-center mt-2">
                    Technologies I work with
                </p>
            </div>
            <div className="max-w-6xl mx-auto w-full space-y-12">
                {skillCategories.map((category, categoryIndex) => (
                    <div key={categoryIndex} data-3d-skill-group className="space-y-6">
                        <h2 className="text-2xl font-semibold text-center text-[#e8390d]">
                            {category.title}
                        </h2>
                        <div className="flex flex-wrap gap-6 items-center justify-center">
                            {category.skills.map((skill, skillIndex) => (
                                <div key={skillIndex} data-3d-skill>
                                    <SkillCard {...skill} />
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
