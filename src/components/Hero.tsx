"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import CountUp from "./CountUp";
import Marquee from "./Marquee";
import WireframeDevice from "./WireframeDevice";

const techMarquee = [
  "React", "Next.js", "TypeScript", "Node.js", "Angular", "Python",
  "Tailwind", "PostgreSQL", "Supabase", "GSAP", "Framer Motion",
  "Express", "Prisma", "Vercel", "AWS",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-dvh flex flex-col overflow-hidden overflow-x-clip pt-28 sm:pt-36 pb-6"
    >
      {/* Viewfinder corner brackets */}
      <div className="absolute inset-6 sm:inset-10 pointer-events-none hidden md:block">
        <div className="corner corner--tl" />
        <div className="corner corner--tr" />
        <div className="corner corner--bl" />
        <div className="corner corner--br" />
      </div>

      {/* Mono readouts top */}
      <div className="hidden md:flex absolute top-24 left-10 right-10 justify-between pointer-events-none readout">
        <div className="flex items-center gap-4">
          <span className="readout--signal flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full blink" style={{ background: "var(--accent-signal)" }} />
            REC
          </span>
          <span>/ DEV·BRIJ·01</span>
          <span>/ FS 8yr · f/8 · 10k</span>
          <span>/ FOCUS LOCK</span>
          <span>/ 4K · RAW</span>
        </div>
        <div className="flex items-center gap-4">
          <span>GURUGRAM, IND</span>
          <span className="readout--signal">LIVE</span>
        </div>
      </div>

      <div className="container-wide relative z-10 flex-1 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6 flex justify-center md:justify-start"
        >
          <span className="eyebrow">
            <span className="hidden sm:inline">[ BRIJ SINGLA — FULL-STACK WEB DEVELOPMENT ]</span>
            <span className="sm:hidden">[ BRIJ · FULL-STACK ]</span>
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] gap-10 items-center">
          <div className="min-w-0 text-center lg:text-left">
            <motion.h1
              className="display-xl mb-8"
              style={{ color: "var(--text-heading)" }}
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.1, delayChildren: 0.25 } },
              }}
            >
              <span className="block overflow-hidden">
                <motion.span
                  className="inline-block serif"
                  variants={{
                    hidden: { y: "110%" },
                    visible: { y: "0%", transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
                  }}
                >
                  Real code.
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="inline-block serif text-gradient"
                  variants={{
                    hidden: { y: "110%" },
                    visible: { y: "0%", transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
                  }}
                >
                  Unreal products.
                </motion.span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1 }}
              className="text-lg sm:text-xl max-w-xl mx-auto lg:mx-0 mb-10"
              style={{ color: "var(--text-secondary)" }}
            >
              The future of your web product — real engineering fused with design
              instinct. No agency friction, no booked sprints, no compromises. Just
              products that ship.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.2 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <Link href="/contact" className="btn-primary">
                Start a project
                <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <Link href="/projects" className="btn-secondary">
                View my work
              </Link>
            </motion.div>

            {/* Hero stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.4 }}
              className="mt-12 sm:mt-16 grid grid-cols-3 gap-3 sm:gap-6 max-w-xl mx-auto lg:mx-0"
            >
              {[
                { to: 8, suffix: "+", label: "Years exp" },
                { to: 20, suffix: "+", label: "Projects" },
                { to: 10, suffix: "k+", label: "Users" },
              ].map((stat) => (
                <div key={stat.label} className="text-center lg:text-left min-w-0">
                  <div
                    className="serif text-2xl sm:text-4xl md:text-5xl font-semibold mb-1"
                    style={{ color: "var(--text-heading)" }}
                  >
                    <CountUp to={stat.to} suffix={stat.suffix} />
                  </div>
                  <div className="readout text-[10px] sm:text-[11px]" style={{ color: "var(--text-muted)" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Wireframe device */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="relative hidden lg:block h-[520px]"
          >
            <WireframeDevice />
          </motion.div>
        </div>

        {/* Bottom scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="mt-16 flex items-center justify-between readout"
        >
          <div className="flex items-center gap-3">
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden
            >
              ↓
            </motion.span>
            <span>SCROLL</span>
          </div>
          <span>FRAME · 01 / 07</span>
        </motion.div>
      </div>

      {/* Tech marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="mt-10 sm:mt-16 py-4 sm:py-5 border-t border-b"
        style={{ borderColor: "var(--border-color)" }}
      >
        <Marquee
          items={techMarquee.map((t) => (
            <span
              key={t}
              className="serif text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium"
              style={{ color: "var(--text-heading)" }}
            >
              {t}
            </span>
          ))}
          separator="/"
        />
      </motion.div>
    </section>
  );
}
