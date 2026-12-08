import type { Metadata, Viewport } from "next";
import { Cursor } from "@/components/layout/Cursor";
import { Loader } from "@/components/layout/Loader";
import { profile } from "@/data/profile";
import "./globals.css";

const desc =
  "Ananya Rajput is a third-year Computer Science Engineering student at KIET building LLM evaluation, RAG and full-stack systems. Projects include EvalGuard, FaithfulMed and Bhoomi Setu. 3× AWS certified, 380+ LeetCode problems solved.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: "Ananya Rajput · AI/ML & Full-Stack Engineer", template: "%s · Ananya Rajput" },
  description: desc,
  keywords: ["Ananya Rajput", "AI/ML", "Generative AI", "LLM evaluation", "RAG", "FastAPI", "React", "portfolio", "KIET", "internship"],
  authors: [{ name: profile.name, url: profile.siteUrl }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: profile.siteUrl,
    siteName: "Ananya Rajput",
    title: "Ananya Rajput · AI/ML & Full-Stack Engineer",
    description: desc,
  },
  twitter: { card: "summary_large_image", title: "Ananya Rajput · AI/ML & Full-Stack Engineer", description: desc },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0c" },
    { media: "(prefers-color-scheme: light)", color: "#f6f5f0" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeScript = `try{var t=localStorage.getItem('theme');document.documentElement.dataset.theme=(t==='light'||t==='dark')?t:'dark'}catch(e){document.documentElement.dataset.theme='dark'}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: profile.siteUrl,
  email: `mailto:${profile.email}`,
  jobTitle: "Computer Science Engineering Student",
  alumniOf: { "@type": "CollegeOrUniversity", name: "KIET Group of Institutions" },
  sameAs: [profile.github, profile.linkedin, profile.leetcode],
  knowsAbout: ["Machine Learning", "Generative AI", "LLM Evaluation", "Retrieval-Augmented Generation", "FastAPI", "React", "PostgreSQL", "AWS"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="grain">
        <Loader />
        <Cursor />
        {children}
      </body>
    </html>
  );
}
