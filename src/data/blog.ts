export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "why-nextjs-best-framework-2024",
    title: "Why Next.js Is the Best Framework for Modern Web Apps",
    description:
      "Explore why Next.js dominates modern web development with server-side rendering, static generation, and the App Router.",
    date: "2024-12-15",
    readTime: "5 min read",
    category: "Frontend",
    tags: ["Next.js", "React", "SSR", "Performance"],
    content: `Next.js has become the go-to framework for building production-ready React applications. Here's why I recommend it to every client.

## Server-Side Rendering Made Simple

With Next.js, SSR isn't an afterthought — it's built into the framework. Pages render on the server by default, delivering fast initial loads and better SEO. Google can crawl your content without executing JavaScript.

## The App Router Revolution

The App Router (introduced in Next.js 13) brought React Server Components to production. This means:

- **Smaller client bundles** — Server Components don't ship JavaScript to the browser
- **Direct database access** — Fetch data in components without API routes
- **Streaming** — Progressive rendering for faster perceived performance

## Performance Out of the Box

Next.js includes automatic code splitting, image optimization via the Image component, and font optimization. In my projects, I've seen 40% bundle size reductions just by migrating from Create React App.

## When to Choose Next.js

Choose Next.js when you need:
- SEO-critical pages (marketing sites, blogs, e-commerce)
- Fast initial page loads
- A full-stack framework with API routes
- Static generation for documentation or landing pages

## The Bottom Line

For 90% of React projects, Next.js is the right choice. The developer experience is excellent, the performance defaults are strong, and the deployment story (especially on Vercel) is seamless.

If you're starting a new project or considering a migration, I'd love to help you evaluate whether Next.js fits your needs.`,
  },
  {
    slug: "react-performance-optimization-tips",
    title: "7 React Performance Techniques I Use in Production — With Real Metrics",
    description:
      "Virtualisation, code splitting, useMemo/useCallback trade-offs, image optimisation, debouncing — the techniques that cut the Carrefour Seller Portal LCP from 4.2s to 2.3s. Measured, not theoretical.",
    date: "2024-11-28",
    readTime: "12 min read",
    category: "Performance",
    tags: ["React", "Performance", "Optimization", "Web Vitals", "Core Web Vitals"],
    content: `**TL;DR** — The seven techniques below took the Carrefour Seller Portal's Largest Contentful Paint from **4.2s to 2.3s** (a 45% improvement) on P75 mobile users, and moved Interaction to Next Paint (INP) from 480ms to 180ms. Every tip here is measured, shipped, and paying rent in production. No micro-benchmarks, no theoretical "could save 2ms" arguments.

This isn't a list of 50 tips. These are the seven that actually moved the needle on a React/TypeScript app serving thousands of GCC vendors, with Lighthouse scores held to a strict budget by the engineering team at Majid Al Futtaim.

## Why "React is fast enough" is a lie

The default React experience on a mid-tier Android device over 4G is *not* fast enough. A bare React SPA with 300KB of JavaScript, five chart libraries bundled in, and a 2MB hero image will feel sluggish regardless of how clean your component tree is. Performance is the sum of what you ship, when you ship it, and how often you re-render it — not just how fast your render function runs.

With that framing, here's what to actually do.

## 1. Virtualise long lists (biggest win, most ignored)

If you're rendering **more than ~50 items** in a list — product rows, table entries, chat messages, anything — virtualise it. Rendering 500 DOM nodes you don't need costs you 100-300ms on an initial mount, blocks the main thread, and makes INP garbage.

I use [\`@tanstack/virtual\`](https://tanstack.com/virtual) (headless, framework-agnostic) for new code and \`react-window\` where the project already has it. The API is simple: tell it how many rows, how tall each row is (or a measurer function for variable heights), and it mounts only what's visible plus a small overscan.

\`\`\`tsx
import { useVirtualizer } from '@tanstack/react-virtual';

const parentRef = useRef<HTMLDivElement>(null);

const virtualizer = useVirtualizer({
  count: rows.length,
  getScrollElement: () => parentRef.current,
  estimateSize: () => 64,
  overscan: 5,
});
\`\`\`

**Measured impact on the Carrefour seller orders table**: with ~2,000 orders in a single view, pre-virtualisation INP was 1.1s (red) and TTI was 3.4s. Post-virtualisation: INP 190ms, TTI 1.6s. Same data, same filters, same infrastructure.

## 2. Code-split aggressively — routes and heavy components

The default Next.js setup already splits by route, but that's table stakes. The bigger wins come from **component-level splitting of heavy dependencies** that most users never touch: chart libraries, rich-text editors, maps, PDF viewers, image croppers, Monaco, Recharts, ApexCharts, Lightbox galleries.

\`\`\`tsx
const Chart = dynamic(() => import('./Chart'), {
  ssr: false,
  loading: () => <ChartSkeleton />,
});

const RichTextEditor = dynamic(() => import('./RichTextEditor'), {
  ssr: false,
});
\`\`\`

The trick is being honest about what belongs in the initial bundle. Any dependency you wouldn't load on page 1 shouldn't ship in bundle 1.

On the Carrefour portal we dropped **~180KB of gzipped JS** from the initial bundle by code-splitting the analytics charts (only 15% of users ever opened that tab). First Load JS went from 420KB to 240KB.

## 3. useMemo and useCallback — sparingly, and with intent

Everyone wraps everything in \`useMemo\` on day one, then wonders why nothing got faster. The honest rules:

- **Memoise expensive computations only.** Filtering or sorting a 10,000-item array? Memoise. Computing a static string? Don't.
- **Memoise callbacks that cross memoised component boundaries.** If a callback is passed to a component wrapped in \`React.memo\`, stabilise it with \`useCallback\`. Otherwise you're defeating the memo.
- **Measure, don't guess.** React DevTools Profiler shows you the actual render cost. Optimise the 20ms component, not the 0.4ms one.

\`\`\`tsx
// YES — expensive derivation, keeps reference stable for a memoised child
const sortedRows = useMemo(
  () => rows.slice().sort(bySeverity),
  [rows]
);

// NO — adds overhead with zero benefit
const title = useMemo(() => \`Orders (\${count})\`, [count]);
\`\`\`

A counterintuitive result from the Carrefour profiler: we **removed** 40% of the useMemo calls in the codebase after measuring. Many were cached on primitives that React compares in O(1) anyway, so the memo was pure overhead.

## 4. Image optimisation — this is still your biggest LCP lever

On nine out of ten sites I audit, the LCP element is an image, and that image is 2-5× larger than it needs to be. Fix:

1. **Serve WebP or AVIF.** \`next/image\` handles this automatically with a modern format fallback. 50-80% size reduction vs PNG/JPEG at the same visual quality.
2. **Responsive srcset.** Don't send a 1920×1080 hero to a 375px-wide iPhone. \`next/image\`'s \`sizes\` prop handles this: \`sizes="(max-width: 768px) 100vw, 50vw"\`.
3. **Lazy-load below-the-fold.** \`loading="lazy"\` is free; use it everywhere except the LCP image itself (which should get \`priority\`).
4. **Preload the LCP image.** \`<link rel="preload" as="image" href="...">\` can shave 300-800ms off LCP on cold loads.

On the Carrefour product list, we cut the initial image payload from **2.4MB to 390KB** by switching to AVIF + responsive sizes. LCP dropped from 3.1s to 1.8s on P75 mobile.

## 5. Debounce user input, defer non-urgent UI

Any \`<input>\` that triggers a re-render or a network call needs a debounce. 300ms is the sweet spot for search — fast enough to feel responsive, slow enough to skip the dozens of intermediate keystrokes.

\`\`\`tsx
import { useDeferredValue } from 'react';

function SearchResults({ query }: { query: string }) {
  // query updates on every keystroke; deferredQuery lags behind under load
  const deferredQuery = useDeferredValue(query);
  const results = useMemo(() => expensiveFilter(deferredQuery), [deferredQuery]);
  return <ResultList items={results} />;
}
\`\`\`

For React 18+, \`useDeferredValue\` is the better primitive than homemade debouncing when the slowness comes from re-rendering, not from an API call. For API calls, stick with a real debounce (\`use-debounce\` or hand-rolled with \`setTimeout\`).

## 6. Avoid prop drilling — but don't swap it for Context overkill

Prop-drilling through 5 component layers means every intermediate component re-renders when the prop changes. The naive fix — wrapping everything in Context — can be worse: Context consumers re-render whenever *any* value in the context changes, even values they don't use.

Better options:
- **Composition first.** Pass children as a prop (slot pattern) instead of drilling props down.
- **Split contexts.** One context per logical concern. A \`UserContext\` and a \`ThemeContext\` beat one monster \`AppContext\`.
- **Zustand or Jotai for shared state** that doesn't belong in URL or server state. They subscribe at the selector level — only components that read the changed slice re-render.

On the Carrefour portal we migrated five pages from a single giant Redux slice to Zustand selectors. Re-renders per user action dropped by 60%.

## 7. Measure first. Measure during. Measure after.

Every performance improvement I've ever shipped came from measuring, not guessing. The toolbox:

- **React DevTools Profiler** — shows render time per component and why each render happened.
- **Chrome Performance tab** — ground truth for main-thread work, long tasks, and layout thrashing.
- **Lighthouse (CLI or CI)** — standardised CWV scoring, great for tracking over time.
- **Web Vitals library** — ship real-user monitoring (RUM) so you see what your actual users experience, not just your dev machine.

\`\`\`tsx
import { onLCP, onINP, onCLS } from 'web-vitals';

onLCP((metric) => sendToAnalytics(metric));
onINP((metric) => sendToAnalytics(metric));
onCLS((metric) => sendToAnalytics(metric));
\`\`\`

The gap between "what my dev machine shows" and "what P75 users experience" is enormous. I've debugged "fast" apps that were painful for 40% of the user base — and only knew about it because of RUM.

## The Carrefour story, in numbers

To tie it together — this is what applying the seven techniques above delivered on a real production app:

| Metric | Before | After | Change |
|---|---:|---:|---:|
| LCP (P75 mobile) | 4.2s | 2.3s | **-45%** |
| INP (P75) | 480ms | 180ms | **-62%** |
| TTI | 3.4s | 1.6s | **-53%** |
| Initial JS bundle (gzip) | 420KB | 240KB | **-43%** |
| LCP image payload | 2.4MB | 390KB | **-84%** |
| Re-renders per user action | baseline | -60% | — |

The business impact was measurable too: bounce rate on the product listing page dropped by 12 percentage points in the four weeks following the perf work, and session duration climbed from 3:10 to 4:40 on average.

## What to do next

If you have a React app that feels slow, don't reach for the latest React library — reach for the Chrome Performance tab. Run a recording while you reproduce the slow interaction. Look at what's running on the main thread. Usually the fix will be one of the seven items above, applied at the specific spot where it matters.

If you want help auditing a React app or planning a performance pass for your product, I offer freelance performance rescues as a focused engagement — [reach out via the contact page](/contact) and I'll reply within 24 hours.`,
  },
  {
    slug: "hire-freelance-developer-vs-agency",
    title: "Freelance Developer vs Agency: Which Is Right for Your Project?",
    description:
      "A practical guide to choosing between a freelance developer and an agency based on budget, timeline, and project complexity.",
    date: "2024-11-10",
    readTime: "4 min read",
    category: "Business",
    tags: ["Freelance", "Business", "Hiring", "Web Development"],
    content: `Choosing between a freelance developer and an agency is one of the biggest decisions for your project. Here's an honest breakdown.

## When to Hire a Freelancer

**Budget:** $1K–$15K
**Timeline:** 1–8 weeks
**Best for:** MVPs, landing pages, single-feature apps, performance audits

Advantages:
- **Direct communication** — No account managers or layers between you and the developer
- **Cost-effective** — No agency overhead (offices, PMs, account managers)
- **Flexibility** — Faster pivots, more agile approach
- **Specialized expertise** — Freelancers often go deep in specific technologies

## When to Hire an Agency

**Budget:** $20K+
**Timeline:** 3–12 months
**Best for:** Large platforms, multi-team projects, ongoing product development

Advantages:
- **Scalable team** — Designers, developers, QA, PMs in one package
- **Redundancy** — If someone is sick, others cover
- **Process maturity** — Established workflows for large projects

## The Sweet Spot: Senior Freelancers

A senior freelancer with enterprise experience (like working at major companies) gives you:
- Agency-quality code standards
- Direct, efficient communication
- 40-60% lower cost than agencies
- Faster delivery (no internal coordination overhead)

## Questions to Ask Before Deciding

1. Is your project scope well-defined? (Freelancer-friendly)
2. Do you need multiple disciplines simultaneously? (Agency territory)
3. What's your real budget? (Be honest — it determines everything)
4. How fast do you need to move? (Freelancers start faster)

## My Recommendation

For most startups and small businesses, a senior freelancer delivers better ROI. You get premium quality without premium overhead.`,
  },
  {
    slug: "web-app-performance-checklist",
    title: "The Complete Web App Performance Checklist for 2024",
    description:
      "A step-by-step checklist to optimize your web app's Core Web Vitals, load time, and overall user experience.",
    date: "2024-10-20",
    readTime: "6 min read",
    category: "Performance",
    tags: ["Performance", "Core Web Vitals", "SEO", "Optimization"],
    content: `Use this checklist to systematically improve your web app's performance. I use this exact process for client projects.

## Core Web Vitals

### Largest Contentful Paint (LCP) — Target: < 2.5s
- [ ] Preload hero images and critical fonts
- [ ] Use next/image or srcset for responsive images
- [ ] Serve images in WebP/AVIF format
- [ ] Implement server-side rendering for above-the-fold content
- [ ] Use a CDN for static assets

### Cumulative Layout Shift (CLS) — Target: < 0.1
- [ ] Set explicit width/height on images and videos
- [ ] Reserve space for dynamic content (ads, embeds)
- [ ] Use font-display: swap with size-adjusted fallbacks
- [ ] Avoid inserting content above existing content

### Interaction to Next Paint (INP) — Target: < 200ms
- [ ] Break up long tasks (> 50ms) with yield patterns
- [ ] Debounce/throttle user input handlers
- [ ] Use CSS containment for complex layouts
- [ ] Virtualize long lists

## JavaScript Optimization

- [ ] Code split at route level
- [ ] Lazy load below-the-fold components
- [ ] Tree-shake unused dependencies
- [ ] Analyze bundle with webpack-bundle-analyzer
- [ ] Remove unused polyfills

## Network Optimization

- [ ] Enable gzip/brotli compression
- [ ] Set proper cache headers (immutable for hashed assets)
- [ ] Preconnect to critical third-party origins
- [ ] Use HTTP/2 or HTTP/3
- [ ] Minimize third-party scripts

## The Impact

Following this checklist typically yields:
- 30-50% improvement in load times
- 20-40% reduction in bounce rates
- Measurable improvement in search rankings

Need help implementing these optimizations? Let's talk about your specific performance challenges.`,
  },
  {
    slug: "choosing-right-tech-stack-startup",
    title: "How to Choose the Right Tech Stack for Your Startup",
    description:
      "A practical framework for selecting technologies that match your startup's stage, budget, and growth trajectory.",
    date: "2024-10-05",
    readTime: "5 min read",
    category: "Business",
    tags: ["Startup", "Tech Stack", "Architecture", "Decision Making"],
    content: `The tech stack decision haunts founders. Here's a framework I've refined over 20+ projects to make this choice systematically.

## The Framework: Match Stack to Stage

### Pre-Product-Market-Fit (0-100 users)
**Priority:** Speed of iteration
**Recommended:** Next.js + Supabase/Firebase + Vercel

Why: Ship in days, not weeks. Pivot without rewriting. Free tier gets you started.

### Early Traction (100-10K users)
**Priority:** Reliability + developer productivity
**Recommended:** Next.js + Node.js/Express + PostgreSQL + AWS/Vercel

Why: Proven stack, easy to hire for, scales to this level without architectural changes.

### Growth Stage (10K-100K users)
**Priority:** Scalability + team productivity
**Recommended:** React/Next.js + microservices + Redis + CDN + monitoring

Why: You'll need caching, background jobs, and observability. Invest in infrastructure.

## Common Mistakes

1. **Over-engineering at Day 1** — You don't need Kubernetes for 50 users
2. **Choosing for scale you don't have** — Instagram ran on Django for years
3. **Picking "cool" over "proven"** — Your users don't care what framework you use
4. **Ignoring developer availability** — Can you actually hire for this stack?

## My Default Recommendation

For 80% of startups I work with:

**Frontend:** Next.js + TypeScript + Tailwind CSS
**Backend:** Node.js + Express (or Next.js API routes)
**Database:** PostgreSQL (via Supabase or Neon)
**Hosting:** Vercel (frontend) + Railway/Render (backend)
**Auth:** NextAuth.js or Supabase Auth

This stack is:
- Fast to develop with
- Easy to hire for
- Scales to 100K+ users
- Cost-effective at every stage

## Need Help Deciding?

Every project has unique constraints. I offer free 30-minute discovery calls to help you evaluate your options. No obligations — just honest advice based on 8+ years of building production apps.`,
  },
];
