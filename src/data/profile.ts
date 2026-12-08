export const profile = {
  name: "Ananya Rajput",
  monogram: "AR",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-eight-green-57.vercel.app",
  role: "3rd-year CSE Student · AI/ML & Generative AI · Backend & Full-Stack",
  headline: ["Building intelligent systems.", "Engineering meaningful experiences."],
  intro:
    "Third-year Computer Science Engineering student at KIET (AKTU). I build LLM evaluation tooling, evidence-grounded RAG systems and full-stack applications with FastAPI and React. 3× AWS certified, 380+ LeetCode problems solved.",
  email: "ananyarajput697@gmail.com",
  github: "https://github.com/ananya489",
  githubUser: "ananya489",
  linkedin: "https://www.linkedin.com/in/ananya-rajput-1baa7833a/",
  leetcode: "https://leetcode.com/u/ananya2816/",
  leetcodeUser: "ananya2816",
  resume: "/Ananya_Rajput_Resume.pdf",
  education: {
    degree: "B.Tech, Computer Science Engineering",
    school: "KIET Group of Institutions (AKTU)",
    years: "2024 – 2028",
    cgpa: "8.11 / 10",
  },
  about: [
    "I'm a third-year B.Tech student in Computer Science Engineering at KIET Group of Institutions (AKTU), with a CGPA of 8.11.",
    "Most of what I build sits where language models and backend engineering meet: EvalGuard, a platform for benchmarking LLMs and catching quality regressions; FaithfulMed, a hybrid-retrieval pipeline for evidence-grounded medical answers; and Bhoomi Setu, an OCR-backed land-record platform built with a team that reached the finals of the IIT BHU Jagriti Hackathon.",
    "I like projects where the hard part is being honest about what a system actually knows: grounding answers in evidence, measuring quality instead of eyeballing it, and routing low-confidence output to a human. Alongside that I keep my fundamentals sharp with C++ on LeetCode, and I hold AWS Machine Learning Engineer and Solutions Architect associate certifications.",
    "I'm looking for software engineering and AI/ML internships for 2027.",
  ],
} as const;

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;
