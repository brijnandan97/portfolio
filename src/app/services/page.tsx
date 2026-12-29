import type { Metadata } from "next";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import PageHeader from "@/components/PageHeader";
import PageTransition from "@/components/PageTransition";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "Freelance Web Development Services, India — Brij Singla",
  description:
    "Freelance web development services for startups and enterprise in India. React, Next.js, Angular and Node.js builds with transparent process and pricing.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <PageTransition>
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", url: "https://brijsingla.dev" },
          { name: "Services", url: "https://brijsingla.dev/services" },
        ]}
      />
      <PageHeader
        eyebrow="Services"
        title="Freelance web development"
        gradient="done right"
        description="Six focused offerings for founders and product teams in India — from greenfield web apps to performance rescues. Transparent process, fixed scope, clear pricing."
        accent="#b84dff"
      />
      <Services />
      <Process />
      <Pricing />
      <FAQ />
    </PageTransition>
  );
}
