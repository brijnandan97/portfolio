import type { Metadata } from "next";
import Experience from "@/components/Experience";
import PageHeader from "@/components/PageHeader";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Experience · Brij Singla",
  description:
    "Career timeline across Majid Al Futtaim (Carrefour), ZS Associates, and Infosys.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Experience"
        title="Eight years,"
        gradient="four companies"
        description="A short timeline of the roles that shaped how I approach product, performance, and teams."
        accent="#ff006e"
      />
      <Experience />
    </PageTransition>
  );
}
