"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { categories, works, type Category } from "@/lib/works";

/** The full catalogue as a list; hovering a row floats the image beside the pointer. */
export default function WorkIndex() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const [hover, setHover] = useState<number | null>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, cx: 0, cy: 0 });

  const rows = useMemo(
    () => works.map((w, i) => ({ w, i })).filter(({ w }) => filter === "all" || w.category === filter),
    [filter],
  );

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
    };
    const loop = () => {
      const p = pos.current;
      p.cx += (p.x - p.cx) * 0.12;
      p.cy += (p.y - p.cy) * 0.12;
      if (floatRef.current) floatRef.current.style.transform = `translate3d(${p.cx}px, ${p.cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div className="index">
      <div className="index-filters" role="toolbar" aria-label="Filter the index">
        {categories.map((c) => {
          const count = c.id === "all" ? works.length : works.filter((w) => w.category === c.id).length;
          return (
            <button
              key={c.id}
              className={filter === c.id ? "is-active" : ""}
              aria-pressed={filter === c.id}
              onClick={() => setFilter(c.id)}
            >
              {c.label}
              <sup>{count}</sup>
            </button>
          );
        })}
      </div>

      <div className="index-head mono" aria-hidden>
        <span>No.</span>
        <span>Title</span>
        <span>Medium</span>
        <span>Year</span>
      </div>

      <ul className="index-list" onPointerLeave={() => setHover(null)}>
        {rows.map(({ w, i }) => (
          <li key={w.slug}>
            <button
              className="index-row"
              data-open-work={w.slug}
              data-cursor="View"
              onPointerEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
            >
              <span className="index-n mono">{String(i + 1).padStart(2, "0")}</span>
              <span className="index-thumb">
                <Image src={w.cover} alt="" sizes="96px" />
              </span>
              <span className="index-title">{w.title}</span>
              <span className="index-medium">
                {w.medium.split(" — ")[0]}
                {w.size ? `, ${w.size}` : ""}
              </span>
              <span className="index-year mono">{w.year}</span>
            </button>
          </li>
        ))}
      </ul>

      <div ref={floatRef} className={`index-float${hover !== null ? " is-on" : ""}`} aria-hidden>
        {works.map((w, i) => (
          <div key={w.slug} className={`index-float-img${hover === i ? " is-current" : ""}`}>
            <Image src={w.cover} alt="" sizes="320px" placeholder="blur" />
          </div>
        ))}
      </div>
    </div>
  );
}
