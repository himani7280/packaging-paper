import type { Metadata } from "next";
import PageRenderer from "@/components/PageRenderer";

export const metadata: Metadata = { title: "Materials Guide" };

export default function Page() {
  return <PageRenderer page="materials" />;
}
