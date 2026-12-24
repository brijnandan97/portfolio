"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const techCategories = [
  {
    title: "Frontend",
    techs: [
      { name: "React", color: "#ffffff" },
      { name: "Next.js", color: "#ffffff" },
      { name: "Angular", color: "#ffffff" },
      { name: "TypeScript", color: "#ffffff" },
      { name: "JavaScript", color: "#ffffff" },
      { name: "Tailwind CSS", color: "#ffffff" },
      { name: "HTML5", color: "#ffffff" },
      { name: "CSS3", color: "#ffffff" },
    ],
  },
  {
    title: "Backend",
    techs: [
      { name: "Node.js", color: "#ffffff" },
      { name: "Express.js", color: "#ffffff" },
      { name: "Python", color: "#ffffff" },
      { name: "REST APIs", color: "#ffffff" },
      { name: "PostgreSQL", color: "#ffffff" },
      { name: "MySQL", color: "#ffffff" },
      { name: "MongoDB", color: "#ffffff" },
      { name: "Supabase", color: "#ffffff" },
    ],
  },
  {
    title: "Infra & Services",
    techs: [
      { name: "Render", color: "#ffffff" },
      { name: "Resend", color: "#ffffff" },
      { name: "Vercel", color: "#ffffff" },
      { name: "Git", color: "#ffffff" },
      { name: "Docker", color: "#ffffff" },
    ],
  },
  {
    title: "Tools & Others",
    techs: [
      { name: "Jest", color: "#ffffff" },
      { name: "Vite", color: "#ffffff" },
      { name: "D3.js", color: "#ffffff" },
      { name: "MobX", color: "#ffffff" },
      { name: "Material-UI", color: "#ffffff" },
      { name: "Figma", color: "#ffffff" },
    ],
  },
];

export default function TechStack() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-neon-green text-sm font-mono tracking-wider uppercase">
            Tech Arsenal
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 mb-6" style={{ color: "var(--text-heading)" }}>
            Tools I{" "}
            <span className="text-gradient">Master</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg" style={{ color: "var(--text-secondary)" }}>
            A versatile tech stack refined over 8+ years of building production applications.
          </p>
        </motion.div>

        <div className="space-y-12">
          {techCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: catIndex * 0.2 }}
            >
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-3" style={{ color: "var(--text-primary)" }}>
                <span className="w-8 h-[1px] bg-gradient-to-r from-neon-blue to-transparent" />
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {category.techs.map((tech, i) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      duration: 0.4,
                      delay: catIndex * 0.2 + i * 0.05,
                    }}
                    whileHover={{
                      scale: 1.05,
                      borderColor: "var(--text-heading)",
                    }}
                    className="px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl border text-xs sm:text-sm font-medium cursor-default transition-colors"
                    style={{
                      borderColor: "var(--border-input)",
                      background: "var(--bg-secondary)",
                      color: "var(--text-primary)",
                    }}
                  >
                    <span
                      className="inline-block w-2 h-2 rounded-full mr-2"
                      style={{ background: "var(--text-heading)" }}
                    />
                    {tech.name}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
