import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t hair py-10">
      <div className="wrap flex flex-col justify-between gap-4 text-sm text-muted sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} {profile.name}. Built with Next.js, React Three Fiber and Framer Motion.</p>
        <p className="font-mono text-xs">Project facts verified against source repositories.</p>
      </div>
    </footer>
  );
}
