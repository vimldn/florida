import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { serviceSlugs } from "@/data/services";
import { locationSlugs } from "@/data/locations";

// Hardcoded so the sitemap timestamp is stable across builds.
// Bump this when you make meaningful content changes.
const LAST_MODIFIED = "2026-07-07";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${site.url}${path}`;
  const date = new Date(LAST_MODIFIED);

  const staticPaths = [
    { path: "/", priority: 1.0 },
    { path: "/services/", priority: 0.9 },
    { path: "/locations/", priority: 0.9 },
    { path: "/about/", priority: 0.5 },
    { path: "/contact/", priority: 0.7 },
    { path: "/privacy-policy/", priority: 0.2 },
    { path: "/terms/", priority: 0.2 },
  ];

  const servicePaths = serviceSlugs.map((slug) => ({
    path: `/services/${slug}/`,
    priority: 0.8,
  }));

  const locationPaths = locationSlugs.map((slug) => ({
    path: `/locations/${slug}/`,
    priority: 0.8,
  }));

  return [...staticPaths, ...servicePaths, ...locationPaths].map((p) => ({
    url: url(p.path),
    lastModified: date,
    changeFrequency: "monthly",
    priority: p.priority,
  }));
}
