"use client";

import { useEffect, useRef } from "react";

/** A soft ring that trails the pointer and shows a label over [data-cursor] targets. Fine pointers only. */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current!;
    const label = el.querySelector<HTMLElement>(".cursor-label")!;
    let x = -100,
      y = -100,
      cx = -100,
      cy = -100,
      raf = 0;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      el.classList.add("is-active");
      const target = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      if (target) {
        label.textContent = target.dataset.cursor || "";
        el.classList.add("has-label");
      } else {
        el.classList.remove("has-label");
      }
    };
    const leave = () => el.classList.remove("is-active");
    const loop = () => {
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={ref} className="cursor" aria-hidden>
      <span className="cursor-ring" />
      <span className="cursor-label" />
    </div>
  );
}
