import Link from "next/link";
import { APPS, type App } from "@/lib/apps";
import styles from "./Apps.module.css";

/*
 * Aplikace v provozu: příběh „Dřív → V aplikaci → Co s tím dělá AI“.
 * Obrazovky jsou skutečné, z ukázkové verze s vymyšlenými daty:
 * PackLabsApp z manuálu pro zaměstnance (780 × 1688, 2×), DreamyApp
 * z lokálního dema se seed daty (2026-11-20). Nikdy ne z ostrého provozu,
 * tam jsou údaje zaměstnanců a zákazníků. Karty AI jsou ukázka s
 * vymyšlenými daty, procesy za nimi běží (zdroje v lib/apps.ts).
 */

const PHONES = [
  { src: "/aplikace/packlabsapp-v2-dnes.webp", alt: "PackLabsApp: obrazovka Dnes s docházkou, zápisem práce, školením a kontrolami" },
  { src: "/aplikace/packlabsapp-v2-souhrn.webp", alt: "PackLabsApp: souhrn zápisu práce s produktem, počtem kusů, LOT a BBE" },
  { src: "/aplikace/packlabsapp-v2-kontroly.webp", alt: "PackLabsApp: kontroly sanitace, lapačů škůdců a teploty ve skladu" },
];

const SCREENS = [
  { src: "/aplikace/dreamyapp-plan.webp", alt: "DreamyApp: týdenní plán přeprav s kartami požadavků" },
  { src: "/aplikace/dreamyapp-crm.webp", alt: "DreamyApp: CRM, můj den obchodníka s úkoly a schůzkami" },
];

function Check() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Phones() {
  return (
    <div className={styles.phones}>
      {PHONES.map((p, i) => (
        <div key={p.src} className={`${styles.phone} ${i === 1 ? styles.phoneMid : styles.phoneSide}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.src} alt={p.alt} width={390} height={844} loading="lazy" decoding="async" />
        </div>
      ))}
    </div>
  );
}

/* Co AI udělá s fotkou štítku (ukázka, data z ukázkové obrazovky). */
function AiLabelCard() {
  return (
    <figure className={styles.aiCard}>
      <figcaption className={styles.aiHead}>
        <span className={styles.aiBadge}>AI</span>
        <span>Evidence výroby · každý večer</span>
        <span className={styles.aiSample}>ukázka</span>
      </figcaption>
      <div className={styles.aiFlow}>
        <span className={styles.label} aria-hidden="true">
          <i />
          <i />
          <i />
          <b />
        </span>
        <span className={styles.aiArrow} aria-hidden="true">→</span>
        <dl className={styles.aiFields}>
          <div><dt>Produkt</dt><dd>Panko 35 g</dd></div>
          <div><dt>Kusy</dt><dd>600</dd></div>
          <div><dt>LOT</dt><dd>081126</dd></div>
          <div><dt>BBE</dt><dd>02.08.27</dd></div>
        </dl>
      </div>
      <p className={styles.aiDone}>
        <Check />
        Z fotky štítku zapsáno do evidence
      </p>
    </figure>
  );
}

/* Co Claude udělá přes konektor DreamyApp (ukázka podle dokumentace). */
function AiClaudeCard() {
  return (
    <figure className={`${styles.aiCard} ${styles.aiCardRight}`}>
      <figcaption className={styles.aiHead}>
        <span className={styles.aiBadge}>AI</span>
        <span>Claude v DreamyApp</span>
        <span className={styles.aiSample}>ukázka</span>
      </figcaption>
      <p className={styles.aiAsk}>
        Zapiš hovor s hotelem, chtějí 20 matrací 90×200. Pošli jim nabídku a připomeň mi to ve čtvrtek.
      </p>
      <ul className={styles.aiSteps}>
        <li><Check />Hovor zapsaný k firmě</li>
        <li><Check />Nabídka na 20 matrací připravená</li>
        <li><Check />Úkol na čtvrtek</li>
      </ul>
      <p className={styles.aiNote}>Zapíše až po potvrzení. V historii je vidět, co šlo přes Clauda.</p>
    </figure>
  );
}

function DreamyScreens() {
  return (
    <div className={styles.screens}>
      {SCREENS.map((sc, i) => (
        <div key={sc.src} className={`${styles.screen} ${styles[`screen${i}`]}`}>
          <span className={styles.screenBar} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={sc.src} alt={sc.alt} width={1200} height={750} loading="lazy" decoding="async" />
        </div>
      ))}
      <AiClaudeCard />
    </div>
  );
}

function Story({ app }: { app: App }) {
  const s = app.story;
  return (
    <ol className={styles.story}>
      <li className={`${styles.step} ${styles.stepBefore}`}>
        <span className={styles.stepLabel}>Dřív</span>
        <p>{s.before}</p>
      </li>
      <li className={`${styles.step} ${styles.stepNow}`}>
        <span className={styles.stepLabel}>V aplikaci</span>
        <p>{s.now}</p>
      </li>
      <li className={`${styles.step} ${styles.stepAi}`}>
        <span className={styles.stepLabel}>
          Co s tím dělá AI
          <em className={styles.aiStatus}>{s.aiStatus}</em>
        </span>
        <ul className={styles.aiList}>
          {s.ai.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </li>
    </ol>
  );
}

export function Apps() {
  return (
    <div className={styles.list}>
      {APPS.map((app, i) => (
        <article key={app.id} id={app.id} className={`${styles.app} ${i % 2 ? styles.appAlt : ""}`}>
          <div className={styles.copy}>
            <div className={styles.meta}>
              <span className={styles.name}>{app.name}</span>
              <span className={styles.status}>
                <i aria-hidden="true" />
                {app.status}
              </span>
            </div>
            <h3 className={styles.title}>{app.title}</h3>
            <p className={styles.client}>{app.client}</p>
            <Story app={app} />
            <p className={styles.stack}>{app.stack}</p>
            {app.caseLink && (
              <Link href={app.caseLink.href} className={styles.caseLink} data-track-select="reference-dreamy">
                {app.caseLink.text}
                <span>Case study →</span>
              </Link>
            )}
          </div>
          <div className={styles.visual}>
            {app.id === "packlabsapp" ? (
              <div className={styles.phoneStage}>
                <Phones />
                <AiLabelCard />
              </div>
            ) : (
              <DreamyScreens />
            )}
            <p className={styles.caption}>Obrazovky z ukázkové verze aplikace, data jsou vymyšlená.</p>
          </div>
        </article>
      ))}
    </div>
  );
}
