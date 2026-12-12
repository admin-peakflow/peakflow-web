import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { EnCta } from "@/components/EnCta";
import { langAlternates } from "@/lib/i18n";
import styles from "../../subpage.module.css";

/* Anglické Služby (PF-1011). Raynet je česká značka CRM — anglicky jen jako „your CRM“. */
export const metadata: Metadata = {
  title: "Services",
  description:
    "Second Brain, custom ERP, sales and back-office automation, AI assistants and data reporting. We connect to what you already use and hand over only after an automated check.",
  alternates: langAlternates("/sluzby/", "en"),
  openGraph: { locale: "en_GB" },
};

const SERVICES = [
  {
    title: "Custom ERP and internal systems",
    body: "One system for sales, stock, production, field work and invoicing, built around how your company actually works. Delivered in stages, so you use the first part before the whole is finished. No per-user licences; the code and the data belong to you.",
  },
  {
    title: "Sales and back-office automation",
    body: "Automations on top of your CRM that take over the routine of a role: logging emails and calls, reminding the next step, extracting invoices and orders from PDFs and matching them, enriching company records from public sources.",
  },
  {
    title: "AI assistants and chatbots",
    body: "A website chatbot that answers customers and creates the lead in your CRM. An internal assistant that knows your documents, price lists and procedures. It learns under supervision: it proposes new knowledge, a person approves it.",
  },
  {
    title: "Data and reporting",
    body: "We bring data from ERP, e-shop, CRM and accounting into one place, clean it and build dashboards management trusts. Fresh every morning, no manual work. Typically Python, SQL, Google BigQuery and Looker Studio.",
  },
];

export default function EnServicesPage() {
  return (
    <>
      <SiteHeader active="sluzby" lang="en" />

      <main>
        <section className={styles.hero} data-track-location="hero">
          <div className={styles.heroInner}>
            <h1 className={styles.h1}>What we build</h1>
            <p className={styles.heroLead}>
              Four services that are usually combined. We always connect to what you already have and
              start with whatever gives you the most time back.
            </p>
          </div>
        </section>

        <section className={`${styles.section} ${styles.sectionWhite}`}>
          <div className={styles.inner}>
            <h2 className={styles.h2}>PeakFlow Second Brain</h2>
            <p className={styles.lead}>
              The layer on top of everything below: AI that knows your company. It connects ERP, CRM,
              accounting and documents, agents keep an eye on operations, and nothing is written to
              your systems without approval. <Link href="/en/#second-brain">How it works →</Link>
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.inner}>
            <ul className={styles.rows}>
              {SERVICES.map((s) => (
                <li key={s.title} className={styles.row}>
                  <div>
                    <h2 className={styles.rowTitle}>{s.title}</h2>
                    <p className={styles.rowBody}>{s.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className={styles.lead}>
              Tools are chosen per task: Claude, GPT or Gemini (swappable at any time), Make, n8n,
              Google Apps Script, Cloudflare Workers, Supabase. Hosting runs in accounts you own.
            </p>
          </div>
        </section>

        <EnCta />
      </main>

      <SiteFooter lang="en" />
    </>
  );
}
