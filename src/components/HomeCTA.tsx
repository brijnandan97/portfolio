"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

export default function HomeCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="section-padding relative">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative glass-card rounded-3xl p-10 sm:p-14 text-center overflow-hidden"
        >
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-60">
            <div className="absolute -top-24 left-1/4 w-72 h-72 rounded-full blur-3xl" style={{ background: "var(--aurora-1)" }} />
            <div className="absolute -bottom-24 right-1/4 w-72 h-72 rounded-full blur-3xl" style={{ background: "var(--aurora-2)" }} />
          </div>
          <div className="relative z-10">
            <h2
              className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-5"
              style={{ color: "var(--text-heading)" }}
            >
              Have a project in <span className="text-gradient">mind?</span>
            </h2>
            <p
              className="text-lg sm:text-xl max-w-2xl mx-auto mb-8 leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              Share a brief and I&apos;ll reply within 24 hours. Every inquiry lands straight in my inbox.
            </p>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-block">
              <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
                Start the conversation
                <svg aria-hidden className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
