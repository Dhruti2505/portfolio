import { basePath } from "../lib/basePath.ts";

export const profile = {
  name: "Dhruti Shah",
  firstName: "Dhruti",
  role: "Full Stack Developer",
  tagline: "I turn complex products into clear, fast web apps with React, Next.js and TypeScript, backed by Node.js, Express and MongoDB.",
  location: "Ahmedabad, Gujarat",
  email: "dhrutishah2505@gmail.com",
  linkedin: "https://www.linkedin.com/in/dhruti2510",
  cv: `${basePath}/Dhruti_Shah_Resume.pdf`,
  photo: `${basePath}/dhruti.png`,
};

export const navLinks = [
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

// Rotates in the hero headline after "I build".
export const builds = ["dashboards", "SaaS products", "real-time chat", "complex forms"];

export const stats = [
  { prefix: "", value: 6, suffix: "+", label: "Years of experience" },
  { prefix: "", value: 9, suffix: "", label: "Projects built" },
  { prefix: "$", value: 52, suffix: "M+", label: "Potential rebates on 1st Energy" },
  { prefix: "", value: 2, suffix: "×", label: "Employee of the Month" },
];

export const services = [
  {
    icon: "frontend",
    title: "Frontend Development",
    text: "Responsive React and Next.js interfaces in TypeScript, from complex multi-step forms to reusable component libraries.",
    href: "#projects",
    link: "See projects",
  },
  {
    icon: "dashboard",
    title: "Dashboards & Real-time",
    text: "Role-based dashboards, data tables and charts, plus live chat and notifications with Socket.IO.",
    href: "#skills",
    link: "See skills",
  },
  {
    icon: "backend",
    title: "Backend APIs",
    text: "REST APIs with Node.js, Express and MongoDB, from accounting modules to JWT auth, user roles and CI/CD pipelines.",
    href: "#experience",
    link: "See experience",
  },
] as const;

export const categories = ["All", "Energy", "SaaS", "Real-time", "Full Stack", "Esports", "Finance", "Food"] as const;
export type Category = (typeof categories)[number];

export type Project = {
  id: "energy" | "rebate" | "pmx" | "convo" | "hands" | "standoff" | "credix" | "vaghaar" | "pradip";
  name: string;
  kind: string;
  role: string;
  url?: string;
  categories: Category[];
  summary: string;
  highlights?: string[];
  tech: string[];
  metric?: string;
};

export const projects: Project[] = [
  {
    id: "credix",
    name: "Credix",
    kind: "Accounting software",
    role: "Full Stack",
    categories: ["Finance", "Full Stack"],
    summary: "Accounting software that keeps invoices, bills, payments and the ledger in one place.",
    highlights: [
      "React and Material UI screens for sales, purchases, expenses, bank reconciliation and reports",
      "Backend for invoices, bills and payments",
      "Core accounting modules: ledger, journal entries and chart of accounts",
      "Login with user roles and permissions to control who can access what",
    ],
    tech: ["React", "Material UI", "Redux Toolkit", "React Hook Form", "Node.js", "Express", "MongoDB"],
  },
  {
    id: "hands",
    name: "Local Hands",
    kind: "Local services marketplace",
    role: "Full Stack",
    url: "https://local-hands-frontend.vercel.app",
    categories: ["Full Stack"],
    summary: "Matches local tasks with workers, backed by a REST API across 12 modules.",
    highlights: [
      "JWT auth, refresh tokens, SMS/email OTP and rate limiting",
      "Fixed approval race conditions so a task can't go to two workers",
      "Next.js admin dashboard for users, tasks, tickets and content",
    ],
    tech: ["Node.js", "Express 5", "MongoDB", "Next.js 16"],
  },
  {
    id: "energy",
    name: "1st Energy",
    kind: "Energy rebate platform (VIC)",
    role: "Frontend",
    url: "https://app.rebatem8.com.au",
    categories: ["Energy", "SaaS"],
    summary: "Takes Victorian Energy Upgrades work from quote to installation, claim and payment.",
    highlights: [
      "Rebate calculator with postcode-based eligibility",
      "Jobs, quotes, rebates and invoices modules",
      "Access for 6 user roles, installer sign-off and ApexCharts dashboards",
    ],
    tech: ["React", "TypeScript", "RTK Query", "Tailwind CSS"],
    metric: "$52M+ in potential rebates",
  },
  {
    id: "rebate",
    name: "RebateM8",
    kind: "Rebate & job management (NSW)",
    role: "Frontend",
    url: "https://nsw.rebatem8.com.au",
    categories: ["Energy", "SaaS"],
    summary: "Runs jobs from creation and product selection through review and approval.",
    highlights: [
      "Core Job Management module",
      "Rebates, invoices, quotes, site inspection and audit with NMI/ABN compliance rules",
      "Signature capture, role-based route guards and CI/CD on Bitbucket Pipelines",
    ],
    tech: ["React 19", "TypeScript", "Redux Toolkit", "Formik"],
  },
  {
    id: "pmx",
    name: "PMX",
    kind: "Project management & hiring SaaS",
    role: "Frontend",
    url: "https://pmx.softwareco.com",
    categories: ["SaaS", "Real-time"],
    summary: "Combines Asana-style tasks with Jira-style sprints and epics in one workspace.",
    highlights: [
      "Kanban boards, Gantt timelines and sprint planning",
      "Real-time notifications and chat with Socket.IO",
      "Jira migration tool, hiring features and Google OAuth login",
    ],
    tech: ["React 18", "Redux Toolkit", "Ant Design", "Socket.IO"],
  },
  {
    id: "convo",
    name: "Convo",
    kind: "Multi-tenant real-time chat",
    role: "Frontend",
    url: "https://convo.softwareco.com",
    categories: ["SaaS", "Real-time"],
    summary: "Team messaging with channels, a rich-text composer, attachments and reactions.",
    highlights: [
      "Most of the platform's UI, built end to end",
      "Multi-tenant API handling with token refresh and HttpOnly-cookie auth",
      "Admin console, super-admin panel and Playwright end-to-end tests",
    ],
    tech: ["Next.js 16", "TypeScript", "Zustand", "Socket.IO"],
  },
  {
    id: "standoff",
    name: "STANDOFF",
    kind: "Esports tournament platform",
    role: "Frontend",
    url: "https://standofftournaments.com",
    categories: ["Esports"],
    summary: "Tournaments, matches and leaderboards with registration and infinite scroll.",
    highlights: [
      "Tournaments, Matches and Leaderboard modules",
      "OTP login, password reset and profile management",
      "Reusable Ant Design component library",
    ],
    tech: ["React 18", "Vite", "Redux Toolkit", "Ant Design"],
  },
  {
    id: "vaghaar",
    name: "Vaghaar",
    kind: "Restaurant website (UK)",
    role: "Full Stack",
    url: "https://vaghaar.co.uk/",
    categories: ["Food", "Full Stack"],
    summary: "Website for an Indian restaurant in the UK.",
    tech: ["React.js", "Redux", "PHP"],
  },
  {
    id: "pradip",
    name: "Pradip Sweets",
    kind: "Sweets shop website (London)",
    role: "Full Stack",
    url: "https://pradipsweets.co.uk/",
    categories: ["Food", "Full Stack"],
    summary: "Fully dynamic website for an Indian sweets and savouries shop in Harrow.",
    tech: ["React.js", "Redux", "PHP"],
  },
];

export const skillGroups = [
  { title: "Languages", items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"] },
  { title: "Frontend", items: ["React 18/19", "Next.js (App Router)", "Vite"] },
  { title: "Backend", items: ["Node.js", "Express", "MongoDB (Mongoose)", "JWT auth", "REST APIs"] },
  { title: "State & Data", items: ["Redux Toolkit", "RTK Query", "Axios", "Socket.IO"] },
  {
    title: "UI & Forms",
    items: ["Tailwind CSS", "Bootstrap", "Material UI", "shadcn/ui", "Ant Design", "Formik", "React Hook Form", "Zod"],
  },
  { title: "Tools & DevOps", items: ["Git", "Bitbucket Pipelines (CI/CD)", "AWS S3", "Vercel", "ApexCharts"] },
];

export const marqueeSkills = [
  "React", "Next.js", "TypeScript", "Node.js", "Express", "MongoDB", "Redux Toolkit", "Tailwind CSS", "Socket.IO", "Ant Design",
];

export const experience = [
  {
    company: "Software Co.",
    role: "Frontend Developer",
    period: "Mar 2023 – Present",
    points: [
      "Built frontends for 6 client and in-house products, including energy rebate, project management, real-time chat and esports platforms.",
      "Built a Node.js, Express and MongoDB REST API and set up CI/CD for dev, staging and production.",
      "Built the frontend for the 1st Energy rebate platforms (VIC & NSW), the company's highest-earning project.",
      "Built role-based access, complex forms, data tables and dashboards used by admins, installers and reviewers.",
      "Handled the company's marketing and social media, creating reels to promote its brand and products.",
    ],
  },
  {
    company: "Terminal Trend",
    role: "Junior Developer",
    period: "Dec 2020 – Feb 2023",
    points: [
      "Developed a B2B e-commerce web app and an advertising platform UI in React.js with Styled Components.",
      "Built a Scrabble Word Finder app with React.js, Redux and a Node.js API.",
    ],
  },
  {
    company: "Third Rock Techkno",
    role: "Intern",
    period: "Aug 2019 – 2020",
    points: ["Learned Angular and core JavaScript, and built a small Angular project."],
  },
];

export const award = {
  title: "Employee of the Month, twice",
  detail: "Software Co.",
  dates: "March 2023 and September 2024",
};

export const education = {
  degree: "B.E. in Information Technology",
  school: "Silver Oak College of Engineering & Technology (GTU)",
  detail: "SPI 9.20",
  period: "2016 – 2020",
};

export const about = [
  "I'm a full stack developer with 6+ years of experience building production web apps. I know React, Next.js and TypeScript in depth, and I've delivered large SaaS products, including energy rebate platforms for the Australian market.",
  "On the backend I work with Node.js, Express and MongoDB, and I've worked full stack on Credix (accounting software) and Local Hands (a services marketplace). I like the hard parts: long forms, role-based access, dashboards and real-time features. I've also created reels and social content for Software Co.",
];

export const process = [
  {
    icon: "understand",
    title: "Understand",
    text: "I start with who will use it: the roles, the rules and the data behind each screen.",
  },
  {
    icon: "build",
    title: "Build",
    text: "I build typed, reusable components, then connect the forms, dashboards and live features to your API.",
  },
  {
    icon: "ship",
    title: "Ship",
    text: "I set up CI/CD for dev, staging and production, so each release goes out the same way.",
  },
] as const;

export const faqs = [
  {
    question: "What kind of products do you build?",
    answer: "Mostly SaaS. Recent work covers energy rebates, project management and hiring, real-time chat, accounting software, a local services marketplace and an esports platform.",
  },
  {
    question: "Do you work on the backend too?",
    answer: "Yes, I'm a full stack developer. With Node.js, Express and MongoDB, I built the backend for Credix's invoices, payments and ledger, and the Local Hands REST API across 12 modules.",
  },
  {
    question: "Can you add real-time features?",
    answer: "Yes. I've built live chat and notifications with Socket.IO for PMX and Convo.",
  },
  {
    question: "Have you worked on products for other countries?",
    answer: "Yes. 1st Energy and RebateM8 are used in Australia, for the Victoria and NSW energy schemes.",
  },
  {
    question: "How do we get started?",
    answer: "Send me a message with the form below, or find me on LinkedIn. A few lines about what you need is enough.",
  },
];

export const pip = {
  greeting: "Hi, I'm Pip! I escaped from Dhruti's dress. Ask me about Dhruti's work.",
  questions: [
    "What are Dhruti's skills?",
    "What has Dhruti built?",
    "How much experience does Dhruti have?",
    "How does Dhruti work?",
    "How do I contact Dhruti?",
    "What can I try on this site?",
  ],
  siteTips: [
    "Hover over a project cover. Each one plays its own little scene.",
    "On a computer, try Inspect this page to see how it's built.",
    "The sun and moon button switches between pink and plum.",
  ],
};
