"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const highlights = [
  {
    icon: "🚀",
    title: "Performance Obsessed",
    description: "Reduced load times by 45% and bundle sizes by 40% through optimization techniques",
  },
  {
    icon: "👥",
    title: "Team Leader",
    description: "Led teams of 7+ engineers, delivering complex applications on schedule",
  },
  {
    icon: "🏢",
    title: "Enterprise Scale",
    description: "Built applications serving 10K+ users at companies like ZS Associates & Majid Al Futtaim",
  },
  {
    icon: "⚡",
    title: "Full-Stack Expertise",
    description: "End-to-end development from React/Angular frontends to Node.js/Python backends",
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding relative" ref={ref}>
      <div className="absolute inset-0 grid-pattern opacity-50" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Portrait + intro */}
        <div className="grid grid-cols-1 md:grid-cols-[auto_minmax(0,1fr)] gap-10 md:gap-14 items-center mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative justify-self-center md:justify-self-start"
          >
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72">
              {/* Offset accent frame */}
              <div
                aria-hidden
                className="absolute inset-0 rounded-3xl"
                style={{
                  background: "var(--accent-gradient)",
                  filter: "blur(28px)",
                  opacity: 0.35,
                  transform: "translate(14px, 18px)",
                }}
              />
              <div
                aria-hidden
                className="absolute -top-3 -left-3 w-full h-full rounded-3xl"
                style={{ border: "1.5px solid var(--accent-primary)" }}
              />
              {/* Portrait */}
              <div
                className="relative w-full h-full rounded-3xl overflow-hidden"
                style={{ border: "1.5px solid var(--border-color)" }}
              >
                <Image
                  src="/profile.png"
                  alt="Brij Singla"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 224px, 288px"
                />
                <div
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-16"
                  style={{
                    background: "linear-gradient(180deg, transparent 0%, rgba(10,6,18,0.8) 100%)",
                  }}
                />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                  <span className="readout readout--signal flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full blink" style={{ background: "var(--accent-primary)" }} />
                    LIVE
                  </span>
                  <span className="readout" style={{ color: "var(--text-primary)" }}>
                    IND / 08.yrs
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-center md:text-left"
          >
            <div className="eyebrow mb-5 inline-flex">About me</div>
            <h2 className="display-lg mb-5" style={{ color: "var(--text-heading)" }}>
              <span className="serif">Building digital</span>{" "}
              <span className="italic-serif text-gradient" style={{ fontStyle: "italic" }}>
                excellence
              </span>
            </h2>
            <p className="text-lg leading-relaxed mb-5" style={{ color: "var(--text-secondary)" }}>
              I&apos;m <span style={{ color: "var(--text-heading)" }}>Brij Singla</span> — a senior
              full-stack developer currently at Majid Al Futtaim, owning the Seller Portal
              for Carrefour. I ship scalable, high-performance web applications that drive
              real business outcomes.
            </p>
            <p className="leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Eight years. Four companies. Teams of up to seven engineers. Comfortable from
              the pixel to the database.
            </p>
            <div className="mt-6 flex items-center gap-4 justify-center md:justify-start">
              <span className="readout">/ GURUGRAM, IND</span>
              <span className="readout" style={{ color: "var(--accent-primary)" }}>/ AVAILABLE</span>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="glass-card rounded-2xl p-6 text-center"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--text-heading)" }}>
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 sm:mt-16 glass-card rounded-2xl p-6 sm:p-8 md:p-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4" style={{ color: "var(--text-heading)" }}>
                Why Work With Me?
              </h3>
              <p className="leading-relaxed mb-6" style={{ color: "var(--text-secondary)" }}>
                With experience at top-tier companies like ZS Associates, Infosys, and
                Majid Al Futtaim, I bring enterprise-grade engineering practices to every
                project. Whether it&apos;s a startup MVP or a large-scale platform, I deliver
                clean, maintainable, and performant code.
              </p>
              <ul className="space-y-3">
                {[
                  "Pixel-perfect implementation from designs",
                  "SEO-optimized & accessible applications",
                  "Clear communication & timely delivery",
                ].map((point) => (
                  <li key={point} className="flex items-center gap-3" style={{ color: "var(--text-primary)" }}>
                    <span className="w-2 h-2 rounded-full bg-neon-green flex-shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "8+", label: "Years of Experience" },
                { value: "20+", label: "Projects delivered" },
                { value: "45%", label: "Performance Gains" },
                { value: "10K+", label: "Users Impacted" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ scale: 1.05 }}
                  className="rounded-xl p-5 text-center border"
                  style={{ background: "var(--bg-tertiary)", borderColor: "var(--border-color)" }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ delay: 0.8 + i * 0.1, type: "spring" }}
                    className="text-2xl md:text-3xl font-bold text-gradient"
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
