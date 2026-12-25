export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "Full-Stack Web" | "AI & Automation" | "IT & Networking";
  status: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  previewAccent: string;
  liveUrl?: string;
  githubUrl?: string;
}

export const PROFILE = {
  name: "Muhammad Muiz",
  headline:
    "IT Support Certified | BSIT Student at SMIU | Building Skills in Networking (CCNA) & Cybersecurity",
  location: "Karachi Division, Sindh, Pakistan",
  email: "muiz567489@gmail.com",
  linkedin: "https://www.linkedin.com/in/muhammad-muiz-510103322",
  linkedinDisplay: "linkedin.com/in/muhammad-muiz-510103322",
  careerGoal:
    "Seeking entry-level IT Support / Help Desk opportunities to apply hands-on hardware, OS troubleshooting, and networking skills while growing within a professional team.",
  summary: [
    "I am a BS Information Technology (BSIT) student at Sindh Madressatul Islam University (SMIU), with a strong focus on IT Support, Computer Networking, and emerging web & AI technologies.",
    "I have completed a 6-month IT Support Engineer training programme from Saylani IT Training Programme, where I developed foundational knowledge of computer hardware, software troubleshooting, operating systems, and help desk support.",
    "Currently, I am pursuing CCNA and Vibe Engineering with AI Agent courses at Saylani to deepen my networking expertise and build practical full-stack and AI-assisted applications.",
  ],
  aboutHighlights: [
    {
      label: "Education",
      title: "BS Information Technology",
      detail: "Sindh Madressatul Islam University (SMIU) · Feb 2023 – Mar 2027",
    },
    {
      label: "Certification",
      title: "IT Support Engineer",
      detail: "6-Month Training Programme · Saylani IT Training Programme",
    },
    {
      label: "Current Focus",
      title: "CCNA & AI Engineering",
      detail: "Routing, switching, cybersecurity fundamentals & AI agent workflows",
    },
    {
      label: "Career Target",
      title: "IT Support / Help Desk",
      detail: "Entry-level roles supporting users, workstations, and networks",
    },
  ],
  skillGroups: [
    {
      id: "programming",
      title: "Programming Languages",
      description:
        "Core languages used for building web interfaces, APIs, and automation scripts.",
      skills: ["JavaScript (ES6+)", "TypeScript", "HTML5 & CSS3", "SQL"],
    },
    {
      id: "frontend",
      title: "Frontend Development",
      description:
        "Responsive, accessible user interfaces with modern React and utility CSS.",
      skills: [
        "Next.js 15 (App Router)",
        "React 19",
        "Tailwind CSS",
        "Responsive UI Design",
      ],
    },
    {
      id: "backend",
      title: "Backend Development",
      description:
        "Server-side API routes, input validation, and secure AI service integrations.",
      skills: [
        "Next.js API Routes",
        "RESTful Endpoints",
        "OpenRouter AI Integration",
        "Server-Side Validation",
      ],
    },
    {
      id: "database",
      title: "Database Management",
      description:
        "Relational schema design, persistent storage, and Row Level Security.",
      skills: [
        "Supabase",
        "PostgreSQL",
        "Row Level Security (RLS)",
        "SQL Schema Design",
      ],
    },
    {
      id: "networking",
      title: "Networking",
      description:
        "Structured networking fundamentals and active CCNA certification coursework.",
      skills: [
        "CCNA (In Progress)",
        "TCP/IP & Subnetting",
        "Routing & Switching Basics",
        "Cybersecurity Fundamentals",
      ],
    },
    {
      id: "it-support",
      title: "IT Support Tools",
      description:
        "Hands-on diagnostics, hardware maintenance, and end-user help desk support.",
      skills: [
        "IT Hardware Support",
        "Help Desk Troubleshooting",
        "Software Installation & Config",
        "Workstation & Peripheral Setup",
      ],
    },
    {
      id: "os",
      title: "Operating Systems",
      description:
        "OS installation, system diagnostics, and day-to-day troubleshooting.",
      skills: [
        "Windows 10 / 11 Administration",
        "OS Troubleshooting & Recovery",
        "System Updates & Drivers",
        "CLI / PowerShell Basics",
      ],
    },
  ] satisfies SkillGroup[],
  projects: [
    {
      id: "portfolio-ai-assistant",
      title: "IT Portfolio & Grounded AI Assistant",
      category: "AI & Automation",
      status: "Live Production Build",
      summary:
        "Personal portfolio built with Next.js 15, React 19, and Tailwind CSS featuring a server-side OpenRouter AI assistant grounded in verified profile data and a Supabase-backed contact pipeline.",
      highlights: [
        "Server-side /api/chat endpoint using OpenRouter with strict system-prompt grounding and input validation.",
        "Persistent contact form backed by Supabase PostgreSQL (portfolio_messages) with RLS policies.",
        "Responsive dark/light UI with accessible keyboard navigation and downloadable resume.",
      ],
      technologies: [
        "Next.js 15",
        "React 19",
        "Tailwind CSS",
        "OpenRouter API",
        "Supabase",
      ],
      previewAccent: "from-sky-600/20 via-cyan-500/10 to-slate-900/5",
      liveUrl: "#top",
    },
    {
      id: "kanban-task-board",
      title: "Kanban Task Management Board",
      category: "Full-Stack Web",
      status: "Supabase Integrated",
      summary:
        "Full-stack task organization board connected to Supabase PostgreSQL for persistent board and task state management across workflows.",
      highlights: [
        "Structured board and task persistence powered by Supabase.",
        "Clean column-based workflow designed for tracking daily tasks and progress.",
        "Built with modern JavaScript and React component architecture.",
      ],
      technologies: ["React", "JavaScript", "Supabase", "PostgreSQL"],
      previewAccent: "from-emerald-600/20 via-teal-500/10 to-slate-900/5",
    },
    {
      id: "it-support-networking-labs",
      title: "IT Support & CCNA Networking Lab Track",
      category: "IT & Networking",
      status: "Saylani Training & Labs",
      summary:
        "Hands-on technical labs covering hardware diagnostics, Windows OS troubleshooting, help desk ticketing workflows, and CCNA routing & switching fundamentals.",
      highlights: [
        "Completed 6-month IT Support Engineer training programme at Saylani IT Training Programme.",
        "Active CCNA coursework covering IP addressing, subnetting, and network troubleshooting.",
        "Practical experience diagnosing software, driver, and peripheral issues.",
      ],
      technologies: [
        "IT Hardware",
        "Windows OS",
        "CCNA Networking",
        "Help Desk Support",
      ],
      previewAccent: "from-amber-500/20 via-orange-500/10 to-slate-900/5",
    },
  ] satisfies ProjectItem[],
  education: [
    {
      institution: "Sindh Madressatul Islam University (SMIU)",
      program: "Bachelor of Science (BS), Information Technology",
      period: "February 2023 – March 2027",
      status: "In Progress",
      details:
        "Undergraduate studies in Information Technology with focus on IT support, computer networking, and emerging technologies.",
    },
    {
      institution: "Saylani IT Training Programme",
      program: "IT Support Engineer (6-Month Training Programme)",
      period: "Completed",
      status: "Certified",
      details:
        "Foundational training in computer hardware, software troubleshooting, operating systems, and help desk support.",
    },
    {
      institution: "Saylani IT Training Programme",
      program: "CCNA & Vibe Engineering with AI Agent",
      period: "Currently Pursuing",
      status: "Active Coursework",
      details:
        "Expanding practical computer networking skills through CCNA while exploring modern AI agent engineering.",
    },
  ],
  starterPrompts: [
    "What are Muhammad's core IT skills?",
    "Tell me about his education and certifications.",
    "What is he currently learning?",
    "How can I contact Muhammad?",
  ],
} as const;
