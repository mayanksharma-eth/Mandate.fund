import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/docs", "/docs/api", "/privacy", "/terms"].map((path) => ({
    url: `https://mandate.fund${path}`,
    changeFrequency: path ? "monthly" : "weekly",
    priority: path ? 0.6 : 1,
  }));
}
