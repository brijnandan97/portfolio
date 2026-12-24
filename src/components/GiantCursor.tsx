"use client";

import { useEffect, useRef } from "react";

export default function GiantCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const raf = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (coarse) return;

    const onMove = (e: MouseEvent) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      }
      if (prefersReduce && ringRef.current) {
        ringRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      }
    };

    const tick = () => {
      if (!prefersReduce && ringRef.current) {
        ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.18;
        ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.18;
        ringRef.current.style.transform = `translate(${ringPos.current.x}px, ${ringPos.current.y}px) translate(-50%, -50%)`;
      }
      raf.current = requestAnimationFrame(tick);
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest(
        'a, button, [role="button"], input, textarea, select, label[for], [data-cursor="link"]'
      );
      if (ringRef.current) ringRef.current.dataset.state = interactive ? "link" : "";
      if (dotRef.current) dotRef.current.dataset.state = interactive ? "link" : "";
    };

    const handleLeave = () => {
      if (ringRef.current) ringRef.current.dataset.state = "";
      if (dotRef.current) dotRef.current.dataset.state = "";
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", handleOver);
    window.addEventListener("mouseout", handleLeave);
    if (!prefersReduce) raf.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", handleOver);
      window.removeEventListener("mouseout", handleLeave);
      if (raf.current != null) cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden />
      <div ref={dotRef} className="cursor-dot" aria-hidden />
    </>
  );
}
