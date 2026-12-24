"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import ViewfinderBrackets from "./ViewfinderBrackets";

const highlights = [
  {
    title: "About",
    description: "Senior full-stack developer with 8+ years shipping production apps for global teams.",
    href: "/about",
    accent: "#ffffff",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    ),
  },
  {
    title: "Services",
    description: "Web apps, e-commerce, performance audits and API development. Six focused offerings.",
    href: "/services",
    accent: "#ffffff",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    ),
  },
  {
    title: "Experience",
    description: "Majid Al Futtaim, ZS Associates, Infosys, LSEG — teams of up to 7 engineers.",
    href: "/experience",
    accent: "#ffffff",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    ),
  },
  {
    title: "Projects",
    description: "CORE, KayBee, Carrefour Seller Portal, AlterIgo and more. Live demos where available.",
    href: "/projects",
    accent: "#ffffff",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
    ),
  },
  {
    title: "Contact",
    description: "Share a brief and I'll get back within 24 hours. Sent straight to my inbox.",
    href: "/contact",
    accent: "#ffffff",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    ),
  },
];

export default function HomeHighlights() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="section-padding relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-3xl"
        >
          <div className="eyebrow mb-4">explore</div>
          <h2
            className="display-lg mb-5"
            style={{ color: "var(--text-heading)" }}
          >
            Everything in <span className="text-gradient">one place</span>
          </h2>
          <p className="text-lg sm:text-xl leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            Each area lives on its own page so you can jump straight to what matters.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
            >
              <Link
                href={h.href}
                data-cursor={h.title.toUpperCase()}
                className="glass-card rounded-2xl p-6 h-full flex flex-col group relative overflow-hidden block"
              >
                <ViewfinderBrackets />
                <div
                  className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                  style={{ background: h.accent }}
                />
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 relative z-10"
                  style={{ background: `${h.accent}15` }}
                >
                  <svg aria-hidden className="w-5 h-5" fill="none" stroke={h.accent} viewBox="0 0 24 24">
                    {h.icon}
                  </svg>
                </div>
                <h3
                  className="text-xl font-bold mb-2 relative z-10"
                  style={{ color: "var(--text-heading)" }}
                >
                  {h.title}
                </h3>
                <p className="text-sm leading-relaxed relative z-10 flex-grow" style={{ color: "var(--text-secondary)" }}>
                  {h.description}
                </p>
                <div
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium relative z-10 group-hover:gap-2.5 motion-safe:transition-[gap,transform]"
                  style={{ color: h.accent }}
                >
                  Explore
                  <svg aria-hidden className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
