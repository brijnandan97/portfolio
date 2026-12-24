"use client";

import { useState } from "react";
import type { Project } from "@/data/projects";

function hostnameFor(url: string): string | null {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

function monogramFor(project: Project): string {
  if (project.monogram) return project.monogram;
  const main = project.title.split(/[—:–\-·]/)[0].trim();
  const words = main.split(/\s+/).filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return main.slice(0, 2).toUpperCase();
}

/**
 * Favicon source priority:
 *   1. project.logo — explicit URL from data
 *   2. icon.horse — better coverage than Google for small/indie sites
 *   3. Google s2 favicons — fallback
 *   4. Monogram — if every source fails
 */
function logoSourcesFor(project: Project): string[] {
  const sources: string[] = [];
  if (project.logo) sources.push(project.logo);
  const link = project.link ?? project.github;
  if (link) {
    const host = hostnameFor(link);
    if (host) {
      sources.push(`https://icon.horse/icon/${host}`);
      sources.push(`https://www.google.com/s2/favicons?sz=128&domain=${host}`);
    }
  }
  return sources;
}

export default function ProjectLogo({
  project,
  size = 48,
}: {
  project: Project;
  size?: number;
}) {
  const sources = logoSourcesFor(project);
  const [sourceIndex, setSourceIndex] = useState(0);
  const [allFailed, setAllFailed] = useState(sources.length === 0);
  const monogram = monogramFor(project);
  const currentSrc = sources[sourceIndex];

  const handleError = () => {
    if (sourceIndex + 1 < sources.length) {
      setSourceIndex(sourceIndex + 1);
    } else {
      setAllFailed(true);
    }
  };

  return (
    <div
      className="flex items-center justify-center rounded-lg shrink-0 overflow-hidden"
      style={{
        width: size,
        height: size,
        background: "var(--bg-secondary)",
        border: "1px solid var(--border-color)",
      }}
      aria-hidden
    >
      {!allFailed && currentSrc ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={currentSrc}
          alt=""
          width={Math.floor(size * 0.65)}
          height={Math.floor(size * 0.65)}
          loading="lazy"
          decoding="async"
          onError={handleError}
          style={{ objectFit: "contain" }}
        />
      ) : (
        <span
          className="font-display font-semibold"
          style={{
            color: "var(--text-heading)",
            fontSize: size * 0.38,
            letterSpacing: "-0.02em",
          }}
        >
          {monogram}
        </span>
      )}
    </div>
  );
}
