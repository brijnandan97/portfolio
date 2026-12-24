"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { projects as allProjects, type Project } from "@/data/projects";
import TiltCard from "./TiltCard";
import ViewfinderBrackets from "./ViewfinderBrackets";
import ProjectLogo from "./ProjectLogo";
import CategoryIcon from "./CategoryIcon";

const categories = ["All", ...Array.from(new Set(allProjects.map((p) => p.category)))];

function LiveBadge() {
  return (
    <span
      className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full"
      style={{
        background: "var(--bg-secondary)",
        color: "var(--text-heading)",
        border: "1px solid var(--border-color)",
      }}
    >
      <span className="relative flex h-1.5 w-1.5">
        <span
          className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-70"
          style={{ background: "var(--text-heading)" }}
        />
        <span
          className="relative inline-flex rounded-full h-1.5 w-1.5"
          style={{ background: "var(--text-heading)" }}
        />
      </span>
      Live
    </span>
  );
}

function CategoryBadge({ category }: { category: string }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 text-[10px] font-medium px-2 py-0.5 rounded-full uppercase tracking-wider"
      style={{
        background: "var(--bg-secondary)",
        color: "var(--text-secondary)",
        border: "1px solid var(--border-color)",
      }}
    >
      <CategoryIcon category={category} size={12} />
      {category}
    </span>
  );
}

function SpotlightCard({ project, index, isInView }: { project: Project; index: number; isInView: boolean }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12 }}
    >
      <TiltCard intensity={4} className="h-full">
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="VISIT SITE"
          className="glass-card shine rounded-2xl p-5 sm:p-6 h-full flex flex-col relative overflow-hidden group block"
        >
          <ViewfinderBrackets />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-16 -right-16 w-56 h-56 rounded-full blur-3xl opacity-15 group-hover:opacity-30 transition-opacity duration-500"
            style={{ background: project.color }}
          />

          <div className="flex items-start justify-between mb-4 relative z-10 gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <ProjectLogo project={project} size={44} />
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <CategoryBadge category={project.category} />
                  {project.link && <LiveBadge />}
                </div>
                {project.year && (
                  <span className="text-[10px] font-mono" style={{ color: "var(--text-muted)" }}>
                    {project.year}
                  </span>
                )}
              </div>
            </div>
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center transition-transform group-hover:rotate-45 shrink-0"
              style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)", color: "var(--text-heading)" }}
            >
              <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M7 17L17 7M8 7h9v9" />
              </svg>
            </div>
          </div>

          <h3
            className="text-lg sm:text-xl font-semibold mb-2 relative z-10 tracking-tight leading-tight"
            style={{ color: "var(--text-heading)", fontFamily: "var(--font-display)" }}
          >
            {project.title}
          </h3>

          <p
            className="text-sm leading-relaxed mb-3 relative z-10"
            style={{ color: "var(--text-secondary)" }}
          >
            {project.description}
          </p>

          <div
            className="mb-3 flex items-center gap-1.5 text-xs font-medium relative z-10"
            style={{ color: "var(--text-heading)" }}
          >
            <svg aria-hidden className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
            </svg>
            {project.metrics}
          </div>

          <div className="flex flex-wrap gap-1.5 relative z-10">
            {project.tech.slice(0, 5).map((t) => (
              <span
                key={t}
                className="text-[10px] px-2 py-0.5 rounded border"
                style={{ background: "var(--bg-glass)", borderColor: "var(--border-color)", color: "var(--text-secondary)" }}
              >
                {t}
              </span>
            ))}
            {project.tech.length > 5 && (
              <span className="text-[10px] px-2 py-0.5" style={{ color: "var(--text-muted)" }}>
                +{project.tech.length - 5}
              </span>
            )}
          </div>

          {project.link && (
            <div
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium relative z-10"
              style={{ color: "var(--text-heading)" }}
            >
              <span className="group-hover:underline underline-offset-4">Visit {new URL(project.link).hostname.replace(/^www\./, "")}</span>
              <svg aria-hidden className="w-3 h-3 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          )}
        </a>
      </TiltCard>
    </motion.article>
  );
}

function ProjectCardInner({ project }: { project: Project }) {
  const outbound = project.link ?? project.github;
  return (
    <div className="glass-card shine rounded-2xl p-6 group flex flex-col relative overflow-hidden h-full">
      <ViewfinderBrackets />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"
        style={{ background: project.color }}
      />

      <div className="flex items-start justify-between mb-3 relative z-10 gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <ProjectLogo project={project} size={36} />
          <div className="flex items-center gap-1.5 flex-wrap">
            <CategoryBadge category={project.category} />
            {project.link && <LiveBadge />}
          </div>
        </div>
        {outbound && (
          <a
            href={outbound}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor=""
            className="transition-colors shrink-0"
            style={{ color: "var(--text-muted)" }}
            aria-label={`Open ${project.title}`}
            onClick={(e) => e.stopPropagation()}
          >
            <svg aria-hidden className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        )}
      </div>

      <h3
        className="text-base font-semibold mb-1.5 transition-colors relative z-10 line-clamp-1"
        style={{ color: "var(--text-heading)", fontFamily: "var(--font-display)" }}
      >
        {project.title}
      </h3>
      <p
        className="text-xs leading-relaxed mb-3 flex-grow relative z-10 line-clamp-3"
        style={{ color: "var(--text-secondary)" }}
      >
        {project.description}
      </p>

      <div className="text-[11px] mb-3 flex items-center gap-1.5 relative z-10" style={{ color: "var(--text-muted)" }}>
        <svg aria-hidden className="w-3 h-3" style={{ color: "var(--text-heading)" }} fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
        </svg>
        {project.metrics}
      </div>

      <div className="flex flex-wrap gap-1 relative z-10">
        {project.tech.slice(0, 4).map((t) => (
          <span
            key={t}
            className="text-[10px] px-1.5 py-0.5 rounded border"
            style={{ background: "var(--bg-secondary)", borderColor: "var(--border-color)", color: "var(--text-secondary)" }}
          >
            {t}
          </span>
        ))}
        {project.tech.length > 4 && (
          <span className="text-[10px] px-1.5 py-0.5" style={{ color: "var(--text-muted)" }}>
            +{project.tech.length - 4}
          </span>
        )}
      </div>

      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1 text-xs font-medium relative z-10"
          style={{ color: "var(--text-heading)" }}
          onClick={(e) => e.stopPropagation()}
        >
          Visit live
          <svg aria-hidden className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      )}
    </div>
  );
}

function ProjectCard({ project, index, isInView }: { project: Project; index: number; isInView: boolean }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <TiltCard intensity={6} className="h-full">
        <ProjectCardInner project={project} />
      </TiltCard>
    </motion.article>
  );
}

export default function Projects({ heading = true, limit }: { heading?: boolean; limit?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("All");

  const liveProjects = allProjects.filter((p) => p.link);
  const topLive = liveProjects.slice(0, 2);
  const restProjects = allProjects.filter((p) => !topLive.includes(p));
  const showSpotlight = activeCategory === "All" && !limit && topLive.length > 0;

  const flatList = (limit ? allProjects.slice(0, limit) : allProjects).filter((p) =>
    activeCategory === "All" ? true : p.category === activeCategory
  );

  return (
    <section id="projects" className="section-padding relative" ref={ref}>
      <div className="absolute inset-0 dot-pattern opacity-30" />

      <div className="container-wide relative z-10">
        {heading && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-14 max-w-3xl"
          >
            <div className="eyebrow mb-4">Portfolio</div>
            <h2 className="display-lg mb-5" style={{ color: "var(--text-heading)" }}>
              Featured <span className="text-gradient">projects</span>
            </h2>
            <p className="text-lg sm:text-xl leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Live production work — tap any card to visit the live site.
            </p>
          </motion.div>
        )}

        {!limit && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap items-center gap-2 mb-10"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-4 py-2 rounded-full text-sm font-medium motion-safe:transition-[background-color,color,border-color]"
                style={{
                  background: activeCategory === cat ? "var(--accent-gradient)" : "var(--bg-card)",
                  color: activeCategory === cat ? "#fff" : "var(--text-secondary)",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        )}

        {showSpotlight && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {topLive.map((project, i) => (
                <SpotlightCard key={project.slug} project={project} index={i} isInView={isInView} />
              ))}
            </div>
            {restProjects.length > 0 && (
              <>
                <div className="flex items-center gap-4 mb-6">
                  <h3 className="text-sm uppercase tracking-wider font-semibold" style={{ color: "var(--text-muted)" }}>
                    More work
                  </h3>
                  <div className="flex-1 h-px" style={{ background: "var(--border-color)" }} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                  {restProjects.map((project, index) => (
                    <ProjectCard key={project.slug} project={project} index={index} isInView={isInView} />
                  ))}
                </div>
              </>
            )}
          </>
        )}

        {!showSpotlight && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {flatList.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} isInView={isInView} />
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-14"
        >
          <a
            href="https://github.com/brijnandan97"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
          >
            <svg aria-hidden className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            View more on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
