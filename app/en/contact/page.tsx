import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ContactForm } from "@/components/ContactForm";
import { contact, site } from "@/lib/site";
import { langAlternates } from "@/lib/i18n";
import styles from "../../kontakt/page.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Show us one process that slows you down. In 30 minutes we will tell you whether and how to automate it. No sales deck, no commitment.",
  alternates: langAlternates("/kontakt/", "en"),
  openGraph: { locale: "en_GB" },
};

const TIMELINE = [
  ["Within 3 days", "A summary of the call and a rough proposal of what makes sense."],
  ["Within 1 week", "A priced offer: an opportunity map, or the first build stage straight away."],
  ["Within 2 weeks", "Work starts."],
];

export default function EnContactPage() {
  return (
    <div className={styles.page}>
      <SiteHeader active="kontakt" lang="en" />

      <section className={styles.main}>
        <div className={styles.intro}>
          <p className="eyebrow">Contact</p>
          <h1 className={styles.h1}>Show us one process.</h1>
          <p className={styles.lead}>
            30 minutes online. We go through what slows you down and tell you whether it is worth
            automating and where to start. No sales deck, no commitment. We work in English and
            Czech.
          </p>

          {contact.bookingUrl && (
            <div className={styles.bookingCard}>
              <strong className={styles.bookingTitle}>Pick a time directly</strong>
              <span className={styles.bookingBody}>
                30 minutes online. The confirmation and the call link arrive by email.
              </span>
              <a
                href={contact.bookingUrl}
                className={`btn btnPrimary ${styles.booking}`}
                target="_blank"
                rel="noopener"
                data-contact-method="booking"
              >
                Choose a time in the calendar →
              </a>
            </div>
          )}
        </div>

        <div className={styles.formCol}>
          {contact.bookingUrl && (
            <p className={styles.formAlt}>Prefer to write? We reply within 2 business days.</p>
          )}
          <ContactForm lang="en" source="kontakt-en" />
        </div>

        <div className={styles.details}>
          <ol className={styles.timeline}>
            {TIMELINE.map(([title, body], i) => (
              <li key={title} className={styles.timelineItem}>
                <span
                  className={`${styles.timelineNum} ${
                    i === TIMELINE.length - 1 ? styles.timelineNumFinal : ""
                  }`}
                >
                  {i + 1}
                </span>
                <div>
                  <strong className={styles.timelineTitle}>{title}</strong>
                  <span className={styles.timelineBody}>{body}</span>
                </div>
              </li>
            ))}
          </ol>

          <div className={styles.vcard}>
            <strong>{site.legalName}</strong>
            <span>{site.address}, Czech Republic</span>
            <span>
              Company ID {site.ico} · VAT {site.dic}
            </span>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
            <a href={`${site.url}/en/`}>PeakFlow.cz</a>
          </div>
        </div>
      </section>

      <SiteFooter lang="en" />
    </div>
  );
}
