import data from "@/data/data.json";

const env = data.Packaging;
const s = env.sections;

export const fonts = env.fonts;
export const pageTemplates = env.templateComponents["template-1"].pages as unknown as Record<
  string,
  { hero: string | null; components: { key: string; component: string; props?: Record<string, unknown> }[] }
>;

export type HeroData = { title: string; subtitle?: string; parent: { label: string; href: string } | null; kind: string; c1: string; c2: string };
export const heroes = s.Hero.variants.PkgHero1 as unknown as Record<string, HeroData>;
export const chrome = s.SiteChromeContent.variants.PkgSiteChrome1;

export const content = {
  homeHero: s.HomeHero.variants.PkgHomeHero1,
  tape: s.TapeMarquee.variants.PkgTapeMarquee1,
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
