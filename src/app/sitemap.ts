import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { therapists } from "@/data/therapists";
import { blogPosts } from "@/data/community";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://creaphysio-demo.example";

  const staticRoutes = [
    "",
    "/about",
    "/therapists",
    "/services",
    "/programs",
    "/facilities",
    "/patient-journey",
    "/packages",
    "/pricing",
    "/book",
    "/testimonials",
    "/recovery-stories",
    "/blog",
    "/faq",
    "/contact",
    "/enquiries",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const serviceRoutes = services.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: new Date(),
  }));

  const therapistRoutes = therapists.map((t) => ({
    url: `${baseUrl}/therapists/${t.slug}`,
    lastModified: new Date(),
  }));

  const blogRoutes = blogPosts.map((p) => ({
    url: `${baseUrl}/blog/${p.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...serviceRoutes, ...therapistRoutes, ...blogRoutes];
}
