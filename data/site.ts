/**
 * Everything the site reads from one place: site content (from data.json), photo assignment,
 * tone colours, text helpers and the global Tailwind class strings.
 */
import data from "@/data/data.json";

const env = data.Packaging;
const s = env.sections;

export const fonts = env.fonts;
export const pageTemplates = env.templateComponents["template-1"].pages as unknown as Record<
  string,
  { hero: string | null; components: { key: string; component: string; props?: Record<string, unknown> }[] }
>;

export type HeroData = { title: string; subtitle?: string; parent: { label: string; href: string } | null; kind: string };
export const heroes = s.Hero.variants.PkgHero1 as unknown as Record<string, HeroData>;
export const chrome = s.SiteChromeContent.variants.PkgSiteChrome1;

export const content = {
  homeHero: s.HomeHero.variants.PkgHomeHero1,
  duo: s.CategoryDuo.variants.PkgCategoryDuo1,
  about: s.About.variants.PkgAbout1,
  stats: s.Stats.variants.PkgStats1,
  services: s.Services.variants.PkgServices1,
  products: s.Products.variants.PkgProducts1,
  process: s.Process.variants.PkgProcess1,
  materials: s.Materials.variants.PkgMaterials1,
  industries: s.Industries.variants.PkgIndustries1,
  sustainability: s.Sustainability.variants.PkgSustainability1,
  cases: s.CaseStudies.variants.PkgCaseStudies1,
  gallery: s.Gallery.variants.PkgGallery1,
  team: s.Team.variants.PkgTeam1,
  awards: s.Awards.variants.PkgAwards1,
  testimonials: s.Testimonials.variants.PkgTestimonials1,
  blog: s.Blog.variants.PkgBlog1,
  faq: s.Faq.variants.PkgFaq1,
  timeline: s.Timeline.variants.PkgTimeline1,
  values: s.Values.variants.PkgValues1,
  mission: s.Mission.variants.PkgMission1,
  why: s.WhyChoose.variants.PkgWhyChoose1,
  quote: s.QuoteForm.variants.PkgQuoteForm1,
  sample: s.SampleKit.variants.PkgSampleKit1,
  contact: s.ContactFormContent.variants.PkgContactForm1,
  privacy: s.PrivacyPolicy.variants.PkgPrivacy1,
  terms: s.Terms.variants.PkgTerms1,
  sitemap: s.Sitemap.variants.PkgSitemap1,
  thankYou: s.ThankYouContent.variants.PkgThankYou1,
};

export type Product = (typeof content.products.items)[number];
export type Service = (typeof content.services.items)[number];
export type Post = (typeof content.blog.items)[number];
export type Member = (typeof content.team.members)[number];
export type CaseStudy = (typeof content.cases.items)[number];

export const getProduct = (slug: string) => content.products.items.find((i) => i.slug === slug);
export const getService = (slug: string) => content.services.items.find((i) => i.slug === slug);
export const getPost = (slug: string) => content.blog.items.find((i) => i.slug === slug);

export const formatDate = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

// ────────────────────────────────────────────────────────────────────────────
// Photos: real packaging photos assigned per slot
// ────────────────────────────────────────────────────────────────────────────

/** Real packaging photos (Unsplash, in /public/photos), best match first per illustration `kind`. */
const PREFERRED: Record<string, string[]> = {
  "shipping-box": ["box3", "taped1", "m-brownbg", "open1", "m-corr"],
  mailer: ["taped1", "open1", "box3", "m-brownbg"],
  carton: ["m-corr", "open1", "n-recycle", "n-pallets"],
  "box-stack": ["n-pallets", "m-brownbg", "m-corr", "n-recycle"],
  "gift-box": ["gift1", "q-boxes2", "m-pinecone", "m-twine"],
  "paper-bag": ["bag2", "p-bag2", "n-bag3", "q-env2"],
  pouch: ["n-bag3", "bag2", "q-env2"],
  "pizza-box": ["pizza1", "pizza2", "pizza3"],
  "paper-roll": ["q-env2", "m-brownpaper", "m-corr"],
  tube: ["m-brownpaper", "q-env2", "m-corr"],
  ream: ["q-note1", "r-note3", "q-env3", "env2"],
  folder: ["q-env3", "r-note4", "q-env1", "env2"],
  notebook: ["note1", "q-note1", "r-note2", "r-note3", "r-note4"],
  envelope: ["q-env1", "q-env3", "env2"],
  stickers: ["r-stick", "m-twine", "q-env1", "q-boxes2"],
  cup: ["open1", "m-twine"],
};

/** Slots where a specific photo tells the story better than the kind default. */
const OVERRIDES: Record<string, string> = {
  "product:paper-gift-bags": "q-boxes2",
  "product:stand-up-pouches": "q-env2",
  "product:rigid-gift-boxes": "m-pinecone",
  "duo:Paper:0": "m-brownpaper",
  "slide:0": "gift1",
  "slide:1": "m-twine",
  "slide:2": "p-bag2",
  "hero:Sustainability": "m-forest1",
  "hero:Our Process": "m-conv",
  "hero:Materials Guide": "m-corr",
  "hero:Awards & Certificates": "m-twine",
  "service:sustainable-sourcing": "m-forest2",
  "service:warehousing-fulfilment": "n-pallets",
  "material:Recycled Paper": "n-recycle",
  "material:Greaseproof & Glassine": "pizza3",
};

const ALL = Array.from(new Set(Object.values(PREFERRED).flat()));

type Slot = { key: string; kind: string; pages: string[] };
const first = <T,>(x: { variants: Record<string, T> }) => Object.values(x.variants)[0];

const FEATURED = ["corrugated-shipping-boxes", "e-commerce-mailer-boxes", "rigid-gift-boxes", "kraft-paper-bags", "kraft-paper-rolls", "custom-notebooks", "stand-up-pouches", "copier-and-office-paper"];
const products = first(s.Products).items as { slug: string; kind: string; category: string }[];
const materials = first(s.Materials).items as { name: string; kind: string }[];
const heroList = Object.values(first(s.Hero) as Record<string, { title: string; kind: string }>);

/** Every illustrated slot on the site, with the pages it shows up on (photos must not repeat within a page). */
const slots: Slot[] = [
  ...products.map((x): Slot => ({ key: `product:${x.slug}`, kind: x.kind, pages: [x.category.toLowerCase(), ...(FEATURED.includes(x.slug) ? ["home"] : [])] })),
  ...(first(s.Gallery).items as { title: string; kind: string }[]).map((x): Slot => ({ key: `gallery:${x.title}`, kind: x.kind, pages: ["gallery"] })),
  ...(first(s.Blog).items as { slug: string; kind: string }[]).map((x): Slot => ({ key: `blog:${x.slug}`, kind: x.kind, pages: ["blog"] })),
  ...(first(s.Services).items as { slug: string; kind: string }[]).map((x): Slot => ({ key: `service:${x.slug}`, kind: x.kind, pages: ["service", "home"] })),
  ...materials.map((x, i): Slot => ({ key: `material:${x.name}`, kind: x.kind, pages: ["materials", ...(i < 4 ? ["packaging", "paper", "sample"] : [])] })),
  ...(first(s.Industries).items as { name: string; kind: string }[]).map((x): Slot => ({ key: `industry:${x.name}`, kind: x.kind, pages: ["industries"] })),
  ...(first(s.CaseStudies).items as { slug: string; kind: string }[]).map((x): Slot => ({ key: `case:${x.slug}`, kind: x.kind, pages: ["cases", "industries"] })),
  ...(first(s.HomeHero).slides as { kind: string }[]).map((x, i): Slot => ({ key: `slide:${i}`, kind: x.kind, pages: ["home"] })),
  ...(first(s.About).kinds as string[][]).map((k, i): Slot => ({ key: `about:${i}`, kind: k[0], pages: ["home", "about"] })),
  ...(first(s.CategoryDuo).cards as { title: string; kinds: string[][] }[]).flatMap((c) => c.kinds.map((k, i): Slot => ({ key: `duo:${c.title}:${i}`, kind: k[0], pages: ["home"] }))),
  ...heroList.map((h): Slot => ({ key: `hero:${h.title}`, kind: h.kind, pages: [] })),
  { key: "misc:faq", kind: "mailer", pages: ["home"] },
  { key: "misc:quote", kind: "shipping-box", pages: ["quote"] },
  { key: "misc:sample", kind: "box-stack", pages: ["sample"] },
  { key: "misc:contact", kind: "mailer", pages: ["contact"] },
  { key: "misc:thanks", kind: "gift-box", pages: ["thanks"] },
  { key: "misc:404", kind: "shipping-box", pages: ["404"] },
];

/** Page names that share a screen with each hero title. */
const heroPage = (title: string) => ({ Packaging: "packaging", "Paper Products": "paper", "Our Services": "service", "Materials Guide": "materials", Industries: "industries", "Free Sample Kit": "sample", "Case Studies": "cases", "About Us": "about", Gallery: "gallery", Blog: "blog" })[title as never] as string | undefined;

// Big visible cards first, so they get the best (and distinct) photos.
slots.sort((a, b) => Number(b.key.startsWith("duo:")) - Number(a.key.startsWith("duo:")));

/**
 * Hand each slot the best-matching photo that is not already on one of its pages;
 * among those, prefer the least-used so photos spread across the whole site.
 */
const used = new Map<string, number>();
const onPage = new Map<string, Set<string>>();
const table = new Map<string, string>();
const claim = (key: string, file: string, pages: string[]) => {
  table.set(key, file);
  used.set(file, (used.get(file) ?? 0) + 1);
  for (const p of pages) onPage.set(p, (onPage.get(p) ?? new Set()).add(file));
};
const pagesOf = (slot: Slot) => slot.key.startsWith("hero:") ? [heroPage(slot.key.slice(5)) ?? slot.key] : slot.pages;

for (const slot of slots) if (OVERRIDES[slot.key]) claim(slot.key, OVERRIDES[slot.key], pagesOf(slot));
for (const slot of slots) {
  if (table.has(slot.key)) continue;
  const pages = pagesOf(slot);
  const preferred = PREFERRED[slot.kind] ?? [];
  const free = [...preferred, ...ALL.filter((f) => !preferred.includes(f))].filter((f) => pages.every((p) => !onPage.get(p)?.has(f)));
  const pool = free.length ? free : preferred;
  const score = (f: string) => (used.get(f) ?? 0) + (preferred.includes(f) ? 0 : 3);
  const best = pool.reduce((a, b) => (score(b) < score(a) ? b : a));
  claim(slot.key, best, pages);
}

/** Dynamic pages (product/service/blog detail heroes) fall back to a second-choice photo so they differ from the page content. */
export const photoSrc = (key: string, kind: string) => {
  const fallback = PREFERRED[kind]?.[1] ?? PREFERRED[kind]?.[0] ?? ALL[0];
  return `/photos/${table.get(key) ?? fallback}.webp`;
};

// ────────────────────────────────────────────────────────────────────────────
// Tones: pastel card backgrounds
// ────────────────────────────────────────────────────────────────────────────

const toneBg: Record<string, string> = { sky: "bg-[#e4e9f3]", peach: "bg-[#ffe5d6]", mint: "bg-[#edf0f7]", butter: "bg-[#fff0e6]", lilac: "bg-[#dfe5f1]", rose: "bg-[#ffdcc9]", kraft: "bg-[#f0dfc2]" };
export const toneClass = (t: string) => toneBg[t] ?? "bg-[#f0dfc2]";

// ────────────────────────────────────────────────────────────────────────────
// Text helpers
// ────────────────────────────────────────────────────────────────────────────

/** Splits a short label into two balanced lines (by words, or at the hyphen for one-word labels). */
export const twoLines = (label: string): string[] => {
  const words = label.split(/\s+/).filter(Boolean);
  if (words.length === 1) {
    const [head, ...tail] = label.split("-");
    return tail.length ? [head, tail.join("-")] : [label, "\u00A0"];
  }
  const half = Math.ceil(words.length / 2);
  return [words.slice(0, half).join(" "), words.slice(half).join(" ")];
};

// ────────────────────────────────────────────────────────────────────────────
// Global styles: site-wide Tailwind classes
// ────────────────────────────────────────────────────────────────────────────

/**
 * Site-wide styles written as Tailwind utilities (no custom CSS).
 * Every class below is a literal string so Tailwind can detect it.
 * Arbitrary variants like `[&_h1]:` target descendants of <body>.
 */

/** Page base: colours, body font size, background glow, text selection. */
export const BODY_BASE = [
  "bg-[#fbf5e9] text-[#13203a] text-[16px] leading-[1.6] antialiased overflow-x-clip bg-fixed",
  "bg-[image:radial-gradient(circle_at_12%_8%,rgba(143,160,200,0.2),transparent_34%),radial-gradient(circle_at_92%_22%,rgba(242,107,46,0.16),transparent_32%),radial-gradient(circle_at_20%_90%,rgba(220,74,18,0.1),transparent_36%)]",
  "selection:bg-[#dc4a12] selection:text-white",
].join(" ");

/** One heading scale for the whole site: each heading is capped at 3 lines on phones and 2 lines from 640px. */
export const HEADINGS = [
  "[&_:is(h1,h2,h3,h4)]:font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif]",
  "[&_:is(h1,h2,h3,h4)]:font-bold",
  "[&_:is(h1,h2,h3,h4)]:tracking-[-0.02em]",
  "[&_:is(h1,h2,h3,h4)]:[text-wrap:balance]",
  "[&_h1]:text-[clamp(1.9rem,3.8vw,3rem)]",
  "[&_h1]:leading-[1.15]",
  "[&_h2]:text-[clamp(1.7rem,3.2vw,2.4rem)]",
  "[&_h2]:leading-[1.15]",
  "[&_h3]:text-[clamp(1.2rem,1.7vw,1.5rem)]",
  "[&_h3]:leading-[1.2]",
  "[&_h4]:text-[1.1rem]",
  "[&_h4]:leading-[1.25]",
  "[&_:is(h1,h2,h3):not([class*=flex])]:[display:-webkit-box]",
  "[&_:is(h1,h2,h3):not([class*=flex])]:[-webkit-box-orient:vertical]",
  "[&_:is(h1,h2,h3):not([class*=flex])]:[-webkit-line-clamp:3]",
  "sm:[&_:is(h1,h2,h3):not([class*=flex])]:[-webkit-line-clamp:2]",
  "[&_:is(h1,h2,h3):not([class*=flex])]:[line-clamp:3]",
  "sm:[&_:is(h1,h2,h3):not([class*=flex])]:[line-clamp:2]",
  "[&_:is(h1,h2,h3):not([class*=flex])]:overflow-hidden",
  "[&_:is(h1,h2,h3):not([class*=flex])]:py-[.08em]",
  "[&_:is(h1,h2,h3):not([class*=flex])]:[margin-block-end:calc(-0.08em)]",
].join(" ");

/** Hover motion for lucide icons and icon tiles (the wiggle itself lives in IconMotion). */
export const ICON_MOTION = [
  "[&_svg.lucide]:[transition:transform_.35s_cubic-bezier(.34,1.56,.64,1)]",
  "[&_svg.lucide]:origin-center",
  "[&_:is(span,div):has(>svg.lucide):is(.grid,.inline-grid)[class*=rounded]:not([class*=group-hover])]:[transition:transform_.4s_cubic-bezier(.34,1.56,.64,1),box-shadow_.3s_ease,background-color_.3s_ease]",
  "[&_:is(span,div):has(>svg.lucide):is(.grid,.inline-grid)[class*=rounded]:not([class*=group-hover]):hover]:[transform:translateY(-3px)_scale(1.12)_rotate(-6deg)]",
  "[&_:is(span,div):has(>svg.lucide):is(.grid,.inline-grid)[class*=rounded]:not([class*=group-hover]):hover]:[box-shadow:0_10px_22px_rgba(19,32,58,.22)]",
  "[&_:is(.group,.die-cut,li,article,a,button,h1,h2,h3,h4,p):hover_:is(span,div):has(>svg.lucide):is(.grid,.inline-grid)[class*=rounded]:not([class*=group-hover])]:[transform:translateY(-3px)_scale(1.12)_rotate(-6deg)]",
  "[&_:is(.group,.die-cut,li,article,a,button,h1,h2,h3,h4,p):hover_:is(span,div):has(>svg.lucide):is(.grid,.inline-grid)[class*=rounded]:not([class*=group-hover])]:[box-shadow:0_10px_22px_rgba(19,32,58,.22)]",
].join(" ");

/** Switches the motion above off for people who ask for reduced motion. */
export const REDUCED_MOTION = [
  "motion-reduce:[animation-duration:.01ms]!",
  "motion-reduce:[animation-iteration-count:1]!",
  "motion-reduce:[transition-duration:.01ms]!",
  "motion-reduce:[&_*]:[animation-duration:.01ms]!",
  "motion-reduce:[&_*]:[animation-iteration-count:1]!",
  "motion-reduce:[&_*]:[transition-duration:.01ms]!",
  "motion-reduce:[&_*::before]:[animation-duration:.01ms]!",
  "motion-reduce:[&_*::before]:[animation-iteration-count:1]!",
  "motion-reduce:[&_*::before]:[transition-duration:.01ms]!",
  "motion-reduce:[&_*::after]:[animation-duration:.01ms]!",
  "motion-reduce:[&_*::after]:[animation-iteration-count:1]!",
  "motion-reduce:[&_*::after]:[transition-duration:.01ms]!",
  "motion-reduce:[&_:is(span,div):has(>svg.lucide):is(.grid,.inline-grid)[class*=rounded]:not([class*=group-hover]):hover]:[transform:none]!",
  "motion-reduce:[&_:is(.group,.die-cut,li,article,a,button,h1,h2,h3,h4,p):hover_:is(span,div):has(>svg.lucide):is(.grid,.inline-grid)[class*=rounded]:not([class*=group-hover])]:[transform:none]!",
].join(" ");

/** Classes for the <html> element. */
export const HTML_CLASS = "scroll-smooth scroll-pt-[110px] motion-reduce:scroll-auto";

/** Classes for the <body> element. */
export const BODY_CLASS = ["flex min-h-screen flex-col font-[family-name:var(--ff-body),ui-sans-serif,system-ui,sans-serif]", BODY_BASE, HEADINGS, ICON_MOTION, REDUCED_MOTION].join(" ");
