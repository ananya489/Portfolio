import type { Certification } from "@/types";

export const hackathon = {
  title: "Finalist · IIT BHU Jagriti Hackathon 2026",
  detail: "Selected among the top teams nationwide at the Jagriti Hackathon hosted by IIT (BHU) Varanasi, building Bhoomi Setu, a land-record digitization and validation portal.",
};

export const certifications: Certification[] = [
  { title: "AWS Certified Machine Learning Engineer", issuer: "Amazon Web Services", level: "Associate", year: "2026" },
  { title: "AWS Certified Solutions Architect", issuer: "Amazon Web Services", level: "Associate", year: "2026" },
  { title: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", level: "Foundational", year: "2026" },
  { title: "Oracle Cloud Infrastructure AI Foundations", issuer: "Oracle", level: "Foundations", year: "2025" },
  { title: "Oracle SQL Certified Associate", issuer: "Oracle", level: "Associate", year: "2025" },
];

/** Snapshot (Dec 2026) used only when the LeetCode API cannot be reached. */
export const leetcodeFallback = {
  solved: "380+",
  note: "Snapshot from December 2026",
  contestRating: "1,757",
  contestTop: "Top 10.5%",
  contests: 16,
};
