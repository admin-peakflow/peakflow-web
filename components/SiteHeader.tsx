import Link from "next/link";
import { site } from "@/lib/site";
import type { Lang } from "@/lib/i18n";
import { LangSwitch } from "./LangSwitch";
import styles from "./SiteHeader.module.css";

type Page = "home" | "sluzby" | "reference" | "o-nas" | "weby" | "kontakt";

const LINKS: Record<Lang, { href: string; label: string; page: Page }[]> = {
  cs: [
    { href: "/sluzby/", label: "Služby", page: "sluzby" },
    { href: "/reference/", label: "Reference", page: "reference" },
    { href: "/o-nas/", label: "O nás", page: "o-nas" },
    { href: "/kontakt/", label: "Kontakt", page: "kontakt" },
  ],
  // Anglicky jsou jen Úvod, Služby a Kontakt (PF-1011).
  en: [
    { href: "/en/services/", label: "Services", page: "sluzby" },
    { href: "/en/contact/", label: "Contact", page: "kontakt" },
  ],
};

const T = {
  cs: { home: "/", brain: "/#second-brain", contact: "/kontakt/", cta: "Domluvit 30 minut", nav: "Hlavní navigace", menu: "Otevřít menu" },
  en: { home: "/en/", brain: "/en/#second-brain", contact: "/en/contact/", cta: "Book 30 minutes", nav: "Main navigation", menu: "Open menu" },
};

/**
 * The prototype carried two different navs (Home was trimmed to 4 links + CTA
 * in the last design pass, the sub-pages still had the older 5-link version).
 * We ship the trimmed one everywhere — it was the more recent decision.
 *
 * Below 760px the inline row is replaced by a <details> dropdown: four Czech
 * labels plus a CTA wrap onto three lines otherwise. No JS needed.
 *
 * Přepínač CZ/EN je vidět na desktopu i v mobilním menu (PF-1011).
 */
export function SiteHeader({ active = "home", lang = "cs" }: { active?: Page; lang?: Lang }) {
  const t = T[lang];
  // Hlavní produkt má v navigaci první místo (2026-12-11).
  const product = (
    <Link key="second-brain" href={t.brain} className={`${styles.link} ${styles.product}`}>
      Second Brain
    </Link>
  );
  const links = LINKS[lang].map((link) => (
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
        <Link href={t.home} className={styles.brand}>
          <span className={styles.mark} aria-hidden="true">
            P
          </span>
          <span className={styles.wordmark}>{site.name}</span>
        </Link>

        <nav className={styles.navDesktop} aria-label={t.nav}>
          {product}
          {links}
          <LangSwitch className={styles.link} />
          {/* On the contact page the CTA would just link to itself. */}
          {active !== "kontakt" && (
            <Link href={t.contact} className={styles.cta} data-cta>
              {t.cta}
            </Link>
          )}
        </nav>

        <details className={styles.mobileNav}>
          <summary className={styles.burger} aria-label={t.menu}>
            <span className={styles.burgerBars} aria-hidden="true" />
          </summary>
          <nav className={styles.mobilePanel} aria-label={t.nav}>
            {product}
            {links}
            <LangSwitch className={styles.link} />
            {active !== "kontakt" && (
              <Link href={t.contact} className={styles.cta} data-cta>
                {t.cta}
              </Link>
            )}
          </nav>
        </details>
      </div>
    </header>
  );
}
