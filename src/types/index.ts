export type Status = "implemented" | "partial" | "planned";

export type Category = "AI/ML" | "Generative AI" | "Full-Stack" | "Backend" | "NLP";

export type VisualKey = "evalguard" | "faithfulmed" | "bhoomi" | "rag" | "euron" | "kestrel" | "fastapi";

export interface PipelineStep {
  label: string;
  detail: string;
  status: Status;
}

export interface Feature {
  title: string;
  detail: string;
  status: Status;
}

export interface Project {
  slug: string;
  title: string;
  headline: string;
  summary: string;
  categories: Category[];
  tier: "featured" | "compact";
  visual: VisualKey;
  statusLine: string;
  problem: string;
  solution: string;
  stack: string[];
  features: Feature[];
  pipelineTitle: string;
  pipeline: PipelineStep[];
  contribution: { kind: "solo" | "team"; text: string };
  decisions: string[];
  limits: string[];
  facts: { label: string; value: string; source?: string }[];
  repo: string;
  demo?: string;
}

export interface Skill {
  name: string;
  usedIn?: string[];
  note?: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  blurb: string;
  skills: Skill[];
}

export interface Certification {
  title: string;
  issuer: string;
  level?: string;
  year?: string;
}
