import type { Metadata } from "next";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import WhyChooseMe from "@/components/WhyChooseMe";
import PageHeader from "@/components/PageHeader";
import PageTransition from "@/components/PageTransition";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "About Brij Singla — Freelance Full-Stack Developer, India",
  description:
    "8+ years shipping production apps at Majid Al Futtaim, ZS Associates and Infosys. Freelance full-stack developer serving startups and enterprise teams across India.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <PageTransition>
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", url: "https://brijsingla.dev" },
          { name: "About", url: "https://brijsingla.dev/about" },
        ]}
      />
      <PageHeader
        eyebrow="About"
        title="A bit about"
        gradient="who I am"
        description="Senior full-stack developer with 8+ years shipping production applications for teams around the world. I work on everything from pixel to backend."
        accent="#00d4ff"
      />
      <About />
      <TechStack />
      <WhyChooseMe />
    </PageTransition>
  );
}
