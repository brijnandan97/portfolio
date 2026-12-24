import type { Metadata } from "next";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import WhyChooseMe from "@/components/WhyChooseMe";
import PageHeader from "@/components/PageHeader";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "About · Brij Singla",
  description:
    "Senior full-stack developer with 8+ years across React, Next.js, Angular, and Node.js. Based in Gurugram, India.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <PageTransition>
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
