"use client";

import { motion } from "framer-motion";

/**
 * A floating wireframe "device" — a stylised browser window + mobile phone
 * in line-art, with purple + amber glows behind them. Flareshoot vibe adapted
 * for a developer portfolio (browser instead of a camera).
 */
export default function WireframeDevice() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Glows */}
      <div
        aria-hidden
        className="absolute left-1/4 top-1/3 w-[340px] h-[340px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, var(--accent-primary) 0%, transparent 65%)",
          opacity: 0.35,
          filter: "blur(40px)",
        }}
      />
      <div
        aria-hidden
        className="absolute right-1/4 bottom-1/4 w-[260px] h-[260px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, var(--accent-warm) 0%, transparent 65%)",
          opacity: 0.3,
          filter: "blur(40px)",
        }}
      />

      {/* Browser wireframe — large, offset left */}
      <motion.svg
        viewBox="0 0 400 260"
        className="absolute"
        style={{ width: "min(70%, 440px)", left: "6%", top: "18%", transform: "rotate(-6deg)" }}
        initial={{ opacity: 0, scale: 0.9, rotate: -6 }}
        animate={{ opacity: 1, scale: 1, rotate: -6 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
      >
        <defs>
          <linearGradient id="stroke-purple" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--accent-primary)" stopOpacity="0.9" />
            <stop offset="1" stopColor="var(--accent-signal)" stopOpacity="0.6" />
          </linearGradient>
        </defs>

        {/* Frame */}
        <rect x="4" y="4" width="392" height="252" rx="10" fill="none" stroke="url(#stroke-purple)" strokeWidth="1.2" />
        {/* Chrome */}
        <line x1="4" y1="34" x2="396" y2="34" stroke="url(#stroke-purple)" strokeWidth="1" opacity="0.7" />
        {/* Traffic lights */}
        <circle cx="20" cy="19" r="3.5" fill="none" stroke="url(#stroke-purple)" strokeWidth="1" />
        <circle cx="34" cy="19" r="3.5" fill="none" stroke="url(#stroke-purple)" strokeWidth="1" />
        <circle cx="48" cy="19" r="3.5" fill="none" stroke="url(#stroke-purple)" strokeWidth="1" />
        {/* URL bar */}
        <rect x="84" y="12" width="220" height="14" rx="7" fill="none" stroke="url(#stroke-purple)" strokeWidth="1" opacity="0.6" />
        <text x="94" y="22" fontFamily="var(--font-mono)" fontSize="7" fill="var(--accent-primary)" opacity="0.9">brijsingla.dev</text>

        {/* Grid interior — wireframe cells */}
        {Array.from({ length: 6 }).map((_, i) => (
          <line
            key={`v-${i}`}
            x1={60 + i * 55}
            y1="50"
            x2={60 + i * 55}
            y2="246"
            stroke="url(#stroke-purple)"
            strokeWidth="0.6"
            opacity="0.3"
          />
        ))}
        {Array.from({ length: 4 }).map((_, i) => (
          <line
            key={`h-${i}`}
            x1="20"
            y1={70 + i * 42}
            x2="380"
            y2={70 + i * 42}
            stroke="url(#stroke-purple)"
            strokeWidth="0.6"
            opacity="0.3"
          />
        ))}

        {/* Hero block */}
        <rect x="24" y="54" width="180" height="90" rx="4" fill="none" stroke="url(#stroke-purple)" strokeWidth="1" opacity="0.8" />
        <rect x="32" y="64" width="80" height="6" fill="var(--accent-primary)" opacity="0.6" />
        <rect x="32" y="76" width="140" height="4" fill="var(--text-secondary)" opacity="0.5" />
        <rect x="32" y="84" width="110" height="4" fill="var(--text-secondary)" opacity="0.5" />
        <rect x="32" y="116" width="60" height="18" rx="9" fill="var(--accent-primary)" opacity="0.8" />

        {/* Card cluster */}
        <rect x="220" y="54" width="60" height="60" rx="4" fill="none" stroke="url(#stroke-purple)" strokeWidth="1" opacity="0.8" />
        <rect x="288" y="54" width="60" height="60" rx="4" fill="none" stroke="url(#stroke-purple)" strokeWidth="1" opacity="0.8" />
        <rect x="220" y="122" width="128" height="22" rx="3" fill="none" stroke="url(#stroke-purple)" strokeWidth="1" opacity="0.6" />

        {/* Bottom stat strip */}
        <rect x="24" y="162" width="352" height="78" rx="4" fill="none" stroke="url(#stroke-purple)" strokeWidth="1" opacity="0.7" />
        <circle cx="76" cy="200" r="22" fill="none" stroke="var(--accent-warm)" strokeWidth="1.5" opacity="0.8" />
        <circle cx="188" cy="200" r="22" fill="none" stroke="var(--accent-primary)" strokeWidth="1.5" opacity="0.8" />
        <circle cx="300" cy="200" r="22" fill="none" stroke="var(--accent-signal)" strokeWidth="1.5" opacity="0.8" />

        {/* Corner brackets like a camera viewfinder */}
        <path d="M 2 14 L 2 2 L 14 2" fill="none" stroke="var(--accent-primary)" strokeWidth="1.5" />
        <path d="M 386 2 L 398 2 L 398 14" fill="none" stroke="var(--accent-primary)" strokeWidth="1.5" />
        <path d="M 2 246 L 2 258 L 14 258" fill="none" stroke="var(--accent-primary)" strokeWidth="1.5" />
        <path d="M 386 258 L 398 258 L 398 246" fill="none" stroke="var(--accent-primary)" strokeWidth="1.5" />
      </motion.svg>

      {/* Mobile phone wireframe — smaller, offset right, higher */}
      <motion.svg
        viewBox="0 0 150 300"
        className="absolute"
        style={{ width: "min(26%, 160px)", right: "4%", top: "6%", transform: "rotate(10deg)" }}
        initial={{ opacity: 0, scale: 0.9, rotate: 10, y: 20 }}
        animate={{ opacity: 1, scale: 1, rotate: 10, y: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.7 }}
      >
        <defs>
          <linearGradient id="stroke-warm" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--accent-warm)" stopOpacity="0.9" />
            <stop offset="1" stopColor="var(--accent-signal)" stopOpacity="0.5" />
          </linearGradient>
        </defs>

        <rect x="5" y="5" width="140" height="290" rx="20" fill="none" stroke="url(#stroke-warm)" strokeWidth="1.2" />
        <rect x="14" y="14" width="122" height="272" rx="14" fill="none" stroke="url(#stroke-warm)" strokeWidth="0.6" opacity="0.5" />
        {/* notch */}
        <rect x="55" y="12" width="40" height="8" rx="4" fill="none" stroke="url(#stroke-warm)" strokeWidth="1" />
        {/* content blocks */}
        <rect x="24" y="36" width="102" height="48" rx="4" fill="none" stroke="url(#stroke-warm)" strokeWidth="0.8" opacity="0.7" />
        <rect x="24" y="92" width="60" height="6" fill="var(--accent-primary)" opacity="0.7" />
        <rect x="24" y="104" width="80" height="4" fill="var(--text-secondary)" opacity="0.5" />
        <rect x="24" y="112" width="70" height="4" fill="var(--text-secondary)" opacity="0.4" />

        <rect x="24" y="130" width="48" height="48" rx="4" fill="none" stroke="url(#stroke-warm)" strokeWidth="0.8" opacity="0.7" />
        <rect x="78" y="130" width="48" height="48" rx="4" fill="none" stroke="url(#stroke-warm)" strokeWidth="0.8" opacity="0.7" />
        <rect x="24" y="184" width="102" height="36" rx="18" fill="var(--accent-primary)" opacity="0.7" />
        <rect x="24" y="228" width="102" height="48" rx="4" fill="none" stroke="url(#stroke-warm)" strokeWidth="0.8" opacity="0.5" />

        {/* home indicator */}
        <rect x="55" y="282" width="40" height="3" rx="1.5" fill="var(--text-secondary)" opacity="0.6" />
      </motion.svg>
    </div>
  );
}
