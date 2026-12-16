import type { Metadata } from "next";
import PageRenderer from "@/components/PageRenderer";

export const metadata: Metadata = { title: "Testimonials" };

export default function Page() {
  return <PageRenderer page="testimonials" />;
}
