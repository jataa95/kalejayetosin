"use client";

import { useEffect, useState } from "react";

export default function Preloader() {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<"count" | "exit" | "done">("count");

  useEffect(() => {
    const root = document.documentElement;
    const seen = sessionStorage.getItem("tk-intro");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduced) {
      root.classList.add("is-loaded");
      setPhase("done");
      return;
    }
    root.classList.add("is-locked");
    const duration = 1500;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        setPhase("exit");
        root.classList.add("is-loaded");
        root.classList.remove("is-locked");
        sessionStorage.setItem("tk-intro", "1");
        window.setTimeout(() => setPhase("done"), 1100);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (phase === "done") return null;

  return (
    <div className={`preloader${phase === "exit" ? " is-exit" : ""}`} aria-hidden>
      <div className="preloader-inner">
        <span className="preloader-name">
          <span>Tosin</span> <em>Kalejaye</em>
        </span>
        <span className="preloader-line">
          <span style={{ transform: `scaleX(${count / 100})` }} />
        </span>
        <span className="preloader-count">{String(count).padStart(3, "0")}</span>
      </div>
    </div>
  );
}
