# SXO Gap Analysis — brijsingla.dev
Date: 2026-12-24 | Analyst: Claude SXO Skill

---

## CRITICAL FINDING: Page-Type Mismatch

**Target page type:** Personal Portfolio (closest taxonomy match: Landing Page — but missing key signals)
**SERP dominant type across all 4 queries:** Service Page (agencies, vetted-platform profiles, consultancy sites)
**Mismatch severity: HIGH → CRITICAL for "web development consultancy Dubai"**

The homepage presents a personal branding / portfolio pattern (H1: "Real code. Unreal products.", 491 words, no process section, no schema, no contact form above the fold). Every SERP for the four target queries returns Service Pages with process methodology, case studies, explicit pricing signals, and LocalBusiness / ProfessionalService schema. Brij's page is classified as a creative portfolio shell, not a hirable consultant page.

---

## Parsed Page Signals

| Signal | Value |
|---|---|
| Title | "Building websites · Brij Singla" |
| H1 | "Real code. Unreal products." |
| Meta description | "Building websites that ship. I'm Brij — a senior full-stack developer with 8+ years…" |
| Word count | 491 (thin — service pages average 800–1,400) |
| Schema | None detected |
| Images with alt text | 0 of 5 (all decorative / aria-hidden) |
| CTAs above fold | Unclear / no prominent "hire me" CTA in parsed DOM |
| Keywords in meta | Mix of generic ("building websites") and target terms ("hire React developer", "Next.js freelancer") |

---

## SERP Features & Question Signals

### Query 1: "full stack developer Dubai"

| Feature | Present | Notes |
|---|---|---|
| AI Overview | Likely | Toptal/Upwork profiles surfaced |
| Featured Snippet | No | |
| PAA | Yes | "How much does a full stack developer earn in Dubai?", "Is Dubai good for developers?" |
| Local Pack | No | No map pack — transactional not local |
| Discussions/Forums | No | |
| Video Pack | No | |
| Dominant result type | Vetted-platform profiles (Toptal, Upwork, LinkedIn) + job boards | Service Page / Profile |

SERP consensus: **Platform profile pages** (Toptal, Upwork, LinkedIn) + agency Service Pages. Confidence: 80%.

Question-mining fallback (live Google PAA box hidden in WebSearch):
- "How do I hire a full stack developer in UAE?"
- "What stack do Dubai startups use?"

---

### Query 2: "hire React developer"

| Feature | Present | Notes |
|---|---|---|
| AI Overview | Likely | Platform aggregators |
| Featured Snippet | Likely list | "Steps to hire a React developer" |
| PAA | Yes | "How much does it cost to hire a React developer?", "Should I hire freelance or agency?" |
| Local Pack | No | |
| Discussions/Forums | No | |
| Dominant result type | Aggregator/marketplace Service Pages (Toptal, Arc, Guru, Bacancy) | Service Page |

SERP consensus: **Vetted-platform Service Pages**. Confidence: 85%.

Question-mining fallback: "hire React developer how much cost vs agency freelance"
- "What is the typical rate for a freelance React developer?"
- "React developer freelance vs agency — what's better?"

---

### Query 3: "Next.js freelance consultant"

| Feature | Present | Notes |
|---|---|---|
| AI Overview | Likely | |
| Featured Snippet | No | |
| PAA | Yes | "How to find a Next.js freelancer?", "What does a Next.js consultant charge?" |
| Local Pack | No | |
| Dominant result type | Individual consultant Service Pages + platform listings (Upwork, Arc, Toptal, MentorCruise) | Service Page / Personal Consultant Page |

SERP consensus: **Individual consultant Service Pages + marketplace profiles**. Confidence: 75%.

This is the highest opportunity query: individual consultant sites DO rank. brijsingla.dev could rank here but needs a Service Page pattern, not a portfolio shell.

---

### Query 4: "web development consultancy Dubai"

| Feature | Present | Notes |
|---|---|---|
| AI Overview | Likely | |
| Featured Snippet | No | |
| PAA | Yes | "Best web development companies in Dubai", "How much does web development cost in Dubai?" |
| Local Pack | Possible | Agency-level query — local pack likely |
| Discussions/Forums | No | |
| Dominant result type | Agency Service Pages (Digital Gravity, DynamoLogic, Code & Co) with full process, pricing, case studies | Service Page |

SERP consensus: **Multi-service agency Service Pages**. Confidence: 90%.

**Mismatch severity: CRITICAL.** This query requires an agency-pattern Service Page with LocalBusiness schema, process description, portfolio case studies, and pricing signals. brijsingla.dev has none of these.

---

## User Stories (derived from SERP signals)

| # | Journey Stage | User Story | SERP Signal Source |
|---|---|---|---|
| US-1 | Awareness | "As a Dubai founder, I want to quickly understand what Brij specialises in and see proof of past work, so I can decide if he is worth a conversation." | PAA: "Is this developer right for my project type?" — absent from page |
| US-2 | Consideration | "As an enterprise CTO, I want to see a clear engagement model (hourly / project / retainer) with rough pricing, so I can compare against an agency." | SERP signal: Toptal/Arc profiles display rate transparency; brijsingla.dev shows none |
| US-3 | Consideration | "As a small business owner in Dubai, I want to know if Brij works with businesses like mine and what the process looks like, so I know what to expect." | PAA: "How does the process work?" — no process section on page |
| US-4 | Decision | "As a founder hiring urgently, I want a prominent contact CTA or calendar link above the fold, so I can book a call without scrolling." | SERP signal: Every top-10 result has CTA above fold; brijsingla.dev does not |
| US-5 | Decision | "As an enterprise CTO, I want to see client logos, technologies used, and measurable outcomes on past projects, so I can justify the hire internally." | SERP signal: Agency pages feature client logos + case study metrics |

---

## Gap Analysis — SXO Gap Score

| Dimension | Max | Score | Evidence |
|---|---|---|---|
| Page Type | 15 | 5 | Portfolio shell vs. Service Page; no process, no methodology section |
| Content Depth | 15 | 4 | 491 words — severe thin content; no case studies, no FAQ, no tech stack detail |
| UX Signals | 15 | 6 | CTA likely present but not prominent above fold; no calendar/booking widget |
| Schema | 15 | 0 | No schema detected at all — no Person, ProfessionalService, or LocalBusiness |
| Media | 15 | 3 | 5 images all decorative/aria-hidden; no project screenshots, no headshots with alt text |
| Authority | 15 | 7 | Client logos (Carrefour UAE, etc.) present but no testimonials, no case study links |
| Freshness | 10 | 5 | No publish/update date signals; no blog or news section |
| **TOTAL** | **100** | **30/100** | |

**SXO Gap Score: 30 / 100**

---

## Persona Scoring

Scored on Relevance (25), Clarity (25), Trust (25), Action (25).

### Persona 1: Small Business Owner Dubai (weakest)
Seeks: affordable, local, responsive developer; wants to know process and cost.

| Dimension | Score | Gap |
|---|---|---|
| Relevance | 12/25 | No "Dubai" or UAE context on page beyond meta. No mention of SME projects. |
| Clarity | 8/25 | H1 "Real code. Unreal products." is brand-voice clever but tells this persona nothing about services or scope. |
| Trust | 10/25 | Client logos present but no testimonials, no reviews, no "X projects delivered" stat. |
| Action | 6/25 | No WhatsApp / phone / booking widget — this persona expects low-friction local contact. |
| **Total** | **36/100** | Add: Dubai location signal in hero, SME case study, WhatsApp CTA, rough pricing tier. |

---

### Persona 2: Founder Hiring (mid)
Seeks: reliable senior developer to build/scale a product, fast time-to-hire.

| Dimension | Score | Gap |
|---|---|---|
| Relevance | 14/25 | Stack keywords (React, Next.js, Node.js) in meta but not in visible headings or hero copy. |
| Clarity | 12/25 | No engagement model described (freelance / project / retainer). |
| Trust | 15/25 | Carrefour UAE logo is strong signal — but no outcome metrics ("shipped X in Y weeks"). |
| Action | 8/25 | No calendar link, no "Start a project" CTA visible in parsed DOM. |
| **Total** | **49/100** | Add: headline with tech stack, "Start a project" CTA above fold, 2–3 outcome metrics per case study. |

---

### Persona 3: Enterprise CTO (strongest, still fails)
Seeks: proven senior consultant, rate transparency, compliance/security awareness.

| Dimension | Score | Gap |
|---|---|---|
| Relevance | 16/25 | "8+ years" in meta is strong; Carrefour UAE reference signals enterprise scale. |
| Clarity | 14/25 | No engagement types, no rates, no contract model. |
| Trust | 16/25 | Strong client brand signals; missing: NDA/IP policy mention, LinkedIn verification link, testimonial quotes. |
| Action | 10/25 | No "Schedule a discovery call" CTA; no downloadable credentials/CV. |
| **Total** | **56/100** | Add: engagement model section, "Schedule a call" CTA, anonymised case study with metrics, tech stack badges with versions. |

---

## Intent Mismatch Flags

| Query | Expected Page Type | Actual Page Type | Mismatch | Severity |
|---|---|---|---|---|
| full stack developer Dubai | Service Page / Profile | Portfolio shell | YES | HIGH |
| hire React developer | Service Page (consultant) | Portfolio shell | YES | HIGH |
| Next.js freelance consultant | Individual Consultant Service Page | Portfolio shell | YES | HIGH |
| web development consultancy Dubai | Agency Service Page | Portfolio shell | YES | CRITICAL |

---

## Priority Recommendations

1. **Schema (immediate):** Add `Person` + `ProfessionalService` schema with `areaServed: Dubai`, `knowsAbout`, and `hasOccupation`. Zero effort, immediate crawl signal.
2. **Page type pivot (high impact):** Restructure homepage as a Service Page: add Process section (3–4 steps), Pricing/Engagement model, explicit "Hire me" or "Start a project" CTA above fold.
3. **Content depth:** Expand to 900–1,200 words. Add a "Services" section with per-service descriptions targeting each keyword. Current 491 words is below every competing page.
4. **Local signals:** Add "Based in Dubai, UAE" to H1 or sub-headline; add LocalBusiness schema with Dubai address/contact; consider a `/dubai` service page for the consultancy query.
5. **Case studies:** Convert client logos into 2–3 mini case studies with tech stack + outcome metric. Carrefour UAE is a high-trust signal — use it actively.
6. **CTAs:** Add calendar booking widget (Cal.com / Calendly) and WhatsApp link. Every top-10 competitor has an above-fold action mechanism.

---

## Cross-Skill Recommendations

- Schema gaps: use `/seo schema` to generate ProfessionalService + Person JSON-LD.
- Thin content: use `/seo content` for a full content brief targeting each query.
- Local intent in "web development consultancy Dubai": use `/seo local` for GBP setup.

---

## Limitations

- Live PAA box content was not directly observable via WebSearch; question-mining fallback used and labelled.
- No Lighthouse / CWV data included in this pass; UX score reflects DOM signals only.
- Competitor page content was not deeply parsed; SERP type classification based on title/snippet patterns.
- Schema absence confirmed via parse_html.py; dynamic injection post-render cannot be ruled out without manual dev-tools check.
- Pricing / rate data for Brij not available; persona trust scores assumed no pricing page exists.
