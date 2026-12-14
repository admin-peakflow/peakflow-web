import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { InlineMarkdown as Md } from "@/components/InlineMarkdown";
import { getAllLandings, getLanding, plainText, shorten } from "@/lib/landings";
import { getAllPosts } from "@/lib/blog";
import { contact, site } from "@/lib/site";
import styles from "./page.module.css";

/**
 * Servisní landing stránky /<slug>/ z content/sluzby/<slug>.json (viz lib/landings.ts).
 * Sekce jdou v pevném pořadí, každá kromě hero, FAQ a CTA je volitelná.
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

function Check() {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" className={styles.checkIcon}>
      <circle cx="10" cy="10" r="10" fill="currentColor" opacity=".14" />
      <path d="M6 10.4l2.6 2.6L14 7.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Cross() {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" className={styles.crossIcon}>
      <circle cx="10" cy="10" r="10" fill="currentColor" opacity=".12" />
      <path d="M7 7l6 6M13 7l-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

const ld = (data: object[]) => JSON.stringify(data).replace(/</g, "\\u003c");

export default async function LandingPage({ params }: Props) {
  const l = getLanding((await params).landing);
  if (!l) notFound();

  const url = `${site.url}/${l.slug}/`;
  const contactHref = `/kontakt/?sluzba=${l.slug}`;

  // Související: neexistující nebo nepublikované slugy se tiše přeskočí.
  const relatedLandings = (l.related?.landings ?? [])
    .filter((s) => s !== l.slug)
    .map((s) => getLanding(s))
    .filter((x): x is NonNullable<typeof x> => !!x);
  const postsBySlug = new Map(getAllPosts().map((p) => [p.slug, p]));
  const relatedPosts = (l.related?.articles ?? [])
    .map((s) => postsBySlug.get(s))
    .filter((x): x is NonNullable<typeof x> => !!x);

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

      <main>
        {/* ===== HERO ===== */}
        <section className={styles.hero} data-track-location="hero">
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <nav aria-label="Drobečková navigace" className={styles.crumbs}>
                <Link href="/sluzby/">Služby</Link>
                <span aria-hidden="true">/</span>
                <span>{l.navTitle}</span>
              </nav>
              <span className={styles.kicker}>{l.kicker}</span>
              <h1 className={styles.h1}>{l.h1}</h1>
              <p className={styles.heroLead}>
                <Md text={l.lead} />
              </p>
              <div className={styles.heroActions}>
                <Link href={contactHref} className="btn btnPrimary">
                  {l.cta.button}
                </Link>
                {l.how && (
                  <a href="#jak-to-funguje" className={styles.textLink}>
                    Jak to funguje <span aria-hidden="true">↓</span>
                  </a>
                )}
              </div>
            </div>
            <ul className={`glass ${styles.points}`}>
              {l.hero.points.map((p) => (
                <li key={p}>
                  <Check />
                  <span>
                    <Md text={p} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ===== POZNÁVÁTE SE? ===== */}
        {l.pains && (
          <section className={styles.section}>
            <div className={styles.inner}>
              <div className={styles.head}>
                <span className={styles.kicker}>Poznáváte se?</span>
                <h2 className={styles.h2}>{l.pains.title}</h2>
              </div>
              <div className={styles.painGrid}>
                {l.pains.items.map((c) => (
                  <article key={c.title} className={styles.pain}>
                    <h3 className={styles.cardTitle}>{c.title}</h3>
                    <p className={styles.cardBody}>
                      <Md text={c.body} />
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ===== JAK TO FUNGUJE ===== */}
        {l.how && (
          <section id="jak-to-funguje" className={`${styles.section} ${styles.sectionGlass}`}>
            <div className={styles.inner}>
              <div className={styles.head}>
                <span className={styles.kicker}>Jak to funguje</span>
                <h2 className={styles.h2}>{l.how.title}</h2>
                <p className={styles.lead}>
                  <Md text={l.how.intro} />
                </p>
              </div>
              <ol className={styles.flow} style={{ ["--steps" as string]: l.how.steps.length }}>
                {l.how.steps.map((s, i) => (
                  <li key={s.title} className={styles.flowStep}>
                    <span className={styles.flowNum} aria-hidden="true">
                      {i + 1}
                    </span>
                    <h3 className={styles.cardTitle}>{s.title}</h3>
                    <p className={styles.cardBody}>
                      <Md text={s.body} />
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* ===== CO UMÍME ===== */}
        {l.features && (
          <section className={styles.section}>
            <div className={styles.inner}>
              <div className={styles.head}>
                <span className={styles.kicker}>Co dostanete</span>
                <h2 className={styles.h2}>{l.features.title}</h2>
                {l.features.intro && (
                  <p className={styles.lead}>
                    <Md text={l.features.intro} />
                  </p>
                )}
              </div>
              <div className={styles.featureGrid}>
                {l.features.items.map((c, i) => (
                  <article key={c.title} className={styles.feature}>
                    <span className={styles.featureNum} aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className={styles.cardTitle}>{c.title}</h3>
                    <p className={styles.cardBody}>
                      <Md text={c.body} />
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ===== AI A SECOND BRAIN ===== */}
        {l.ai && (
          <section className={styles.aiBand} data-track-location="ai">
            <div className={styles.inner}>
              <div className={styles.aiGrid}>
                <div>
                  <span className={`${styles.kicker} ${styles.kickerLight}`}>AI a Second Brain</span>
                  <h2 className={styles.h2}>{l.ai.title}</h2>
                  <p className={styles.aiBody}>
                    <Md text={l.ai.body} />
                  </p>
                  <Link href="/#second-brain" className={styles.aiMore}>
                    Jak funguje Second Brain →
                  </Link>
                </div>
                <div className={styles.aiItems}>
                  {l.ai.items.map((c) => (
                    <article key={c.title} className={styles.aiItem}>
                      <h3 className={styles.cardTitle}>{c.title}</h3>
                      <p>
                        <Md text={c.body} />
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ===== NAPOJÍME SE NA ===== */}
        {l.systems && (
          <section className={`${styles.section} ${styles.sectionCompact}`}>
            <div className={styles.inner}>
              <h2 className={styles.h3}>{l.systems.title}</h2>
              <ul className={styles.chips}>
                {l.systems.items.map((s) => (
                  <li key={s} className={styles.chip}>
                    <Md text={s} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* ===== SROVNÁNÍ ===== */}
        {l.table && (
          <section className={`${styles.section} ${styles.sectionCompact}`}>
            <div className={styles.inner}>
              <h2 className={styles.h2}>{l.table.title}</h2>
              <div className={`${styles.tableWrap} ${l.table.head.length >= 3 ? styles.tableWrapCards : ""}`}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      {l.table.head.map((h) => (
                        <th key={h} scope="col">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {l.table.rows.map((row, i) => (
                      <tr key={i}>
                        {row.map((cell, j) => (
                          <td key={j} data-label={l.table!.head[j]}>
                            <Md text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* ===== DOKLAD ===== */}
        {l.proof && (
          <section className={`${styles.section} ${styles.sectionCompact}`}>
            <div className={styles.inner}>
              <div className={`glass ${styles.proof}`}>
                <span className={styles.kicker}>Z praxe</span>
                <h2 className={styles.h3}>{l.proof.title}</h2>
                <p>
                  <Md text={l.proof.body} />
                </p>
              </div>
            </div>
          </section>
        )}

        {/* ===== KDY NÁS NEPOTŘEBUJETE + JAK SPOLUPRÁCE PROBÍHÁ ===== */}
        {(l.notFor || l.process) && (
          <section className={`${styles.section} ${styles.sectionGlass}`}>
            <div className={`${styles.inner} ${l.notFor && l.process ? styles.split : ""}`}>
              {l.process && (
                <div>
                  <h2 className={styles.h2}>{l.process.title}</h2>
                  <ol className={styles.process}>
                    {l.process.steps.map((s, i) => (
                      <li key={s.title} className={styles.processStep}>
                        <span
                          className={`${styles.processNum} ${
                            i === l.process!.steps.length - 1 ? styles.processNumFinal : ""
                          }`}
                          aria-hidden="true"
                        >
                          {i + 1}
                        </span>
                        <div>
                          <h3 className={styles.processTitle}>{s.title}</h3>
                          <p className={styles.cardBody}>
                            <Md text={s.body} />
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
              {l.notFor && (
                <div className={styles.notFor}>
                  <h2 className={styles.h3}>{l.notFor.title}</h2>
                  <ul>
                    {l.notFor.items.map((s) => (
                      <li key={s}>
                        <Cross />
                        <span>
                          <Md text={s} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        )}

        {/* ===== FAQ ===== (id="faq" = měření faq_open v components/Analytics.tsx) */}
        <section id="faq" className={styles.section}>
          <div className={`${styles.inner} ${styles.faqInner}`}>
            <h2 className={styles.h2}>Časté otázky</h2>
            <div className={styles.faqList}>
              {l.faq.map((f) => (
                <details key={f.q} className={styles.faq}>
                  <summary className={styles.faqSummary}>
                    {f.q}
                    <span className={styles.faqChevron} aria-hidden="true">
                      ⌄
                    </span>
                  </summary>
                  <p className={styles.faqBody}>
                    <Md text={f.a} />
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ===== SOUVISEJÍCÍ ===== */}
        {(relatedLandings.length > 0 || relatedPosts.length > 0) && (
          <section className={`${styles.section} ${styles.sectionCompact}`}>
            <div className={styles.inner}>
              {relatedLandings.length > 0 && (
                <nav aria-label="Související služby" className={styles.related}>
                  <h2 className={styles.h3}>Související služby</h2>
                  <div className={styles.relatedGrid}>
                    {relatedLandings.map((r) => (
                      <Link key={r.slug} href={`/${r.slug}/`} className={styles.relatedCard}>
                        <strong>{r.navTitle}</strong>
                        <span>{shorten(r.lead, 120)}</span>
                        <span className={styles.relatedMore}>Více o službě →</span>
                      </Link>
                    ))}
                  </div>
                </nav>
              )}
              {relatedPosts.length > 0 && (
                <nav aria-label="Články k tématu" className={styles.related}>
                  <h2 className={styles.h3}>Články k tématu</h2>
                  <div className={styles.relatedGrid}>
                    {relatedPosts.map((p) => (
                      <Link key={p.slug} href={`/blog/${p.slug}/`} className={styles.relatedCard}>
                        <span className={styles.relatedMeta}>{p.category}</span>
                        <strong>{p.title}</strong>
                        <span className={styles.relatedMore}>Číst článek →</span>
                      </Link>
                    ))}
                  </div>
                </nav>
              )}
            </div>
          </section>
        )}

        {/* ===== CTA ===== */}
        <section className="wrap wrapTight" style={{ paddingBottom: 112 }} data-track-location="final_cta">
          <div className="ctaBand" data-hide-cta-bar>
            <div>
              <h2 className="ctaTitle">{l.cta.title}</h2>
              <p className="ctaBody">
                <Md text={l.cta.body} />
              </p>
              <p className={styles.ctaContact}>
                <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
                <span aria-hidden="true">·</span>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </p>
            </div>
            <div className="ctaActions">
              <Link href={contactHref} className="btn btnDark">
                {l.cta.button}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
