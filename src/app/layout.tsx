import type { Metadata } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import ThemeProvider from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AuroraBackground from "@/components/AuroraBackground";
import ScrollProgress from "@/components/ScrollProgress";
import FloatingCTA from "@/components/FloatingCTA";
import GrainOverlay from "@/components/GrainOverlay";
import ViewfinderCursor from "@/components/ViewfinderCursor";
import "./globals.css";

export const metadata: Metadata = {
  title: "Building websites · Brij Singla",
  description:
    "Building websites that ship. I'm Brij — a senior full-stack developer with 8+ years across React, Next.js, Angular and Node.js. Based in Gurugram, India.",
  metadataBase: new URL("https://brijsingla.dev"),
  alternates: { canonical: "/" },
  keywords: [
    "building websites",
    "full-stack developer",
    "React developer India",
    "Next.js freelancer",
    "web development consultancy",
    "Brij Singla",
    "hire React developer",
    "web application development",
  ],
  openGraph: {
    title: "Building websites · Brij Singla",
    description:
      "Building websites that ship. Full-stack web development for founders and businesses. React, Next.js, Node.js.",
    type: "website",
    url: "https://brijsingla.dev",
    locale: "en_US",
    siteName: "brij.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Building websites · Brij Singla",
    description:
      "Building websites that ship. Full-stack web development for founders and businesses.",
    creator: "@brij_singla",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Brij Singla · Web Development Consultancy",
  description:
    "Web application development, performance optimization, UI/UX and technical consulting for founders and small teams.",
  url: "https://brijsingla.dev",
  telephone: "+91-7018289620",
  email: "brijnandan9711@gmail.com",
  address: { "@type": "PostalAddress", addressLocality: "Gurugram", addressCountry: "IN" },
  sameAs: [
    "https://www.linkedin.com/in/brij-singla-9b567016a/",
    "https://www.instagram.com/brij_singla/",
    "https://github.com/brijnandan97",
  ],
  founder: {
    "@type": "Person",
    name: "Brij Singla",
    jobTitle: "Senior Full-Stack Developer",
    knowsAbout: ["React", "Next.js", "Angular", "TypeScript", "Node.js", "Web Performance"],
  },
  serviceType: [
    "Web Application Development",
    "E-Commerce Development",
    "Performance Optimization",
    "UI/UX Development",
    "API Development",
    "Technical Consulting",
  ],
  areaServed: "Worldwide",
  priceRange: "$$",
};

const noFlashScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    if (stored === 'dark' || stored === 'light') {
      document.documentElement.setAttribute('data-theme', stored);
      return;
    }
    document.documentElement.setAttribute('data-theme', 'dark');
  } catch(e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen antialiased">
        <Script id="no-flash-theme" strategy="beforeInteractive">
          {noFlashScript}
        </Script>
        <Script id="jsonld-brij" type="application/ld+json" strategy="beforeInteractive">
          {JSON.stringify(jsonLd)}
        </Script>
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-md"
            style={{ background: "var(--text-heading)", color: "var(--bg-primary)" }}
          >
            Skip to content
          </a>
          <AuroraBackground />
          <ViewfinderCursor />
          <GrainOverlay />
          <ScrollProgress />
          <Navbar />
          <main id="main" className="relative z-10 min-h-screen">
            {children}
          </main>
          <Footer />
          <FloatingCTA />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
