import {
  about, award, education, experience, faqs, pip, process, profile, projects, services, skillGroups, stats,
  type Category,
} from "../data/portfolio.ts";

export type Topic =
  | "greeting" | "thanks" | "pip" | "about" | "skills" | "skill" | "unlisted" | "projects" | "project" | "company"
  | "experience" | "education" | "award" | "services" | "process" | "contact" | "location" | "cv" | "backend"
  | "realtime" | "countries" | "site" | "private" | "unknown";

export type Answer = {
  topic: Topic;
  text: string;
  items?: string[];
  link?: { label: string; href: string };
};

const { firstName } = profile;
const contactLink = { label: `Message ${firstName}`, href: "#contact" };

// Phrases are matched as whole words; a trailing * also matches longer endings.
const PRIVATE = [
  "salary", "ctc", "pay", "paid", "rate", "rates", "price*", "pricing", "cost*", "charge*", "budget", "earn*", "how much is", "how much would", "how much will", "how much for", "how much do you make", "how much does dhruti make", "notice", "looking for a",
  "available", "availability", "joining", "join us", "join our", "join my", "can join", "can you join", "can dhruti join", "remote*", "relocat*", "freelanc*", "part time", "open to", "age", "how old",
  "birthday", "born", "married", "boyfriend", "husband", "family", "religion", "hobby", "hobbies", "home address",
];

// Common skills that are not on the profile, so Pip can say so instead of guessing.
const UNLISTED: Record<string, string[]> = {
  "React Native": ["react native"],
  Python: ["python", "django"],
  Java: ["java", "spring boot"],
  "C# / .NET": ["c#", "net", "dotnet"],
  Laravel: ["laravel"],
  Vue: ["vue", "vuejs", "vue js"],
  Svelte: ["svelte"],
  Flutter: ["flutter"],
  Swift: ["swift"],
  Kotlin: ["kotlin"],
  Go: ["golang"],
  GraphQL: ["graphql"],
  SQL: ["sql", "mysql", "postgres*"],
  Docker: ["docker"],
  Kubernetes: ["kubernetes"],
  Figma: ["figma"],
  WordPress: ["wordpress"],
};

// Each key is spelled as it appears in the profile text, because that text is searched for it.
const SKILLS: Record<string, string[]> = {
  "React Hook Form": ["react hook form", "hook form"],
  React: ["react", "reactjs", "react js"],
  "Next.js": ["next js", "nextjs"],
  TypeScript: ["typescript", "ts"],
  JavaScript: ["javascript", "js"],
  HTML5: ["html", "html5"],
  CSS3: ["css", "css3"],
  Vite: ["vite"],
  Redux: ["redux"],
  "RTK Query": ["rtk"],
  Axios: ["axios"],
  "Socket.IO": ["socket io", "socket", "sockets", "socketio", "websocket*"],
  "Tailwind CSS": ["tailwind", "tailwindcss"],
  Bootstrap: ["bootstrap"],
  "Material UI": ["material ui", "mui"],
  "shadcn/ui": ["shadcn"],
  "Ant Design": ["ant design", "antd"],
  Formik: ["formik"],
  Zod: ["zod"],
  "Node.js": ["node", "nodejs", "node js"],
  Express: ["express", "expressjs"],
  PHP: ["php"],
  MongoDB: ["mongo", "mongodb", "mongoose"],
  JWT: ["jwt"],
  Git: ["git"],
  "CI/CD": ["ci cd", "cicd", "bitbucket", "pipeline*"],
  "AWS S3": ["aws", "s3"],
  Vercel: ["vercel"],
  ApexCharts: ["apexcharts", "charts"],
  Zustand: ["zustand"],
  Playwright: ["playwright", "testing", "e2e"],
  Angular: ["angular"],
  "Styled Components": ["styled components"],
};

const PROJECT_NAMES: Record<(typeof projects)[number]["id"], string[]> = {
  energy: ["1st energy", "first energy"],
  rebate: ["rebatem8", "rebate m8", "rebatemate"],
  pmx: ["pmx"],
  convo: ["convo"],
  hands: ["local hands", "localhands"],
  standoff: ["standoff"],
  credix: ["credix", "crediks", "credik"],
  vaghaar: ["vaghaar", "vaghar"],
  pradip: ["pradip"],
};

const PROJECT_TYPES: Partial<Record<Category, string[]>> = {
  Energy: ["energy", "rebate*"],
  SaaS: ["saas"],
  Esports: ["esport*", "gaming", "tournament*"],
  Finance: ["finance", "accounting"],
  Food: ["food", "restaurant*"],
};

const COMPANY_NAMES: Record<string, string[]> = {
  "Software Co.": ["software co", "softwareco", "marketing", "social media", "reels"],
  "Terminal Trend": ["terminal trend"],
  "Third Rock Techkno": ["third rock"],
};

const quote = (text: string) => `${firstName} says: “${text}”`;
const yearsStat = stats.find((stat) => stat.label === "Years of experience")!;
const years = `${yearsStat.value}${yearsStat.suffix} years`;

// The topic with the longest matching phrases wins; a tie goes to the one listed first.
const TOPICS: { topic: Topic; phrases: string[]; answer: () => Omit<Answer, "topic"> }[] = [
  {
    topic: "about",
    phrases: ["who is", "about dhruti", "about yourself", "about her", "about them", "about you", "introduc*", "bio", "why should i", "summary", "what does dhruti do", "what do you do", "good developer", "full name", "different"],
    answer: () => ({
      text: `${profile.name} is a ${profile.role} in ${profile.location} with ${years} of experience. ${quote(about[1])}`,
      link: { label: "Read more", href: "#about" },
    }),
  },
  {
    topic: "award",
    phrases: ["award*", "achiev*", "employee of the month", "recognition", "accomplish*"],
    answer: () => ({ text: `${award.title}, at ${award.detail.replace(/\.$/, "")} (${award.dates}).`, link: { label: "See About", href: "#about" } }),
  },
  {
    topic: "education",
    phrases: ["educat*", "degree", "college", "university", "study", "studied", "studies", "graduat*", "school", "qualif*", "gpa", "spi"],
    answer: () => ({
      text: `${education.degree}, ${education.school}, ${education.period} (${education.detail}).`,
      link: { label: "See About", href: "#about" },
    }),
  },
  {
    topic: "cv",
    phrases: ["cv", "resume", "résumé", "scroll"],
    answer: () => ({ text: `Here's ${firstName}'s CV. You can also click the scroll in my hand.` }),
  },
  {
    topic: "location",
    phrases: ["location", "located", "based", "live", "lives", "city", "which country", "where are you", "from where", "come from", "timezone"],
    answer: () => ({ text: `${firstName} is based in ${profile.location}.`, link: contactLink }),
  },
  {
    topic: "realtime",
    phrases: ["real time", "realtime", "live chat", "chat", "notifications"],
    answer: () => ({ text: quote(faqs.find((faq) => faq.question.includes("real-time"))!.answer), link: { label: "See projects", href: "#projects" } }),
  },
  {
    topic: "countries",
    phrases: ["other countries", "countries", "international*", "australia*", "overseas", "abroad"],
    answer: () => ({ text: quote(faqs.find((faq) => faq.question.includes("countries"))!.answer), link: { label: "See projects", href: "#projects" } }),
  },
  {
    topic: "backend",
    phrases: ["backend", "back end", "full stack", "fullstack", "api", "apis", "server", "database*"],
    answer: () => ({ text: quote(faqs.find((faq) => faq.question.includes("backend"))!.answer), link: { label: "See experience", href: "#experience" } }),
  },
  {
    topic: "services",
    phrases: ["service*", "dashboard*", "offer*", "for me", "for us", "can you help", "you help", "help with", "what can dhruti do", "what can you do"],
    answer: () => ({
      text: `${firstName} can help with:`,
      items: services.map(({ title, text }) => `${title}: ${text}`),
      link: { label: "See services", href: "#services" },
    }),
  },
  {
    topic: "process",
    phrases: ["process", "workflow", "approach", "methodology", "how do you work", "how does dhruti work", "how she works", "steps"],
    answer: () => ({
      text: "Three steps, in Dhruti's words:",
      items: process.map(({ title, text }) => `${title}: ${text}`),
      link: { label: "See the process", href: "#process" },
    }),
  },
  {
    topic: "site",
    phrases: ["this site", "this website", "this page", "website", "site", "tip", "tips", "dark mode"],
    answer: () => ({ text: "This site is built with Next.js, TypeScript, Tailwind CSS and Motion. Things to try:", items: pip.siteTips }),
  },
  {
    topic: "contact",
    phrases: ["contact*", "email*", "mail", "hire", "hiring", "reach", "in touch", "message", "linkedin", "phone", "call", "your number", "contact number", "interview*", "talk", "get started", "connect"],
    answer: () => ({ text: `Email ${profile.email}, find ${firstName} on LinkedIn, or use the contact form on this page.`, link: contactLink }),
  },
  {
    topic: "projects",
    phrases: ["project*", "portfolio", "built", "build", "products", "apps", "case studies", "what has dhruti made", "work samples"],
    answer: () => ({
      text: `${firstName} has built ${projects.length} products. Ask me about any of them:`,
      items: projects.map(({ name, kind }) => `${name}: ${kind}`),
      link: { label: "See projects", href: "#projects" },
    }),
  },
  {
    topic: "skills",
    phrases: ["skill*", "tech", "technolog*", "stack", "tools", "languages", "framework*", "strength*", "good at", "best at", "expertise"],
    answer: () => ({
      text: `These are on ${firstName}'s profile:`,
      items: skillGroups.map(({ title, items }) => `${title}: ${items.join(", ")}`),
      link: { label: "See skills", href: "#skills" },
    }),
  },
  {
    topic: "experience",
    phrases: ["experience*", "years", "job", "jobs", "career", "company", "companies", "employer*", "work history", "where does dhruti work", "where do you work", "working now", "work before", "worked before", "previous*", "currently", "background"],
    answer: () => ({
      text: `${firstName} has ${years} of experience:`,
      items: experience.map(({ role, company, period }) => `${role}, ${company} (${period})`),
      link: { label: "See experience", href: "#experience" },
    }),
  },
  {
    topic: "pip",
    phrases: ["who are you", "your name", "you an ai", "you ai", "chatbot", "a bot", "you real", "a robot", "penguin", "who is pip", "about pip", "chat private", "chats private"],
    answer: () => ({ text: `I'm Pip, a penguin from ${firstName}'s dress. I'm not an AI. I look up answers in ${firstName}'s profile, and your questions stay in your browser.` }),
  },
  {
    topic: "thanks",
    phrases: ["thanks", "thank you", "thx", "great", "bye"],
    answer: () => ({ text: "Happy to help! Ask me anything else about Dhruti.", link: contactLink }),
  },
  {
    topic: "greeting",
    phrases: ["hi", "hello", "hey", "namaste", "good morning", "good evening"],
    answer: () => ({ text: "Hello! What would you like to know about Dhruti?" }),
  },
];

function normalise(text: string) {
  const words = text.toLowerCase().replace(/['’]s\b/g, " s").replace(/[^\p{L}\p{N}#]+/gu, " ").trim();
  return ` ${words} `;
}

function includesPhrase(text: string, phrase: string) {
  return phrase.endsWith("*") ? text.includes(` ${phrase.slice(0, -1)}`) : text.includes(` ${phrase} `);
}

function findNames(text: string, names: Record<string, string[]>) {
  return Object.keys(names).filter((name) => names[name].some((phrase) => includesPhrase(text, phrase)));
}

function removePhrases(text: string, phrases: string[]) {
  return phrases.reduce((rest, phrase) => rest.replaceAll(` ${phrase} `, " "), text);
}

function describeSkill(name: string) {
  const usedIn = projects.filter(({ tech, highlights = [] }) => [...tech, ...highlights].some((line) => line.includes(name)));
  if (usedIn.length) return `${name}: used on ${usedIn.map((project) => project.name).join(", ")}.`;
  const job = experience.find(({ points }) => points.some((point) => point.includes(name)));
  if (job) return `${name}: ${job.points.find((point) => point.includes(name))} (${job.company})`;
  return `${name}: on ${firstName}'s skill list.`;
}

function answerSkills(text: string): Answer | null {
  const missing = findNames(text, UNLISTED);
  const rest = removePhrases(text, missing.flatMap((name) => UNLISTED[name]));
  const known = findNames(rest, SKILLS).filter((name, _, all) => name !== "React" || !all.includes("React Hook Form"));
  if (!missing.length && !known.length) return null;

  const lines = known.map(describeSkill);
  if (missing.length) {
    const verb = missing.length > 1 ? "aren't" : "isn't";
    lines.push(`${missing.join(", ")} ${verb} on ${firstName}'s profile, so please ask ${firstName} directly.`);
  }
  return {
    topic: known.length ? "skill" : "unlisted",
    text: lines.join("\n"),
    link: known.length ? { label: "See skills", href: "#skills" } : contactLink,
  };
}

function answerProject(text: string): Answer | null {
  const project = projects.find(({ id }) => PROJECT_NAMES[id].some((phrase) => includesPhrase(text, phrase)));
  if (!project) return null;
  return {
    topic: "project",
    text: `${project.name} (${project.kind}). ${project.summary} ${firstName}'s role: ${project.role}. Built with ${project.tech.join(", ")}.`,
    items: project.highlights,
    link: project.url ? { label: `Open ${project.name}`, href: project.url } : { label: "See projects", href: "#projects" },
  };
}

function answerProjectType(text: string): Answer | null {
  const [type] = findNames(text, PROJECT_TYPES as Record<string, string[]>);
  if (!type) return null;
  return {
    topic: "projects",
    text: `${firstName}'s ${type} work:`,
    items: projects.filter(({ categories }) => categories.includes(type as Category)).map(({ name, summary }) => `${name}: ${summary}`),
    link: { label: "See projects", href: "#projects" },
  };
}

function answerCompany(text: string): Answer | null {
  const [name] = findNames(text, COMPANY_NAMES);
  const job = experience.find(({ company }) => company === name);
  if (!job) return null;
  return {
    topic: "company",
    text: `${job.role} at ${job.company.replace(/\.$/, "")}, ${job.period}:`,
    items: job.points,
    link: { label: "See experience", href: "#experience" },
  };
}

function answerTopic(text: string): Answer | null {
  let best: { score: number; entry: (typeof TOPICS)[number] } | null = null;
  for (const entry of TOPICS) {
    const score = entry.phrases
      .filter((phrase) => includesPhrase(text, phrase))
      .reduce((total, phrase) => total + phrase.split(" ").length, 0);
    if (score > (best?.score ?? 0)) best = { score, entry };
  }
  return best && { topic: best.entry.topic, ...best.entry.answer() };
}

export function answerQuestion(question: string): Answer {
  const text = normalise(question);
  if (PRIVATE.some((phrase) => includesPhrase(text, phrase))) {
    return { topic: "private", text: `That isn't on ${firstName}'s profile, so I can't say. ${firstName} can tell you directly.`, link: contactLink };
  }
  return (
    answerProject(text) ??
    answerCompany(text) ??
    answerProjectType(text) ??
    answerSkills(text) ??
    answerTopic(text) ?? {
      topic: "unknown",
      text: `I don't know that one. I only know what's on ${firstName}'s profile. Try a question below, or ask ${firstName}.`,
      link: contactLink,
    }
  );
}
