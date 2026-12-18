import type { StaticImageData } from "next/image";

import solitudeStudio from "@/assets/works/solitude-studio.jpg";
import solitudeWall from "@/assets/works/solitude-wall.jpg";
import solitudeHanging from "@/assets/works/solitude-hanging.jpg";
import solitudeGalleryWide from "@/assets/works/solitude-gallery-wide.jpg";
import galleryVisitor from "@/assets/works/gallery-visitor.jpg";

import ovalBlue from "@/assets/works/oval-blue.jpg";

import betweenTwo from "@/assets/works/between-two.jpg";
import betweenTwoHeld from "@/assets/works/between-two-held.jpg";
import roundMockup from "@/assets/works/round-mockup.jpg";
import artistStudio from "@/assets/works/artist-studio.jpg";

import grace from "@/assets/works/gathered-in-grace-flat.jpg";
import graceCanvas from "@/assets/works/gathered-in-grace.jpg";
import graceD1 from "@/assets/works/grace-detail-1.jpg";
import graceD2 from "@/assets/works/grace-detail-2.jpg";
import graceD3 from "@/assets/works/grace-detail-3.jpg";
import graceD4 from "@/assets/works/grace-detail-4.jpg";
import graceRoom from "@/assets/works/grace-room.jpg";

import timbs from "@/assets/works/timbs.jpg";
import timbsCanvas from "@/assets/works/timbs-canvas.jpg";
import timbsD1 from "@/assets/works/timbs-detail-1.jpg";
import timbsD2 from "@/assets/works/timbs-detail-2.jpg";

import papa from "@/assets/works/papa.jpg";
import papaCanvas from "@/assets/works/papa-canvas.jpg";

import quiet from "@/assets/works/quiet-space-flat.jpg";
import quietCanvas from "@/assets/works/quiet-space.jpg";
import quietD1 from "@/assets/works/quiet-space-detail-1.jpg";
import quietD2 from "@/assets/works/quiet-space-detail-2.jpg";

import earlyFlower from "@/assets/works/early-flower.jpg";
import earlyTulip from "@/assets/works/early-tulip.jpg";
import earlySunflower from "@/assets/works/early-sunflower-boys.jpg";
import earlyDaisies from "@/assets/works/early-daisies.jpg";
import earlyGele from "@/assets/works/early-gele.jpg";
import earlyDriver from "@/assets/works/early-driver.jpg";

export type Category = "textile" | "painting" | "earlier";

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "textile", label: "Textile & mixed media" },
  { id: "painting", label: "Painting" },
  { id: "earlier", label: "Earlier work" },
];

export type Work = {
  slug: string;
  title: string;
  year: string;
  medium: string;
  size?: string;
  category: Category;
  note?: string;
  cover: StaticImageData;
  alt: string;
  views: { src: StaticImageData; alt: string }[];
};

export const works: Work[] = [
  {
    slug: "solitude",
    title: "Solitude",
    year: "2026",
    medium:
      "Mixed media — Aṣọ-Òkè textile, polypropylene woven plastic (Ghana Must Go bag), oil and charcoal on canvas",
    size: "35 × 45 cm",
    category: "textile",
    note: "A central figure, eyes closed, retreats into the self where personal memories, emotions and questions of belonging quietly unfold.",
    cover: solitudeStudio,
    alt: "Solitude — a drawn face with closed eyes, framed by strips of Aṣọ-Òkè over a blue and red Ghana Must Go weave",
    views: [
      { src: solitudeStudio, alt: "Solitude, full view" },
      { src: solitudeWall, alt: "Solitude hung beside a round mirror" },
      { src: solitudeHanging, alt: "Solitude suspended on a gallery wall" },
      { src: solitudeGalleryWide, alt: "Solitude shown in a group exhibition" },
      { src: galleryVisitor, alt: "A visitor looking at Solitude in the gallery" },
    ],
  },
  {
    slug: "gathered-in-grace",
    title: "Gathered in Grace",
    year: "2026",
    medium: "Oil on canvas",
    size: "70 × 64 cm",
    category: "painting",
    note: "Four women held together in ochre light — a portrait of family, care and quiet strength.",
    cover: grace,
    alt: "Gathered in Grace — four Black women in warm ochre tones, faces marked with zig-zag lines",
    views: [
      { src: grace, alt: "Gathered in Grace, full view" },
      { src: graceD2, alt: "Detail — woman with afro, looking out" },
      { src: graceD3, alt: "Detail — woman glancing over her shoulder" },
      { src: graceD4, alt: "Detail — woman in a pink head wrap" },
      { src: graceD1, alt: "Detail — young woman with braids" },
      { src: graceCanvas, alt: "Gathered in Grace, the stretched canvas" },
      { src: graceRoom, alt: "Gathered in Grace in a room setting" },
    ],
  },
  {
    slug: "between-the-two",
    title: "Between the Two",
    year: "2026",
    medium: "Mixed media — Aṣọ-Òkè textile, jute fabric, oil on canvas",
    category: "textile",
    note: "A face pieced from brown Aṣọ-Òkè and jute, held together with visible yellow stitches.",
    cover: betweenTwo,
    alt: "Between the Two — an oval portrait stitched from brown striped Aṣọ-Òkè and jute with yellow thread",
    views: [
      { src: betweenTwo, alt: "Between the Two, full view" },
      { src: betweenTwoHeld, alt: "Between the Two held against a dark background" },
      { src: roundMockup, alt: "Between the Two on a wall in a dining room" },
      { src: artistStudio, alt: "The artist stitching Between the Two in the studio" },
    ],
  },
  {
    slug: "timbs-on",
    title: "Timbs On, Never Walking Alone",
    year: "2026",
    medium: "Mixed media, oil on canvas",
    size: "76 × 55 cm",
    category: "painting",
    note: "A young man laces his boots; the thread runs on to the dog beside him.",
    cover: timbs,
    alt: "Timbs On, Never Walking Alone — a young man tying a tan boot while a spaniel sits beside him",
    views: [
      { src: timbs, alt: "Timbs On, Never Walking Alone, full view" },
      { src: timbsCanvas, alt: "The stretched canvas" },
      { src: timbsD2, alt: "Detail — head and textured hair" },
      { src: timbsD1, alt: "Detail — hands lacing the boot" },
    ],
  },
  {
    slug: "untitled-2026",
    title: "Untitled",
    year: "2026",
    medium: "Mixed media — Aṣọ-Òkè textile, Ghana Must Go bag, oil on canvas",
    category: "textile",
    cover: ovalBlue,
    alt: "Untitled — an oval profile stitched from maroon Aṣọ-Òkè and yellow woven plastic on a painted blue ground",
    views: [{ src: ovalBlue, alt: "Untitled, full view" }],
  },
  {
    slug: "papa",
    title: "Papa",
    year: "2026",
    medium: "Mixed media on canvas",
    size: "16 × 20 in",
    category: "painting",
    note: "“Before the world became loud, I learned safety from your arms.”",
    cover: papa,
    alt: "Papa — a father holding his young daughter close against a teal ground",
    views: [
      { src: papa, alt: "Papa, full view" },
      { src: papaCanvas, alt: "Papa, the stretched canvas" },
    ],
  },
  {
    slug: "her-quiet-space",
    title: "Her Quiet Space",
    year: "2026",
    medium: "Oil and charcoal on canvas",
    size: "41 × 51 cm",
    category: "painting",
    cover: quiet,
    alt: "A figure in a green jacket in profile, hands pressed together at the lips, eyes closed",
    views: [
      { src: quiet, alt: "Full view" },
      { src: quietD1, alt: "Detail — profile and hands" },
      { src: quietD2, alt: "Detail — the drawn face" },
      { src: quietCanvas, alt: "The stretched canvas" },
    ],
  },
  {
    slug: "earlier-flower",
    title: "Untitled",
    year: "2023",
    medium: "Oil and charcoal on canvas",
    category: "earlier",
    cover: earlyFlower,
    alt: "A girl in a white top holding a red flower, her skin drawn as a lattice of lines, on a yellow-to-blue ground",
    views: [{ src: earlyFlower, alt: "Earlier work, 2023" }],
  },
  {
    slug: "earlier-sunflower",
    title: "Untitled",
    year: "2024",
    medium: "Oil and charcoal on canvas",
    category: "earlier",
    cover: earlySunflower,
    alt: "Two boys in orange and blue t-shirts seated in front of a giant sunflower",
    views: [{ src: earlySunflower, alt: "Earlier work, 2024" }],
  },
  {
    slug: "earlier-tulip",
    title: "Untitled",
    year: "2024",
    medium: "Oil and charcoal on canvas",
    category: "earlier",
    cover: earlyTulip,
    alt: "A boy in a yellow jacket holding a bouquet with a pale pink tulip",
    views: [{ src: earlyTulip, alt: "Earlier work, 2024" }],
  },
  {
    slug: "earlier-daisies",
    title: "Untitled",
    year: "2023–24",
    medium: "Oil and charcoal on canvas",
    category: "earlier",
    cover: earlyDaisies,
    alt: "A young man in a white baseball shirt with yellow daisies between his fingers",
    views: [{ src: earlyDaisies, alt: "Earlier work" }],
  },
  {
    slug: "earlier-gele",
    title: "Untitled",
    year: "2023–24",
    medium: "Oil and charcoal on canvas",
    category: "earlier",
    cover: earlyGele,
    alt: "A seated woman in a purple and cream gele and shawl, with a gold pendant",
    views: [{ src: earlyGele, alt: "Earlier work" }],
  },
  {
    slug: "earlier-driver",
    title: "Untitled",
    year: "2023–24",
    medium: "Oil and charcoal on canvas",
    category: "earlier",
    cover: earlyDriver,
    alt: "A young man leaning on a steering wheel, seen through a car window",
    views: [{ src: earlyDriver, alt: "Earlier work" }],
  },
];

/* ——— Chapters: the works given a full "room" on the page ——— */
export type Chapter = {
  slug: string;
  numeral: string;
  kicker: string;
  paragraphs: string[];
  details: { src: StaticImageData; alt: string; caption: string }[];
};

export const chapters: Chapter[] = [
  {
    slug: "solitude",
    numeral: "I",
    kicker: "Shown in Porto, 2026",
    paragraphs: [
      "Solitude explores the relationship between displacement, identity, memory and the experience of being inwardly disconnected from one’s familiar surroundings. The central figure, eyes closed, evokes a retreat into the self where personal memories, emotions and questions of belonging quietly unfold.",
      "Aṣọ-Òkè stands for cultural identity, memory and continuity; the Ghana Must Go weave for migration, displacement and the African migrant experience. Together they consider solitude as an internal condition — carrying fragments of home across geographical and cultural boundaries.",
    ],
    details: [
      { src: solitudeHanging, alt: "Solitude suspended on a gallery wall", caption: "Installation view" },
      { src: galleryVisitor, alt: "A visitor looking at Solitude", caption: "In the gallery, Porto" },
    ],
  },
  {
    slug: "gathered-in-grace",
    numeral: "II",
    kicker: "Oil on canvas, 2026",
    paragraphs: [
      "Four women gathered close in a field of ochre. Their faces are drawn as much as painted — hatched in charcoal tones and crossed by the zig-zag lines that run through Kalejaye’s figures like seams.",
      "Flakes of bright ochre drift across the surface, catching on hair and shoulder: a portrait of kinship, closeness and the grace of being held together.",
    ],
    details: [
      { src: graceD2, alt: "Detail of a woman with an afro looking out", caption: "Detail" },
      { src: graceD4, alt: "Detail of a woman in a pink head wrap", caption: "Detail" },
    ],
  },
  {
    slug: "timbs-on",
    numeral: "III",
    kicker: "Mixed media, oil on canvas, 2026",
    paragraphs: [
      "A young man bends to lace his boots. The lace becomes a single drawn thread that leaves his hands and runs across the floor to the dog sitting beside him.",
      "An everyday gesture turned into a line of companionship — the title says the rest: never walking alone.",
    ],
    details: [
      { src: timbsD2, alt: "Detail of the head and textured hair", caption: "Detail" },
      { src: timbsD1, alt: "Detail of hands lacing the boot", caption: "Detail" },
    ],
  },
];

/* ——— Up close: surface details ——— */
export const closeUps: { src: StaticImageData; alt: string; work: string }[] = [
  { src: graceD1, alt: "Charcoal hatching across a young woman’s face", work: "Gathered in Grace" },
  { src: quietD2, alt: "The drawn face of Her Quiet Space, eyes closed", work: "Her Quiet Space" },
  { src: timbsD1, alt: "Hands lacing a tan boot", work: "Timbs On, Never Walking Alone" },
  { src: betweenTwoHeld, alt: "Stitched Aṣọ-Òkè portrait held against black", work: "Between the Two" },
  { src: graceD3, alt: "A woman glancing over her shoulder", work: "Gathered in Grace" },
  { src: quietD1, alt: "Profile with hands pressed to the lips", work: "Her Quiet Space" },
  { src: papa, alt: "A father holding his daughter", work: "Papa" },
  { src: timbsD2, alt: "Impasto hair flecked with ochre", work: "Timbs On, Never Walking Alone" },
];
