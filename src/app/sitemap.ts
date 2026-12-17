import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const routes = ["", "/services", "/how-we-partner", "/about", "/contact", "/privacy", "/cookies", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((path) => ({ url: `${site.url}${path}`, lastModified: now }));
}
