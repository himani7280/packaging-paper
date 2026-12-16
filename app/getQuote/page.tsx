import type { Metadata } from "next";
import PageRenderer from "@/components/PageRenderer";

export const metadata: Metadata = { title: "Get a Quote" };

export default function Page() {
  return <PageRenderer page="getQuote" />;
}
