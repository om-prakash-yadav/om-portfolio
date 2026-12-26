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
export type Project = { summary?: string; videos?: string[]; captions?: string[]; title: string; category: Category; subtitle: string; description: string; images: string[]; stack: string[]; mobile?: boolean; github?: string; live?: string; liveLabel?: string; tone: string };
export const projects: Project[] = [
  {
    title: "DockMind", subtitle: "AI receiving assistant · Mobile", category: "AI & Cloud",
    description: "Photograph a delivery note, even offline. A vision model reads the note, Java checks quantities against the purchase order, and the receiving clerk confirms or disputes the delivery.",
    images: [], stack: ["React Native","Expo","Spring Boot","Java","Groq Vision"],github:"https://github.com/om-prakash-yadav/DockMind",tone:"aqua"
  },
  { title: "AI CloudOps", summary: "Explore cloud resources, trace dependencies and query infrastructure in plain English.", category: "AI & Cloud", subtitle: "Tessell · Desktop application", description: "An AI-powered AWS and Azure cloud operations desktop app. I owned onboarding and profile discovery, the Cloud Estate browser and interactive network topology, OAuth integrations, and step-by-step runbook execution. Users can ask questions against live and synced cloud resources.", images: ["/cloudops/topology.webp","/cloudops/resources.webp","/cloudops/chat.webp"], captions: ["Explore resource dependencies","Inspect Lambda functions","List S3 buckets by region"], stack: ["React", "TypeScript", "Tauri", "Rust", "Python", "AWS"], tone: "aqua" },
  {
    title: "DevClip", summary: "Paste from clipboard history and rewrite selected text without switching apps.", subtitle: "Windows clipboard manager", category: "Open source",
    description: "Search local clipboard history, paste multiple clips into a draft and rewrite selected text in place. I built the desktop bar with React and a Rust backend using SQLite.",
    images: [], videos: ["/devclip-paste.mp4","/devclip-rewrite.mp4"], captions: ["Quick paste","Rewrite"],
    stack: ["Tauri 2","Rust","React","TypeScript","SQLite"],
    live: "https://devclip-two.vercel.app/", liveLabel: "Product tour",
    github: "https://github.com/om-prakash-yadav/devclip", tone:"blue"
  },
  { title: "Henry Schein GEP", category: "Full-stack", subtitle: "Deloitte USI · Enterprise healthcare", description: "Built and optimized full-stack modules for the healthcare suite, including JWT-secured REST APIs and reusable React components. Improvements helped cut load times by 25% and new-developer onboarding time by 40%. Recognized with Applause and Spot Awards.", images: [], captions: [], stack: ["React", "Redux", "Node.js", "Express", "JWT"], tone: "blue" },
  {
    title:"Cube", summary:"Explore video profiles and see how shared interests turn into a match.", category:"Frontend", subtitle:"Video dating · Product website",
    description:"A product website for a video-first dating app. Visitors can explore short video profiles, see how matching works and join the beta waitlist.",
    images: ["/cube-hero.jpg"], captions: ["Cube homepage · Match preview"],
    stack:["Next.js","Responsive design","Video"],live:"https://cube-pi.vercel.app/",liveLabel:"Visit Cube",tone:"peach"
  },
  {
    title: "Rook’s Move", summary: "Race another player across an 8 × 8 board in a real-time strategy game.", category:"Frontend", subtitle:"Real-time multiplayer · Web game",
    description:"Two players race a rook to the bottom-left corner of an 8 × 8 board. I built the frontend with Phaser for gameplay, Redux for shared UI state and Socket.IO for live moves.",
    images: ["/rook-banner.svg"], captions: ["Rook’s Move · README artwork"],stack:["React","Phaser 3","Redux","Socket.IO"],github:"https://github.com/om-prakash-yadav/rook-move-frontend",live:"https://rook-move-frontend.vercel.app/",liveLabel:"Open game",tone:"violet"
  },
  {
    title:"ResuMake", summary:"Build a resume with live previews, AI-assisted edits and PDF export.",category:"Full-stack",subtitle:"AI resume builder · Web app",
    description:"Draft a resume with a live preview, use Groq to refine experience bullets and export a PDF. The editor keeps the document in view while you change sections.",
    images:["/resumake-hero.jpg"], captions:["Choose AI assistance or start from scratch"],stack:["Next.js","Tailwind CSS","Groq","PDF export"],github:"https://github.com/om-prakash-yadav/resume-maker",live:"https://resumake-one.vercel.app/",liveLabel:"Open builder",tone:"blue"
  },
  { title: "Liquid Glass Nav", summary: "Add animated navigation, badges and haptic feedback to Flutter apps.", category: "Open source", subtitle: "Flutter package · pub.dev", description: "A customizable glassmorphism bottom navigation package with animation variants, haptic feedback and badge support.", images: ["https://raw.githubusercontent.com/om-prakash-yadav/liquid-glass-navigation/main/screenshots/badges.png"], captions: ["Navigation with unread badges"], stack: ["Flutter", "Dart"], github: "https://github.com/om-prakash-yadav/liquid-glass-navigation", live: "https://pub.dev/packages/liquid_glass_nav", liveLabel: "pub.dev", mobile: true, tone: "violet" },
  { title: "Passion Browser", summary: "Browse with built-in ad blocking and switch between light and dark themes.", category: "Open source", subtitle: "Flutter · Web browser", description: "A feature-rich browser with built-in ad blocking and Material Design 3, including dark and light themes.", images: ["https://raw.githubusercontent.com/om-prakash-yadav/passion-browser/main/.github/assets/home%20page.jpg"], captions: ["Search or open a favorite"], stack: ["Flutter", "Dart"], github: "https://github.com/om-prakash-yadav/passion-browser", live: "https://github.com/om-prakash-yadav/passion-browser/releases/tag/1.0.0", liveLabel: "Release", mobile: true, tone: "green" },
  { title: "Hospital Management", summary: "Find doctors, book appointments and view medical reports.", category: "Full-stack", subtitle: "MERN application", description: "A full-stack hospital management application with appointment scheduling, online medical reports, doctor information and JWT authentication.", images: ["https://user-images.githubusercontent.com/100460788/215819662-c8a1ca12-d7f3-465b-b0dd-22f6361777ae.png","https://user-images.githubusercontent.com/100460788/215819655-f6bba72e-2fb0-4487-af0c-cc692c86cfa1.png","https://user-images.githubusercontent.com/100460788/215819675-274806ae-eb74-4ac0-bce4-51c9ede2bc7f.png"], captions: ["Book an appointment","Browse doctors","Read a health report"], stack: ["React", "Redux", "Node.js", "Express", "MongoDB", "JWT"], github: "https://github.com/om-prakash-yadav/Hospital-Management-System-User-Side", live: "https://hospital-management-system-user-sid.vercel.app/", tone: "green" },
  { title: "Homekich", summary: "Discover home chefs, order meals and track deliveries.", category: "Mobile", subtitle: "Home-cooked food delivery", description: "A Flutter application connecting local home chefs with food lovers, with ordering, tracking and payment workflows.", images: ["/homekich/1.png"], captions: ["Browse dishes and cuisines"], stack: ["Flutter", "Dart", "REST APIs"], live: "https://www.homekich.com/", liveLabel: "Product site", mobile: true, tone: "peach" },
  { title: "Wikolo", summary: "Find roommates, browse local listings and message other students.", category: "Mobile", subtitle: "Social platform", description: "A Flutter social application with feeds, marketplace, roommate discovery and messaging. Developed responsive UI, custom animations, API integration and optimized image loading.", images: ["/wikolo/No-1.png"], captions: ["Browse the social feed"], stack: ["Flutter", "Dart", "GetStream", "REST APIs"], live: "https://wikolo.com/", liveLabel: "Product site", mobile: true, tone: "violet" }
];

export const skills = [
  { title: "AI & agentic systems", note: "LLM-powered product workflows", items: ["Python", "LangChain", "LangGraph", "RAG", "Vector search", "Tool calling", "MCP", "OpenAI", "Azure OpenAI", "Claude", "Hugging Face", "LangSmith", "Langfuse", "LLM evaluation", "Guardrails"] },
  { title: "Frontend engineering", note: "Performant interfaces and visualization", items: ["React", "Next.js", "Angular", "TypeScript", "JavaScript", "Redux", "Tailwind CSS", "Material UI", "Ant Design", "Apache ECharts", "HTML", "CSS", "Bootstrap", "Sass", "Styled Components"] },
  { title: "Backend & data", note: "APIs, services and persistence", items: ["FastAPI", "Node.js", "Express", "Java", "Spring Boot", "Flask", "Django", "REST APIs", "PostgreSQL", "MongoDB", "Redis", "Mongoose"] },
  { title: "Cloud & delivery", note: "Cloud operations and developer tooling", items: ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "Linux", "Git", "Jest", "Pytest", "JUnit", "Vite", "Webpack"] },
  { title: "Mobile & desktop", note: "Cross-platform applications", items: ["Flutter", "Dart", "React Native", "Tauri", "Rust"] }
];
