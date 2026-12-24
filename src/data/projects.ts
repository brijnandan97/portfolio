export type Project = {
  slug: string;
  title: string;
  description: string;
  longDescription?: string;
  tech: string[];
  category: string;
  color: string;
  metrics: string;
  link?: string;
  github?: string;
  featured?: boolean;
  year?: string;
  /** Explicit logo URL — overrides auto-derived favicon. Can be a /public path or remote URL. */
  logo?: string;
  /** Short monogram shown when no logo loads (defaults to initials derived from title). */
  monogram?: string;
};

export const projects: Project[] = [
  {
    slug: "core-network",
    title: "CORE — Circle of Relationships & Enterprise",
    description:
      "Members-only platform for a Bathinda business guild. Tracks referrals, gratitude notes, attendance, dues, and monthly meetings for a closed membership.",
    longDescription:
      "Built the digital home for CORE, a business guild in Bathinda. Members refer business to each other and record thank-you notes; admins manage categories (one active business per category), meetings, and dues. Invitation-only, custom JWT auth, Supabase Postgres + Storage on the free tier.",
    tech: ["React", "Vite", "TypeScript", "Express", "Prisma", "Supabase", "Tailwind", "React Query"],
    category: "SaaS",
    color: "#ffffff",
    metrics: "Invitation-only / Full members CRM",
    link: "https://corenetwork.in/",
    logo: "https://corenetwork.in/favicon.ico",
    monogram: "CR",
    featured: true,
    year: "2026",
  },
  {
    slug: "kaybee",
    title: "KayBee",
    description:
      "Production tracking app for KayBee air coolers. Role-based dashboards for fabricators, welders, painters, assemblers and moulders, with admin oversight across the line.",
    longDescription:
      "Internal production tracker for the KayBee air cooler manufacturing team. Super-admins and admins see the full line; each station role sees only the units in their queue. Vite + Tailwind React SPA on top of an Express + Supabase backend, deployed to Vercel.",
    tech: ["React", "Vite", "Tailwind", "Express", "Supabase", "Node.js", "JWT"],
    category: "Manufacturing",
    color: "#ffffff",
    metrics: "7 role-specific dashboards / Live production state",
    link: "https://www.kaybeegroup.in/",
    logo: "https://www.kaybeegroup.in/favicon.ico",
    monogram: "KB",
    featured: true,
    year: "2026",
  },
  {
    slug: "carrefour-seller-portal",
    title: "Carrefour Seller Portal",
    description:
      "Enterprise-scale seller management platform for Carrefour retail. Enables sellers to create products, manage offers, and handle operations across multiple regions.",
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "REST APIs"],
    category: "Enterprise",
    color: "#ffffff",
    metrics: "Multi-region / Thousands of sellers",
    link: "https://www.carrefour.ae/",
    logo: "https://www.carrefouruae.com/mafuae/favicon.ico",
    monogram: "CF",
    featured: true,
    year: "2024",
  },
  {
    slug: "alterigo",
    title: "AlterIgo — Gen AI Platform",
    description:
      "AI-powered data analysis tool enabling users to query and visualize complex datasets using natural language. Led a team of 7 engineers.",
    tech: ["React", "TypeScript", "Python", "D3.js", "Web Workers"],
    category: "AI/ML",
    color: "#ffffff",
    link: "https://beta.alterigo.zsservices.com/login",
    logo: "https://beta.alterigo.zsservices.com/favicon.ico",
    monogram: "AI",
    metrics: "40% faster loads / Team of 7 engineers",
    featured: true,
    year: "2024",
  },
  {
    slug: "chat-x",
    title: "Chat-X Real-Time App",
    description:
      "Real-time chat application with 99.9% uptime. WebSocket-based communication with a fully responsive interface optimized for mobile.",
    tech: ["React", "TypeScript", "Tailwind", "WebSockets", "Node.js"],
    category: "Real-Time",
    color: "#ffffff",
    github: "https://github.com/brijnandan97",
    metrics: "99.9% uptime / 50% better mobile UX",
    monogram: "CX",
  },
  {
    slug: "ma-analytics",
    title: "M&A Analytics Tools",
    description:
      "Mergers & Acquisitions data processing tools that automated pre-processing workflows, cutting development time and enabling faster deal analysis.",
    tech: ["Angular", "Python", "D3.js", "REST APIs"],
    category: "Finance",
    color: "#ffffff",
    metrics: "15% faster development / Automated workflows",
    monogram: "MA",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
