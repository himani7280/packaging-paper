import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageRenderer from "@/components/PageRenderer";
import { content, getService } from "@/data/site";

export const generateStaticParams = () => content.services.items.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getService((await params).slug);
  return { title: s?.title ?? "Service" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  return <PageRenderer page="serviceDetail" slug={slug} heroOverride={{ title: s.title, subtitle: s.short, kind: s.kind }} />;
}
