import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ReferenceFilter } from "@/components/ReferenceFilter";
import { AutoScrollShots } from "@/components/AutoScrollShots";
import { ReferenceCard } from "@/components/landing/sections/References";
import { getAllReferences, isNumberAllowed, isUsableReference, type ReferenceCategory } from "@/lib/references";
import styles from "./page.module.css";

/**
 * /reference/ z knihovny referencí (content/reference/library.json).
 * Karty s obrázkem a čísly, filtr podle kategorie. Štítky stavu se nezobrazují
 * (pokyn majitele 15. 12. 2026), poptávky a stažené reference se nevypisují.
 */

export const metadata: Metadata = {
  title: "Reference: aplikace, data a weby s čísly",
  description:
    "Reference PeakFlow: DreamyApp, vlastní CRM ECOTERMu, PackLabsApp, hlídač účetnictví a weby FS Composites, Foller či Grig. U každé čísla, která můžeme doložit.",
  alternates: { canonical: "/reference/" },
};

const CATEGORIES: { value: ReferenceCategory; label: string }[] = [
  { value: "aplikace", label: "Aplikace" },
  { value: "data", label: "Data" },
  { value: "weby", label: "Weby" },
  { value: "ai", label: "AI" },
];

export default function ReferencePage() {
  const refs = getAllReferences().filter((r) => r.showOnReferencePage && isUsableReference(r));
  const options = [
    { value: "vse", label: "Vše", count: refs.length },
    ...CATEGORIES.map((c) => ({ ...c, count: refs.filter((r) => r.category === c.value).length })).filter((c) => c.count > 0),
  ];

  return (
    <>
      <SiteHeader active="reference" />

      <main data-accent="teal">
        <section className={styles.hero} data-track-location="hero">
          <div className={styles.heroInner}>
            <h1 className={styles.h1}>Reference</h1>
            <p className={styles.lead}>
              Aplikace, přehledy z dat a weby pro firmy, které můžeme jmenovat, a u každé čísla,
              která umíme doložit. Obrazovky aplikací jsou z ukázkové verze s vymyšlenými daty,
              weby jsou skutečné.
            </p>
            <ReferenceFilter
              targetId="reference-grid"
              options={options}
              className={styles.filter}
              buttonClassName={styles.filterBtn}
            />
          </div>
        </section>

        <section className={styles.section}>
          <div id="reference-grid" className={styles.grid} data-filter="vse">
            {refs.map((r) => {
              const numbers = r.numbers.filter(isNumberAllowed).slice(0, 3).map((n) => `${r.key}.${n.id}`);
              return (
                <div key={r.key} data-cat={r.category} className={styles.cell}>
                  <ReferenceCard r={r} numbers={numbers} image={r.images[0]?.src} />
                </div>
              );
            })}
          </div>
          <p className={styles.more}>
            <Link href="/weby/">Všechny weby s ukázkami a case studies →</Link>
          </p>
        </section>

        <section className="wrap wrapTight" style={{ paddingBottom: 112 }} data-track-location="final_cta">
          <div className="ctaBand" data-hide-cta-bar>
            <div>
              <h2 className="ctaTitle">Chcete být na tomhle seznamu?</h2>
              <p className="ctaBody">
                Ukažte nám jeden proces, který vás zdržuje. Za 30 minut řekneme, jestli
                a jak ho zautomatizovat.
              </p>
            </div>
            <div className="ctaActions">
              <Link href="/kontakt/" className="btn btnDark">
                Domluvit 30 minut
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <AutoScrollShots />
    </>
  );
}
