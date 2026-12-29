import Hero from "@/components/Hero";
import HomeHighlights from "@/components/HomeHighlights";
import Projects from "@/components/Projects";
import Testimonials from "@/components/Testimonials";
import HomeCTA from "@/components/HomeCTA";
import PageTransition from "@/components/PageTransition";

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <HomeHighlights />
      <Projects heading limit={6} />
      <Testimonials />
      <HomeCTA />
    </PageTransition>
  );
}
