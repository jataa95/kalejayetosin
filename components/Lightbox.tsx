"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { works } from "@/lib/works";

/**
 * Full-screen viewer. Any element with data-open-work="<slug>" (and optional data-view="<n>")
 * opens it, wherever it is on the page.
 */
export default function Lightbox() {
  const [active, setActive] = useState<{ work: number; view: number } | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-open-work]");
      if (!el) return;
      const idx = works.findIndex((w) => w.slug === el.dataset.openWork);
      if (idx < 0) return;
      e.preventDefault();
      trigger.current = el;
      setActive({ work: idx, view: Number(el.dataset.view || 0) });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const close = useCallback(() => {
    setActive(null);
    trigger.current?.focus({ preventScroll: true });
  }, []);

  const step = useCallback((dir: 1 | -1) => {
    setActive((a) => {
      if (!a) return a;
      const n = works[a.work].views.length;
      const v = a.view + dir;
      if (v >= 0 && v < n) return { ...a, view: v };
      const w = (a.work + dir + works.length) % works.length;
      return { work: w, view: dir === 1 ? 0 : works[w].views.length - 1 };
    });
  }, []);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (active && !d.open) {
      d.showModal();
      window.__lenis?.stop();
    }
    if (!active && d.open) d.close();
    if (!active) window.__lenis?.start();
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, step]);

  const work = active ? works[active.work] : null;
  const view = work && active ? work.views[active.view] : null;

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      onClose={close}
      onClick={(e) => e.target === e.currentTarget && close()}
      aria-label={work ? `${work.title}, ${work.year}` : "Artwork viewer"}
    >
      {work && view && active && (
        <div className="lb">
          <div className="lb-top">
            <span className="mono">
              {String(active.work + 1).padStart(2, "0")} — {work.title}
            </span>
            <button className="lb-close" onClick={close}>
              Close <span aria-hidden>✕</span>
            </button>
          </div>

          <figure className="lb-figure">
            <Image
              key={`${work.slug}-${active.view}`}
              src={view.src}
              alt={view.alt}
              placeholder="blur"
              loading="eager"
              quality={85}
              sizes="(max-width: 900px) 100vw, 64vw"
            />
          </figure>

          <aside className="lb-info">
            <h2 className="lb-title">
              {work.title}
              <em>, {work.year}</em>
            </h2>
            <dl className="lb-meta">
              <div>
                <dt>Medium</dt>
                <dd>{work.medium}</dd>
              </div>
              {work.size && (
                <div>
                  <dt>Dimensions</dt>
                  <dd>{work.size}</dd>
                </div>
              )}
              <div>
                <dt>View</dt>
                <dd>
                  {active.view + 1} of {work.views.length}
                </dd>
              </div>
            </dl>
            {work.note && <p className="lb-note">{work.note}</p>}
            {work.views.length > 1 && (
              <div className="lb-thumbs">
                {work.views.map((v, k) => (
                  <button
                    key={k}
                    className={k === active.view ? "is-active" : ""}
                    aria-label={`Show view ${k + 1}: ${v.alt}`}
                    onClick={() => setActive({ ...active, view: k })}
                  >
                    <Image src={v.src} alt="" sizes="72px" />
                  </button>
                ))}
              </div>
            )}
            <a
              className="link-line"
              href="https://www.instagram.com/kalejayetosin/"
              target="_blank"
              rel="noreferrer"
            >
              Enquire about this work ↗
            </a>
          </aside>

          <div className="lb-nav">
            <button onClick={() => step(-1)} aria-label="Previous image">
              ← Prev
            </button>
            <button onClick={() => step(1)} aria-label="Next image">
              Next →
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
