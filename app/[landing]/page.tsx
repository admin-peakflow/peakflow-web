import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getAllLandings, getLanding, plainText } from "@/lib/landings";
import { site } from "@/lib/site";
import { ScrollReveal } from "@/components/ScrollReveal";
import { PlayOnView } from "@/components/PlayOnView";
import { LegacyLanding } from "@/components/landing/LegacyLanding";
import { RedesignLanding } from "@/components/landing/RedesignLanding";

/**
 * Servisní landing stránky /<slug>/ z content/sluzby/<slug>.json (viz lib/landings.ts).
 *
 * Dvě cesty:
 * - stránka s `pageType` (redesign 2026-12): sekce z components/landing/sections/* v pořadí
 *   podle typu (SECTION_ORDER v lib/landings.ts), kickery a nadpisy z JSON,
 *   akcent přes data-accent na <main>;
 * - stránka bez `pageType`: stará šablona (components/landing/LegacyLanding.tsx).
 * JSON-LD (Service, BreadcrumbList, FAQPage) je u obou stejné.
 */

export const dynamicParams = false;

/**
 * `output: export` neumí dynamickou route s prázdným generateStaticParams (build spadne).
 * Dokud není publikovaný žádný landing, vyrobí se jen tahle zástupná 404 (noindex,
 * mimo sitemapu). „404“ v názvu = gate ji bere jako chybovou stránku.
 */
const PLACEHOLDER = "_404-sluzby";

export function generateStaticParams() {
  const all = getAllLandings();
  return all.length ? all.map((l) => ({ landing: l.slug })) : [{ landing: PLACEHOLDER }];
}

type Props = { params: Promise<{ landing: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = getLanding((await params).landing);
  if (!l) return {};
  return {
    title: l.title,
    description: l.description,
    alternates: { canonical: `/${l.slug}/` },
    openGraph: {
      type: "website",
      title: `${l.title} | ${site.name}`,
      description: l.description,
      url: `${site.url}/${l.slug}/`,
    },
  };
}

const ld = (data: object[]) => JSON.stringify(data).replace(/</g, "\\u003c");

export default async function LandingPage({ params }: Props) {
  const l = getLanding((await params).landing);
  if (!l) notFound();

  const url = `${site.url}/${l.slug}/`;
  const jsonLd: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: l.title,
      description: l.description,
      url,
      serviceType: l.navTitle,
      inLanguage: "cs",
      provider: { "@type": "Organization", name: site.legalName, url: site.url },
      areaServed: { "@type": "Country", name: "CZ" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Služby", item: `${site.url}/sluzby/` },
        { "@type": "ListItem", position: 2, name: l.navTitle, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: l.faq.map((f) => ({
        "@type": "Question",
        name: plainText(f.q),
        acceptedAnswer: { "@type": "Answer", text: plainText(f.a) },
      })),
    },
  ];

  return (
    <>
      <SiteHeader active="sluzby" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(jsonLd) }} />

      {l.pageType ? (
        <main data-accent={l.accent ?? "teal"}>
          <RedesignLanding l={l} />
        </main>
      ) : (
        <main>
          <LegacyLanding l={l} />
        </main>
      )}

      <SiteFooter />
      <ScrollReveal />
      <PlayOnView />
    </>
  );
}
