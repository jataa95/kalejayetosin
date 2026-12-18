"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { categories, works, type Category } from "@/lib/works";

export default function WorkGallery() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const [active, setActive] = useState<{ work: number; view: number } | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  const visible = useMemo(
    () => works.map((w, i) => ({ w, i })).filter(({ w }) => filter === "all" || w.category === filter),
    [filter],
  );

  const open = (workIndex: number, trigger: HTMLElement) => {
    lastTrigger.current = trigger;
    setActive({ work: workIndex, view: 0 });
  };

  const close = useCallback(() => {
    setActive(null);
    lastTrigger.current?.focus();
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => {
      setActive((a) => {
        if (!a) return a;
        const views = works[a.work].views.length;
        const nextView = a.view + dir;
        if (nextView >= 0 && nextView < views) return { ...a, view: nextView };
        // move to neighbouring work within the current filter
        const order = visible.map((v) => v.i);
        const pos = order.indexOf(a.work);
        const nextWork = order[(pos + dir + order.length) % order.length];
        return { work: nextWork, view: dir === 1 ? 0 : works[nextWork].views.length - 1 };
      });
    },
    [visible],
  );

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (active && !d.open) d.showModal();
    if (!active && d.open) d.close();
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

  const current = active ? works[active.work] : null;
  const view = current && active ? current.views[active.view] : null;

  return (
    <>
      <div className="filters" role="toolbar" aria-label="Filter works">
        {categories.map((c) => (
          <button
            key={c.id}
            className={`chip${filter === c.id ? " is-active" : ""}`}
            aria-pressed={filter === c.id}
            onClick={() => setFilter(c.id)}
          >
            {c.label}
            <span className="chip-count">
              {c.id === "all" ? works.length : works.filter((w) => w.category === c.id).length}
            </span>
          </button>
        ))}
      </div>

      <ul className="work-grid">
        {visible.map(({ w, i }) => (
          <li key={w.slug} className="work-card">
            <button className="work-button" onClick={(e) => open(i, e.currentTarget)}>
              <span className="work-media">
                <Image
                  src={w.cover}
                  alt={w.alt}
                  placeholder="blur"
                  sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                />
                {w.views.length > 1 && (
                  <span className="work-views" aria-hidden>
                    {w.views.length} views
                  </span>
                )}
              </span>
              <span className="work-meta">
                <span className="work-title">
                  {w.title}
                  <span className="work-year">{w.year}</span>
                </span>
                <span className="work-medium">
                  {w.medium.split(" — ")[0]}
                  {w.size ? ` · ${w.size}` : ""}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={dialogRef} className="lightbox" onClose={close} onClick={(e) => e.target === e.currentTarget && close()}>
        {current && view && active && (
          <div className="lightbox-inner">
            <figure className="lightbox-figure">
              <Image
                key={`${current.slug}-${active.view}`}
                src={view.src}
                alt={view.alt}
                placeholder="blur"
                sizes="(max-width: 900px) 100vw, 70vw"
                quality={85}
                loading="eager"
              />
            </figure>
            <aside className="lightbox-caption">
              <p className="eyebrow">
                {String(active.view + 1).padStart(2, "0")} / {String(current.views.length).padStart(2, "0")}
              </p>
              <h3>{current.title}</h3>
              <dl>
                <div>
                  <dt>Year</dt>
                  <dd>{current.year}</dd>
                </div>
                <div>
                  <dt>Medium</dt>
                  <dd>{current.medium}</dd>
                </div>
                {current.size && (
                  <div>
                    <dt>Size</dt>
                    <dd>{current.size}</dd>
                  </div>
                )}
              </dl>
              {current.note && <p className="lightbox-note">{current.note}</p>}
              {current.views.length > 1 && (
                <div className="thumbs">
                  {current.views.map((v, k) => (
                    <button
                      key={k}
                      className={k === active.view ? "is-active" : ""}
                      aria-label={`Show ${v.alt}`}
                      onClick={() => setActive({ ...active, view: k })}
                    >
                      <Image src={v.src} alt="" sizes="64px" />
                    </button>
                  ))}
                </div>
              )}
              <a className="text-link" href="#contact" onClick={close}>
                Enquire about this work →
              </a>
            </aside>
            <button className="lb-btn lb-close" onClick={close} aria-label="Close">
              ✕
            </button>
            <button className="lb-btn lb-prev" onClick={() => step(-1)} aria-label="Previous image">
              ←
            </button>
            <button className="lb-btn lb-next" onClick={() => step(1)} aria-label="Next image">
              →
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
