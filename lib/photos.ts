import data from "@/data/data.json";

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
const s = data.Packaging.sections;
const first = <T,>(x: { variants: Record<string, T> }) => Object.values(x.variants)[0];

const FEATURED = ["corrugated-shipping-boxes", "e-commerce-mailer-boxes", "rigid-gift-boxes", "kraft-paper-bags", "kraft-paper-rolls", "custom-notebooks", "stand-up-pouches", "copier-and-office-paper"];
const products = first(s.Products).items as { slug: string; kind: string; category: string }[];
const materials = first(s.Materials).items as { name: string; kind: string }[];
const heroes = Object.values(first(s.Hero) as Record<string, { title: string; kind: string }>);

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
  ...heroes.map((h): Slot => ({ key: `hero:${h.title}`, kind: h.kind, pages: [] })),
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
