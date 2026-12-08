"use client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { ease } from "@/lib/motion";

/** Brief monogram intro, once per browser session. Content underneath is always rendered. */
export function Loader() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (reduce) return;
    try {
      if (sessionStorage.getItem("intro-seen")) return;
      sessionStorage.setItem("intro-seen", "1");
    } catch {
      /* ignore */
    }
    setShow(true);
    const t = setTimeout(() => setShow(false), 1300);
    return () => clearTimeout(t);
  }, [reduce]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden
          className="fixed inset-0 z-[90] grid place-items-center bg-bg"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
        >
          <div className="text-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="display text-6xl italic"
            >
              A<span className="text-accent">.</span>R
            </motion.p>
            <motion.span
              className="mx-auto mt-5 block h-px bg-accent"
              initial={{ width: 0 }}
              animate={{ width: 120 }}
              transition={{ duration: 0.9, ease }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
