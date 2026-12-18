import Image from "next/image";
import Header from "@/components/Header";
import Motion from "@/components/Motion";
import Preloader from "@/components/Preloader";
import Cursor from "@/components/Cursor";
import Lightbox from "@/components/Lightbox";
import WorkIndex from "@/components/WorkIndex";
import { chapters, closeUps, works } from "@/lib/works";

import heroWork from "@/assets/works/oval-blue.jpg";
import artistStudio from "@/assets/works/artist-studio.jpg";
import roundMockup from "@/assets/works/round-mockup.jpg";
import street from "@/assets/works/photo-street-1.jpg";
import asoOke from "@/assets/materials/aso-oke.jpg";
import ghanaMustGo from "@/assets/materials/ghana-must-go.jpg";
import jute from "@/assets/materials/jute.jpg";
import thread from "@/assets/materials/thread.jpg";

const INSTAGRAM = "https://www.instagram.com/kalejayetosin/";
const INSTAGRAM_PHOTO = "https://www.instagram.com/tosinkalejaye_photos/";
const INTERVIEW =
  "https://systemagazine.wordpress.com/2025/12/28/in-conversation-with-tosin-kalejaye/";

/** Splits a sentence into words for the scroll-lit statement. *word* renders in italic. */
function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => {
        const italic = w.startsWith("*");
        const clean = w.replace(/\*/g, "");
        return (
          <span key={i} data-word className="word">
            {italic ? <em>{clean}</em> : clean}{" "}
          </span>
        );
      })}
    </>
  );
}

/** A line of running stitches, drawn in as it enters view. */
function Stitch({ className = "" }: { className?: string }) {
  return (
    <div className={`stitch ${className}`} data-reveal aria-hidden>
      <svg viewBox="0 0 1200 12" preserveAspectRatio="none">
        <path d="M0 6 L1200 6" />
      </svg>
    </div>
  );
}

const materials = [
  {
    name: "Aṣọ-Òkè",
    sub: "Hand-woven Yoruba cloth",
    text: "Woven in narrow strips and worn at the moments that matter. In the work it carries cultural identity, memory and continuity.",
    img: asoOke,
    alt: "Close-up of brown striped Aṣọ-Òkè with yellow stitches",
  },
  {
    name: "Ghana Must Go",
    sub: "Woven polypropylene",
    text: "The checked plastic bag carried by migrants across West Africa and beyond — here it evokes migration, displacement and the African migrant experience.",
    img: ghanaMustGo,
    alt: "Close-up of blue, red and white checked woven plastic",
  },
  {
    name: "Jute",
    sub: "Sacking cloth",
    text: "Coarse, frayed and patched in at the neck and shoulders, it grounds the portraits in the textures of the everyday.",
    img: jute,
    alt: "Close-up of frayed jute stitched with yellow thread",
  },
  {
    name: "Thread",
    sub: "Hand stitching",
    text: "Visible yellow stitches bind every fragment. A record of the hand — and of how identities are mended and carried.",
    img: thread,
    alt: "Close-up of yellow running stitches along maroon cloth",
  },
];

const steps = [
  {
    n: "i.",
    title: "Drawing the face",
    text: "Each portrait begins in charcoal and oil — a face drawn closely, often with eyes closed, carrying the zig-zag marks that run through the work.",
  },
  {
    n: "ii.",
    title: "Cutting & layering",
    text: "Aṣọ-Òkè, jute and the checked weave of the Ghana Must Go bag are cut, fragmented and layered across the surface.",
  },
  {
    n: "iii.",
    title: "Stitching",
    text: "Yellow thread binds the pieces by hand, stitch by stitch, leaving every seam in view.",
  },
];

export default function Home() {
  const bySlug = Object.fromEntries(works.map((w) => [w.slug, w]));

  return (
    <>
      <Preloader />
      <Motion />
      <Cursor />
      <Header />
      <Lightbox />

      <main id="main">
        {/* ——— Hero ——— */}
        <section className="hero" id="top">
          <p className="hero-tag hero-tag--a mono" data-rise>
            Painter &amp; textile artist
          </p>
          <p className="hero-tag hero-tag--b mono" data-rise>
            b. 1992 — Nigeria
          </p>
          <p className="hero-tag hero-tag--c mono" data-rise>
            Selected works
            <br />
            2023 — 2026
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

          <figure className="hero-art" data-speed="-0.12">
            <button className="hero-art-btn" data-open-work="untitled-2026" data-cursor="View">
              <Image
                src={heroWork}
                alt="Untitled, 2026 — an oval profile stitched from maroon Aṣọ-Òkè and yellow woven plastic on a painted blue ground"
                placeholder="blur"
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 900px) 70vw, 30vw"
              />
            </button>
            <figcaption className="mono">
              <em>Untitled</em>, 2026 — Aṣọ-Òkè, Ghana Must Go bag, oil on canvas
            </figcaption>
          </figure>

          <a href="#statement" className="hero-scroll mono" data-rise>
            <span className="hero-scroll-line" />
            Scroll
          </a>
        </section>

        {/* ——— Statement ——— */}
        <section className="statement" id="statement">
          <div className="wrap">
            <p className="kicker mono" data-reveal>
              <span>(00)</span> Practice
            </p>
            <p className="statement-text" data-words>
              <Words text="Portraits drawn in charcoal and oil, then cut, layered and *stitched* with Aṣọ-Òkè, jute and the woven plastic of the Ghana Must Go bag — *fragments* of home, carried across borders." />
            </p>
          </div>
        </section>

        {/* ——— Chapters ——— */}
        <section className="chapters" id="works" aria-label="Selected works">
          <div className="wrap chapters-head">
            <p className="kicker mono" data-reveal>
              <span>(01)</span> Selected works
            </p>
            <h2 className="section-title" data-reveal>
              Three <em>rooms</em>
            </h2>
          </div>

          {chapters.map((c, ci) => {
            const w = bySlug[c.slug];
            return (
              <article key={c.slug} className={`chapter${ci % 2 ? " chapter--flip" : ""}`}>
                <div className="chapter-media">
                  <div className="chapter-sticky">
                    <button className="chapter-img" data-open-work={w.slug} data-cursor="View">
                      <Image
                        src={w.cover}
                        alt={w.alt}
                        placeholder="blur"
                        sizes="(max-width: 900px) 100vw, 50vw"
                        quality={85}
                      />
                    </button>
                  </div>
                </div>
                <div className="chapter-copy">
                  <span className="chapter-numeral" data-reveal>
                    {c.numeral}
                  </span>
                  <p className="kicker mono" data-reveal>
                    {c.kicker}
                  </p>
                  <h3 className="chapter-title" data-reveal>
                    {w.title}
                  </h3>
                  <dl className="spec" data-reveal>
                    <div>
                      <dt>Year</dt>
                      <dd>{w.year}</dd>
                    </div>
                    <div>
                      <dt>Medium</dt>
                      <dd>{w.medium}</dd>
                    </div>
                    {w.size && (
                      <div>
                        <dt>Dimensions</dt>
                        <dd>{w.size}</dd>
                      </div>
                    )}
                  </dl>
                  {c.paragraphs.map((p, i) => (
                    <p key={i} className="chapter-p" data-reveal>
                      {p}
                    </p>
                  ))}
                  <div className="chapter-details">
                    {c.details.map((d, i) => {
                      const view = w.views.findIndex((v) => v.src === d.src);
                      return (
                        <figure key={i} data-reveal data-speed={i % 2 ? "-0.05" : "0.04"}>
                          <button
                            data-open-work={w.slug}
                            data-view={view < 0 ? 0 : view}
                            data-cursor="View"
                          >
                            <Image src={d.src} alt={d.alt} placeholder="blur" sizes="(max-width: 900px) 50vw, 22vw" />
                          </button>
                          <figcaption className="mono">{d.caption}</figcaption>
                        </figure>
                      );
                    })}
                  </div>
                  <button className="link-line" data-open-work={w.slug} data-reveal>
                    See all {w.views.length} views →
                  </button>
                </div>
              </article>
            );
          })}
        </section>

        {/* ——— Up close (pinned horizontal) ——— */}
        <section className="closeup" data-hscroll aria-label="Details, up close">
          <div className="closeup-sticky">
            <div className="closeup-track" data-hscroll-track>
              <div className="closeup-intro">
                <p className="kicker mono">
                  <span>(02)</span> Up close
                </p>
                <h2 className="section-title">
                  The <em>surface</em>
                </h2>
                <p className="closeup-text">
                  Charcoal hatching, impasto hair, drifting flakes of ochre, frayed seams. The work
                  rewards a close look.
                </p>
              </div>
              {closeUps.map((c, i) => (
                <figure key={i} className={`closeup-item closeup-item--${i % 3}`}>
                  <div className="closeup-img">
                    <Image src={c.src} alt={c.alt} placeholder="blur" sizes="(max-width: 900px) 80vw, 34vw" />
                  </div>
                  <figcaption className="mono">
                    <span>{String(i + 1).padStart(2, "0")}</span> Detail — <em>{c.work}</em>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="closeup-progress" aria-hidden>
              <span />
            </div>
          </div>
        </section>

        {/* ——— Index ——— */}
        <section className="index-section" id="index">
          <div className="wrap">
            <div className="index-top">
              <p className="kicker mono" data-reveal>
                <span>(03)</span> Index
              </p>
              <h2 className="section-title" data-reveal>
                All <em>works</em>
              </h2>
              <p className="index-intro" data-reveal>
                Thirteen works, 2023–2026. Select any title to open it full screen with every view and
                detail.
              </p>
            </div>
            <WorkIndex />
          </div>
        </section>

        {/* ——— Materials ——— */}
        <section className="materials" aria-labelledby="materials-title">
          <div className="wrap">
            <div className="materials-head">
              <p className="kicker mono" data-reveal>
                <span>(04)</span> Materials
              </p>
              <h2 className="section-title" id="materials-title" data-reveal>
                Cloth as <em>memory</em>
              </h2>
            </div>
            <ol className="materials-list">
              {materials.map((m, i) => (
                <li key={m.name} data-reveal style={{ transitionDelay: `${i * 0.08}s` }}>
                  <div className="material-img">
                    <Image src={m.img} alt={m.alt} placeholder="blur" sizes="(max-width: 700px) 50vw, 22vw" />
                  </div>
                  <span className="mono material-n">0{i + 1}</span>
                  <h3>{m.name}</h3>
                  <p className="mono material-sub">{m.sub}</p>
                  <p>{m.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ——— Studio ——— */}
        <section className="studio" id="studio">
          <div className="wrap studio-grid">
            <div className="studio-media">
              <video
                className="studio-video"
                src="/studio.mp4"
                poster="/studio-poster.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="The artist stitching yellow thread through a textile portrait"
                data-reveal
              />
              <p className="mono studio-caption">Stitching Between the Two — studio, 2026</p>
            </div>
            <div className="studio-copy">
              <p className="kicker mono" data-reveal>
                <span>(05)</span> In the studio
              </p>
              <h2 className="section-title" data-reveal>
                Stitch <em>by</em> stitch
              </h2>
              <ol className="steps">
                {steps.map((s) => (
                  <li key={s.n} data-reveal>
                    <span className="step-n">{s.n}</span>
                    <div>
                      <h3>{s.title}</h3>
                      <p>{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <figure className="studio-still" data-reveal data-speed="-0.06">
                <Image src={roundMockup} alt="Between the Two on a dining-room wall" placeholder="blur" sizes="(max-width: 900px) 60vw, 20vw" />
              </figure>
            </div>
          </div>
        </section>

        <Stitch />

        {/* ——— About ——— */}
        <section className="about" id="about">
          <div className="wrap about-grid">
            <figure className="about-portrait" data-reveal>
              <Image
                src={artistStudio}
                alt="Tosin Kalejaye in the studio, holding a stitched oval portrait"
                placeholder="blur"
                sizes="(max-width: 900px) 100vw, 40vw"
              />
              <figcaption className="mono">Tosin Kalejaye in the studio</figcaption>
            </figure>
            <div className="about-copy">
              <p className="kicker mono" data-reveal>
                <span>(06)</span> About
              </p>
              <blockquote className="about-quote" data-reveal>
                “What I hope for is simple — <em>connection.</em>”
              </blockquote>
              <p className="about-lead" data-reveal>
                Tosin Kalejaye (b. 1992) is a Nigerian contemporary artist whose practice explores Black
                identity, cultural memory, migration, representation and belonging.
              </p>
              <div className="about-cols" data-reveal>
                <p>
                  Working primarily across painting and textile-based processes, he examines how personal
                  experiences intersect with broader social and cultural narratives. Beginning with an
                  interest in portraiture, Kalejaye has developed a practice that celebrates everyday
                  Black experiences while challenging stereotypes and conventional representations of
                  African identity.
                </p>
                <p>
                  His current work investigates indigenous textiles, particularly Aṣọ-Òkè, as both
                  material and conceptual framework for exploring migration, identity and cultural
                  continuity. Through fragmentation, stitching, layering and surface disruption, he
                  translates textile traditions into contemporary painting.
                </p>
              </div>

              <div className="cv" data-reveal>
                <div className="cv-block">
                  <h3 className="mono">Solo exhibition</h3>
                  <ul>
                    <li>
                      <span className="mono">2021</span>
                      <span>
                        <em>Give Them Their Flowers</em>, Christopher Møller Gallery, Miami
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="cv-block">
                  <h3 className="mono">Group exhibitions &amp; fairs</h3>
                  <ul>
                    <li>
                      <span className="mono">2026</span>
                      <span>
                        Group exhibition, Porto, Portugal — <em>Solitude</em>
                      </span>
                    </li>
                    <li>
                      <span className="mono">—</span>
                      <span>Exhibitions and art fairs across Europe, Africa, Asia, the Middle East and the United States</span>
                    </li>
                  </ul>
                </div>
                <div className="cv-block">
                  <h3 className="mono">Press</h3>
                  <ul>
                    <li>
                      <span className="mono">2025</span>
                      <a href={INTERVIEW} target="_blank" rel="noreferrer">
                        “In conversation with Tosin Kalejaye”, <em>The System</em> ↗
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ——— Photography ——— */}
        <section className="photo">
          <div className="wrap photo-grid">
            <div className="photo-copy">
              <p className="kicker mono" data-reveal>
                <span>(07)</span> Behind the lens
              </p>
              <h2 className="section-title" data-reveal>
                Street, <em>Porto</em>
              </h2>
              <p data-reveal>
                Alongside the studio, Tosin photographs everyday life in the streets of Porto — quiet
                decisions, passing moments, people and their companions.
              </p>
              <a className="link-line" href={INSTAGRAM_PHOTO} target="_blank" rel="noreferrer" data-reveal>
                @tosinkalejaye_photos ↗
              </a>
            </div>
            <figure className="photo-img" data-reveal>
              <div data-speed="-0.06">
                <Image
                  src={street}
                  alt="A man in a cap waits at a Porto crossing with a small curly dog"
                  placeholder="blur"
                  sizes="(max-width: 900px) 100vw, 45vw"
                />
              </div>
            </figure>
          </div>
        </section>

        {/* ——— Contact ——— */}
        <section className="contact" id="contact">
          <div className="wrap">
            <p className="kicker mono" data-reveal>
              <span>(08)</span> Enquiries
            </p>
            <a className="contact-big" href={INSTAGRAM} target="_blank" rel="noreferrer" data-reveal data-cursor="Write">
              <span>Let’s</span> <em>talk</em>
              <span className="contact-arrow" aria-hidden>
                ↗
              </span>
            </a>
            <p className="contact-text" data-reveal>
              Acquisitions, commissions, exhibitions and press. Available works and pricing on request.
            </p>
            <ul className="contact-links" data-reveal>
              <li>
                <span className="mono">Studio</span>
                <a href={INSTAGRAM} target="_blank" rel="noreferrer">
                  @kalejayetosin ↗
                </a>
              </li>
              <li>
                <span className="mono">Photography</span>
                <a href={INSTAGRAM_PHOTO} target="_blank" rel="noreferrer">
                  @tosinkalejaye_photos ↗
                </a>
              </li>
              <li>
                <span className="mono">Press</span>
                <a href={INTERVIEW} target="_blank" rel="noreferrer">
                  The System — interview ↗
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-row mono">
          <span>© {new Date().getFullYear()} Tosin Kalejaye — all works © the artist</span>
          <a href="#top">Back to top ↑</a>
        </div>
        <p className="footer-name" aria-hidden>
          Kalejaye
        </p>
      </footer>
    </>
  );
}
