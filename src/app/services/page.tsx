import type { Metadata } from "next";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import PageHeader from "@/components/PageHeader";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Services · Brij Singla",
  description:
    "Web application development, e-commerce, performance optimisation, API development and technical consulting. Transparent process and pricing.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Services"
        title="What I can"
        gradient="build for you"
        description="Six focused offerings — from greenfield web apps to performance rescues — with a transparent process and pricing."
        accent="#b84dff"
      />
      <Services />
      <Process />
      <Pricing />
      <FAQ />
    </PageTransition>
  );
}
