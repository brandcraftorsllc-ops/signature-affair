import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/content";

const ROUTES = ["/", "/events", "/academy", "/portfolio", "/about", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
