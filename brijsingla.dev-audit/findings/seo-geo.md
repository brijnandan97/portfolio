# GEO Audit — brijsingla.dev
**Audit date:** 2026-12-24  
**Recheck date:** 2026-01-23  
**Data source:** Cached raw/ files + WebSearch Proxy queries (no paid scraper used)

---

## GEO Health Score: 44 / 100

| Dimension | Weight | Score | Weighted |
|-----------|--------|-------|---------|
| Citability | 25% | 28/100 | 7.0 |
| Structural Readability | 20% | 45/100 | 9.0 |
| Multi-Modal Content | 15% | 40/100 | 6.0 |
| Authority & Brand Signals | 20% | 35/100 | 7.0 |
| Technical Accessibility | 20% | 75/100 | 15.0 |

*Heuristic checklist score only. Not a predicted citation rate.*

---

## AI Crawler Access (robots.txt)

The robots.txt is a single open wildcard:

```
User-Agent: *
Allow: /
Disallow: /api/
```

| Crawler | Governs | Status |
|---------|---------|--------|
| OAI-SearchBot | ChatGPT Search citability | ALLOWED (wildcard) |
| Claude-SearchBot | Claude search citability | ALLOWED (wildcard) |
| PerplexityBot | Perplexity citability | ALLOWED (wildcard) |
| GPTBot | OpenAI training only (not ChatGPT Search) | ALLOWED (wildcard) |
| ClaudeBot | Anthropic training only (not Claude search) | ALLOWED (wildcard) |
| Google-Extended | Gemini/Vertex training + grounding; NOT Google Search or AI Overviews | ALLOWED (wildcard) |
| Applebot-Extended | Apple Intelligence training only; NOT Siri/Spotlight | ALLOWED (wildcard) |
| CCBot | Common Crawl training | ALLOWED (wildcard) |
| Googlebot | Google Search + AI Overviews inclusion | ALLOWED (wildcard) |

**Finding:** All crawlers permitted. No AI search visibility is blocked. Training crawlers (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended) could optionally be blocked without affecting search citability — this is a low-priority discretionary decision only.

---

## llms.txt Status

**Missing.** `https://brijsingla.dev/llms.txt` returns HTTP 404.

llms.txt has no Google Search ranking weight. Its value is as a machine-readable entity summary that some AI retrieval pipelines (Perplexity, Bing Copilot) may use as a shortcut to structured facts when the site lacks sufficient on-page entity clarity. Given the absence of JSON-LD on individual pages and thin word counts on three pages, adding llms.txt provides a low-effort entity anchor.

**Template (ready to deploy at `/public/llms.txt`):**

```
# Brij Singla — Senior Full-Stack Developer
# https://brijsingla.dev
# Version: 1.0 | Updated: 2026-12-24

> Brij Singla is a senior full-stack developer based in Dubai, UAE, with 8+ years of experience building web applications using React, Next.js, Angular, and Node.js. He has worked at Majid Al Futtaim (Carrefour), ZS Associates, and Infosys.

## About
- Full name: Brij Singla
- Role: Senior Full-Stack Developer / Freelance Web Development Consultant
- Location: Dubai, UAE
- Experience: 8+ years
- Stack: React, Next.js, Angular, Node.js, TypeScript
- Email: brijnandan9711@gmail.com

## Services
- Web application development
- E-commerce development
- Performance optimisation
- API development
- Technical consulting

## Employer history
- Majid Al Futtaim (Carrefour) — Software Development Engineer II
- ZS Associates — Business Technology Solutions Associate & Consultant
- Infosys

## Profiles
- https://www.linkedin.com/in/brij-singla-9b567016a/
- https://github.com/brijnandan97

## Site pages
- https://brijsingla.dev/ — Home
- https://brijsingla.dev/about — About Brij Singla
- https://brijsingla.dev/services — Services
- https://brijsingla.dev/experience — Career timeline
- https://brijsingla.dev/projects — Featured projects
- https://brijsingla.dev/contact — Contact
```

---

## Passage-Level Citability

### What AI engines need
Self-contained factual blocks that answer a specific question without requiring surrounding context. The site's current H1 headlines ("Real code. Unreal products.", "A bit about who I am", "What I can build for you") are brand-voice copy, not factual passages. AI crawlers cannot extract a citable answer from them.

### Key findings

**No JSON-LD on individual pages.** The root layout emits one `ProfessionalService` schema block globally. The `/about`, `/services`, `/experience`, and `/projects` pages each have zero schema. The `Person` entity is nested inside `ProfessionalService.founder` rather than declared as a top-level `Person` — this weakens entity resolution for "Brij Singla" as a named individual.

**Three pages are under 300 words (thin):**
- `/contact` — 186 words
- `/experience` — 247 words  
- `/projects` — 285 words

These pages contain no self-contained factual passages. An AI retrieval engine fetching `/experience` to answer "where has Brij Singla worked" gets a 247-word page with decorative copy ("Eight years, four companies") and no structured timeline.

**Homepage word count is 491 — borderline.** The meta description is a usable citable passage ("senior full-stack developer with 8+ years across React, Next.js, Angular and Node.js. Based in Dubai, UAE") but no H2/H3 on the homepage frames a direct question-answer pair.

**Blog posts exist but are orphaned.** Five blog posts in the sitemap (react-performance-optimization-tips, why-nextjs-best-framework-2024, etc.) have no internal links from any crawled page. They are the highest citability surface on the site and are invisible to crawlers following internal links.

### Recommended FAQ passages (add to /about or /services)

```
## Who is Brij Singla?
Brij Singla is a senior full-stack developer based in Dubai, UAE. He has 8+ years 
of experience building production web applications with React, Next.js, Angular, 
and Node.js. He has previously worked at Majid Al Futtaim (the Carrefour operator 
in the UAE), ZS Associates, and Infosys.

## What services does Brij Singla offer?
Brij Singla offers freelance and contract web development services including: 
custom web application development (React, Next.js), e-commerce builds, API 
development and integration, performance optimisation, and technical consulting 
for early-stage startups and established businesses.

## Where is Brij Singla based?
Brij Singla is based in Dubai, UAE, and works with clients worldwide. He can 
be reached at brijnandan9711@gmail.com or via LinkedIn.
```

---

## Search & Entity Grounding Check (WebSearch Proxy)

**Disclaimer:** LLM and AI-search responses are non-deterministic, model-dependent, and vary by geography and session. These 5 queries are directional evidence from web search results, not a measured citation rate from any AI assistant. Reserve "Live Assistant Visibility Snapshot" for DataForSEO AI Optimization outputs.

**Tested:** 2026-12-24 | **Recheck:** 2026-01-23

| # | Query | Type | Appeared | Domain Cited | Sources in Results | Factual Errors |
|---|-------|------|----------|--------------|--------------------|----------------|
| 1 | brij singla developer | Brand | No | No | zoominfo.com, crunchbase.com (Brij Mohan Singla — different person), anivikpharmatech.com | ZoomInfo cites MAF employer correctly but associates a corporate email, not brijsingla.dev |
| 2 | full stack developer Dubai freelance React Next.js | Category | No | No | upwork.com, ae.indeed.com, hiredeveloper.ae, anastanveer.com, awadali.com | None observed |
| 3 | hire React developer freelance | Category | No | No | upwork.com, bacancytechnology.com, codementor.io, arc.dev, toptal.com | None observed |
| 4 | senior full-stack developer India React Next.js freelance | Use-Case | No | No | upwork.com, freelancer.in, secondtalent.com, aruntyagi.com | None observed |
| 5 | best Next.js consultant Dubai | Use-Case | No | No | redberries.ae, karvedigital.com, goodfirms.co, burjcode.ae, litrixmedia.com | None observed |

**Summary:** brijsingla.dev does not appear in search results for any of the 5 queries. For the brand query, a ZoomInfo profile surfaces the correct employer (Majid Al Futtaim) but links to no personal domain. The category and use-case queries return platforms (Upwork, Toptal, Codementor) and UAE agency pages — individual freelancer sites with strong entity signals rank there (anastanveer.com, awadali.com, aruntyagi.com). The site is not competing.

**Root causes:** No third-party mentions, no directory presence (no Upwork/Toptal profile linking back), GitHub profile has no bio or website URL, blog posts are orphaned from internal navigation.

---

## Off-Site Entity Consistency Matrix

| Platform | URL | Links to brijsingla.dev | Name Match | Facts Status | Notes |
|----------|-----|------------------------|------------|--------------|-------|
| GitHub | github.com/brijnandan97 | No | Partial — username is "brijnandan97", display name unknown | Stale — no bio, no website field | Username does not contain "brijsingla"; bio and website URL are both empty. Repositories are mostly old Angular/To-Do apps, not recent commercial work. |
| LinkedIn | linkedin.com/in/brij-singla-9b567016a/ | Unknown (blocked) | Yes — "Brij Singla" | Unknown — could not verify via WebFetch (HTTP 999) | URL slug contains numeric ID; consider requesting a vanity URL (/in/brijsingla) for cleaner sameAs resolution |
| Instagram | instagram.com/brij_singla/ | Unknown | Yes | Unknown | Not in sameAs on JSON-LD; is in HTML social links |
| ZoomInfo | zoominfo.com/p/Brij-Singla/5330075607 | No | Yes | Correct employer (MAF), no personal domain link | Third-party data aggregator; cannot edit directly but canonical domain presence would suppress this |
| Wikidata/Wikipedia | Not present | N/A | N/A | N/A | Absence noted neutrally; no notability claim made |
| Crunchbase | Brij Mohan Singla profile only | N/A | No — different person | N/A | Could cause entity confusion; "Brij Singla" brand search surfaces this unrelated profile |

### Fact Contradictions

1. **GitHub username mismatch:** The sameAs in JSON-LD lists `https://github.com/brijnandan97`. The username "brijnandan97" does not match the brand "Brij Singla" or domain "brijsingla". AI entity resolution may not connect the two. The GitHub profile has no bio and no website URL — it contributes zero entity signal.

2. **Instagram absent from sameAs:** Instagram handle `brij_singla` appears in footer HTML links but is not declared in the JSON-LD sameAs array. Inconsistency between on-page links and schema.

3. **Person vs ProfessionalService hierarchy:** The JSON-LD declares a `ProfessionalService` as the root entity with `Person` nested as `founder`. For a sole-operator personal brand, the top-level entity should be `Person` with `hasOccupation` or `makesOffer`, not a service entity with a buried person. This reduces the probability that AI engines resolve "Brij Singla" as a named individual.

4. **Employer listed as current on ZoomInfo:** ZoomInfo shows Brij as a Majid Al Futtaim employee (SDE II), which may conflict with his site positioning as a freelance consultant. If he is now fully independent, this is a factual divergence between his employment record and his current service offering.

---

## Platform Readiness (Qualitative — no paid measurement tool)

No numeric platform scores are reported because no DataForSEO AI Optimization data was passed in by the orchestrator. The following is qualitative readiness based on the WebSearch Proxy and site audit.

| Platform | Readiness | Blocking Issue |
|----------|-----------|----------------|
| Google AI Overviews | Low | No Person schema, no authoritative third-party citations, blog posts orphaned from nav |
| ChatGPT Search (OAI-SearchBot) | Low | Site allowed; no passage-level citability, no external mentions linking to domain |
| Perplexity | Low | Allowed; no llms.txt, no structured FAQ passages, no directory backlinks |
| Gemini / Vertex (Google-Extended) | Low | Allowed for grounding; same passage and entity gaps as AIO |
| Bing Copilot | Low | No presence on Bing-indexed third-party profiles, no structured data beyond one schema block |

---

## Top 5 Highest-Impact Changes

### 1. Add Person JSON-LD to /about and promote root entity to Person
**Effort:** Low (1-2 hours) | **Surface:** Codebase/CMS

Restructure root JSON-LD: change `@type` from `ProfessionalService` to `Person` with `name`, `jobTitle`, `url`, `email`, `knowsAbout`, `sameAs`, and `worksFor`/`alumniOf`. Add a matching `Person` block to `/about/page.tsx`. This is the single highest-leverage fix for entity resolution across all five AI platforms.

```jsonc
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Brij Singla",
  "url": "https://brijsingla.dev",
  "jobTitle": "Senior Full-Stack Developer",
  "email": "brijnandan9711@gmail.com",
  "address": { "@type": "PostalAddress", "addressLocality": "Dubai", "addressCountry": "AE" },
  "knowsAbout": ["React", "Next.js", "Angular", "TypeScript", "Node.js"],
  "alumniOf": ["Majid Al Futtaim", "ZS Associates", "Infosys"],
  "sameAs": [
    "https://www.linkedin.com/in/brij-singla-9b567016a/",
    "https://github.com/brijnandan97",
    "https://www.instagram.com/brij_singla/"
  ]
}
```

### 2. Add FAQ passages to /about with question-based H2 headings
**Effort:** Low (1-2 hours) | **Surface:** Codebase/CMS

Add at minimum three H2-headed FAQ blocks to `/about`: "Who is Brij Singla?", "What does Brij Singla build?", "Where is Brij Singla based?". Each answer should be 80-130 words, self-contained, and factually grounded (employer names, tech stack, location). This is the primary lever for passage-level citability on all AI search platforms.

### 3. Create /public/llms.txt
**Effort:** Very Low (30 minutes) | **Surface:** Codebase/CMS

Deploy the llms.txt template provided in this report. It gives AI retrieval pipelines a machine-readable entity summary when they cannot extract clean passages from JavaScript-rendered pages.

### 4. Fix GitHub profile: add bio, website URL, and update pinned repos
**Effort:** Low (30 minutes) | **Surface:** Off-Site Accounts

Go to github.com/brijnandan97 settings and add:
- Bio: "Senior Full-Stack Developer | React, Next.js, Node.js | Dubai, UAE | brijsingla.dev"
- Website: https://brijsingla.dev
- Location: Dubai, UAE

Pin 2-3 repositories from commercial work (or add new ones with README descriptions matching your site's project page). This is the second-highest-correlation signal for AI citation (YouTube is highest; GitHub/Reddit follow).

### 5. Link blog posts from homepage and add internal navigation
**Effort:** Low (1-2 hours) | **Surface:** Codebase/CMS

The five blog posts (react-performance-optimization-tips, why-nextjs-best-framework-2024, etc.) are confirmed orphans — they appear in the sitemap but have zero internal inlinks from any crawled page. Add a "Recent writing" section to the homepage or Navbar linking to /blog. Blog posts are your highest-citability surface because they contain long-form factual content. Orphaning them wastes the investment already made.

---

## Supplementary Notes

- **CSR/SSR:** The site is a Next.js app. The crawl-summary shows all 6 pages returned HTTP 200 with content (SSR or static export confirmed). JSON-LD is injected via `<Script strategy="beforeInteractive">` which renders before page hydration — this is correct and crawler-readable.
- **Sitemap:** Present at /sitemap.xml with 13 URLs, referenced correctly in robots.txt.
- **No AI-directed instructions found:** `crawl-summary.json` reports `ai_directives_count: 0` on all pages. No spam/integrity finding.
- **Canonical tag:** Homepage canonical is `https://brijsingla.dev` (no trailing slash) while `<link rel="canonical">` in HTML also omits trailing slash. Consistent.
- **Phone number in schema:** +91-7018289620 is an Indian number. The address in schema is Dubai, AE. If you are based in Dubai, consider whether an Indian mobile is the correct contact number to surface in entity data, or add a note in llms.txt.
