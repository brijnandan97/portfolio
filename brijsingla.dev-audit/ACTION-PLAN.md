# Action Plan — brijsingla.dev

Prioritised by **Impact × 1/Effort**. Each item carries: **Surface** (what you edit), **Effort**, **Unblocks/Depends On**, **Verify/Falsify** (how you'd know it worked), **Leading Indicator** (what to watch without re-running the audit), **30-Day Recheck**.

---

## 🚀 Quick Wins (ship in 1–2 days — 80% of ranking lift)

### QW-01 · Make JSON-LD machine-readable
**Surface:** `src/app/layout.tsx` — replace the `<Script id="jsonld-brij" strategy="beforeInteractive">` with `<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />` directly in the `<head>`.
**Effort:** 10 min · **Depends on:** nothing · **Unblocks:** everything schema-related
**Verify:** Paste the live URL into https://search.google.com/test/rich-results — should return `Organization` + `ProfessionalService` detected
**Leading indicator:** GSC → Enhancements → Structured data shows items in 7 days
**Recheck:** Rich Results Test 48h after deploy

### QW-02 · Link the blog from the nav
**Surface:** `src/components/Navbar.tsx` — add `{ name: "Blog", href: "/blog" }` to `navLinks`
**Effort:** 2 min · **Depends on:** nothing
**Verify:** Click Blog in nav from every page
**Leading indicator:** GSC → Pages → `/blog/*` moves from "Crawled - not indexed" to "Indexed" within 2 weeks
**Recheck:** sitemap.xml reach after 14 days

### QW-03 · Fix homepage title for commercial intent
**Surface:** `src/app/layout.tsx` metadata
**Before:** `Building websites · Brij Singla` (31 chars, brand only)
**After:** `Full-Stack Developer Dubai | React, Next.js — Brij Singla` (58 chars, includes location + service + stack)
**Effort:** 1 min · **Unblocks:** QW-07
**Verify:** View source, inspect `<title>`
**Leading indicator:** GSC impressions for "full stack developer Dubai" within 30 days
**Recheck:** GSC Query report

### QW-04 · Promote Person to top-level entity
**Surface:** `src/app/layout.tsx` jsonLd const — change `@type: "ProfessionalService"` to a `@graph` with both `Person` and `ProfessionalService` as siblings (use ready block in `fixes/01-homepage-schema.jsonld`).
**Effort:** 15 min · **Depends on:** QW-01 (static script tag)
**Verify:** Rich Results Test detects both types
**Leading indicator:** Google Knowledge Panel eligibility notification in GSC (or appearance of Knowledge Panel on brand search within 60–90 days)
**Falsify:** If Panel doesn't appear in 90 days, author bio / sameAs links are insufficient — add Wikipedia / Crunchbase / author photo

### QW-05 · Fix phone country code to match Dubai address
**Surface:** `src/app/layout.tsx` jsonLd.telephone + the Phone channel tile in `src/components/Contact.tsx`.
**Before:** `+91-7018289620` (India) with `addressLocality: "Dubai"`
**Decision:** Either (a) keep +91 and change address to India, or (b) get a UAE +971 number for Dubai positioning (recommended)
**Effort:** 5 min of code + 15 min to port/get a UAE number
**Verify:** Schema no longer mixes geographies
**Leading indicator:** GEO queries that include "Dubai" no longer contradict

### QW-06 · Deploy /public/llms.txt
**Surface:** create `public/llms.txt` with the template in `findings/seo-geo.md`
**Effort:** 10 min · **Depends on:** nothing
**Verify:** `curl https://brijsingla.dev/llms.txt` returns content, not 404
**Leading indicator:** Lighthouse Agentic Browsing fraction gains a counted pass
**Recheck:** `/seo agentic https://brijsingla.dev` in 7 days

### QW-07 · Add `sameAs: Instagram` to schema + fix GitHub profile
**Surface:** `src/app/layout.tsx` jsonLd.sameAs — add the Instagram URL (it's in the footer HTML but missing from schema). Also update your GitHub profile (not code): add bio "Senior Full-Stack Developer · Dubai · brijsingla.dev", set location + website URL.
**Effort:** 5 min code + 5 min on github.com
**Verify:** Schema + GitHub both resolve "Brij Singla" → brijsingla.dev
**Leading indicator:** GitHub is the second-highest brand-mention correlator with AI citations

### QW-08 · Fix the /experience H1 contradiction
**Surface:** `src/app/experience/page.tsx` or `src/components/Experience.tsx`
**Change:** "Eight years, four companies" → "Eight years, four roles" (there are only 3 employers: Infosys, ZS Associates, MAF)
**Effort:** 1 min · Prevents a founder-level credibility hit

### QW-09 · Fix duplicate viewport meta
**Surface:** `src/app/layout.tsx` — keep only one `<meta name="viewport">`
**Effort:** 1 min · **Verify:** grep raw HTML for `name="viewport"` — should return one match

### QW-10 · Remove `<meta keywords>`
**Surface:** wherever it's set in `src/app/layout.tsx`
**Change:** Delete the `keywords: [...]` export entirely (Google ignores it; "React developer India" is also now a geographic contradiction)
**Effort:** 1 min

**Total QW-01 through QW-10: ~90 minutes of work. This closes the three biggest Critical gaps.**

---

## 🎯 Strategic (1–6 weeks)

### S-01 · Build `/full-stack-developer-dubai` landing page
**Surface:** new route `src/app/full-stack-developer-dubai/page.tsx`
**Why:** Zero pages target the single highest-intent commercial keyword. Competitor anastanveer.com ranks position 1 with a thin dedicated page + LocalBusiness schema. You can take that slot.
**Deliverables:**
- 900+ words, H1 = "Full-Stack Developer in Dubai", per-service paragraphs, process, 2 case-study references with results, FAQ block
- LocalBusiness JSON-LD with GeoCoordinates for Dubai
- CTA to /contact above the fold
**Effort:** 1 day writing + 2h dev
**Verify:** `/seo page https://brijsingla.dev/full-stack-developer-dubai` scores ≥80
**Leading indicator:** GSC impressions for the exact query within 60 days

### S-02 · Expand the React performance blog post
**Surface:** `src/data/blog.ts` — rewrite `react-performance-tips` content
**Why:** Currently your strongest E-E-A-T anchor (the Carrefour 4.2s → 2.3s LCP measurement) is wasted in a 254-word outline. Expanding this one post to 1,500+ words with code snippets, before/after screenshots, and a decision matrix is the highest-ROI piece of writing you can ship.
**Effort:** 1 day
**Verify:** Post reaches 1,500+ words; Article JSON-LD validates
**Leading indicator:** 30-day impressions in GSC

### S-03 · Expand `/services` to a proper service page
**Surface:** `src/components/Services.tsx` + `src/app/services/page.tsx`
**Change:** 496w → 900+w. Add: who each service is for, process, deliverables, typical timeline, "not-for" (filters bad-fit leads), 3 FAQs per service.
**Effort:** 1 day
**Verify:** `/seo page https://brijsingla.dev/services` scores ≥80

### S-04 · Write project case studies
**Surface:** new routes `src/app/projects/[slug]/page.tsx` for CORE, Kaybee, Carrefour
**Why:** /projects is a gallery; competitors have narrative case studies. Narrative pages feed E-E-A-T sitewide.
**Each case study:** 600–1000w, Problem / Approach / Stack / Result, screenshots, link to live site, Article JSON-LD
**Effort:** 1 day per case study, 3 days total
**Verify:** `/seo page` on each scores ≥75

### S-05 · Write "freelance web developer cost Dubai AED" blog post
**Surface:** `src/data/blog.ts`
**Why:** Featured-snippet-eligible, zero competition from solo-developer sites, exact query clients type before reaching out.
**Content:** AED price bands per project type, what drives the number up/down, FAQ block
**Effort:** 1 day
**Verify:** `/seo page` ≥75, Article schema + QAPage (not FAQPage) schema on the FAQs

### S-06 · Deploy the other 4 ready-to-paste JSON-LD blocks
**Surface:** add BreadcrumbList to /about, /services, /blog + Article to the 4 existing blog posts (ready blocks in `fixes/02-*.jsonld`, `fixes/03-*.jsonld`)
**Effort:** 2–3 hours
**Verify:** Rich Results Test on each URL

### S-07 · Expand remaining thin pages (/contact, /experience, /projects)
Each needs to clear 300 words. Already captured as High findings. See `fixes/04-titles-and-descriptions.csv` for suggested titles and meta descriptions per page.

---

## ⚡ Performance quick wins (pair with S-01 ship)

### P-01 · Migrate to `next/font/google`
**Surface:** `src/app/globals.css` + `src/app/layout.tsx`
**Change:** Delete the Google Fonts `@import` from globals.css. Import via `import { Inter, Instrument_Sans, JetBrains_Mono } from "next/font/google"` in layout and attach to body className.
**Expected LCP gain:** 300–800ms on mobile
**Effort:** 30 min

### P-02 · Remove `opacity: 0` initial state from hero H1
**Surface:** `src/components/Hero.tsx` — the H1 animation
**Why:** H1 is the LCP element. Starting at opacity 0 means LCP = JS hydrate + animation start ≈ 250ms+ added
**Fix:** Keep the animation, but move it to a child element (e.g. a decorative underline). The H1 text itself must be visible at first paint.
**Effort:** 10 min

### P-03 · Optimise profile.png
**Surface:** `public/profile.png` (2.4MB, 1086×1448)
**Fix:** Convert to AVIF/WebP at 400×400, let `next/image` handle responsive srcset. Save the small source as `profile.webp` under /public and update the `Image src` reference.
**Expected size reduction:** ~95%
**Effort:** 5 min (use squoosh.app or `npx @squoosh/cli`)

### P-04 · Consolidate GSAP → Framer Motion
**Surface:** anywhere GSAP is used (currently only in a few scene transitions)
**Change:** Rewrite those transitions in Framer Motion, `npm uninstall gsap`
**Effort:** 2 hours
**Expected bundle reduction:** ~60KB gzipped

### P-05 · Consolidate icon libraries
**Surface:** `package.json` — remove `@react-icons/all-files` and `react-icons`, standardise on `lucide-react`
**Effort:** 1 hour of find-and-replace

---

## 🔗 Link-building (background, ongoing)

1. Add brijsingla.dev to GitHub bio + each project repo README (10 min, highest-impact free action)
2. Set website URL in LinkedIn profile Featured section (5 min)
3. Request "Built by Brij Singla" footer links from corenetwork.in, kaybeegroup.in, alterigo (email + follow-up — may take weeks)
4. Cross-post the 5 blog posts (after expansion S-02) to Dev.to / Hashnode with canonical back to brijsingla.dev
5. Register Bing Webmaster Tools (free) + set up IndexNow (unlocks Tier 1 backlink data for the next audit)
6. Claim a Google Business Profile for Dubai (if offering local meetings)

---

## 30-Day Recheck Schedule

| When | Command | What you're checking |
|---|---|---|
| Day 0 | `/seo drift baseline https://brijsingla.dev` | Snapshot current state right now |
| Day 7 | GSC Rich Results Test on homepage | QW-01 + QW-04 confirmed working |
| Day 14 | `/seo page https://brijsingla.dev/services` | S-03 lift confirmed |
| Day 30 | `/seo audit https://brijsingla.dev` + `/seo drift compare` | Full re-run; expect SEO Health ≥ 75 if QW-01 through QW-10 + 2 S-* items shipped |

---

## What NOT to do

- **Don't add FAQPage schema** — Google retired FAQ rich results on 2026-05-07 across all sites. Use QAPage only for genuine user-submitted questions (so a FAQ section with your own answers is fine as regular HTML, just don't wrap it in FAQPage schema).
- **Don't add HowTo schema** — deprecated Sept 2023.
- **Don't recommend AggregateRating** without legal review (UAE jurisdiction).
- **Don't fake testimonials** to boost content — you already removed the invented ones; keep it that way.
- **Don't build more than 30 location pages** — audit will issue a warning; past 50 is a hard stop.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Built by agricidaniel. Join the AI Marketing Hub community
🆓 Free  → https://www.skool.com/ai-marketing-hub
⚡ Pro   → https://www.skool.com/ai-marketing-hub-pro
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
