"use client";

import { motion } from "framer-motion";

export default function PageHeader({
  eyebrow,
  title,
  gradient,
  description,
  accent,
  ghost,
}: {
  eyebrow: string;
  title: string;
  gradient: string;
  description?: string;
  accent?: string;
  ghost?: string;
}) {
  const glow = accent ?? "var(--accent-primary)";
  const ghostText = ghost ?? eyebrow;

  return (
    <section className="relative pt-32 pb-12 sm:pt-40 sm:pb-16 overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-30" />

      {/* Big ghost section text behind the content */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
        style={{ transform: "translateY(-8%)" }}
      >
        <span
          className="font-display font-bold whitespace-nowrap uppercase tracking-tight"
          style={{
            fontSize: "clamp(110px, 24vw, 440px)",
            color: "var(--text-heading)",
            opacity: 0.045,
            letterSpacing: "-0.04em",
            lineHeight: 1,
          }}
        >
          {ghostText}
        </span>
      </div>

      {/* Topographic contour */}
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-40"
        viewBox="0 0 1200 160"
        preserveAspectRatio="none"
        fill="none"
        stroke="var(--text-heading)"
        strokeWidth="0.6"
        style={{ opacity: 0.08 }}
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <path
            key={i}
            d={`M0 ${30 + i * 20} C 300 ${10 + i * 20}, 900 ${70 + i * 20}, 1200 ${30 + i * 20}`}
          />
        ))}
      </svg>

      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.35, scale: 1 }}
        transition={{ duration: 1.1, ease: "easeOut" }}
        className="absolute -top-20 left-1/2 -translate-x-1/2 w-[720px] h-[720px] rounded-full blur-3xl pointer-events-none"
        style={{ background: `radial-gradient(circle, ${glow}55 0%, transparent 70%)` }}
      />

      <div className="container-wide text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-6"
        >
          <span className="eyebrow">{eyebrow}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="display-lg serif max-w-4xl mx-auto mb-6"
          style={{ color: "var(--text-heading)" }}
        >
          <span>{title}</span>{" "}
          <span className="italic-serif" style={{ color: "var(--accent-primary)", fontStyle: "italic" }}>
            {gradient}
          </span>
        </motion.h1>

        {description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl mx-auto text-base sm:text-lg leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            {description}
          </motion.p>
        )}
      </div>
    </section>
  );
}
