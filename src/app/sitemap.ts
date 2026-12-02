import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl().origin;
  const routes = ["", "/universo", "/desenvolvimento", "/galeria", "/testadores", "/comunidade"];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: "2026-12-02",
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.7,
  }));
}
