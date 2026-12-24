"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Camera viewfinder cursor — 4 L-brackets + centre dot.
 * On hover of an interactive element it grows, turns purple, and reveals a
 * "readout" label (e.g. VIEW SITE / SEND / FOCUS LOCK) to its right.
 * Elements can override the label via data-cursor="<text>".
 */
export default function ViewfinderCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const raf = useRef<number | null>(null);
  const [label, setLabel] = useState<string>("");
  const [state, setState] = useState<"" | "link">("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (coarse) return;

    const prefersReduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const applyTransform = (x: number, y: number) => {
      if (!rootRef.current) return;
      rootRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    };

    const onMove = (e: MouseEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
      if (prefersReduce) applyTransform(e.clientX, e.clientY);
    };

    const tick = () => {
      current.current.x += (target.current.x - current.current.x) * 0.22;
      current.current.y += (target.current.y - current.current.y) * 0.22;
      applyTransform(current.current.x, current.current.y);
      raf.current = requestAnimationFrame(tick);
    };

    const deriveLabel = (el: HTMLElement): string => {
      // Opt-in only: label shows if, and only if, the hovered element
      // (or an ancestor) has a non-empty data-cursor attribute.
      const labelled = el.closest<HTMLElement>("[data-cursor]");
      if (!labelled) return "";
      const explicit = labelled.getAttribute("data-cursor") ?? "";
      return explicit.trim().length > 0 ? explicit : "";
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t) {
        setState("");
        setLabel("");
        return;
      }
      const interactive = t.closest<HTMLElement>(
        'a, button, [role="button"], input, textarea, select, label[for]'
      );
      setState(interactive ? "link" : "");
      setLabel(deriveLabel(t));
    };

    const onLeaveWindow = () => {
      if (rootRef.current) rootRef.current.style.opacity = "0";
    };
    const onEnterWindow = () => {
      if (rootRef.current) rootRef.current.style.opacity = "1";
    };
    const onDocOut = (e: MouseEvent) => {
      if (!e.relatedTarget) onLeaveWindow();
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onDocOut);
    document.addEventListener("mouseenter", onEnterWindow);
    document.addEventListener("mouseleave", onLeaveWindow);
    if (!prefersReduce) raf.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onDocOut);
      document.removeEventListener("mouseenter", onEnterWindow);
      document.removeEventListener("mouseleave", onLeaveWindow);
      if (raf.current != null) cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div ref={rootRef} className="viewfinder-cursor" data-state={state} aria-hidden>
      <span className="viewfinder-bracket viewfinder-bracket--tl" />
      <span className="viewfinder-bracket viewfinder-bracket--tr" />
      <span className="viewfinder-bracket viewfinder-bracket--bl" />
      <span className="viewfinder-bracket viewfinder-bracket--br" />
      <span className="viewfinder-dot" />
      {label && <span className="viewfinder-label">{label}</span>}
    </div>
  );
}
