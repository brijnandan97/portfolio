import type { Metadata } from "next";
import Contact from "@/components/Contact";
import PageHeader from "@/components/PageHeader";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Contact · Brij Singla — Start a project",
  description:
    "Have a project in mind? Share a brief and I'll reply within 24 hours. Email, phone, LinkedIn, Instagram, WhatsApp — all in one place.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Get in touch"
        title="Let's build"
        gradient="something"
        description="Share what you're working on. Every inquiry lands in my inbox and I reply within 24 hours."
        accent="#ff006e"
      />
      <Contact />
    </PageTransition>
  );
}
