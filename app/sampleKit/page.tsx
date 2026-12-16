import type { Metadata } from "next";
import PageRenderer from "@/components/PageRenderer";

export const metadata: Metadata = { title: "Free Sample Kit" };

export default function Page() {
  return <PageRenderer page="sampleKit" />;
}
