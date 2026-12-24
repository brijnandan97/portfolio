"use client";

import { type ReactNode } from "react";

export default function Marquee({
  items,
  className,
  separator = "•",
}: {
  items: ReactNode[];
  className?: string;
  separator?: string;
}) {
  const line = (
    <div className="marquee__track" aria-hidden>
      {[...items, ...items].map((item, i) => (
        <span key={i} className="flex items-center gap-12 shrink-0">
          <span>{item}</span>
          <span style={{ color: "var(--text-muted)" }}>{separator}</span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`marquee ${className ?? ""}`}
      role="list"
      aria-label="Scrolling list of technologies"
    >
      {line}
    </div>
  );
}
