import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import PageTransition from "@/components/PageTransition";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { projects } from "@/data/projects";

const PAGE_URL = "https://brijsingla.dev/freelance-web-developer-india";
const PAGE_TITLE =
  "Freelance Web Developer in India — Hire Brij Singla (8+ yrs React, Next.js, Node.js)";
const PAGE_DESC =
  "Hire a freelance full-stack web developer in India with 8+ years of production experience at Majid Al Futtaim, ZS Associates and Infosys. React, Next.js, Angular, Node.js and Python builds — launched in weeks, not quarters.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  alternates: { canonical: "/freelance-web-developer-india" },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    type: "website",
    url: PAGE_URL,
    locale: "en_IN",
    siteName: "Brij Singla",
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESC,
  },
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${PAGE_URL}#service`,
  name: "Freelance Web Development, India",
  serviceType: "Freelance Full-Stack Web Development",
  description:
    "Freelance web application development for startups, SMBs and enterprise teams across India. React, Next.js, Angular, Node.js and Python stack.",
  provider: { "@id": "https://brijsingla.dev/#brij" },
  areaServed: { "@type": "Country", name: "India" },
  url: PAGE_URL,
  availableChannel: {
    "@type": "ServiceChannel",
    serviceUrl: "https://brijsingla.dev/contact",
    availableLanguage: ["English", "Hindi"],
  },
};

const liveWork = projects.filter((p) => p.link).slice(0, 4);

export default function FreelanceDevIndiaPage() {
  return (
    <PageTransition>
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", url: "https://brijsingla.dev" },
          { name: "Freelance Web Developer India", url: PAGE_URL },
        ]}
      />
      <script type="application/ld+json">{JSON.stringify(serviceJsonLd)}</script>

      <PageHeader
        eyebrow="Hire a freelance developer"
        title="Freelance web developer"
        gradient="in India"
        description="Eight years of production experience across React, Next.js, Angular, Node.js and Python. Built for startups, SMBs and enterprise teams who need a senior freelance developer without the agency markup."
        accent="#ffffff"
      />

      <section className="section-padding relative">
        <div className="absolute inset-0 dot-pattern opacity-20" aria-hidden />
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="prose-custom space-y-6 text-base sm:text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            <p>
              I&apos;m <strong style={{ color: "var(--text-heading)" }}>Brij Singla</strong>, a
              freelance full-stack web developer serving clients across India. Over the last eight
              years I&apos;ve shipped production applications at{" "}
              <strong style={{ color: "var(--text-heading)" }}>Majid Al Futtaim (Carrefour)</strong>,{" "}
              <strong style={{ color: "var(--text-heading)" }}>ZS Associates</strong> and{" "}
              <strong style={{ color: "var(--text-heading)" }}>Infosys</strong> — and now I bring that
              stack of experience directly to Indian founders, product teams and agencies that need a
              senior developer on demand, without the overhead of a full-time hire or the markup of an
              agency.
            </p>
            <p>
              If you&apos;re looking to <em>hire a freelance web developer in India</em> who can own
              the whole stack — from Figma handoff to Postgres schema to CI/CD — this page covers what
              I do, how I work, and how to get in touch.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding pt-0 relative">
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold mb-8" style={{ color: "var(--text-heading)" }}>
            What I build as a <span className="text-gradient">freelance developer</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              {
                title: "SaaS MVPs & web apps",
                body: "React or Next.js front-end, Node.js or Python backend, Supabase or Postgres data layer, auth and payments wired. Launch-ready in 4–10 weeks.",
              },
              {
                title: "E-commerce & marketplaces",
                body: "Custom storefronts with Razorpay or Stripe, admin dashboards, seller onboarding, inventory. Experience shipping the Carrefour Seller Portal at enterprise scale.",
              },
              {
                title: "Internal tools & dashboards",
                body: "Role-based admin panels, operations consoles, production trackers, analytics dashboards. Real work for CORE Network and KayBee Group lives in production today.",
              },
              {
                title: "Performance & SEO rescue",
                body: "Core Web Vitals pass, bundle trimming, font self-hosting, SSR fixes, schema deploys. Typical outcome: 2–4× faster LCP and a measurable organic lift.",
              },
              {
                title: "APIs & backend services",
                body: "REST and GraphQL APIs with Express or FastAPI, JWT or OAuth auth, Postgres schemas, background jobs, and third-party integrations.",
              },
              {
                title: "Technical consulting",
                body: "Stack selection, code reviews, architecture guidance, 1:1 team mentoring. Written recommendations with real trade-offs — no vendor loyalty.",
              },
            ].map((item) => (
              <div key={item.title} className="glass-card rounded-2xl p-6">
                <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--text-heading)" }}>
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding relative">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold mb-8" style={{ color: "var(--text-heading)" }}>
            Why hire a freelance developer in India <span className="text-gradient">over an agency</span>
          </h2>
          <div className="space-y-5 text-base sm:text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            <p>
              Agencies bill ₹2,500–₹5,000 per hour and layer three people between you and the code: an
              account manager, a project manager, and the developer actually writing JSX. A senior
              freelance developer bills closer to ₹1,200–₹2,500 per hour and ships you the code
              directly, no telephone game in between. For a typical SaaS MVP that means
              <strong style={{ color: "var(--text-heading)" }}> 40–60% lower spend</strong> and a
              halved feedback loop.
            </p>
            <p>
              The trade-off is bandwidth — a solo freelancer can&apos;t run six simultaneous projects.
              So I take on 2–3 clients at a time, scope every engagement up front, and keep the
              relationship narrow and deep. You get a senior engineer who knows your codebase cold,
              not a rotating cast of juniors.
            </p>
            <p>
              Clients tend to be founders building their first product, Series-A startups replacing an
              overpriced agency, or enterprise teams that need a senior contractor for a specific
              module without cannibalising their full-time hiring pipeline.
            </p>
          </div>
        </div>
      </section>

      {liveWork.length > 0 && (
        <section className="section-padding pt-0 relative">
          <div className="max-w-5xl mx-auto px-6 relative z-10">
            <h2 className="text-3xl sm:text-4xl font-bold mb-8" style={{ color: "var(--text-heading)" }}>
              Live production <span className="text-gradient">freelance work</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {liveWork.map((p) => (
                <a
                  key={p.slug}
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card rounded-2xl p-6 block hover:translate-y-[-4px] transition-transform"
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="text-base font-semibold" style={{ color: "var(--text-heading)" }}>
                      {p.title}
                    </h3>
                    <span
                      className="text-[10px] px-2 py-0.5 rounded-full font-mono uppercase tracking-wider shrink-0"
                      style={{ background: "var(--bg-secondary)", border: "1px solid var(--border-color)", color: "var(--text-muted)" }}
                    >
                      Live
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed mb-3" style={{ color: "var(--text-secondary)" }}>
                    {p.description}
                  </p>
                  <div className="text-xs font-medium" style={{ color: "var(--text-heading)" }}>
                    Visit {new URL(p.link!).hostname.replace(/^www\./, "")} →
                  </div>
                </a>
              ))}
            </div>
            <p className="mt-6 text-sm" style={{ color: "var(--text-muted)" }}>
              Full portfolio at <Link href="/projects" className="underline" style={{ color: "var(--text-heading)" }}>brijsingla.dev/projects</Link>.
            </p>
          </div>
        </section>
      )}

      <section className="section-padding relative">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold mb-8" style={{ color: "var(--text-heading)" }}>
            How a freelance engagement <span className="text-gradient">actually works</span>
          </h2>
          <div className="space-y-5 text-base sm:text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            <p>
              <strong style={{ color: "var(--text-heading)" }}>Week 0 — scoping call.</strong> Free
              30-minute call over Google Meet. You walk me through the problem, I ask the awkward
              questions, we agree on whether we&apos;re a fit before anyone signs anything.
            </p>
            <p>
              <strong style={{ color: "var(--text-heading)" }}>Week 0.5 — written proposal.</strong>{" "}
              Fixed scope, milestone breakdown, timeline, and a single price. For bigger builds I split
              it into phases so you can stop after any phase without stranded work.
            </p>
            <p>
              <strong style={{ color: "var(--text-heading)" }}>Week 1 onwards — build.</strong> GitHub
              repo in your org (or mine, transferred at the end). Daily async updates on Slack or
              WhatsApp, weekly demo calls, bi-weekly billing. You see code moving every day.
            </p>
            <p>
              <strong style={{ color: "var(--text-heading)" }}>Handover.</strong> Documented code, a
              README your next developer can actually follow, deployment on Vercel or your platform of
              choice, and two weeks of free bug-fix cover after go-live.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="max-w-3xl mx-auto px-6">
          <div className="glass-card rounded-2xl p-8 sm:p-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: "var(--text-heading)" }}>
              Ready to <span className="text-gradient">start?</span>
            </h2>
            <p className="text-base sm:text-lg mb-8 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Share a brief and I&apos;ll reply within 24 hours. No sales funnel, no discovery deck,
              no &quot;let&apos;s schedule a call to schedule a call&quot; — just a straight response
              from me.
            </p>
            <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
              Start a project
              <svg aria-hidden className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <div className="mt-8 text-sm" style={{ color: "var(--text-muted)" }}>
              More context:{" "}
              <Link href="/services" className="underline" style={{ color: "var(--text-heading)" }}>
                full service list
              </Link>
              {" · "}
              <Link href="/projects" className="underline" style={{ color: "var(--text-heading)" }}>
                portfolio
              </Link>
              {" · "}
              <Link href="/about" className="underline" style={{ color: "var(--text-heading)" }}>
                about
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
