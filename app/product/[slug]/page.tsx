import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageRenderer from "@/components/PageRenderer";
import { content, getProduct } from "@/lib/content";

export const generateStaticParams = () => content.products.items.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return { title: p?.name ?? "Product" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  return <PageRenderer page="productDetail" slug={slug} heroOverride={{ title: p.name, subtitle: p.short, kind: p.kind, c1: p.c1, c2: p.c2, parent: { label: p.category, href: p.category === "Paper" ? "/paper" : "/packaging" } }} />;
}
