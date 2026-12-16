import type { Metadata } from "next";
import PageRenderer from "@/components/PageRenderer";

export const metadata: Metadata = { title: "Awards & Certificates" };

export default function Page() {
  return <PageRenderer page="awards" />;
}
