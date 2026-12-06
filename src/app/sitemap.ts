import type { MetadataRoute } from "next";
import { absoluteUrl, getSiteUrl } from "@/lib/site-url";
import { infoPages, tools } from "@/lib/tools";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = await getSiteUrl();
  const entries: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    ...tools.map((tool) => ({
      path: tool.href,
      priority: [
        "hvac-replacement-cost-calculator",
        "ac-replacement-cost-calculator",
        "furnace-replacement-cost-calculator",
        "heat-pump-cost-calculator",
        "mini-split-cost-calculator",
        "commercial-hvac-cost-calculator",
      ].includes(tool.slug)
        ? 0.9
        : 0.8,
    })),
    ...infoPages.map((page) => ({
      path: page.href,
      priority: page.href === "/privacy" || page.href === "/terms" ? 0.2 : 0.4,
    })),
  ];

  return entries.map((entry) => ({
    url: absoluteUrl(siteUrl, entry.path),
    changeFrequency: entry.path === "/" ? "weekly" : "monthly",
    priority: entry.priority,
  }));
}
