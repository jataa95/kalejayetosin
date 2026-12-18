"use client";

import { useEffect } from "react";
import Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/**
 * One controller for every scroll effect on the page:
 * smooth scrolling, reveal-on-enter, parallax ([data-speed]),
 * word-by-word statements ([data-words]) and the pinned horizontal strip ([data-hscroll]).
 */
export default function Motion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    let lenis: Lenis | undefined;
    if (!reduced) {
      lenis = new Lenis({ autoRaf: true, anchors: { offset: 0 }, lerp: 0.09 });
      window.__lenis = lenis;
    }

    /* reveal */
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );
    revealEls.forEach((el) => io.observe(el));

    const parallax = Array.from(document.querySelectorAll<HTMLElement>("[data-speed]"));
    const statements = Array.from(document.querySelectorAll<HTMLElement>("[data-words]")).map((el) => ({
      el,
      words: Array.from(el.querySelectorAll<HTMLElement>("[data-word]")),
    }));
    const strips = Array.from(document.querySelectorAll<HTMLElement>("[data-hscroll]")).map((el) => ({
      el,
      track: el.querySelector<HTMLElement>("[data-hscroll-track]")!,
      distance: 0,
    }));

    const wide = window.matchMedia("(min-width: 900px)");

    const measure = () => {
      for (const s of strips) {
        if (wide.matches) {
          s.distance = Math.max(0, s.track.scrollWidth - window.innerWidth);
          s.el.style.height = `${s.distance + window.innerHeight}px`;
        } else {
          s.distance = 0;
          s.el.style.height = "";
          s.track.style.transform = "";
        }
      }
    };

    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const vh = window.innerHeight;

      root.classList.toggle("is-scrolled", y > 40);
      if (Math.abs(y - lastY) > 4) {
        root.classList.toggle("is-hiding", y > lastY && y > vh * 0.6);
        lastY = y;
      }

      if (!reduced) {
        for (const el of parallax) {
          const r = el.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) continue;
          const speed = parseFloat(el.dataset.speed || "0");
          const offset = (r.top + r.height / 2 - vh / 2) * speed;
          el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        }
      }

      for (const s of statements) {
        const r = s.el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.25)));
        const lit = reduced ? s.words.length : Math.round(p * s.words.length);
        s.words.forEach((w, i) => w.classList.toggle("is-lit", i < lit));
      }

      for (const s of strips) {
        if (!s.distance) continue;
        const r = s.el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, -r.top / (r.height - vh)));
        s.track.style.transform = `translate3d(${(-p * s.distance).toFixed(1)}px, 0, 0)`;
        s.el.style.setProperty("--progress", p.toFixed(3));
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    const onResize = () => {
      measure();
      update();
    };

    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    wide.addEventListener("change", onResize);
    // images arriving can change strip width
    window.addEventListener("load", onResize);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      wide.removeEventListener("change", onResize);
      window.removeEventListener("load", onResize);
      lenis?.destroy();
      window.__lenis = undefined;
    };
  }, []);

  return null;
}
