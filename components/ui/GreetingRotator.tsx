"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

export function GreetingRotator() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const greetings = site.greetings;

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % greetings.length);
    }, 2000);
    return () => window.clearInterval(id);
  }, [greetings.length, reduce]);

  if (reduce) {
    return <span className="meta">{greetings[0]}</span>;
  }

  return (
    <span className="relative inline-block h-[1.4em] min-w-[7ch] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={greetings[index]}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="meta absolute inset-0"
        >
          {greetings[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
