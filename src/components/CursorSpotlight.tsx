"use client";

import { useEffect, useRef } from "react";

export default function CursorSpotlight() {
  const ref = useRef<HTMLDivElement>(null);
  const raf = useRef<number | null>(null);
  const pending = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduce || coarsePointer) return;

    const el = ref.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      pending.current = { x: e.clientX, y: e.clientY };
      if (raf.current != null) return;
      raf.current = requestAnimationFrame(() => {
        if (pending.current && ref.current) {
          ref.current.style.setProperty("--mx", `${pending.current.x}px`);
          ref.current.style.setProperty("--my", `${pending.current.y}px`);
        }
        raf.current = null;
      });
    };

    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf.current != null) cancelAnimationFrame(raf.current);
    };
  }, []);

  return <div ref={ref} className="spotlight" aria-hidden />;
}
