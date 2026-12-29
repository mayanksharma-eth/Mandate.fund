import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: "https://mandate.fund/sitemap.xml",
    host: "https://mandate.fund",
  };
}
