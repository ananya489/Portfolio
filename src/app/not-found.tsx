import Link from "next/link";
import { Nav } from "@/components/layout/Nav";

export default function NotFound() {
  return (
    <>
      <Nav onHome={false} />
      <main id="main" className="wrap grid min-h-[100svh] place-content-center text-center">
        <p className="eyebrow mb-4">404</p>
        <h1 className="display text-5xl sm:text-7xl">This page doesn’t exist.</h1>
        <p className="mt-4 text-muted">The link may be old or mistyped.</p>
        <Link href="/" className="btn btn-primary mx-auto mt-8">Back to the portfolio</Link>
      </main>
    </>
  );
}
