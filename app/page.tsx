import Image from "next/image";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import WorkGallery from "@/components/WorkGallery";

import solitude from "@/assets/works/solitude-studio.jpg";
import grace from "@/assets/works/gathered-in-grace.jpg";
import visitor from "@/assets/works/gallery-visitor.jpg";
import solitudeHanging from "@/assets/works/solitude-hanging.jpg";
import studio from "@/assets/works/artist-studio.jpg";
import street from "@/assets/works/photo-street-1.jpg";
import graceDetail from "@/assets/works/grace-detail-3.jpg";

const INSTAGRAM = "https://www.instagram.com/kalejayetosin/";
const INSTAGRAM_PHOTO = "https://www.instagram.com/tosinkalejaye_photos/";
const INTERVIEW =
  "https://systemagazine.wordpress.com/2025/12/28/in-conversation-with-tosin-kalejaye/";

const materials = ["Aṣọ-Òkè", "Ghana Must Go weave", "Jute", "Oil", "Charcoal", "Thread", "Canvas"];

const timeline = [
  {
    year: "2026",
    title: "Solitude",
    text: "Group exhibition, Porto, Portugal. Aṣọ-Òkè, Ghana Must Go weave, oil and charcoal on canvas.",
    tag: "Group show",
  },
  {
    year: "2025",
    title: "In conversation with Tosin Kalejaye",
    text: "Feature and interview, The System magazine — “What I hope for is simple: connection.”",
    tag: "Press",
    href: INTERVIEW,
  },
  {
    year: "2021",
    title: "Give Them Their Flowers",
    text: "First solo exhibition, Christopher Møller Gallery, Miami.",
    tag: "Solo show",
  },
  {
    year: "Ongoing",
    title: "International exhibitions & art fairs",
    text: "Work shown across Europe, Africa, Asia, the Middle East and the United States.",
    tag: "Selected",
  },
];

const process = [
  {
    n: "01",
    title: "Drawing the face",
    text: "Each portrait begins in charcoal and oil — a face drawn closely, often with eyes closed, carrying the zig-zag marks that run through the work.",
  },
  {
    n: "02",
    title: "Cutting & layering cloth",
    text: "Strips of Aṣọ-Òkè, jute and the checked weave of the Ghana Must Go bag are cut, fragmented and layered across the surface.",
  },
  {
    n: "03",
    title: "Stitching it together",
    text: "Visible yellow thread binds the pieces — a record of the hand, and of how identities are mended and carried across borders.",
  },
];

export default function Home() {
  return (
    <>
      <Header />
      <Reveal />
      <main id="main">
        {/* ——— Hero ——— */}
        <section className="hero" id="top">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow" data-reveal>
                Studio of Tosin Kalejaye — N° 01
              </p>
              <h1 className="display" data-reveal>
                Identity, memory
                <br />
                <em>&amp; the fabric of belonging.</em>
              </h1>
              <p className="lede" data-reveal>
                Nigerian contemporary artist working across painting and textile. Portraits drawn in
                charcoal and oil, then cut, layered and stitched with Aṣọ-Òkè and the woven plastic
                of the Ghana Must Go bag.
              </p>
              <div className="hero-actions" data-reveal>
                <a href="#work" className="btn btn-dark">
                  View the work →
                </a>
                <a href="#contact" className="btn btn-ghost">
                  Enquire / commission →
                </a>
              </div>
              <dl className="facts" data-reveal>
                <div>
                  <dt>Practice</dt>
                  <dd>Painting, Textile, Mixed media</dd>
                </div>
                <div>
                  <dt>Born</dt>
                  <dd>1992, Nigeria</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>
                    <span className="status-dot" aria-hidden /> Available for enquiries
                  </dd>
                </div>
              </dl>
            </div>

            <div className="hero-art" data-reveal>
              <figure className="hero-main">
                <Image
                  src={solitude}
                  alt="Solitude, 2026 — a face with closed eyes framed by strips of Aṣọ-Òkè over a Ghana Must Go weave"
                  placeholder="blur"
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 900px) 90vw, 40vw"
                />
                <figcaption>
                  <em>Solitude</em>, 2026 — Aṣọ-Òkè, Ghana Must Go weave, oil &amp; charcoal on canvas
                </figcaption>
              </figure>
              <figure className="hero-secondary">
                <Image
                  src={grace}
                  alt="Gathered in Grace, 2026 — four women in warm ochre tones"
                  placeholder="blur"
                  sizes="(max-width: 900px) 50vw, 18vw"
                />
                <figcaption>
                  <em>Gathered in Grace</em>, 2026
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ——— Materials marquee ——— */}
        <div className="marquee" aria-label={`Materials: ${materials.join(", ")}`}>
          <div className="marquee-track" aria-hidden>
            {[0, 1].map((k) => (
              <span key={k} className="marquee-group">
                {materials.map((m) => (
                  <span key={m + k} className="marquee-item">
                    {m}
                    <span className="stitch">✕</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* ——— Work ——— */}
        <section className="section" id="work">
          <div className="container">
            <div className="section-head" data-reveal>
              <p className="eyebrow">01 — Selected work</p>
              <h2 className="h2">
                Portraits, <em>pieced together.</em>
              </h2>
              <p className="section-intro">
                Select a work to see it in full, with details, installation views and studio shots.
              </p>
            </div>
            <WorkGallery />
          </div>
        </section>

        {/* ——— Feature: Solitude ——— */}
        <section className="feature">
          <div className="container feature-grid">
            <figure className="feature-media" data-reveal>
              <Image
                src={visitor}
                alt="A visitor in a beige coat looks at Solitude in a Porto gallery"
                placeholder="blur"
                sizes="(max-width: 900px) 100vw, 45vw"
              />
            </figure>
            <div className="feature-copy" data-reveal>
              <p className="eyebrow">In focus</p>
              <h2 className="h2">
                Solitude, <em>2026</em>
              </h2>
              <p>
                <em>Solitude</em> explores the relationship between displacement, identity, memory
                and the experience of being inwardly disconnected from one’s familiar surroundings. The
                central figure, depicted with closed eyes and a contemplative expression, evokes a
                state of introspection — a retreat into the self where personal memories, emotions and
                questions of belonging quietly unfold.
              </p>
              <p>
                Aṣọ-Òkè represents cultural identity, memory and continuity, while the Ghana Must Go
                pattern evokes migration, displacement and the African migrant experience. Together
                they reflect on solitude as an internal condition of negotiating identity and
                belonging while carrying fragments of home across geographical and cultural
                boundaries.
              </p>
              <figure className="feature-inset">
                <Image
                  src={solitudeHanging}
                  alt="Solitude hanging on a gallery wall"
                  placeholder="blur"
                  sizes="200px"
                />
              </figure>
            </div>
          </div>
        </section>

        {/* ——— About ——— */}
        <section className="section" id="about">
          <div className="container about-grid">
            <div className="about-quote" data-reveal>
              <p className="eyebrow">02 — About</p>
              <blockquote>
                “What I hope for is simple — <em>connection.</em>”
              </blockquote>
              <a className="text-link" href={INTERVIEW} target="_blank" rel="noreferrer">
                Read the interview in The System ↗
              </a>
            </div>
            <div className="about-body" data-reveal>
              <p className="big">
                Tosin Kalejaye (b. 1992) is a Nigerian contemporary artist whose practice explores
                Black identity, cultural memory, migration, representation and <em>belonging.</em>
              </p>
              <p>
                Working primarily across painting and textile-based processes, he examines how
                personal experiences intersect with broader social and cultural narratives. Beginning
                with an interest in portraiture, Kalejaye has developed a practice that celebrates
                everyday Black experiences while challenging stereotypes and conventional
                representations of African identity.
              </p>
              <p>
                His current work investigates indigenous textiles, particularly Aṣọ-Òkè, as both
                material and conceptual framework for exploring migration, identity and cultural
                continuity. Through fragmentation, stitching, layering and surface disruption, he
                translates textile traditions into contemporary painting, questioning how cultural
                symbols evolve across geographical and personal contexts.
              </p>
              <div className="stats">
                <div>
                  <span className="stat-num">1992</span>
                  <span className="stat-label">Born, Nigeria</span>
                </div>
                <div>
                  <span className="stat-num">2021</span>
                  <span className="stat-label">First solo show, Miami</span>
                </div>
                <div>
                  <span className="stat-num">5</span>
                  <span className="stat-label">Regions exhibited</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ——— Studio / process ——— */}
        <section className="studio" id="studio">
          <div className="container">
            <div className="section-head light" data-reveal>
              <p className="eyebrow">03 — In the studio</p>
              <h2 className="h2">
                Thread by thread, <em>by hand.</em>
              </h2>
            </div>
            <div className="studio-grid">
              <div className="studio-media" data-reveal>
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
                />
                <figure className="studio-still">
                  <Image
                    src={studio}
                    alt="The artist in the studio, holding a stitched oval portrait"
                    placeholder="blur"
                    sizes="(max-width: 900px) 60vw, 22vw"
                  />
                </figure>
              </div>
              <ol className="steps">
                {process.map((p) => (
                  <li key={p.n} data-reveal>
                    <span className="step-n">{p.n}</span>
                    <div>
                      <h3>{p.title}</h3>
                      <p>{p.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ——— Exhibitions ——— */}
        <section className="section" id="exhibitions">
          <div className="container">
            <div className="section-head" data-reveal>
              <p className="eyebrow">04 — Exhibitions &amp; press</p>
              <h2 className="h2">
                Shown across <em>five regions.</em>
              </h2>
            </div>
            <ol className="timeline">
              {timeline.map((t) => (
                <li key={t.title} data-reveal>
                  <span className="tl-year">{t.year}</span>
                  <div className="tl-body">
                    <h3>
                      {t.href ? (
                        <a href={t.href} target="_blank" rel="noreferrer">
                          {t.title} ↗
                        </a>
                      ) : (
                        t.title
                      )}
                    </h3>
                    <p>{t.text}</p>
                  </div>
                  <span className="tl-tag">{t.tag}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ——— Photography ——— */}
        <section className="photo-strip">
          <div className="container photo-grid">
            <figure data-reveal>
              <Image
                src={street}
                alt="Street photograph in Porto — a man in a cap waits at a crossing with a small curly dog"
                placeholder="blur"
                sizes="(max-width: 900px) 100vw, 40vw"
              />
            </figure>
            <div className="photo-copy" data-reveal>
              <p className="eyebrow">Also behind the lens</p>
              <h2 className="h2">
                Street photography, <em>Porto.</em>
              </h2>
              <p>
                Alongside the studio, Tosin photographs everyday life in the streets of Porto —
                quiet decisions, passing moments, people and their companions.
              </p>
              <a className="text-link" href={INSTAGRAM_PHOTO} target="_blank" rel="noreferrer">
                @tosinkalejaye_photos ↗
              </a>
            </div>
          </div>
        </section>

        {/* ——— Contact ——— */}
        <section className="contact" id="contact">
          <div className="contact-bg" aria-hidden>
            <Image src={graceDetail} alt="" fill sizes="100vw" placeholder="blur" />
          </div>
          <div className="container contact-inner">
            <p className="eyebrow" data-reveal>
              05 — Get in touch
            </p>
            <h2 className="display" data-reveal>
              Let’s make
              <br />
              <em>something that stays.</em>
            </h2>
            <p className="lede" data-reveal>
              For acquisitions, commissions, exhibitions and press, send a message — available works
              and pricing on request.
            </p>
            <ul className="contact-links" data-reveal>
              <li>
                <a href={INSTAGRAM} target="_blank" rel="noreferrer">
                  <span>Instagram</span>
                  <span>@kalejayetosin ↗</span>
                </a>
              </li>
              <li>
                <a href={INSTAGRAM_PHOTO} target="_blank" rel="noreferrer">
                  <span>Photography</span>
                  <span>@tosinkalejaye_photos ↗</span>
                </a>
              </li>
              <li>
                <a href={INTERVIEW} target="_blank" rel="noreferrer">
                  <span>Press</span>
                  <span>The System — interview ↗</span>
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Tosin Kalejaye. All works © the artist.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
