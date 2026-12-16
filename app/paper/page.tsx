import type { Metadata } from "next";
import PageRenderer from "@/components/PageRenderer";

export const metadata: Metadata = { title: "Paper Products" };

export default function Page() {
  return <PageRenderer page="paper" />;
}
