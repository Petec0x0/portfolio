// All site text lives here.

export const profile = {
  name: "Onyedikachi Udeh",
  handle: "petec0x0",
  email: "udehonyedikachi01@gmail.com",
  links: {
    github: "https://github.com/petec0x0",
    linkedin: "https://www.linkedin.com/in/onyedikachi-udeh-671a46184/",
    medium: "https://petec0x0.medium.com/",
    x: "https://x.com/Petec0x0",
  },
};

export const about = [
  "I spent years as a software developer writing C, C++ and Python before moving into offensive security. Since 2025 I've been hunting bugs independently across web, API and mobile targets.",
  "Most of my time now goes into Android: how apps expose themselves and how they break. I'm working my way down the stack into native code and fuzzing, with the kernel as the long-term goal.",
];

export const focus = [
  {
    title: "Android security",
    body: "Static and dynamic analysis of apps and the backends behind them.",
    tags: ["WebViews", "Intents", "Content providers", "Storage"],
  },
  {
    title: "Native code & fuzzing",
    body: "Fuzzing native libraries, triaging crashes and learning to exploit them.",
    tags: ["Fuzzing", "Memory corruption", "Exploitation"],
    current: true,
  },
  {
    title: "Web & API",
    body: "Server-side bug bounty work, from parser bugs to broken authorization.",
    tags: ["XXE", "NoSQLi", "Access control", "Race conditions"],
  },
  {
    title: "Reverse engineering",
    body: "Taking apart APKs and binaries to see what they actually do.",
    tags: ["Decompilation", "Instrumentation"],
  },
];

export const experience = [
  {
    role: "Security Researcher & Bug Bounty Hunter",
    org: "Independent",
    period: "2025 — now",
    summary: "Vulnerability research on Android apps, APIs and web applications, plus write-ups of findings.",
  },
  {
    role: "Cybersecurity Research Assistant",
    org: "University of Sunderland",
    period: "2024 — 2025",
    summary: "Penetration testing and red teaming, and research to improve the university's honeypot system.",
  },
  {
    role: "Software Developer",
    org: "P-Tech Multi-services",
    period: "2021 — 2023",
    summary: "Built a secure, large-scale client–server platform in C, C++ and Python.",
  },
  {
    role: "Software Engineer Intern",
    org: "Foretrust Digital Consulting",
    period: "2018 — 2020",
    summary: "Built a training management system and CBT software used for JAMB mock exams.",
  },
];

export const education = "MSc Applied Cybersecurity, University of Sunderland · BSc Computer Science, Godfrey Okoye University";

export const earlierWork = [
  { name: "IMS Web", desc: "Inventory, orders, sales and deliveries.", stack: "Node · React · MongoDB", repo: "https://github.com/Petec0x0/ims-web" },
  { name: "Regtech", desc: "KYC onboarding to keep fraudsters out.", stack: "Node · React · MongoDB", repo: "https://github.com/Petec0x0/Regtech-app" },
  { name: "CBT App", desc: "Exam simulator for JAMB and POST-UTME.", stack: "PHP · MySQL", repo: "https://github.com/Petec0x0/cbt" },
  { name: "Nruputa", desc: "Pomodoro productivity app.", stack: "React Native", repo: "https://github.com/Petec0x0/nruputa" },
];
