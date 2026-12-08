"use client";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useTheme } from "@/hooks/useTheme";

const Network = dynamic(() => import("./Network"), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Lightweight node-network scene. Falls back to a static gradient without WebGL. */
export function HeroScene() {
  const reduce = useReducedMotion();
  const small = useMediaQuery("(max-width: 767px)");
  const { theme } = useTheme();
  const [gl, setGl] = useState(false);
  useEffect(() => setGl(hasWebGL()), []);

  const accent = theme === "dark" ? "#c8f560" : "#476800";
  const ink = theme === "dark" ? "#eeece5" : "#111110";

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div
        className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgb(var(--accent) / 0.22), transparent)" }}
      />
      {gl && <Network nodes={small ? 46 : 84} accent={accent} ink={ink} animate={!reduce} />}
    </div>
  );
}
