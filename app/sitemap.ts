import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { routes } from "@/content/nav";
import { serviceSlugs } from "@/content/services";
import { teamSlugs } from "@/content/team";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (p: string) => `${site.url}${encodeURI(p)}`;
  const now = new Date();
  return [
    { url: url("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: url(routes.about), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: url(routes.services), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...serviceSlugs.map((s) => ({ url: url(routes.service(s)), lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: url(routes.team), lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    ...teamSlugs.map((s) => ({ url: url(routes.member(s)), lastModified: now, changeFrequency: "yearly" as const, priority: 0.5 })),
    { url: url(routes.contact), lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: url(routes.careers), lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: url(routes.press), lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: url(routes.privacy), lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: url(routes.accessibility), lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];
}
