import type { Metadata } from "next";
import Projects from "@/components/Projects";
import PageHeader from "@/components/PageHeader";
import PageTransition from "@/components/PageTransition";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "Portfolio — Freelance Web Development Projects by Brij Singla",
  description:
    "Live freelance work including CORE Network, KayBee production tracker, Carrefour Seller Portal, AlterIgo Gen-AI platform, and M&A analytics tooling. Live demos linked.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <PageTransition>
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", url: "https://brijsingla.dev" },
          { name: "Projects", url: "https://brijsingla.dev/projects" },
        ]}
      />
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
