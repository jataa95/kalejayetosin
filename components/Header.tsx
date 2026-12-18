"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import menuImage from "@/assets/works/grace-detail-2.jpg";

const links = [
  { href: "#works", label: "Works", n: "01" },
  { href: "#index", label: "Index", n: "02" },
  { href: "#studio", label: "Studio", n: "03" },
  { href: "#about", label: "About", n: "04" },
  { href: "#contact", label: "Contact", n: "05" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => {
      const lenis = window.__lenis;
      if (lenis) {
        lenis.start();
        lenis.scrollTo(href, { duration: 1.6 });
      } else {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }
    });
  };

  useEffect(() => {
    const lenis = window.__lenis;
    if (open) {
      lenis?.stop();
      document.documentElement.classList.add("menu-open");
    } else {
      lenis?.start();
      document.documentElement.classList.remove("menu-open");
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="site-header">
        <a href="#top" className="wordmark" aria-label="Tosin Kalejaye — back to top">
          <span>Tosin</span> <em>Kalejaye</em>
        </a>
        <nav aria-label="Primary" className="header-nav">
          {links.slice(0, 4).map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="header-right">
          <a href="#contact" className="header-cta">
            Enquire
          </a>
          <button
            className={`menu-btn${open ? " is-open" : ""}`}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="menu-btn-text">{open ? "Close" : "Menu"}</span>
            <span className="menu-btn-icon" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>

      <div id="menu" className={`menu${open ? " is-open" : ""}`} inert={!open}>
        <div className="menu-media">
          <Image src={menuImage} alt="" sizes="40vw" placeholder="blur" />
        </div>
        <nav className="menu-nav" aria-label="Menu">
          <ul>
            {links.map((l, i) => (
              <li key={l.href} style={{ transitionDelay: open ? `${0.15 + i * 0.06}s` : "0s" }}>
                <a href={l.href} onClick={(e) => go(e, l.href)}>
                  <span className="menu-n">{l.n}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="menu-foot">
            <a href="https://www.instagram.com/kalejayetosin/" target="_blank" rel="noreferrer">
              Instagram ↗
            </a>
            <span>Painter &amp; textile artist — b. 1992, Nigeria</span>
          </div>
        </nav>
      </div>
    </>
  );
}
