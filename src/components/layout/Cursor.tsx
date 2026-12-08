"use client";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/** Trailing ring for desktop pointers. The native cursor is never hidden. */
export function Cursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [big, setBig] = useState(false);
  const x = useSpring(useMotionValue(-100), { stiffness: 380, damping: 32, mass: 0.35 });
  const y = useSpring(useMotionValue(-100), { stiffness: 380, damping: 32, mass: 0.35 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine || reduce) return;
    setEnabled(true);
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement | null;
      setBig(!!t?.closest("a,button,[data-cursor]"));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, x, y]);

  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[70] rounded-full border border-accent/70"
      style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      animate={{ width: big ? 44 : 22, height: big ? 44 : 22, backgroundColor: big ? "rgb(var(--accent) / 0.12)" : "rgb(var(--accent) / 0)" }}
      transition={{ duration: 0.2 }}
    />
  );
}
