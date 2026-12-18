"use client";

import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import solitude from "@/assets/works/solitude-flat.jpg";
import grace from "@/assets/works/grace-detail-2.jpg";
import quiet from "@/assets/works/quiet-space-detail-2.jpg";
import papa from "@/assets/works/papa.jpg";
import timbs from "@/assets/works/timbs.jpg";

type Slide = {
  slug: string;
  title: string;
  year: string;
  medium: string;
  src: StaticImageData;
  alt: string;
  focus?: string;
};

const slides: Slide[] = [
  {
    slug: "solitude",
    title: "Solitude",
    year: "2026",
    medium: "Aṣọ-Òkè, woven plastic, oil & charcoal",
    src: solitude,
    alt: "Solitude — a head built from strips of Aṣọ-Òkè and jute over a blue-and-red Ghana Must Go check, eyes closed",
  },
  {
    slug: "gathered-in-grace",
    title: "Gathered in Grace",
    year: "2026",
    medium: "Oil on canvas",
    src: grace,
    alt: "Gathered in Grace, detail — a woman's face framed by dark hair flecked with gold",
    focus: "50% 40%",
  },
  {
    slug: "her-quiet-space",
    title: "Her Quiet Space",
    year: "2026",
    medium: "Oil & charcoal on canvas",
    src: quiet,
    alt: "Her Quiet Space, detail — a profile with eyes closed, the face drawn over in charcoal lines",
    focus: "40% 50%",
  },
  {
    slug: "papa",
    title: "Papa",
    year: "2026",
    medium: "Mixed media on canvas",
    src: papa,
    alt: "Papa — a father holding his young daughter close against a teal ground",
    focus: "50% 35%",
  },
  {
    slug: "timbs-on",
    title: "Timbs On, Never Walking Alone",
    year: "2026",
    medium: "Mixed media, oil on canvas",
    src: timbs,
    alt: "Timbs On, Never Walking Alone — a young man lacing a tan boot beside a spaniel",
    focus: "50% 45%",
  },
];

/** Aṣọ-Òkè is woven in narrow strips and sewn edge to edge: the hero image is cut the same way. */
const STRIPS = 7;
/** How far each strip drifts as the page scrolls (alternating, so the cloth pulls apart). */
const DRIFT = [0.1, -0.17, 0.06, -0.12, 0.15, -0.07, 0.12];
const INTERVAL = 5600;

export default function Hero() {
  const [state, setState] = useState({ active: 0, prev: -1, turn: 0 });
  const heroRef = useRef<HTMLElement>(null);
  const stripRefs = useRef<(HTMLDivElement | null)[]>([]);
  const paused = useRef(false);

  const go = useCallback((next: number) => {
    setState((s) =>
      next === s.active ? s : { active: (next + slides.length) % slides.length, prev: s.active, turn: s.turn + 1 },
    );
  }, []);

  /* autoplay: waits for the intro, pauses off-screen, in background tabs and while the reel is hovered */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const hero = heroRef.current!;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.2 });
    io.observe(hero);
    // the first turn waits out the intro
    const first = document.documentElement.classList.contains("is-loaded") ? 0 : 1600;
    let id = 0;
    const attempt = () => {
      if (visible && !document.hidden && !paused.current) go(state.active + 1);
      else id = window.setTimeout(attempt, 700);
    };
    id = window.setTimeout(attempt, INTERVAL + (state.turn === 0 ? first : 0));
    return () => {
      io.disconnect();
      window.clearTimeout(id);
    };
  }, [state, go]);

  /* the strips: drift apart on scroll, ripple like cloth under the pointer */
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const hero = heroRef.current!;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const cur = new Array(STRIPS).fill(0);
    let px = -1;
    let raf = 0;
    let running = true;

    const onMove = (e: PointerEvent) => {
      const loom = hero.querySelector<HTMLElement>(".loom")!.getBoundingClientRect();
      px = e.clientX >= loom.left && e.clientX <= loom.right ? (e.clientX - loom.left) / loom.width : -1;
    };
    const onLeave = () => (px = -1);
    if (fine) {
      hero.addEventListener("pointermove", onMove);
      hero.addEventListener("pointerleave", onLeave);
    }

    const tick = () => {
      if (!running) return;
      const y = Math.min(window.scrollY, window.innerHeight * 1.2);
      for (let i = 0; i < STRIPS; i++) {
        const el = stripRefs.current[i];
        if (!el) continue;
        const centre = (i + 0.5) / STRIPS;
        const d = ((px - centre) * STRIPS) / 1.4;
        const lift = px < 0 ? 0 : -22 * Math.exp(-(d * d));
        const target = y * DRIFT[i] + lift;
        cur[i] += (target - cur[i]) * 0.09;
        el.style.transform = `translate3d(0, ${cur[i].toFixed(2)}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      running = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (running) raf = requestAnimationFrame(tick);
    });
    io.observe(hero);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const current = slides[state.active];
  const pad = (n: number) => String(n + 1).padStart(2, "0");

  return (
    <section className="hero" id="top" ref={heroRef}>
      <div className="hero-copy">
        <p className="hero-kicker mono" data-rise>
          <span>(Painter &amp; textile artist)</span>
          <span>b. 1992 — Nigeria</span>
        </p>

        <h1 className="hero-name" aria-label="Tosin Kalejaye">
          <span className="hero-line hero-line--1" aria-hidden>
            <span data-rise>Tosin</span>
          </span>
          <span className="hero-line hero-line--2" aria-hidden>
            <span data-rise>
              <em>Kalejaye</em>
            </span>
          </span>
        </h1>

        <p className="hero-lede" data-rise>
          Portraits <em>stitched</em> from Aṣọ-Òkè, jute and Ghana Must Go cloth — about memory, belonging and
          the quiet inside us.
        </p>

        <ol className="hero-reel" data-rise aria-label="Works in the hero">
          {slides.map((s, i) => (
            <li key={s.slug}>
              <button
                type="button"
                className={i === state.active ? "is-active" : ""}
                aria-current={i === state.active}
                onClick={() => go(i)}
                onMouseEnter={() => (paused.current = true)}
                onMouseLeave={() => (paused.current = false)}
              >
                <span className="mono">{pad(i)}</span>
                <span className="hero-reel-title">{s.title}</span>
                <span className="hero-reel-bar">
                  {i === state.active && <i key={state.turn} />}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className="loom" style={{ ["--n" as string]: STRIPS }}>
        <button
          type="button"
          className="loom-hit"
          data-open-work={current.slug}
          data-cursor="View"
          aria-label={`Open ${current.title}`}
        />
        {Array.from({ length: STRIPS }, (_, i) => (
          <div className="loom-strip" key={i} ref={(el) => void (stripRefs.current[i] = el)}>
            <div className="loom-strip-in" style={{ ["--i" as string]: i }}>
              {slides.map((s, k) => {
                const cls =
                  k === state.active ? "is-active" : k === state.prev ? "is-prev" : "";
                return (
                  <div className={`loom-slide ${cls}`} key={s.slug} aria-hidden={i > 0 || k !== state.active}>
                    <div className="loom-img" style={{ left: `${-i * 100}%` }}>
                      <Image
                        src={s.src}
                        alt={i === 0 ? s.alt : ""}
                        fill
                        placeholder="blur"
                        sizes="(max-width: 900px) 100vw, 52vw"
                        loading="eager"
                        fetchPriority={k === 0 ? "high" : "auto"}
                        style={{ objectPosition: s.focus ?? "50% 50%" }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
        {Array.from({ length: STRIPS - 1 }, (_, i) => (
          <span
            className="loom-seam"
            key={i}
            aria-hidden
            style={{ left: `${((i + 1) / STRIPS) * 100}%`, ["--i" as string]: i }}
          />
        ))}

        <p className="loom-caption mono" aria-live="polite">
          <span className="loom-count">
            {pad(state.active)} <i>/</i> {pad(slides.length - 1)}
          </span>
          <span>
            <em>{current.title}</em>, {current.year}
            <br />
            {current.medium}
          </span>
        </p>
      </div>

      <a href="#statement" className="hero-scroll mono" data-rise>
        <span className="hero-scroll-line" />
        Scroll
      </a>
    </section>
  );
}
