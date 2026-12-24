# brijsingla.dev — Full SEO Audit Report

**Date:** 2026-12-24
**Business type detected:** Developer consultancy (solo full-stack dev, Dubai-based, global clients)
**Stack:** Next.js 16 App Router · Vercel · TypeScript · Tailwind v4

---

## SEO Health Score: **57 / 100**

| Category | Score | Weight |
|---|---|---|
| Technical SEO | 68 | 22% |
| Content Quality | 58 | 23% |
| On-Page SEO | 58 | 20% |
| Schema / Structured Data | 50 | 10% |
| Performance (CWV) | 55* | 10% |
| AI Search Readiness (GEO) | 44 | 10% |
| Images | 50 | 5% |

\* static analysis only — Lighthouse blocked by stale Node 16 shim + PSI quota; **install a GSC API key for real CWV field data**

---

## Executive synthesis (PERCEIVE → ANALYZE → VALIDATE → ACT)

**Perceive.** The site is a well-engineered Next.js portfolio sitting on a clean Vercel deployment with zero crawl errors, SSR confirmed, TLS 1.3, and a valid sitemap. Technically the floor is solid.

**Analyze.** Every single subagent — technical, content, schema, GEO, SXO, cluster — independently identified the same three underlying failures:

1. **The blog is orphaned.** 5 posts + /free-guide exist in the sitemap but have zero inbound links from the nav or any body copy. Googlebot discovers them but PageRank never flows in. They are your highest-citability surface and they are invisible.
2. **The site has no commercial or geographic intent surface.** Homepage title is 31 characters and brand-only. H1 is "Real code. Unreal products." Services page is 496 words of one-line descriptions. No page targets `full stack developer Dubai`, `hire React developer`, or `freelance Next.js consultant` — the exact queries your target clients type.
3. **Entity resolution for "Brij Singla" is broken.** The JSON-LD lists you as `ProfessionalService.founder` (nested, not top-level). Your phone is +91 but address is Dubai (geo mismatch). GitHub handle `brijnandan97` is unrecognisable as "Brij Singla". A different Brij Singla (Xtra Power Tools) owns the brand-search SERP on Crunchbase. AI engines cannot resolve you as the right person.

**Validate.** 0 of 5 branded or category queries cited brijsingla.dev in the WebSearch proxy check. Zero backlinks detected in Common Crawl (expected — young domain). The fixes are overwhelmingly low-effort: metadata edits, one navbar change, one Person JSON-LD block, one llms.txt file. The high-effort items (rewriting the 5 blog posts, building a Dubai landing page, writing case studies) are all content-strategy decisions, not engineering.

**Act.** See `ACTION-PLAN.md` — Quick Wins (ship in 1–2 days) vs Strategic (2–6 weeks).

---

## Critical findings (fix this week)

### 1. JSON-LD is not in a static script tag
**Source:** seo-technical, seo-schema
**Impact:** Rich Results Test fails. `schema_types: []` on every crawled page.
**Cause:** `next/script` with `strategy="beforeInteractive"` pushes schema via `self.__next_s`. The raw HTML has no parseable `<script type="application/ld+json">` block.
**Fix:** Move the JSON-LD in `app/layout.tsx` to a direct `<script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}} />` inside `<head>` or at the top of `<body>`. Verify with https://search.google.com/test/rich-results

### 2. Blog and /free-guide are orphaned
**Source:** seo-technical, seo-sitemap, seo-geo, seo-content
**Impact:** Blog posts never accumulate PageRank, never cited by AI engines, never crawled on a predictable cadence.
**Fix:** Add "Blog" to the Navbar `navLinks` array. Add a "Recent writing" section to home page below projects.

### 3. Entity: Brij Singla cannot be resolved by AI engines
**Source:** seo-geo, seo-schema, seo-backlinks
**Impact:** 0/5 queries in the WebSearch grounding check surfaced brijsingla.dev. A different Brij Singla owns the Crunchbase brand SERP (name collision).
**Fix:**
- Promote `Person` to top-level in layout.tsx JSON-LD (instead of nested in founder)
- Fix phone +91 → +971 to match Dubai address (geo mismatch)
- Add Instagram to `sameAs` (it's in the footer HTML but missing from schema)
- Update GitHub profile: add bio `Senior Full-Stack Developer · Dubai · brijsingla.dev`, set website URL, set location Dubai

### 4. 3 pages are below 300-word floor
**Source:** seo-technical, seo-content, seo-sxo
**Impact:** `/contact` (186w), `/experience` (247w), `/projects` (285w) — none meet the floor for commercial intent pages.
**Fix:** Expand each with real content (process section, case-study summaries, FAQ block).

### 5. All 5 blog posts are critically thin
**Source:** seo-content
**Impact:** 154–254 words each vs 1,500-word floor for informational content. Cannot rank for target queries.
**Fix:** Pick the React performance post first (strongest E-E-A-T anchor — the Carrefour LCP measurement). Expand to 1,500+ words with code snippets, before/after screenshots, and worked examples.

---

## High findings (this sprint)

| # | Finding | Fix |
|---|---|---|
| H1 | Homepage title is 31 chars + no commercial/geo keywords | `Full-Stack Developer Dubai — Brij Singla` |
| H2 | Services page is 496w of one-line descriptions | Expand to 900+ with per-service paragraphs, FAQ, "who this is for" |
| H3 | Hero `<h1>` starts at `opacity: 0` — delays LCP | Remove the Framer initial state on the H1; animate a child element instead |
| H4 | Google Fonts render-blocking via globals.css `@import` | Replace with `next/font/google` for self-hosted, auto-swap, 300–800ms LCP gain on mobile |
| H5 | Both GSAP + Framer Motion ship (180KB combined) | Keep one. GSAP is only used by one component; consolidate to Framer Motion |
| H6 | `profile.png` is 2.4MB (1086×1448 PNG) displayed at 288px | Use `next/image` with proper sizing + WebP conversion, ~95% size reduction |
| H7 | Duplicate viewport meta tag in homepage HTML | Keep only one in `app/layout.tsx` |
| H8 | Sitemap lastmod identical on all 8 non-blog pages (build timestamp) | Hardcode per-page dates in `app/sitemap.ts` |
| H9 | /experience H1 "Eight years, four companies" contradicts 3-employer timeline | Change to "Eight years, four roles" |
| H10 | No `fetchpriority="high"` on LCP image | Use `<Image priority>` on hero |
| H11 | llms.txt missing (404) | Deploy static `/public/llms.txt` — template in seo-geo.md |

---

## Medium findings (this month)

- 4 security headers missing (CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy) — add via `next.config.ts` headers
- No BreadcrumbList schema on inner pages — 3 ready-to-paste blocks in `fixes/02-breadcrumb-*.jsonld`
- No Article schema on blog posts — 5 ready-to-paste blocks in `fixes/03-article-*.jsonld`
- No WebSite + SearchAction schema — in `fixes/01-homepage-schema.jsonld`
- `meta keywords` tag present with "React developer India" (ignored by Google, remove)
- Theme toggle icon ~24px (should be ≥44px tap target)
- Hamburger menu borderline (~36px, confirm computed hit area)
- All five blog posts missing visible `datePublished` and author bio

---

## Low findings (backlog)

- IndexNow not implemented (Bing/Yandex crawl speed)
- HSTS missing `includeSubDomains; preload`
- Social icon links lack `aria-label`
- Three icon libraries bundled (`react-icons`, `@react-icons/all-files`, `lucide-react`) — keep one
- JSON-LD uses `strategy="beforeInteractive"` — switch to `afterInteractive`
- Sitemap carries deprecated `<priority>` and `<changefreq>` (ignored since 2023) — remove

---

## Keyword opportunity table (top 5 of 25)

| Keyword | Intent | Difficulty | Target page | Status |
|---|---|---|---|---|
| full stack developer Dubai | Commercial (hire) | Medium | NEW `/full-stack-developer-dubai` | Not addressed |
| hire React developer Dubai | Commercial (hire) | Medium | `/services` or dedicated | Not addressed |
| freelance Next.js consultant Dubai | Commercial (hire) | Low-Medium | `/services` | Not addressed |
| how much does a web developer charge in Dubai | Informational / FS | Low | NEW blog post with FAQ schema | Not addressed |
| freelance developer vs agency UAE | Commercial comparison | Low | Existing blog post + AED expansion | Thin |

Full 25-row table in `findings/seo-cluster.md`. All 25 keyword opportunities are currently unaddressed — the site has no commercial-intent content surface.

---

## What's working (keep doing)

- Clean SSR + predictable URL structure + valid sitemap + TLSv1.3
- Zero crawl errors, zero broken internal links
- robots.txt is open and permissive (all AI crawlers included)
- OG image (dynamic opengraph-image.tsx) is well built
- Writing is direct, first-person, no AI-pattern filler, no fabrication
- Agent readability (accessibility tree) scored 100/100 — real anchors, real buttons, proper landmarks
- No horizontal scroll issues, no console errors
- Mobile layout holds up at 375px

---

## Files written

```
brijsingla.dev-audit/
├── raw/
│   ├── crawl-summary.json         Site crawl (6 pages, 7 orphans)
│   ├── keyword-discovery.json     50 keywords, 17 questions, 1 cannibalisation
│   ├── homepage.html              89KB raw render
│   ├── robots.txt
│   ├── sitemap.xml
│   └── screenshots/               10 screenshots across breakpoints
├── findings/                      Per-subagent findings (seo-technical.md|json, etc)
├── fixes/                         9 ready-to-paste JSON-LD blocks + title/description CSV
├── FULL-AUDIT-REPORT.md           This file
├── ACTION-PLAN.md                 Prioritised execution plan
└── audit-data.json                Machine-readable envelope
```

---

## Measurement baseline (snapshot taken 2026-12-24)

- Homepage title: `Building websites · Brij Singla` (31 chars)
- Homepage meta description: 146 chars
- Pages in sitemap: 13
- Pages orphaned (not reachable from nav): 7
- Thin pages (<300 words): 3
- Keyword grounding (5 queries): 0 cites
- Common Crawl backlinks: insufficient data (<10)
- Schema types detected by crawler: 0 (client-side only)

Re-run in 30 days to measure drift.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Built by agricidaniel. Join the AI Marketing Hub community
🆓 Free  → https://www.skool.com/ai-marketing-hub
⚡ Pro   → https://www.skool.com/ai-marketing-hub-pro
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
