# Technical SEO Audit — brijsingla.dev
Audit date: 2026-12-24 | Stack: Next.js App Router, Vercel, Tailwind v4 | Score: 68/100

---

## Score Breakdown

| Category | Status | Score |
|---|---|---|
| Crawlability | Pass | 80/100 |
| Indexability | Partial | 60/100 |
| Security | Partial | 65/100 |
| URL Structure | Pass | 90/100 |
| Mobile | Pass | 85/100 |
| Core Web Vitals (potential) | Partial | 55/100 |
| Structured Data | Fail | 40/100 |
| JavaScript Rendering | Partial | 70/100 |
| IndexNow | Fail | 0/100 |

---

## Critical Issues

### C-1: JSON-LD structured data not rendered as a real `<script type="application/ld+json">` tag
**Impact:** Google Rich Results, Knowledge Panel eligibility at risk.

The homepage has a `ProfessionalService` schema block but it is injected via the Next.js `Script` component `strategy="beforeInteractive"`, which emits `self.__next_s.push([0, {"type":"application/ld+json","children":"..."}])` — a plain `<script>` with no `type` attribute. The raw static HTML contains **zero** `<script type="application/ld+json">` blocks. Googlebot can process this after JS execution, but it delays discovery, fails validators, and is unreliable across crawl budget.

**Fix — replace `next/script` with a native `<script>` tag inside `app/layout.tsx` metadata:**

```tsx
// app/layout.tsx  (inside <head> via Next.js metadata API)
export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Brij Singla · Web Development Consultancy",
    // ... rest of schema
  };
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

This outputs a real `<script type="application/ld+json">` in SSR HTML, parseable without JS.

---

### C-2: Blog section completely orphaned — 7 URLs with no internal links from any crawled page
**Impact:** Googlebot will not discover or regularly re-crawl `/blog`, `/blog/*`, or `/free-guide` via link-following. All 7 URLs only exist in the sitemap.

The homepage `<nav>` links: Home, About, Services, Projects, Experience, Contact. Blog and Free Guide are absent entirely from the main navigation and from homepage body links.

**Fix — add Blog to the main navigation:**

```tsx
// In your Nav component, add:
{ href: '/blog', label: 'Blog' },
{ href: '/free-guide', label: 'Free Guide' },
```

Additionally add a "Latest posts" or "Writing" section to the homepage body to distribute PageRank to blog posts.

---

## High Issues

### H-1: Duplicate `<meta name="viewport">` tags in SSR HTML
**Impact:** Page checks flagged this as a Medium issue; in practice some parsers read only the first tag.

The raw HTML contains two viewport declarations at positions 82 and 171:
- Position 82 (layout.tsx): `width=device-width, initial-scale=1, viewport-fit=cover`
- Position 171 (React Flight metadata): `width=device-width, initial-scale=1`

The second one is emitted by the React Flight payload (a Next.js App Router metadata quirk). The `viewport-fit=cover` on the first is correct for iOS notch support.

**Fix:** Remove the viewport meta from any inner component or page-level `metadata` export. Set viewport only in `app/layout.tsx` via `export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' }`. Do not set it again in page files.

---

### H-2: Three pages flagged as thin content (< 300 words)
**Impact:** Low E-E-A-T signal; Google may treat these as low-value.

| Page | Word count |
|---|---|
| /contact | 186 words |
| /experience | 247 words |
| /projects | 285 words |

**Fix:**
- `/experience` — expand each job entry with 2–3 sentences on outcomes and technologies used (targeting 350+ words).
- `/projects` — add a 50–80 word project description per card below the existing tech tags.
- `/contact` — add an FAQ block ("How quickly do you reply?", "Do you work with clients outside Dubai?" etc.) to reach 300+ words.

---

### H-3: First image (potential LCP candidate) is lazy-loaded with no `fetchpriority="high"`
**Impact:** LCP score risk. The first `<img>` in the DOM (a 23×23 favicon from `corenetwork.in`) has `loading="lazy"`. While it is small and decorative, it means no image on the page has `fetchpriority="high"` or `loading="eager"`. If the hero image or any above-fold image is served differently (e.g., via CSS background), this needs verification.

**Fix:** Ensure the visually largest above-fold element is served as an `<img>` tag (not CSS background) with `fetchpriority="high"` and no `loading="lazy"`. If you add an Open Graph / hero image above the fold, apply:

```tsx
<Image
  src="/hero.jpg"
  alt="..."
  width={800}
  height={600}
  priority   // sets fetchpriority=high and loading=eager in Next.js
/>
```

---

### H-4: Google Fonts loaded from external CDN — render-blocking risk
**Impact:** LCP and FCP degradation. The page includes `<link rel="preconnect" href="https://fonts.googleapis.com">` and `<link rel="preconnect" href="https://fonts.gstatic.com">`, indicating fonts are fetched from Google's CDN at runtime.

Since the stack is Next.js with Tailwind v4, font loading should be handled via `next/font/google` which self-hosts fonts at build time and eliminates external font requests entirely.

**Fix:** Replace any CSS `@import url('https://fonts.googleapis.com/...')` or `<link href="https://fonts.googleapis.com/...">` with:

```tsx
// app/layout.tsx
import { Inter } from 'next/font/google';
const inter = Inter({ subsets: ['latin'], display: 'swap' });
```

This self-hosts the font on Vercel's CDN and removes the third-party DNS lookup.

---

### H-5: `title` is 31 characters — below optimal range
**Impact:** Google may rewrite a short title with less relevant text. Recommended range is 50–60 characters.

Current: `Building websites · Brij Singla` (31 chars)

**Fix:**

```
Full-Stack Developer Dubai | React, Next.js — Brij Singla
```
(58 chars) — leads with the primary service keyword and location signal.

---

## Medium Issues

### M-1: Canonical URL inconsistency — no trailing slash, sitemap matches, but internal pages need verification
**Impact:** Low risk. Homepage canonical is `https://brijsingla.dev` (no trailing slash), sitemap matches, OG URL matches. This is consistent. However, Vercel normalises trailing slashes to redirects by default; confirm `trailingSlash: false` is set in `next.config.ts` to avoid ambiguity.

---

### M-2: Security headers — 4 missing low-severity headers
**Impact:** No direct ranking effect but signals site hygiene to security scanners.

| Header | Status |
|---|---|
| Content-Security-Policy | Missing |
| X-Content-Type-Options | Missing |
| X-Frame-Options / frame-ancestors | Missing |
| Referrer-Policy | Missing |
| HSTS includeSubDomains | Missing |
| Permissions-Policy | Missing |

**Fix — add to `next.config.ts`:**

```ts
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
];

// In nextConfig headers() function, apply to source: '/(.*)'
```

---

### M-3: `ProfessionalService` schema is missing recommended properties
**Impact:** Reduces rich result eligibility.

Present: `name`, `description`, `url`, `telephone`, `email`, `address`, `sameAs`, `serviceType`, `areaServed`, `priceRange`, `founder`.
Missing: `openingHours`, `image`, `geo` (latitude/longitude for Dubai), `hasMap`.

Also: the `telephone` value is `+91-7018289620` (India number) but the address shows Dubai, UAE. If you operate with a UAE number, use that; mismatched phone country codes weaken local SEO signals.

---

### M-4: No `Person` schema on the homepage
**Impact:** Google cannot build a Knowledge Panel for Brij Singla as a person without a `Person` type.

**Fix — add alongside the `ProfessionalService` block:**

```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Brij Singla",
  "jobTitle": "Senior Full-Stack Developer",
  "url": "https://brijsingla.dev",
  "image": "https://brijsingla.dev/og-image.png",
  "address": { "@type": "PostalAddress", "addressLocality": "Dubai", "addressCountry": "AE" },
  "sameAs": [
    "https://www.linkedin.com/in/brij-singla-9b567016a/",
    "https://github.com/brijnandan97"
  ]
}
```

---

### M-5: `meta keywords` tag present — not harmful but outdated
Current: `building websites,full-stack developer,React developer India,...`
No major search engine uses this for ranking. It can expose keyword strategy to competitors. Remove it.

---

### M-6: Canonical for homepage lacks trailing slash while OG URL also lacks it — verify redirect behaviour
When a user visits `https://brijsingla.dev/`, Vercel should 308-redirect to `https://brijsingla.dev` (confirmed in transport check: HTTP→HTTPS redirect is correct at 308). However, the canonical is `https://brijsingla.dev` (no slash) but Next.js App Router by default serves both. Confirm with:

```bash
curl -I https://brijsingla.dev/
```
If it returns 200 without a redirect, there is a soft canonical inconsistency. Add a redirect in `next.config.ts`: `trailingSlash: false`.

---

## Low Issues

### L-1: IndexNow not implemented
**Impact:** Slower index updates on Bing, Yandex, Naver. No direct Google impact (Google does not support IndexNow).

No IndexNow key file found at `https://brijsingla.dev/<key>.txt` and no HTML reference to IndexNow.

**Fix — Vercel + Next.js implementation:**

1. Generate a key at https://www.bing.com/indexnow
2. Place `<key>.txt` in `/public/` directory (Vercel serves static files from `/public`)
3. Add to `robots.txt`: (optional, but recommended)
4. POST to `https://api.indexnow.org/indexnow` on each deploy via a Vercel deploy hook or GitHub Action:

```bash
curl -X POST "https://api.indexnow.org/indexnow" \
  -H "Content-Type: application/json" \
  -d '{"host":"brijsingla.dev","key":"YOUR_KEY","urlList":["https://brijsingla.dev/","https://brijsingla.dev/blog/..."]}'
```

---

### L-2: Blog post `lastmod` dates in sitemap are from 2024 — no auto-update mechanism
Sitemap `lastmod` for all 5 blog posts is frozen at 2024-10-05 to 2024-12-15. If posts are updated, the dates will not reflect it.

**Fix:** Generate sitemap dynamically in `app/sitemap.ts` using the actual post `updatedAt` frontmatter date rather than a hardcoded value.

---

### L-3: Social links (GitHub, LinkedIn, Instagram) are icon-only SVGs with no accessible text
**Impact:** Screen reader accessibility; also Google uses anchor text as a signal.

```html
<a href="https://github.com/brijnandan97">
  <svg aria-hidden="true">...</svg>
  <!-- no text -->
</a>
```

**Fix:** Add `aria-label` and an `sr-only` span:

```tsx
<a href="https://github.com/brijnandan97" aria-label="Brij Singla on GitHub">
  <svg aria-hidden="true" />
  <span className="sr-only">GitHub</span>
</a>
```

---

### L-4: HSTS header missing `includeSubDomains` and `preload`
Current: `max-age=63072000`
Required for preload list: `max-age=63072000; includeSubDomains; preload`

This is covered in M-2 fix above.

---

### L-5: `meta keywords` tag contains "React developer India" — geotargeting conflict
The site targets Dubai-based clients but the keywords tag references India. Remove the keywords tag (M-5 above) or at minimum fix the geo signal to `UAE` / `Dubai`.

---

## Rendering Assessment

**Verdict: SSR confirmed.** The page uses Next.js App Router with React Server Components. The raw HTML contains the React Flight payload (`self.__next_f.push`) with the full content tree pre-rendered server-side. Googlebot will see full content without JS execution. This is good.

**Concern:** The JSON-LD schema is delivered via `self.__next_s.push` (the Next.js `Script` component mechanism) rather than as a static `<script type="application/ld+json">` tag in raw HTML. This requires client-side JS to inject the schema element into the DOM. See C-1 for the fix.

---

## Crawlability Summary

- robots.txt: Valid, `Allow: /`, `Disallow: /api/`, sitemap declared. Pass.
- Sitemap: Valid XML, 13 URLs, discoverable at `/sitemap.xml`, declared in robots.txt. Pass.
- Redirect: HTTP→HTTPS 308 permanent, 1 hop, no chain. Pass.
- www redirect: `www.brijsingla.dev` resolves to `brijsingla.dev`. Pass.
- Crawl errors: 0. Pass.
- Broken internal links: 0. Pass.
- Orphaned pages: 7 (all blog + free-guide). Fail — see C-2.

---

## Indexability Summary

- Titles: All 6 crawled pages have unique titles. Pass.
- Descriptions: All 6 have unique descriptions. Pass.
- H1s: All 6 have exactly one H1. Pass.
- Canonicals: All pages have self-referencing canonicals. Pass.
- Thin content: 3 pages below 300 words. See H-2.
- Duplicate titles: "Brij Singla" appears as a suffix on all 6 pages — normal for a personal brand, not a duplication issue.
- noindex: None detected on any page. Pass.

---

## Mobile Summary

- Viewport meta: Present (with duplicate issue — see H-1). Functional pass.
- `viewport-fit=cover`: Present for iOS safe area. Pass.
- `lang="en"`: Present on `<html>`. Pass.
- Touch targets: Not analysable from static HTML alone; Tailwind classes on CTAs appear adequate.

---

## References

- transport_check output: TLS verified, Let's Encrypt wildcard cert, TLSv1.3, 82 days to expiry.
- page_checks output: 47 checks run, 2 Medium issues (duplicate viewport, first image lazy).
- sitemap_discovery output: sitemap.xml valid, 1 sitemap found, robots.txt declaration confirmed.
- crawl_summary: 6/13 pages crawled (7 uncrawled orphans via sitemap only).
