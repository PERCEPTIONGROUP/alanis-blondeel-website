"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

const ORANGE = "#e6271d";

/*
  Intro preloader. Her name sits on a white field; an orange block fills the
  screen from the bottom up according to the loading percentage, covering the
  name. Once full it lifts away to reveal the site. Shows once per session.
*/
export default function Preloader({ name }: { name: string }) {
  const reduce = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"load" | "exit" | "done">("load");

  useEffect(() => {
    const skip =
      reduce ||
      sessionStorage.getItem("ab_intro") ||
      new URLSearchParams(window.location.search).has("preview");
    if (skip) {
      setPhase("done");
      return;
    }
    let p = 0;
    const id = setInterval(() => {
      p = Math.min(100, p + (1.6 + Math.random() * 2.6));
      setProgress(Math.round(p));
      if (p >= 100) {
        clearInterval(id);
        setTimeout(() => setPhase("exit"), 450);
      }
    }, 28);
    return () => clearInterval(id);
  }, [reduce]);

  useEffect(() => {
    if (phase === "exit") sessionStorage.setItem("ab_intro", "1");
  }, [phase]);

  if (phase === "done") return null;

  return (
    <AnimatePresence onExitComplete={() => setPhase("done")}>
      {phase !== "exit" && (
        <motion.div
          className="fixed inset-0 z-[100] overflow-hidden bg-white"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* name on the white field */}
          <div className="absolute inset-0 flex items-center justify-center px-6">
            <span className="whitespace-nowrap font-display text-[clamp(2rem,8vw,6rem)] font-light tracking-[-0.02em] text-black">
              {name}
            </span>
          </div>

          {/* orange rising by percentage, covering the name */}
          <div
            className="absolute inset-x-0 bottom-0 will-change-[height]"
            style={{
              height: `${progress}%`,
              background: ORANGE,
              transition: "height 140ms linear",
            }}
          />

          {/* the name again, in white, masked to only show over the orange */}
          <div
            className="absolute inset-0 flex items-center justify-center overflow-hidden px-6"
            style={{ clipPath: `inset(${100 - progress}% 0 0 0)` }}
          >
            <span className="whitespace-nowrap font-display text-[clamp(2rem,8vw,6rem)] font-light tracking-[-0.02em] text-white">
              {name}
            </span>
          </div>

          <span
            className="absolute bottom-6 right-6 font-display text-sm tabular-nums"
            style={{ color: progress > 92 ? "#ffffff" : "#000000" }}
          >
            {progress}%
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
