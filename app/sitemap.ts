import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE_URL = "https://aacexports.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/rasikh", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/verticals/general", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/verticals/food", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/verticals/powder", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/catalogs", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/certificates", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/brandkit", priority: 0.4, changeFrequency: "yearly" as const },
    { path: "/legal/privacy", priority: 0.2, changeFrequency: "yearly" as const },
    { path: "/legal/terms", priority: 0.2, changeFrequency: "yearly" as const },
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
