"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    icon: "🌐",
    title: "Web Application Development",
    description:
      "Custom web applications built with React, Next.js or Angular on top of Node.js or Python backends. Typical builds cover authentication, role-based dashboards, Postgres or Supabase data layers and third-party integrations. I ship production-ready apps for Indian startups and enterprise teams — not throwaway prototypes.",
    features: ["React / Next.js / Angular", "Node.js / Python APIs", "SaaS & internal tools"],
    outcome: "Live app in 4–10 weeks, typical.",
    color: "#ffffff",
  },
  {
    icon: "🛒",
    title: "E-Commerce & Marketplace Builds",
    description:
      "End-to-end e-commerce platforms with custom storefronts, admin dashboards, Razorpay / Stripe payment integration, inventory management and seller onboarding flows. Experience shipping the Carrefour Seller Portal at scale — thousands of vendors, multi-region, strict performance budgets.",
    features: ["Custom storefronts", "Payment gateways (INR + USD)", "Multi-seller / B2B marketplaces"],
    outcome: "Launch-ready stores, not Shopify skins.",
    color: "#ffffff",
  },
  {
    icon: "⚡",
    title: "Performance Rescue & Audits",
    description:
      "Your existing site or app is slow, LCP is north of 3 seconds, Core Web Vitals are failing, Lighthouse is red. I come in, measure, and ship a performance pass: bundle trimming, code splitting, image optimisation, font self-hosting, SSR fixes, caching headers. Same codebase, half the load time.",
    features: ["Core Web Vitals pass", "Bundle & LCP optimisation", "Lighthouse → green"],
    outcome: "2–4× faster in one to two weeks.",
    color: "#ffffff",
  },
  {
    icon: "🎨",
    title: "Responsive UI / UX Engineering",
    description:
      "Pixel-perfect, mobile-first interfaces with accessible components, keyboard navigation, reduced-motion support and dark / light theming. I work from Figma or raw wireframes and translate them into production React — no CSS surprises, no broken responsiveness, no accessibility debt.",
    features: ["Mobile-first design", "Design-system hygiene", "WCAG AA accessibility"],
    outcome: "Interface that actually matches the mock.",
    color: "#ffffff",
  },
  {
    icon: "🔧",
    title: "API & Backend Development",
    description:
      "REST and GraphQL APIs with Node.js / Express or Python / FastAPI, Postgres or Supabase data layers, JWT or OAuth authentication, background jobs, and third-party integrations (Resend, Stripe, Twilio, OpenAI, Razorpay). Comes with OpenAPI docs and postman collections, not screenshots.",
    features: ["REST + GraphQL", "Postgres / Supabase schema", "Auth, jobs, integrations"],
    outcome: "Backend your team can actually extend.",
    color: "#ffffff",
  },
  {
    icon: "🎯",
    title: "Technical Consulting & Architecture",
    description:
      "Stack selection, architecture reviews, code audits and mentoring sessions for teams that are stuck between choices (Next.js vs Remix, Supabase vs custom backend, REST vs GraphQL, monolith vs micro-frontends). Written recommendations with trade-offs — no vendor loyalty, no overengineering.",
    features: ["Stack selection", "Code & architecture reviews", "1:1 team mentoring"],
    outcome: "Clear path forward in a week, not months.",
    color: "#ffffff",
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-padding relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 max-w-3xl mx-auto"
        >
          <span className="eyebrow">what i offer</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6" style={{ color: "var(--text-heading)" }}>
            Freelance web development{" "}
            <span className="text-gradient">services in India</span>
          </h2>
          <p className="text-base sm:text-lg leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
            I work with founders, product teams and agencies across India who need a senior full-stack
            developer without the agency markup or the hiring overhead. Eight years of production
            experience — at Majid Al Futtaim, ZS Associates and Infosys — brought to your project.
          </p>
          <p className="text-base sm:text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            Six focused offerings below. Every engagement starts with a 30-minute scoping call, moves to
            a fixed-scope proposal, and ends with code you own and can hand to any developer after.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass-card rounded-2xl p-7 group cursor-default flex flex-col"
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-5"
                style={{ background: `${service.color}15` }}
              >
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3" style={{ color: "var(--text-heading)" }}>
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--text-secondary)" }}>
                {service.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {service.features.map((feature) => (
                  <span
                    key={feature}
                    className="text-xs px-3 py-1 rounded-full border"
                    style={{ borderColor: "var(--border-input)", color: "var(--text-muted)" }}
                  >
                    {feature}
                  </span>
                ))}
              </div>
              <div
                className="mt-auto pt-4 text-xs font-medium"
                style={{ color: "var(--text-heading)", borderTop: "1px solid var(--border-color)" }}
              >
                → {service.outcome}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 max-w-4xl mx-auto"
        >
          <div className="glass-card rounded-2xl p-7 sm:p-10">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4" style={{ color: "var(--text-heading)" }}>
              Who I work with
            </h3>
            <p className="text-base leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
              Most clients come to me after one of three situations: a founder needs a first version of
              their SaaS product shipped (and doesn&apos;t want to hire a full team yet), an early-stage
              startup needs a technical partner who can own the front-end or the whole stack without
              requiring handholding, or an enterprise team needs a senior contractor to ship a specific
              module without derailing the roadmap.
            </p>
            <p className="text-base leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
              I work remotely with teams across India — Bangalore, Delhi NCR, Mumbai, Hyderabad, Pune
              and smaller hubs — and operate on IST or close to it. Billing is in INR for India-based
              clients. Contracts are simple, scope-first, and either fixed-fee per milestone or weekly
              retainer for ongoing work.
            </p>
            <p className="text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              What I don&apos;t do: WordPress customisation, Shopify theme tweaks, no-code tool
              assembly, or projects without a defined scope. If you need a real codebase built on real
              foundations — React / Next.js / Node / Python — we&apos;re a fit.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
