# Performance Audit — brijsingla.dev
Date: 2026-12-24
Method: Static source analysis (PSI keyless quota exhausted; local Lighthouse requires Node.js 22+, found v16.20.2)
Pages audited: / · /projects · /contact

---

## Tooling Limitations

- PageSpeed Insights returned a rate-limit error (no API key configured, shared public quota).
- Bundled Lighthouse 13.8.0 requires Node.js ≥22.19; the system has Node.js v16.20.2.
- All findings below are derived from source code, build output, and HTML inspection. No CrUX field data was available. Add a Google API key (`/seo google setup`) and upgrade Node.js to unlock live metric data.

---

## Bundle Size (uncompressed, dev build)

| Asset | Size |
|---|---|
| Total JS chunks (21 files) | ~968 KB |
| Largest chunk (3wcd_xpb1gqws.js) | 221 KB |
| Second largest (0__4ebbfkhtmg.js) | 146 KB |
| Third (2-_qn_1z3xt9d.js) | 119 KB |
| Fourth (0cz1d0mv5g_q7.js) | 110 KB |
| CSS (06sdjy_wg-rpt.css) | ~49 KB |

Note: these are uncompressed dev-build sizes. Production build with Brotli compression will be 3-5x smaller. Run `npm run build` and re-measure for accurate production numbers.

---

## LCP Assessment

**Risk: HIGH on mobile.**

The hero section's LCP candidate is the `<h1>` text ("Real code. Unreal products."), which is animated via Framer Motion with `initial={{ opacity: 0, y: 12 }}` and a `delay: 0.1` on the outer wrapper, plus inner word-reveal animations that complete at ~1.15s after JS hydration. On slow connections this stacks on top of:

1. Google Fonts blocking render — three font families (Inter, Instrument Sans, JetBrains Mono) are loaded via a CSS `@import url('https://fonts.googleapis.com/...')` in `globals.css`. This is a render-blocking request chain (CSS import → Google Fonts CSS → font files). There is no `font-display: optional` or `font-display: swap` enforced at the CSS level, and `next/font` is not used.
2. `strategy="beforeInteractive"` on two `<Script>` tags (theme flash-prevention + JSON-LD). The JSON-LD script does not need `beforeInteractive`; it delays hydration unnecessarily.
3. No `<link rel="preload">` for the Google Fonts stylesheet or critical font files.

Estimated LCP risk: >2.5s on mobile 4G.

---

## INP Assessment

**Risk: MEDIUM.**

Several components run continuous animation loops on the main thread:

- `ScrollProgress` uses `framer-motion` `useScroll` + `useSpring` tied to a `motion.div` — this fires on every scroll event but is handled via Framer's RAF loop, which is acceptable.
- `CustomCursor` tracks `mousemove` with spring physics via `useMotionValue` + `useSpring` — also RAF-based, low risk.
- Hero stats use a `CountUp` component (not inspected in full) that may run a synchronous loop on mount.
- `Marquee` runs a CSS/JS animation continuously — needs to verify it uses `transform` only (compositor-safe).
- The `Projects` component renders all project cards with staggered Framer Motion animations (`delay: index * 0.12`) triggered on `useInView`. On `/projects` with a full card list, 6-12 simultaneous entrance animations could spike TBT.

TBT is likely elevated (>200ms on mobile) due to the total JS parse + animation bootstrap cost across Framer Motion v12 + GSAP both being present simultaneously.

---

## CLS Assessment

**Risk: LOW-MEDIUM.**

- The hero `<h1>` starts at `opacity: 0, y: 12` and animates in — this causes a layout shift if the initial render paints before fonts load, since font metrics differ between fallback and loaded fonts.
- No `width`/`height` on `profile.png` usage path was observed directly (uses `fill` prop in `next/image` with a sized container — this is correct and CLS-safe for `/about`).
- Aurora background blobs use `position: absolute` with CSS animation — no layout impact.
- PageTransition wraps all pages with `y: 24 → 0` on mount, which could contribute sub-threshold CLS shifts.

---

## Critical Issues (over threshold risk)

| # | Issue | Metric | Severity |
|---|---|---|---|
| 1 | Google Fonts loaded via CSS `@import` — render-blocking | LCP | HIGH |
| 2 | Three font families (Inter, Instrument Sans, JetBrains Mono) with no `font-display` swap | LCP / CLS | HIGH |
| 3 | Hero H1 hidden behind JS animation (opacity 0 until hydration + delay) | LCP | HIGH |
| 4 | JSON-LD script uses `beforeInteractive` unnecessarily | LCP / TBT | MEDIUM |
| 5 | Both Framer Motion v12 AND GSAP loaded simultaneously on all pages | TBT / INP | MEDIUM |
| 6 | `profile.png` is 2.4 MB uncompressed (1086x1448 PNG) — served on /about | LCP | MEDIUM |
| 7 | No `<link rel="preload">` for critical fonts | LCP | MEDIUM |
| 8 | `@react-icons/all-files` v4 AND `lucide-react` v1 AND `react-icons` v5 all present | TBT | LOW-MEDIUM |

---

## Recommendations (Prioritized)

### P1 — Switch to `next/font` for all three font families
Replace the `globals.css` `@import url('https://fonts.googleapis.com/...')` with `next/font/google`. This eliminates the render-blocking request chain, adds `font-display: swap` automatically, self-hosts the fonts via Next.js, and removes the external DNS lookup to `fonts.googleapis.com` and `fonts.gstatic.com` (the `preconnect` hints can then be removed too). Expected LCP improvement: 300-800ms on mobile.

```ts
// src/app/layout.tsx
import { Inter, Instrument_Sans, JetBrains_Mono } from "next/font/google";
const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-sans" });
```

### P2 — Remove animation delay from LCP element
The hero `<h1>` should not start at `opacity: 0`. Either render it visible immediately and animate supporting elements only, or use CSS-only animation so the browser can paint it before JS hydrates. Framer Motion `initial` state hides content until React hydrates, which directly delays LCP.

### P3 — Change JSON-LD script to `afterInteractive` or `lazyOnload`
`strategy="beforeInteractive"` for structured data is incorrect — JSON-LD is not needed before the page is interactive. Change to `strategy="afterInteractive"` to unblock hydration.

```tsx
<Script id="jsonld-brij" type="application/ld+json" strategy="afterInteractive">
```

### P4 — Remove either Framer Motion or GSAP; do not ship both
The site ships both `framer-motion` v12 (~120KB gzipped) and `gsap` v3 (~60KB gzipped). Audit all GSAP usage; if it is limited to a few animations, replace with Framer Motion equivalents and remove GSAP. Also audit `@react-icons/all-files` vs `react-icons` vs `lucide-react` — consolidate to one icon library.

### P5 — Convert and compress `profile.png`
The 2.4 MB PNG should be converted to WebP/AVIF and resized to max 600px wide (it's displayed at 224-288px). Use `next/image` with explicit `width` and `height` or `fill` with a correctly-sized container. Expected size reduction: 95%+ (down to ~30-80 KB).

### P6 — Add Google API key for live CrUX + PSI data
Run `/seo google setup` to configure a key. This unlocks field data (28-day Chrome user percentiles) which is the authoritative signal for Core Web Vitals pass/fail status.

### P7 — Upgrade Node.js to 22.19+ to enable local Lighthouse
This unblocks `lighthouse_agentic.py --local` runs for lab diagnostics without consuming PSI quota.

---

## Per-Page Notes

**/ (homepage)** — Heaviest page. Loads Hero (Framer Motion stagger + CountUp + Marquee), HomeHighlights, Projects (6 cards with TiltCard + stagger), HomeCTA, plus global AuroraBackground + ViewfinderCursor + ScrollProgress + GrainOverlay + FloatingCTA. TBT risk is highest here.

**/projects** — Similar JS payload to homepage. Full project grid with filter interaction. Category filter state change triggers staggered re-entrance animations on all visible cards — this is a likely INP regression point (interaction → layout recalc + 12 Framer animations).

**/contact** — Lightest page. Contact form with Resend API backend route. Main concern is the PageHeader gradient animation and Framer Motion PageTransition wrapper. Lowest performance risk of the three.
