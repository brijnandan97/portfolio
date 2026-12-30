import { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog";

// Google ignores <priority> and <changefreq> — omitted intentionally.
// lastmod for blog posts uses the real content date; everything else uses build time
// (acceptable because those pages change on deploy, not organically).
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://brijsingla.dev";
  const buildDate = new Date();

  const routes: MetadataRoute.Sitemap = [
    "",
    "/about",
    "/services",
    "/projects",
    "/experience",
    "/contact",
    "/blog",
    "/free-guide",
    "/freelance-web-developer-india",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: buildDate,
  }));

  const blogUrls = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
  }));

  return [...routes, ...blogUrls];
}
