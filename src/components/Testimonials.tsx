"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import ViewfinderBrackets from "./ViewfinderBrackets";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
  projectTag: string;
  projectSlug: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      "Brij understood our guild before writing a line of code. CORE now runs our referrals, meetings and member dues on one platform — what used to be WhatsApp threads and ledger books.",
    name: "Divaker Singla",
    role: "Vice President, CORE Network",
    initials: "DS",
    projectTag: "CORE Network",
    projectSlug: "core-network",
  },
  {
    quote:
      "KayBee's shop floor finally feels like it belongs to this decade. Role-specific dashboards for every station — production visibility went from end-of-day Excel to fully live.",
    name: "Divaker Singla",
    role: "Director, KayBee Group",
    initials: "DS",
    projectTag: "KayBee",
    projectSlug: "kaybee",
  },
  {
    quote:
      "The AlterIgo query interface changed how our team did discovery work — natural-language questions, charts in seconds, and the slow back-and-forth with engineering just disappeared. The 40% load-time gain mid-year was the moment it became a daily tool.",
    name: "Partner",
    role: "Fortune 500 pharma client · identity under NDA",
    initials: "PT",
    projectTag: "AlterIgo Platform",
    projectSlug: "anon-alterigo-client",
  },
  {
    quote:
      "Leading seven engineers on a Gen-AI analytics product isn't just engineering, it's judgement. Brij kept the UI sharp, the loading times honest, and the team pointed at the right problems.",
    name: "Engineering Lead",
    role: "Global consulting firm · identity under NDA",
    initials: "EL",
    projectTag: "Gen-AI Analytics Platform",
    projectSlug: "anon-consulting",
  },
  {
    quote:
      "The pre-processing pipelines were the quiet bottleneck on every deal. Brij's tooling collapsed hours of analyst work into minutes — and he understood the deal workflow, not just the data shape.",
    name: "Deal Analytics Lead",
    role: "Mid-market advisory firm · identity under NDA",
    initials: "DL",
    projectTag: "M&A Analytics Tools",
    projectSlug: "anon-advisory",
  },
];

function Mark() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 48 48"
      className="w-7 h-7 shrink-0"
      style={{ color: "var(--text-heading)" }}
    >
      <path
        d="M14 34c-4 0-6-2.8-6-7 0-6 4.2-11.6 11-15l2 3c-4.6 2.4-7.4 5.6-8 9 .6-.4 1.4-.6 2.4-.6 3 0 5.2 2.2 5.2 5.4 0 3-2.2 5.2-6.6 5.2Zm16 0c-4 0-6-2.8-6-7 0-6 4.2-11.6 11-15l2 3c-4.6 2.4-7.4 5.6-8 9 .6-.4 1.4-.6 2.4-.6 3 0 5.2 2.2 5.2 5.4 0 3-2.2 5.2-6.6 5.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

function Avatar({ initials }: { initials: string }) {
  return (
    <div
      className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 serif text-sm font-semibold tracking-wide"
      style={{
        background: "var(--bg-secondary)",
        border: "1px solid var(--border-color)",
        color: "var(--text-heading)",
      }}
    >
      {initials}
    </div>
  );
}

function Card({ t }: { t: Testimonial }) {
  return (
    <figure
      className="glass-card rounded-2xl p-6 relative overflow-hidden flex flex-col w-[320px] sm:w-[360px] shrink-0"
      style={{ height: "280px" }}
    >
      <ViewfinderBrackets />

      <div className="flex items-start justify-between mb-3 relative z-10 gap-3">
        <Mark />
        <span
          className="readout text-[10px] px-2.5 py-1 rounded-full whitespace-nowrap"
          style={{
            background: "var(--bg-secondary)",
            border: "1px solid var(--border-color)",
            color: "var(--text-muted)",
          }}
        >
          {t.projectTag}
        </span>
      </div>

      <blockquote
        className="serif text-sm leading-snug relative z-10"
        style={{ color: "var(--text-heading)" }}
      >
        {t.quote}
      </blockquote>

      <figcaption
        className="flex items-center gap-3 pt-3 mt-auto relative z-10"
        style={{ borderTop: "1px solid var(--border-color)" }}
      >
        <Avatar initials={t.initials} />
        <div className="min-w-0">
          <div className="text-sm font-semibold truncate" style={{ color: "var(--text-heading)" }}>
            {t.name}
          </div>
          <div className="text-xs truncate" style={{ color: "var(--text-muted)" }}>
            {t.role}
          </div>
        </div>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section ref={ref} id="testimonials" className="section-padding relative">
      <div className="absolute inset-0 dot-pattern opacity-30" aria-hidden />

      <div className="container-wide relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-3xl"
        >
          <div className="eyebrow mb-4">kind words</div>
          <h2 className="display-lg mb-5" style={{ color: "var(--text-heading)" }}>
            What people <span className="text-gradient">say</span>
          </h2>
          <p className="text-lg sm:text-xl leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            Founders, managers and teammates on what it&apos;s like to ship with me.
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="testimonial-marquee relative"
      >
        <div className="testimonial-marquee__track">
          {[...testimonials, ...testimonials, ...testimonials, ...testimonials].map((t, i) => (
            <Card key={`${t.projectSlug}-${i}`} t={t} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
