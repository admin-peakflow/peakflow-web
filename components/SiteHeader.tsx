import Link from "next/link";
import { site } from "@/lib/site";
import styles from "./SiteHeader.module.css";

type Page = "home" | "sluzby" | "reference" | "o-nas" | "weby" | "kontakt";

const LINKS = [
  { href: "/sluzby/", label: "Služby", page: "sluzby" as Page },
  { href: "/reference/", label: "Reference", page: "reference" as Page },
  { href: "/o-nas/", label: "O nás", page: "o-nas" as Page },
  { href: "/kontakt/", label: "Kontakt", page: "kontakt" as Page },
];

/**
 * The prototype carried two different navs (Home was trimmed to 4 links + CTA
 * in the last design pass, the sub-pages still had the older 5-link version).
 * We ship the trimmed one everywhere — it was the more recent decision.
 *
 * Below 760px the inline row is replaced by a <details> dropdown: four Czech
 * labels plus a CTA wrap onto three lines otherwise. No JS needed.
 */
export function SiteHeader({ active = "home" }: { active?: Page }) {
  // Hlavní produkt má v navigaci první místo (2026-12-11).
  const product = (
    <Link key="second-brain" href="/#second-brain" className={`${styles.link} ${styles.product}`}>
      Second Brain
    </Link>
  );
  const links = LINKS.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      className={link.page === active || (active === "weby" && link.page === "reference") ? styles.linkActive : styles.link}
      aria-current={link.page === active ? "page" : undefined}
    >
      {link.label}
    </Link>
  ));

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand}>
          <span className={styles.mark} aria-hidden="true">
            P
          </span>
          <span className={styles.wordmark}>{site.name}</span>
        </Link>

        <nav className={styles.navDesktop} aria-label="Hlavní navigace">
          {product}
          {links}
          {/* On the contact page the CTA would just link to itself. */}
          {active !== "kontakt" && (
            <Link href="/kontakt/" className={styles.cta} data-cta>
              Domluvit 30 minut
            </Link>
          )}
        </nav>

        <details className={styles.mobileNav}>
          <summary className={styles.burger} aria-label="Otevřít menu">
            <span className={styles.burgerBars} aria-hidden="true" />
          </summary>
          <nav className={styles.mobilePanel} aria-label="Hlavní navigace">
            {product}
            {links}
            {active !== "kontakt" && (
              <Link href="/kontakt/" className={styles.cta} data-cta>
                Domluvit 30 minut
              </Link>
            )}
          </nav>
        </details>
      </div>
    </header>
  );
}
