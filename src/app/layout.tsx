import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import ThemeProvider from "@/components/ThemeProvider";

// P-01: self-hosted fonts via next/font. Each weight is only shipped once;
// `display: swap` prevents FOIT; no third-party DNS / TLS / CSS chain.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AuroraBackground from "@/components/AuroraBackground";
import ScrollProgress from "@/components/ScrollProgress";
import FloatingCTA from "@/components/FloatingCTA";
import GrainOverlay from "@/components/GrainOverlay";
import ViewfinderCursor from "@/components/ViewfinderCursor";
import "./globals.css";

export const metadata: Metadata = {
  title: "Grow Business with Brij",
  description:
    "Freelance full-stack web developer in India with 8+ years building production React, Next.js, Angular and Node.js apps for startups and enterprise teams.",
  metadataBase: new URL("https://brijsingla.dev"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Grow Business with Brij",
    description:
      "Freelance full-stack web developer in India with 8+ years building production React, Next.js, Angular and Node.js apps for startups and enterprise teams.",
    type: "website",
    url: "https://brijsingla.dev",
    locale: "en_US",
    siteName: "ho jao online",
  },
  twitter: {
    card: "summary_large_image",
    title: "Grow Business with Brij",
    description:
      "Freelance full-stack web developer in India with 8+ years building production React, Next.js, Angular and Node.js apps for startups and enterprise teams.",
    creator: "@brij_singla",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// QW-04: @graph with top-level Person + ProfessionalService + WebSite/SearchAction.
// Person is referenced from ProfessionalService.founder via @id so entity resolution
// works for both Knowledge Panels and AI engines.
// QW-07: Instagram added to sameAs.
// Phone kept at +91 per India-first targeting; address stays Dubai (physical base).
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://brijsingla.dev/#brij",
      name: "Brij Singla",
      givenName: "Brij",
      familyName: "Singla",
      jobTitle: "Senior Full-Stack Developer",
      description:
        "Senior full-stack developer with 8+ years of experience across React, Next.js, Angular, Node.js. Previously at Majid Al Futtaim, ZS Associates and Infosys.",
      url: "https://brijsingla.dev",
      image: "https://brijsingla.dev/profile.png",
      email: "brijnandan9711@gmail.com",
      telephone: "+91-7018289620",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dubai",
        addressCountry: "AE",
      },
      knowsAbout: [
        "React",
        "Next.js",
        "Angular",
        "TypeScript",
        "Node.js",
        "Express",
        "Python",
        "Tailwind CSS",
        "PostgreSQL",
        "Supabase",
        "Web Performance",
        "UI/UX",
      ],
      sameAs: [
        "https://www.linkedin.com/in/brij-singla-9b567016a/",
        "https://www.instagram.com/brij_singla/",
        "https://github.com/brijnandan97",
      ],
      worksFor: {
        "@type": "Organization",
        name: "Majid Al Futtaim",
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://brijsingla.dev/#service",
      name: "ho jao online — Web Development by Brij Singla",
      description:
        "Web application development, performance optimization, UI/UX and technical consulting for founders and small teams.",
      url: "https://brijsingla.dev",
      telephone: "+91-7018289620",
      email: "brijnandan9711@gmail.com",
      image: "https://brijsingla.dev/opengraph-image",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dubai",
        addressCountry: "AE",
      },
      areaServed: [
        { "@type": "Country", name: "India" },
        { "@type": "Country", name: "United Arab Emirates" },
        { "@type": "Place", name: "Worldwide" },
      ],
      founder: { "@id": "https://brijsingla.dev/#brij" },
      provider: { "@id": "https://brijsingla.dev/#brij" },
      serviceType: [
        "Web Application Development",
        "E-Commerce Development",
        "Performance Optimization",
        "UI/UX Development",
        "API Development",
        "Technical Consulting",
      ],
      priceRange: "$$",
    },
    {
      "@type": "WebSite",
      "@id": "https://brijsingla.dev/#website",
      url: "https://brijsingla.dev",
      name: "ho jao online",
      publisher: { "@id": "https://brijsingla.dev/#brij" },
      inLanguage: "en",
    },
  ],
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
    <html
      lang="en"
      className={`scroll-smooth ${inter.variable} ${instrumentSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* QW-09: single viewport meta (was duplicated into raw HTML) */}
        {/* P-01: Google Fonts preconnect removed — next/font self-hosts, no 3P chain */}
        {/* QW-01: Inline JSON-LD in a plain HTML script tag so it reaches raw HTML.
            Next.js Script with strategy=beforeInteractive pushed the payload into
            __next_s and left the raw HTML with no parseable schema block — Rich
            Results Test could not detect any structured data. */}
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
        {/* Google Tag Manager (GTM-M83XNDBX). afterInteractive = loads after hydration,
            doesn't block LCP or the main thread during initial paint. */}
        <Script
          id="gtm-src"
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-M83XNDBX"
        />
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
      </head>
      <body className="min-h-screen antialiased">
        <Script id="no-flash-theme" strategy="beforeInteractive">
          {noFlashScript}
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
