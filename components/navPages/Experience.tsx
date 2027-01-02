const experiences = [
  {
    role: "Member of Technical Staff 2",
    company: "Tessell",
    duration: "Mar 2026 – Sep 2026",
    location: "Bangalore, India",
    logo: "/tessell.svg",
    logoBg: "bg-[#0b1026] border-[#0b1026]",
    responsibilities: [
      "Built AI agents that link incidents to deployments and prepare reliability reports for site reliability engineers and database administrators.",
      "Added approval checkpoints, dry runs and an audit trail to cloud runbooks. Execution resumes after AWS sign-in without losing completed steps.",
      "Kept chat responses streaming across navigation with server-sent events and secured integration credentials in the OS keychain.",
      "Built a cloud inventory browser with live scan progress and an interactive network map using React, TypeScript and Rust."
    ],
    technologies: ["AI Agents", "LLM APIs", "Human-in-the-Loop", "Streaming (SSE)", "React.js", "TypeScript", "Python", "Tauri", "Rust", "AWS", "Azure", "OAuth 2.0", "Zustand"],
    color: "from-orange-500 to-red-500"
  },
  {
    role: "Software Engineer",
    company: "Deloitte USI",
    duration: "Jul 2024 – Feb 2026",
    location: "Hyderabad, India",
    logo: "https://www.google.com/s2/favicons?domain=deloitte.com&sz=128",
    responsibilities: [
      "Developed full-stack modules for Henry Schein's healthcare suite, serving 1M+ customers across 300+ clinical solutions.",
      "Built and optimized Node.js/Express.js REST APIs with JWT-secured, HIPAA-ready authentication for healthcare data.",
      "Translated UI/UX wireframes into reusable React.js components (Hooks, Redux, Context API), cutting load times by 25%, development effort by 30% and new-developer onboarding time by 40%.",
      "Improved Core Web Vitals (LCP, FID, CLS) by 20% through performance monitoring, profiling and debugging.",
      "Received Applause and Spot Awards for innovation and client delivery."
    ],
    technologies: ["Node.js", "Express.js", "React.js", "Redux", "TypeScript", "JWT", "REST APIs", "Agile/Scrum"],
    color: "from-blue-500 to-cyan-500"
  },
  {
    role: "Software Developer Intern",
    company: "TetraTrion Technologies Pvt. Ltd.",
    duration: "Aug 2023 – Jul 2024",
    location: "Bhubaneswar, India",
    logo: "https://www.google.com/s2/favicons?domain=tetratrion.com&sz=128",
    logoBg: "bg-slate-900 border-slate-900",
    responsibilities: [
      "Developed client-facing dashboards for Digi Ubique's industrial clients, building Node.js REST APIs for React/ECharts UIs.",
      "Built reusable UI components and integrated RESTful APIs across multiple client projects."
    ],
    technologies: ["Node.js", "React.js", "Apache ECharts", "REST APIs"],
    color: "from-purple-500 to-pink-500"
  }
];

const education = [
  {
    degree: "Bachelor of Technology (B.Tech.)",
    institution: "National Institute of Technology, Durgapur",
    duration: "Sep 2020 – Apr 2024",
    location: "Durgapur, India",
    logo: "https://www.google.com/s2/favicons?domain=nitdgp.ac.in&sz=128",
    details: [
      "Graduated with a Bachelor of Technology degree",
      "Active participation in technical societies and student chapters"
    ],
    color: "from-green-500 to-emerald-500"
  },
  {
    degree: "12th (CBSE) – 90.8%",
    institution: "Jawahar Navodaya Vidyalaya, Purulia",
    duration: "2020",
    location: "Purulia, India",
    logo: null,
    details: [
      "Scored 90.8% in Class 12th CBSE Board Examinations",
      "Strong performance in Science and Mathematics"
    ],
    color: "from-orange-500 to-yellow-500"
  },
  {
    degree: "10th (CBSE) – 9.8 CGPA",
    institution: "Jawahar Navodaya Vidyalaya, Purulia",
    duration: "2018",
    location: "Purulia, India",
    logo: null,
    details: [
      "Achieved 9.8 CGPA in Class 10th CBSE Board Examinations",
      "Consistent academic excellence throughout schooling"
    ],
    color: "from-indigo-500 to-purple-500"
  }
];

const activities = [
  {
    role: "Web Development Head",
    organization: "Indian Society of Technical Education (ISTE) - Student's Chapter",
    institution: "National Institute of Technology, Durgapur",
    duration: "2021 – 2023",
    location: "Durgapur, India",
    logo: null,
    responsibilities: [
      "Led the web development team to design and maintain the official ISTE NIT Durgapur website",
      "Organized technical workshops and events to promote web development skills among students",
      "Collaborated with team members to implement modern web technologies and best practices",
      "Mentored junior students in web development and guided them on various projects"
    ],
    technologies: ["HTML", "CSS", "JavaScript", "React.js", "Web Design"],
    color: "from-teal-500 to-cyan-500"
  }
];

export default function Experience(){
  return <section className="wrap" id="experience">
    <div className="eyebrow">02 / Background</div>
    <h2>Work <em>experience</em></h2>
    {experiences.map((job,i)=><details key={job.company} open={i===0}>
      <summary><small>{job.duration}</small><h3>{job.company}</h3>{job.role}</summary>
      <ul>{job.responsibilities.map(line=><li key={line}>{line}</li>)}</ul>
    </details>)}
    <details><summary><small>Education</small><h3>NIT Durgapur</h3>Bachelor of Technology</summary>
      <ul>{education.map(e=><li key={e.duration}>{e.degree} · {e.institution} · {e.duration}</li>)}
      {activities.map(a=><li key={a.role}>{a.role} · {a.organization} · {a.duration}</li>)}</ul>
    </details>
  </section>
}
