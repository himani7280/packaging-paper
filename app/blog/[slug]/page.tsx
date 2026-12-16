import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageRenderer from "@/components/PageRenderer";
import { content, getPost } from "@/lib/content";

export const generateStaticParams = () => content.blog.items.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPost((await params).slug);
  return { title: p?.title ?? "Article" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  return <PageRenderer page="blogDetail" slug={slug} heroOverride={{ title: p.title, subtitle: p.excerpt, kind: p.kind, c1: p.c1, c2: p.c2 }} />;
}
