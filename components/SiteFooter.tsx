import Link from "next/link";
import { contact, site } from "@/lib/site";
import styles from "./SiteFooter.module.css";

const year = 2026;

/** Otevře předvolby cookie lišty — `data-cc` naváže vanilla-cookieconsent. */
function CookieSettingsLink() {
  return (
    <button type="button" data-cc="show-preferencesModal" className={styles.cookieLink}>
      Nastavení cookies
    </button>
  );
}

/** Anglická patička (PF-1011): jen stránky, které anglicky existují. */
function EnFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.compact}>
        <span>© {year} {site.legalName}</span>
        <div className={styles.compactLinks}>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
          <Link href="/en/">Home</Link>
          <Link href="/en/#second-brain">Second Brain</Link>
          <Link href="/en/services/">Services</Link>
          <Link href="/en/contact/">Contact</Link>
          <button type="button" data-cc="show-preferencesModal" className={styles.cookieLink}>
            Cookie settings
          </button>
        </div>
      </div>
    </footer>
  );
}

/** Home uses the three-column footer; sub-pages use the single-row one. */
export function SiteFooter({
  variant = "compact",
  lang = "cs",
}: {
  variant?: "full" | "compact";
  lang?: "cs" | "en";
}) {
  if (lang === "en") return <EnFooter />;
  if (variant === "compact") {
    return (
      <footer className={styles.footer}>
        <div className={styles.compact}>
          <span>© {year} {site.legalName}</span>
          <div className={styles.compactLinks}>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
            <Link href="/">Domů</Link>
            <Link href="/#second-brain">Second Brain</Link>
            <Link href="/sluzby/">Služby</Link>
            <Link href="/reference/">Reference</Link>
            <Link href="/weby/">Weby</Link>
            <Link href="/o-nas/">O nás</Link>
            <Link href="/kontakt/">Kontakt</Link>
            <Link href="/katalog/">Katalog automatizací</Link>
            <Link href="/blog/">Blog</Link>
            <CookieSettingsLink />
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div>
          <div className={styles.brandRow}>
            <span className={styles.mark} aria-hidden="true">P</span>
            <span className={styles.wordmark}>{site.legalName}</span>
          </div>
          <p className={styles.blurb}>{site.description.split(".")[0]}.</p>
        </div>
        <div className={styles.col}>
          <strong className={styles.colTitle}>Navigace</strong>
          <Link href="/#second-brain">Second Brain</Link>
          <Link href="/sluzby/">Služby</Link>
          <Link href="/reference/">Reference</Link>
          <Link href="/weby/">Weby, které jsme postavili</Link>
          <Link href="/#postup">Jak pracujeme</Link>
          <Link href="/katalog/">Katalog 15 automatizací (PDF)</Link>
          <Link href="/blog/">Blog</Link>
          <Link href="/o-nas/">O nás</Link>
          <Link href="/kontakt/">Kontakt</Link>
        </div>
        <div className={styles.col}>
          <strong className={styles.colTitle}>Kontakt</strong>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
          <a href={site.url}>PeakFlow.cz</a>
        </div>
      </div>
      <div className={styles.copyright}>
        © {year} {site.legalName} · <CookieSettingsLink />
      </div>
    </footer>
  );
}
