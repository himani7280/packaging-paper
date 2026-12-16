/* eslint-disable @typescript-eslint/no-explicit-any */
import type { ComponentType } from "react";
import PageHero from "@/components/chrome/PageHero";
import { heroes, pageTemplates, type HeroData } from "@/lib/content";

import HomeHero from "./sections/HomeHero";
import TapeMarquee from "./sections/TapeMarquee";
import { CategoryDuo, About, Stats } from "./sections/Home";
import { Products } from "./sections/Catalog";
import { ProductDetail } from "./sections/ProductDetail";
import { Services, ServiceDetail } from "./sections/ServiceViews";
import { Process, Timeline, Mission, Values, WhyChoose } from "./sections/Flow";
import { Materials, Industries, Sustainability, CaseStudies, Awards } from "./sections/Showcase";
import { Team, Testimonials } from "./sections/People";
import { Blog, BlogDetail, Faq } from "./sections/Content";
import { QuoteForm, SampleKit, ContactForm } from "./sections/Forms";
import Gallery from "./sections/Gallery";
import { Privacy, Terms, Sitemap, ThankYou } from "./sections/Legal";

const registry: Record<string, ComponentType<any>> = {
  PkgHomeHero1: HomeHero, PkgTapeMarquee1: TapeMarquee, PkgCategoryDuo1: CategoryDuo, PkgAbout1: About, PkgStats1: Stats,
  PkgProducts1: Products, PkgProductDetail1: ProductDetail, PkgServices1: Services, PkgServiceDetail1: ServiceDetail,
  PkgProcess1: Process, PkgTimeline1: Timeline, PkgMission1: Mission, PkgValues1: Values, PkgWhyChoose1: WhyChoose,
  PkgMaterials1: Materials, PkgIndustries1: Industries, PkgSustainability1: Sustainability, PkgCaseStudies1: CaseStudies, PkgAwards1: Awards,
  PkgTeam1: Team, PkgTestimonials1: Testimonials, PkgBlog1: Blog, PkgBlogDetail1: BlogDetail, PkgFaq1: Faq,
  PkgQuoteForm1: QuoteForm, PkgSampleKit1: SampleKit, PkgContactForm1: ContactForm, PkgGallery1: Gallery,
  PkgPrivacy1: Privacy, PkgTerms1: Terms, PkgSitemap1: Sitemap, PkgThankYou1: ThankYou,
};

export default function PageRenderer({ page, slug, heroOverride }: { page: string; slug?: string; heroOverride?: Partial<HeroData> }) {
  const tpl = pageTemplates[page];
  if (!tpl) return null;
  const base = tpl.hero ? heroes[tpl.hero] : null;
  const hero = base ? { ...base, ...heroOverride } : null;
  return (
    <>
      {hero && <PageHero {...hero} />}
      {tpl.components.map((c, i) => {
        const C = registry[c.component];
        return C ? <C key={`${c.component}-${i}`} {...(c.props ?? {})} slug={slug} /> : null;
      })}
    </>
  );
}
