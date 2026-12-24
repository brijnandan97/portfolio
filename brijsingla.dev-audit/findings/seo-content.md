# Content Quality Audit — brijsingla.dev
Date: 2026-12-24
Auditor skill: content_quality (QRG September 11, 2025)

---

## Deterministic Tool Results

### content_quality.py summary (all pages)

| Page | Tokens | Filler | AI-pattern | Density | Repetition | Quality | Flags |
|------|--------|--------|-----------|---------|------------|---------|-------|
| / (homepage) | 169 | 0 | 0 | 0.18 | 1 | 71 | low-density, thin |
| /about | 253 | 0 | 0 | 0.83 | 5 | 88 | thin |
| /services | 338 | 0 | 0 | 1.0 | 5 | 93 | — |
| /experience | 214 | 0 | 0 | 1.0 | 5 | 91 | thin |
| /projects | 113 | 0 | 0 | 0.80 | 3 | 86 | thin |
| /contact | 49 | 0 | 0 | 0.20 | 0 | 71 | thin |
| blog: choosing-tech-stack | 294 | 0 | 0 | 0.78 | 6 | 87 | thin |
| blog: freelance-vs-agency | 262 | 0 | 0 | 0.50 | 8 | 79 | thin |
| blog: react-perf-tips | 281 | 0 | 0 | 1.0 | 1 | 93 | thin |
| blog: perf-checklist | 248 | 0 | 0 | 0.77 | 4 | 86 | thin |
| blog: why-nextjs | 278 | 0 | 0 | 0.61 | 6 | 82 | thin |

Zero filler-phrase hits and zero AI-pattern hits across all pages. No fabricated testimonials, no "In conclusion" / "It is important to note" stock openers, no hedge-stacking. The writing is terse and specific.

### metadata_template.py summary

- Site risk: **low**
- Templated ratio: 0.0 (0/6 pages)
- Shared CTA phrases: none
- All six crawled pages pass the heuristic templated-metadata check.

The title pattern `[Topic] · Brij Singla` is consistent branding, not bulk-generated filler. Each description is independently written and topically distinct.

---

## Word-Count vs Content Floors

Crawled word counts come from trafilatura-stripped extracted text. The blog source
content was separately measured from the TypeScript data file.

| Page | Extracted Words | Source Words | Floor | Status |
|------|----------------|-------------|-------|--------|
| / | ~176 (extracted) | ~491 (crawl) | 500 | BORDERLINE (1 word under floor) |
| /about | ~266 (extracted) | ~665 (crawl) | 500 | PASS |
| /services | ~370 (extracted) | ~496 (crawl) | 800 | FAIL — 304 words short |
| /experience | ~249 (extracted) | ~247 (crawl) | n/a (timeline UI) | THIN (247 words) |
| /projects | ~118 (extracted) | ~285 (crawl) | n/a (gallery UI) | THIN (285 words) |
| /contact | ~50 (extracted) | ~186 (crawl) | n/a (form page) | THIN (186 words, expected) |
| blog: why-nextjs | ~217 source | ~217 | 1,500 | FAIL — 1,283 words short |
| blog: react-perf-tips | ~254 source | ~254 | 1,500 | FAIL — 1,246 words short |
| blog: freelance-vs-agency | ~157 source | ~157 | 1,500 | FAIL — 1,343 words short |
| blog: perf-checklist | ~202 source | ~202 | 1,500 | FAIL — 1,298 words short |
| blog: choosing-tech-stack | ~154 source | ~154 | 1,500 | FAIL — 1,346 words short |

Note: Word count is not a direct ranking factor. These flags reflect topical coverage gaps, not raw length targets.

---

## E-E-A-T Scoring

Weights: Trustworthiness 30%, Authoritativeness 25%, Expertise 25%, Experience 20%.

### / (Homepage)

| Factor | Score /10 | Notes |
|--------|----------|-------|
| Experience | 7 | First-person voice; "I ship scalable apps that drive real business outcomes"; real project names. Missing: no testimonials, no case-study links from hero. |
| Expertise | 7 | Stack list (React/Next.js/Angular/Node/Python); specific metrics (45% load time reduction, 40% bundle). |
| Authoritativeness | 5 | No schema, no external citations, no press mentions. Brand is new. |
| Trustworthiness | 6 | Full name, Dubai location, LinkedIn implied via nav. No physical address, no privacy policy link above fold. |
| **Weighted E-E-A-T** | **6.2** | |

### /about

| Factor | Score /10 | Notes |
|--------|----------|-------|
| Experience | 8 | Named companies (MAF, ZS, Infosys); quantified team leadership ("teams of 7+"); real metrics. |
| Expertise | 8 | Tech stack categorised; enterprise context; comparison table. |
| Authoritativeness | 5 | No third-party endorsements, no certifications, no published talks. |
| Trustworthiness | 7 | Author photo, employer names, location. No external verification links. |
| **Weighted E-E-A-T** | **6.9** | |

### /services

| Factor | Score /10 | Notes |
|--------|----------|-------|
| Experience | 7 | Six service offerings tied to real deliverables; process steps with timescales. |
| Expertise | 7 | Covers front/back/infra/consulting; specific tooling named. |
| Authoritativeness | 4 | No client logos, no testimonials, no case studies anchored to this page. |
| Trustworthiness | 6 | Pricing tiers listed; "30 days free support" stated. No refund or contract terms visible. |
| **Weighted E-E-A-T** | **5.9** | |

### /experience

| Factor | Score /10 | Notes |
|--------|----------|-------|
| Experience | 9 | Verified employer names, job titles, date ranges, team sizes, quantified impact bullets. |
| Expertise | 8 | Role progression from Systems Engineer → Senior SE → Full-Stack. |
| Authoritativeness | 6 | MAF/Carrefour and ZS Associates are recognisable enterprise brands. No LinkedIn verification links. |
| Trustworthiness | 8 | Factual, specific, no vague claims. |
| **Weighted E-E-A-T** | **7.7** | |

### /projects

| Factor | Score /10 | Notes |
|--------|----------|-------|
| Experience | 8 | Live links available; real client names; stack per project. |
| Expertise | 7 | Multiple projects showing range (AI platform, e-commerce scale, role-based ops tool). |
| Authoritativeness | 5 | No client quotes or case-study narrative; "CORE Network" and "KayBee Group" are non-public brands. |
| Trustworthiness | 6 | Live demos partially available. No before/after metrics on the page itself. |
| **Weighted E-E-A-T** | **6.5** | |

### /contact

| Factor | Score /10 | Notes |
|--------|----------|-------|
| Experience | 5 | Generic contact page. |
| Expertise | n/a | Not applicable. |
| Authoritativeness | 5 | Lists channels (email, WhatsApp, LinkedIn) but no visible response-time SLA in body. |
| Trustworthiness | 7 | Multi-channel reach signals legitimacy. No physical address. |
| **Weighted E-E-A-T** | **5.5** | |

### Blog posts (scored as a group)

| Factor | Score /10 | Notes |
|--------|----------|-------|
| Experience | 7 | First-person references ("at Majid Al Futtaim, we reduced LCP from 4.2s to 2.3s"; "over 20+ projects"). Signals are real but brief. |
| Expertise | 7 | Technically accurate, naming specific APIs (react-window, useDeferredValue, next/image). |
| Authoritativeness | 3 | No external citations, no author byline with bio on individual posts, no publication date visible in SERP snippet (no Article schema — see seo-schema findings). |
| Trustworthiness | 5 | No sources cited. Claims like "30-50% improvement in load times" are unattributed. Posts are dated 2024 but are stale for a December 2026 reader. |
| **Weighted E-E-A-T** | **5.2** | |

---

## AI Citation Readiness Score

Scoring criteria: Named entities, specific facts, source attribution, structured claims, author identity linkage.

| Page | Score /10 | Key Gaps |
|------|----------|----------|
| / | 4 | No schema, no structured facts parseable by LLMs |
| /about | 6 | Employer names and metrics are machine-readable; no Person schema |
| /services | 4 | Service list exists; no pricing anchors for citation |
| /experience | 8 | Structured timeline with named orgs, dates, metrics — most citation-ready page |
| /projects | 6 | Named projects with tech stacks; lacks outcome metrics on page |
| /contact | 2 | Utility page; no citable content |
| Blog (avg) | 5 | Has specific claims but no citations, no structured data, posts are undated in content |

**Site average AI citation readiness: 5.0/10**

Biggest lever: adding Article schema with `author`, `datePublished`, and `dateModified` to blog posts (covered in seo-schema findings). Second lever: adding a one-paragraph author bio with link to /about on each blog post.

---

## Cross-Page Fact Consistency

Checked claims across homepage, /about, /experience, /services, /projects, and all five blog posts.

### fact_contradictions

None detected with high confidence. The following requires monitoring:

1. **Experience H1 says "Eight years, four companies"** but only three employers are listed in the timeline (Infosys, ZS Associates x2, MAF). The count of four appears to treat ZS Associates' two roles as separate companies, which is misleading. Homepage and /about meta description say "8+ years."
   - Severity: low — misleading framing, not a factual error.
   - Recommendation: Change H1 to "Eight years, three companies" or reword to "Eight years, four roles."

2. **Blog post "web-app-performance-checklist" title says "2024"** in the slug and original title. By December 2026, this is 2 years stale. No indication of a last-updated date anywhere.
   - Severity: medium — freshness signal affects trust.

3. **"Why Next.js Is the Best Framework for Modern Web Apps"** blog post makes no mention of Next.js 15 / React 19 / Partial Prerendering (all released/stabilised before December 2026). The claim that "App Router was introduced in Next.js 13" is accurate but the framing of it as a current "revolution" is now dated.
   - Severity: medium — expert perception gap for technical readers.

4. **/services page says "14-day delivery" for Professional tier** and **"7-day delivery" for Starter**. The /about page comparison table mentions "Delivery Speed" as an advantage but gives no concrete figures. No contradiction but the two pages do not cross-reference.
   - Severity: informational.

No pricing contradictions found (services page shows tiers with no dollar amounts visible in extracted text — no conflict possible).

---

## AI-Typical Phrasing Assessment (QRG September 11, 2025)

content_quality.py returned zero AI-pattern hits on all pages. Manual review confirms:

- **No flag**: Posts avoid "In conclusion", "It is worth noting", "Let's dive into", "In this article we will explore", "As an AI language model".
- **Low concern**: The listicle structure of all five blog posts (numbered headers, bullet advantages/disadvantages, "My Recommendation" close) is a common AI output shape, but each post contains at least one verifiable first-person anchor ("at Majid Al Futtaim", "over 20+ projects", "I've seen 60% improvement").
- **Concern (depth)**: No blog post exceeds ~260 source words. At that length, there is no space for the kind of original analysis, counter-argument, or worked example that earns topical authority. The posts read as outlines, not articles. This is the structural AI-quality problem identified in the QRG — not AI phrasing, but absence of genuine depth and original perspective.

---

## Thin Content Flags

### Critical — below floor, needs full rewrite/expansion

1. **All five blog posts** (154–254 source words each). Floor is 1,500 words for blog posts. Content is accurate and clean but far too shallow to compete for any blog-type query. The shortest post ("hire-freelance-developer-vs-agency") is 157 words — 10% of the minimum for topical coverage.

2. **/services** (496 crawl words / 370 extracted). Floor for a service page is 800 words. The page lists six services with one-sentence descriptions and a pricing table. No case study references, no FAQ, no "who this is for" narrative. Missing ~304 words of substance.

### Moderate — below floor or borderline

3. **/ (homepage)** at 491 crawl words, 1 word below the 500-word floor. Content extracted by trafilatura is only 176 words because most page content (project cards, comparison table, tech stack grid) is JS-rendered UI rather than prose. The prose gap is real.

### Expected thinness (UI pages, no floor applies)

- /experience (247 words): timeline UI; acceptable format.
- /projects (285 words): gallery UI; acceptable format.
- /contact (186 words): form page; acceptable format.

---

## Readability Assessment

| Page | Assessment |
|------|-----------|
| / | Good — short sentences, clear value prop. Tagline "Real code. Unreal products." is memorable but cryptic to non-technical founders. |
| /about | Good — first-person, concrete employer names. Comparison table adds scannability. |
| /services | Good structure; service descriptions are very brief (one sentence each). Founders cannot evaluate fit without more context. |
| /experience | Good — timeline format is scannable. Bullet metrics are strong. |
| /projects | Good for portfolio scanning. No problem/solution narrative per project. |
| Blog posts | The markdown-rendered structure is clean. All posts read more as bullet-point outlines than developed articles. The "Need help with your project?" CTA block is identical on every post — weak freshness signal. |

---

## Keyword Optimization

The site's organic keyword set (from keyword-discovery.json) is dominated by branded terms ("brij singla" across all 6 pages, 45.0 relevance score). Non-branded commercial terms are absent:

- "full-stack developer Dubai" — not present
- "hire React developer" — not present
- "Next.js development agency" — not present
- "freelance developer UAE" — not present

The homepage title "Building websites · Brij Singla" and H1 "Real code. Unreal products." contain no commercial keyword. A founder searching "hire full-stack developer Dubai" or "React developer for hire" will not match these pages.

Blog posts target useful informational keywords (tech stack choice, performance, React tips) but are too thin to rank for them. At 150–260 words, they cannot serve comprehensive intent.

---

## Candidate Title & Description Rewrites

See fixes/04-titles-and-descriptions.csv for the full CSV.

Summary of changes:
- Homepage title: add geographic and commercial keyword intent.
- /about title: surface the seniority and location signal earlier.
- /services title: include "hire" and "Dubai" intent.
- Blog posts: titles are good; descriptions are functional but generic.

---

## Priority Recommendations

### P1 — Expand all five blog posts to 1,500+ words
Each post currently reads as a header outline. Adding real worked examples, decision frameworks, and client-context anecdotes would satisfy topical coverage and significantly improve E-E-A-T. The "react-performance-optimization-tips" post already has the strongest first-person anchor (Carrefour LCP metrics) — expand that one first.

### P2 — Expand /services to 800+ words
Add a 2–3 sentence problem/solution paragraph under each service, a short "who this is for" section, and a 5-question FAQ. This page is the primary conversion page for the target audience (founders hiring a dev).

### P3 — Fix "Eight years, four companies" vs three employers
Either update the H1 to reflect three employers or annotate that ZS Associates is counted as two roles. The current framing will jar any founder who reads the timeline.

### P4 — Add author bio block and datePublished to blog posts
A 60-word bio linking back to /about and an explicit "Updated: [date]" line converts the posts from anonymous outlines to attributed expert content. This directly improves AI citation readiness from 5/10.

### P5 — Add non-branded keywords to homepage title and H1
The homepage does not contain "Dubai", "hire", or any service-category term in its title or H1. A founder googling "full-stack developer Dubai" or "hire React developer UAE" will not see this page in SERP snippets.

### P6 — Update or add "last updated" dates to 2024-dated content
"The Complete Web App Performance Checklist for 2024" and "Why Next.js Is the Best Framework for Modern Web Apps" are two years stale. Refresh them or add visible "Last updated: [date]" metadata.
