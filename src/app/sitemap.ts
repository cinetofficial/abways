import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { industries, solutions } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about/",
    "/services/",
    ...services.map((s) => `/services/${s.slug}/`),
    "/solutions/",
    ...solutions.map((s) => `/solutions/${s.slug}/`),
    "/industries/",
    ...industries.map((i) => `/industries/${i.slug}/`),
    "/growth-framework/",
    "/case-studies/",
    "/insights/",
    "/contact/",
  ];
  return paths.map((p) => ({
    url: new URL(p, site.url).toString(),
    changeFrequency: "monthly",
    priority: p === "/" ? 1 : p.split("/").length > 3 ? 0.7 : 0.8,
  }));
}
