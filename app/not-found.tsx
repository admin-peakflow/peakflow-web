import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { contact } from "@/lib/site";
import styles from "./subpage.module.css";

export const metadata: Metadata = {
  title: "Stránka nenalezena",
  description:
    "Tahle stránka na peakflow.cz neexistuje nebo se přesunula. Pokračujte na úvod, Second Brain, služby, reference, blog nebo kontakt.",
  robots: { index: false, follow: true },
};

const NEXT = [
  { href: "/#second-brain", label: "Second Brain" },
  { href: "/sluzby/", label: "Služby" },
  { href: "/reference/", label: "Reference" },
  { href: "/blog/", label: "Blog" },
  { href: "/kontakt/", label: "Kontakt" },
];

/** Vlastní 404 (dřív výchozí anglická stránka Next.js bez hlavičky a cesty zpět). */
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <p className={styles.notFoundCode}>Chyba 404</p>
            <h1 className={styles.h1}>Tahle stránka tu není</h1>
            <p className={styles.heroLead}>
              Odkaz je možná starý nebo v něm je překlep. Pokračujte na úvodní stránku nebo
              tam, kam jste mířili. Když nic z toho nesedí, napište na{" "}
              <a href={`mailto:${contact.email}`}>{contact.email}</a>.
            </p>
            <div className={styles.notFoundActions}>
              <Link href="/" className="btn btnPrimary">
                Na úvodní stránku
              </Link>
              <nav aria-label="Kam dál" className={styles.notFoundLinks}>
                {NEXT.map((l) => (
                  <Link key={l.href} href={l.href}>
                    {l.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
