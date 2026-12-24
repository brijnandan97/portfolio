import type { Metadata } from "next";
import Projects from "@/components/Projects";
import PageHeader from "@/components/PageHeader";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Projects · Brij Singla — Featured work",
  description:
    "Featured projects including CORE Network, KayBee Group, Carrefour Seller Portal, AlterIgo and more. Live demos where available.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Portfolio"
        title="Selected"
        gradient="work"
        description="A living index of what I've shipped. Tap any card to visit the live site."
        accent="#00ff88"
      />
      <Projects heading={false} />
    </PageTransition>
  );
}
