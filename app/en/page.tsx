import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { EnCta } from "@/components/EnCta";
import { langAlternates } from "@/lib/i18n";
import { site } from "@/lib/site";
import styles from "../subpage.module.css";

/*
 * Anglický úvod (PF-1011). Vlastní text pro zahraničního B2B čtenáře, ne
 * překlad české homepage: kratší, bez českých reálií (Raynet, dotace, IČO)
 * a bez referencí, ke kterým nemáme anglický souhlas klienta.
 * Texty čekají na schválení Tomášem a Jirkou.
 */
export const metadata: Metadata = {
  title: { absolute: `${site.name} Second Brain — AI that knows your company` },
  description:
    "PeakFlow Second Brain connects your ERP, CRM, accounting and documents into one layer your team can ask in plain language. It writes back only after a person approves. We also build custom ERP and automations.",
  alternates: langAlternates("/", "en"),
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: site.name,
    title: `${site.name} Second Brain — AI that knows your company`,
    url: `${site.url}/en/`,
  },
};

const PROBLEMS = [
  ["Reports arrive late.", "Numbers from different systems are stitched together by hand. By the time they are ready, the decision has often been made without them."],
  ["Know-how lives in people’s heads.", "How a figure is calculated and why something was decided is known to a few people. When they leave, it leaves with them."],
  ["Problems surface too late.", "A delayed delivery, a quote about to expire, a budget overrun. Anyone could have seen it; nobody was watching."],
  ["AI stays stuck in a chat window.", "People paste spreadsheets into ChatGPT and copy the answer back. It helps individuals, not the company."],
];

const HOW = [
  ["Ask in plain language", "In a tool your team already uses, on desktop or phone."],
  ["It reads your systems", "Every answer shows where it came from and how fresh the data is."],
  ["It answers and prepares the work", "A briefing, an email, a CRM task. Done, not just suggested."],
  ["It asks before it writes", "It shows exactly what will change and where. Nothing changes without your approval."],
];

const STEPS = [
  ["1. Discovery and map", "We learn how the company runs, its systems and key people. We pick where to start, write test questions with you and give you a fixed price."],
  ["2. Foundation and first agents", "We connect the key systems, capture rules and know-how, and launch 2–3 agents. They start read-only; writing is added once verified."],
  ["3. Rollout", "More teams and workflows, based on what real use shows. We run it for you, or hand it over to your IT."],
];

export default function EnHomePage() {
  return (
    <>
      <SiteHeader active="home" lang="en" />

      <main>
        <section className={styles.hero} data-track-location="hero" data-hide-cta-bar>
          <div className={styles.heroInner}>
            <p className="eyebrow">PeakFlow Second Brain</p>
            <h1 className={styles.h1}>AI that knows your company.</h1>
            <p className={styles.heroLead}>
              Second Brain connects your ERP, CRM, accounting, email and documents into one layer
              your team can simply ask. Answers come with sources. Nothing is written back to your
              systems until a person approves it.
            </p>
            <p style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
              <Link href="/en/contact/" className="btn btnPrimary" data-cta>
                Book a 30-minute call
              </Link>
              <Link href="/en/services/" className="btn btnLight">
                What we build
              </Link>
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.inner}>
            <h2 className={styles.h2}>Your company has the information. It just doesn’t reach the right person in time.</h2>
            <ul className={styles.principles}>
              {PROBLEMS.map(([title, body]) => (
                <li key={title}>
                  <h3 className={styles.principleTitle}>{title}</h3>
                  <p className={styles.principleBody}>{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`${styles.section} ${styles.sectionWhite}`} id="second-brain">
          <div className={styles.inner}>
            <h2 className={styles.h2}>One layer on top of the systems you already have.</h2>
            <p className={styles.lead}>
              Second Brain sits between your people and your systems. It knows what your numbers
              mean, who may see what, and what may be written where. Your systems stay as they are.
            </p>
            <ul className={styles.principles}>
              {HOW.map(([title, body]) => (
                <li key={title}>
                  <h3 className={styles.principleTitle}>{title}</h3>
                  <p className={styles.principleBody}>{body}</p>
                </li>
              ))}
            </ul>
            <p className={styles.lead}>
              Agents watch what nobody watches today: invoices matched against orders and delivery
              notes, shipments at risk of arriving late, spending against budget. Each agent has an
              owner, a clear scope and test questions. One dashboard shows what the agents are doing,
              what waits for approval and what the models cost.
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.inner}>
            <h2 className={styles.h2}>How we work</h2>
            <ul className={styles.principles}>
              {STEPS.map(([title, body]) => (
                <li key={title}>
                  <h3 className={styles.principleTitle}>{title}</h3>
                  <p className={styles.principleBody}>{body}</p>
                </li>
              ))}
            </ul>
            <p className={styles.lead}>
              <strong>Done means proven, not promised.</strong> Before we hand anything over it passes
              an automated check, including test questions from your own day-to-day work. If the check
              fails, we don’t hand it over.
            </p>
            <p className={styles.lead}>
              Your data stays in accounts you own, processing stays in the EU, and we are not tied to
              one AI vendor: we pick models from Anthropic, OpenAI, Google or Mistral per task and can
              swap them when terms or prices change.
            </p>
          </div>
        </section>

        <EnCta />
      </main>

      <SiteFooter lang="en" />
    </>
  );
}
