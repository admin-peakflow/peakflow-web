import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { CASES } from "@/lib/cases";
import { getAllPosts } from "@/lib/blog";
import { getAllLandings } from "@/lib/landings";
import { PAIRS } from "@/lib/i18n";

export const dynamic = "force-static";

/** hreflang v sitemapě: obě jazykové verze se navzájem potvrzují, x-default = čeština (PF-1011). */
function alternatesFor(path: string): MetadataRoute.Sitemap[number]["alternates"] | undefined {
  const pair = PAIRS.find((p) => p.cs === path || p.en === path);
  if (!pair) return undefined;
  return {
    languages: {
      cs: `${site.url}${pair.cs}`,
      en: `${site.url}${pair.en}`,
      "x-default": `${site.url}${pair.cs}`,
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, priority: 1 },
    { url: `${site.url}/sluzby/`, priority: 0.8 },
    ...getAllLandings().map((l) => ({ url: `${site.url}/${l.slug}/`, priority: 0.8 })),
    { url: `${site.url}/reference/`, priority: 0.8 },
    { url: `${site.url}/o-nas/`, priority: 0.6 },
    { url: `${site.url}/weby/`, priority: 0.7 },
    ...CASES.map((c) => ({ url: `${site.url}/weby/${c.slug}/`, priority: 0.6 })),
    { url: `${site.url}/kontakt/`, priority: 0.8 },
    { url: `${site.url}/katalog/`, priority: 0.7 },
    { url: `${site.url}/blog/`, priority: 0.7 },
    ...getAllPosts().map((p) => ({
      url: `${site.url}/blog/${p.slug}/`,
      lastModified: p.date,
      priority: 0.6,
    })),
    { url: `${site.url}/en/`, priority: 0.7 },
    { url: `${site.url}/en/services/`, priority: 0.6 },
    { url: `${site.url}/en/contact/`, priority: 0.6 },
  ];
  return entries.map((e) => {
    const alternates = alternatesFor(e.url.slice(site.url.length));
    return alternates ? { ...e, alternates } : e;
  });
}
