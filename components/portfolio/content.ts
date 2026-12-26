export const profile = {
  name: "Om Prakash Yadav",
  email: "omprakashnitdgp@gmail.com",
  github: "https://github.com/om-prakash-yadav",
  linkedin: "https://www.linkedin.com/in/omprakash-nitdgp/",
  location: "Bengaluru, India",
  resume: "/resume.pdf",
};

export const experience = [
  {
    company: "Tessell", role: "Member of Technical Staff 2", dates: "Mar 2026 – Sep 2026", location: "Bengaluru, India",
    summary: "Built production AI features and cloud workflows for a desktop application spanning 28 AWS services.",
    highlights: [
      "Designed multi-step AI agents for SRE and DBA workflows, including incident linkage, deployment tracking and reliability reports.",
      "Delivered human-in-the-loop runbook execution with gated approvals, parameter editing, retry, dry runs and auditable history.",
      "Built streaming knowledge-base chat over SSE and OAuth integrations with GitHub, Drive, Jira, Linear and Slack; secured tokens in the OS keychain.",
      "Owned onboarding, cloud-profile discovery, bundled Python runtime and interactive Cloud Estate topology with live scanning and filters.",
      "Ranked #1 for Most Ships to Production and 3rd overall in a company-wide hackathon; contributed to the design system and automated testing."
    ], stack: ["React", "TypeScript", "Rust", "Tauri", "Python", "AWS", "AI agents", "SSE"],
  },
  {
    company: "Deloitte USI", role: "Software Engineer", dates: "Jul 2024 – Feb 2026", location: "Hyderabad, India",
    summary: "Developed full-stack modules for Henry Schein's enterprise healthcare platform.",
    highlights: [
      "Developed REST APIs and JWT-secured authentication for healthcare workflows.",
      "Built reusable React components, reducing load times by 25% and development effort by 30%.",
      "Improved Core Web Vitals by 20% through performance monitoring, profiling and debugging.",
      "Received the Applause Award and Spot Award for innovation and client delivery."
    ], stack: ["React", "TypeScript", "Redux", "Node.js", "Express", "REST APIs", "JWT"],
  },
  {
    company: "TetraTrion Technologies", role: "Software Developer Intern", dates: "Aug 2023 – Jul 2024", location: "Bhubaneswar, India",
    summary: "Developed client-facing industrial analytics dashboards for Digi Ubique.",
    highlights: [
      "Built seven manufacturing dashboards using React and Apache ECharts for defect analysis across assembly lines.",
      "Developed Node.js REST APIs and reusable UI components, and integrated Azure-hosted backends."
    ], stack: ["React", "Next.js", "Node.js", "Apache ECharts", "Azure"],
  }
];

export type Category = "AI & Cloud" | "Full-stack" | "Mobile" | "Open source" | "Frontend";
export type Project = { captions?: string[]; title: string; category: Category; subtitle: string; description: string; images: string[]; stack: string[]; mobile?: boolean; github?: string; live?: string; liveLabel?: string; tone: string };
const devAssets = "https://raw.githubusercontent.com/om-prakash-yadav/devclip/main/docs/images/";
export const devclip: Project = {
  title: "DevClip", subtitle: "Windows 10 & 11 · Desktop productivity", category: "Open source",
  description: "I built a desktop bar that keeps recent clips a click away. A Rust backend stores searchable history in SQLite. The app previews a clip and checks the destination before pasting. Optional AI actions can rewrite selected text or explain a screen region you choose to share.",
  captions: ["Overview","Quick paste","History","AI actions","Ask Screen","Secret guard"],
  images: ["hero","hover","palette","ai-actions","ask-screen","secret-guard"].map(name => devAssets + name + ".png"),
  stack: ["Tauri 2","Rust","React","TypeScript","SQLite"],
  live: "https://devclip-two.vercel.app/", liveLabel: "Interactive tour",
  github: "https://github.com/om-prakash-yadav/devclip", tone:"blue"
};
const notes = "https://raw.githubusercontent.com/om-prakash-yadav/DockMind/main/kit/delivery-notes/";
export const projects: Project[] = [
  {
    title: "DockMind", subtitle: "AI receiving assistant · Mobile", category: "AI & Cloud",
    description: "Photograph a delivery note, even offline. A vision model reads the note, Java checks quantities against the purchase order, and the receiving clerk confirms or disputes the delivery. The sample order below shows how two deliveries add up.",
    images: [notes+"note-2-short.png",notes+"note-4-followup.png",notes+"note-3-messy.png"],
    captions: ["First delivery · 72 of 80 kg of salmon arrived. The clerk can flag the missing 8 kg.", "Follow-up · The remaining 8 kg brings the total to 80 kg after confirmation.", "Unclear handwriting · The clerk selects the purchase order manually."],
    stack: ["React Native","Expo","Spring Boot","Java","Groq Vision"],github:"https://github.com/om-prakash-yadav/DockMind",tone:"aqua"
  },
  { title: "AI CloudOps", category: "AI & Cloud", subtitle: "Tessell · Desktop application", description: "An AI-powered AWS and Azure cloud operations desktop app. I owned onboarding and profile discovery, the Cloud Estate browser and interactive network topology, OAuth integrations, and step-by-step runbook execution. Users can ask questions against live and synced cloud resources.", images: ["/cloudops/topology.webp", "/cloudops/estate.webp", "/cloudops/home.webp", "/cloudops/resources.webp", "/cloudops/chat.webp"], stack: ["React", "TypeScript", "Tauri", "Rust", "Python", "AWS"], tone: "aqua" },
  { title: "Henry Schein GEP", category: "Full-stack", subtitle: "Deloitte USI · Enterprise healthcare", description: "Built and optimized full-stack modules for the healthcare suite, including JWT-secured REST APIs and reusable React components. Improvements helped cut load times by 25% and new-developer onboarding time by 40%. Recognized with Applause and Spot Awards.", images: ["/henry-schein.png"], stack: ["React", "Redux", "Node.js", "Express", "JWT"], tone: "blue" },
  {
    title:"Cube", category:"Frontend", subtitle:"Video dating · Product website",
    description:"A product website for a video-first dating app. Visitors can explore short video profiles, see how matching works and join the beta waitlist.",
    images:["https://cube-pi.vercel.app/home/1.png","https://cube-pi.vercel.app/home/2.png","https://cube-pi.vercel.app/home/sec3/4.png","https://cube-pi.vercel.app/home/sec3/6.png"],
    stack:["Next.js","Responsive design","Video"],live:"https://cube-pi.vercel.app/",liveLabel:"Visit Cube",tone:"peach"
  },
  {
    title:"Rook’s Move", category:"Frontend", subtitle:"Real-time multiplayer · Web game",
    description:"Two players race a rook to the bottom-left corner of an 8 × 8 board. I built the frontend with Phaser for gameplay, Redux for shared UI state and Socket.IO for live moves.",
    images:["https://rook-move-frontend.vercel.app/assets/banner.svg"],stack:["React","Phaser 3","Redux","Socket.IO"],github:"https://github.com/om-prakash-yadav/rook-move-frontend",live:"https://rook-move-frontend.vercel.app/",liveLabel:"Open game",tone:"violet"
  },
  {
    title:"ResuMake",category:"Full-stack",subtitle:"AI resume builder · Web app",
    description:"Draft a resume with a live preview, use Groq to refine experience bullets and export a PDF. The editor keeps the document in view while you change sections.",
    images:[],stack:["Next.js","Tailwind CSS","Groq","PDF export"],github:"https://github.com/om-prakash-yadav/resume-maker",live:"https://resumake-one.vercel.app/",liveLabel:"Open builder",tone:"blue"
  },
  { title: "Liquid Glass Nav", category: "Open source", subtitle: "Flutter package · pub.dev", description: "A customizable glassmorphism bottom navigation package with animation variants, haptic feedback and badge support.", images: ["https://raw.githubusercontent.com/om-prakash-yadav/liquid-glass-navigation/main/screenshots/badges.png", "https://raw.githubusercontent.com/om-prakash-yadav/liquid-glass-navigation/main/screenshots/gradient.png", "https://raw.githubusercontent.com/om-prakash-yadav/liquid-glass-navigation/main/screenshots/minimal.png"], stack: ["Flutter", "Dart"], github: "https://github.com/om-prakash-yadav/liquid-glass-navigation", live: "https://pub.dev/packages/liquid_glass_nav", liveLabel: "pub.dev", mobile: true, tone: "violet" },
  { title: "Passion Browser", category: "Open source", subtitle: "Flutter · Web browser", description: "A feature-rich browser with built-in ad blocking and Material Design 3, including dark and light themes.", images: ["https://raw.githubusercontent.com/om-prakash-yadav/passion-browser/main/.github/assets/home%20page.jpg", "https://raw.githubusercontent.com/om-prakash-yadav/passion-browser/main/.github/assets/light%20theme%20of%20home%20page.jpg", "https://raw.githubusercontent.com/om-prakash-yadav/passion-browser/main/.github/assets/App%20mode.jpg", "https://raw.githubusercontent.com/om-prakash-yadav/passion-browser/main/.github/assets/quick%20menu.jpg", "https://raw.githubusercontent.com/om-prakash-yadav/passion-browser/main/.github/assets/settings.jpg"], stack: ["Flutter", "Dart"], github: "https://github.com/om-prakash-yadav/passion-browser", live: "https://github.com/om-prakash-yadav/passion-browser/releases/tag/1.0.0", liveLabel: "Release", mobile: true, tone: "green" },
  { title: "Hospital Management", category: "Full-stack", subtitle: "MERN application", description: "A full-stack hospital management application with appointment scheduling, online medical reports, doctor information and JWT authentication.", images: ["https://user-images.githubusercontent.com/100460788/215819644-9abea62e-87aa-4fc9-9dbb-2dec52ea1c65.png", "https://user-images.githubusercontent.com/100460788/215819655-f6bba72e-2fb0-4487-af0c-cc692c86cfa1.png", "https://user-images.githubusercontent.com/100460788/215819662-c8a1ca12-d7f3-465b-b0dd-22f6361777ae.png", "https://user-images.githubusercontent.com/100460788/215819659-ddf130ff-97b1-4a22-9f2b-0d561cff2630.png", "https://user-images.githubusercontent.com/100460788/215819675-274806ae-eb74-4ac0-bce4-51c9ede2bc7f.png", "https://user-images.githubusercontent.com/100460788/215819668-9e12eb1b-412f-4f27-b4ee-0eb807a19d2a.png"], stack: ["React", "Redux", "Node.js", "Express", "MongoDB", "JWT"], github: "https://github.com/om-prakash-yadav/Hospital-Management-System-User-Side", live: "https://hospital-management-system-user-sid.vercel.app/", tone: "green" },
  { title: "Homekich", category: "Mobile", subtitle: "Home-cooked food delivery", description: "A Flutter application connecting local home chefs with food lovers, with ordering, tracking and payment workflows.", images: ["/homekich/1.png", "/homekich/2.png", "/homekich/3.png", "/homekich/4.png", "/homekich/5.png", "/homekich/6.png"], stack: ["Flutter", "Dart", "REST APIs"], live: "https://www.homekich.com/", liveLabel: "Product site", mobile: true, tone: "peach" },
  { title: "Wikolo", category: "Mobile", subtitle: "Social platform", description: "A Flutter social application with feeds, marketplace, roommate discovery and messaging. Developed responsive UI, custom animations, API integration and optimized image loading.", images: ["/wikolo/No-1.png", "/wikolo/No-2.png", "/wikolo/No-3.png", "/wikolo/No-4.png", "/wikolo/No-6.png", "/wikolo/15.png"], stack: ["Flutter", "Dart", "GetStream", "REST APIs"], live: "https://wikolo.com/", liveLabel: "Product site", mobile: true, tone: "violet" }
];

export const skills = [
  { title: "AI & agentic systems", note: "LLM-powered product workflows", items: ["Python", "LangChain", "LangGraph", "RAG", "Vector search", "Tool calling", "MCP", "OpenAI", "Azure OpenAI", "Claude", "Hugging Face", "LangSmith", "Langfuse", "LLM evaluation", "Guardrails"] },
  { title: "Frontend engineering", note: "Performant interfaces and visualization", items: ["React", "Next.js", "Angular", "TypeScript", "JavaScript", "Redux", "Tailwind CSS", "Material UI", "Ant Design", "Apache ECharts", "HTML", "CSS", "Bootstrap", "Sass", "Styled Components"] },
  { title: "Backend & data", note: "APIs, services and persistence", items: ["FastAPI", "Node.js", "Express", "Java", "Spring Boot", "Flask", "Django", "REST APIs", "PostgreSQL", "MongoDB", "Redis", "Mongoose"] },
  { title: "Cloud & delivery", note: "Cloud operations and developer tooling", items: ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "Linux", "Git", "Jest", "Pytest", "JUnit", "Vite", "Webpack"] },
  { title: "Mobile & desktop", note: "Cross-platform applications", items: ["Flutter", "Dart", "React Native", "Tauri", "Rust"] }
];
