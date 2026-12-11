import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { RoiCalculator } from "@/components/home/RoiCalculator";
import { Bento } from "@/components/home/Bento";
import { Apps } from "@/components/home/Apps";
import { LogoMarquee } from "@/components/home/LogoMarquee";
import { BrainDemo } from "@/components/home/BrainDemo";
import { ControlRoom } from "@/components/home/ControlRoom";
import { SystemsGrid } from "@/components/home/SystemsGrid";
import { PlayOnView } from "@/components/PlayOnView";
import { AutoScrollShots } from "@/components/AutoScrollShots";
import { LeadMagnetForm } from "@/components/LeadMagnetForm";
import { CatalogCover } from "@/components/CatalogCover";
import { CASES } from "@/lib/cases";
import { RUNNING } from "@/lib/running";
import { BRAIN_CTA, MAIN_CTA, contact, magnet } from "@/lib/site";
import styles from "./page.module.css";

/*
 * Homepage, verze 2026-12-11: hlavní produkt je PeakFlow Second Brain.
 * Všechny texty jsou v konstantách tady nahoře. Služby (dlaždice s ukázkami)
 * jsou v components/home/Bento.tsx, „Co právě běží“ v lib/running.ts,
 * systémy v lib/systems.ts (generované).
 *
 * Pravidlo pro reference: na web jen to, co běží a je doložené. Žádné citace,
 * hvězdičky ani čísla bez podkladu. Jména klientů až s jejich souhlasem.
 * Ukázky produktu jsou na fiktivních datech a jsou tak označené.
 * Neříkáme „AI kolega“, „automatizujeme pozice“, „samoučící“.
 */

const PAINS = [
  {
    role: "Vedení",
    title: "Podklady chodí pozdě.",
    text: "Čísla z různých systémů se skládají ručně. Než jsou hotová, rozhodnutí často padne bez nich.",
    tools: ["Excel", "e‑mail", "účetní"],
  },
  {
    role: "Celá firma",
    title: "Znalosti jsou v hlavách.",
    text: "Jak se co počítá a proč se kdy rozhodlo, ví jen pár lidí. Když odejdou, odejde to s nimi.",
    tools: ["kolegové", "staré e‑maily", "disk"],
  },
  {
    role: "Obchod a provoz",
    title: "Problémy se zjistí pozdě.",
    text: "Zpožděná dodávka, nabídka těsně před vypršením, rozpočet nad plán. Vidět to mohl každý, jen to nikdo nehlídal.",
    tools: ["tabulky", "telefon", "CRM"],
  },
  {
    role: "AI ve firmě",
    title: "AI zůstává u chatu.",
    text: "Lidé kopírují tabulky do chatu a odpověď zase zpátky. Jednotlivcům to pomůže, firmě jako celku ne.",
    tools: ["ChatGPT", "kopírování", "ruční přenos"],
  },
];

const HOW_STEPS = [
  { title: "Ptáte se běžnou řečí", body: "V aplikaci, kterou znáte, na počítači i v mobilu." },
  { title: "Čte z vašich systémů", body: "U každé odpovědi vidíte, odkud pochází a jak je čerstvá." },
  { title: "Odpoví a připraví práci", body: "Podklad, e‑mail, úkol do CRM. Hotové, ne jen poradené." },
  { title: "Než něco zapíše, zeptá se", body: "Ukáže přesně co a kam. Bez vašeho souhlasu se nic nezmění." },
];

type AgentIcon = "doc" | "truck" | "wallet" | "users" | "chart" | "shield";

const AGENTS: {
  icon: AgentIcon;
  name: string;
  text: string;
  reads: string;
  approve: string;
  running: boolean;
}[] = [
  {
    icon: "doc",
    name: "Faktury",
    text: "Spáruje přijaté faktury s objednávkami, dodacími listy a smlouvami. Výjimky vysvětlí a připraví k zaúčtování.",
    reads: "e‑mail, ERP, smlouvy",
    approve: "zaúčtování, reklamace",
    running: false,
  },
  {
    icon: "truck",
    name: "Dodávky",
    text: "Sleduje zásilky podle trasovacích čísel a odhadne, jestli dorazí včas. Ohroženou dodávku nahlásí dřív, i s možnostmi řešení.",
    reads: "dopravci, ERP, sklad",
    approve: "převodky, zprávy zákazníkům",
    running: false,
  },
  {
    icon: "wallet",
    name: "Náklady obchodu",
    text: "Hlídá výdaje proti rozpočtu podle kategorií, klientů a lidí. Najde duplicity, chybějící doklady a cesty bez zápisu.",
    reads: "účetnictví, karty, CRM",
    approve: "výzvy kolegům",
    running: false,
  },
  {
    icon: "users",
    name: "Klienti a CRM",
    text: "Zapisuje e‑maily a hovory k obchodním případům. Na míru přidáme podklad před schůzkou a hlídání klientů, kteří utichli.",
    reads: "Raynet, e‑mail, telefon",
    approve: "zápis do CRM, e‑maily klientům",
    running: true,
  },
  {
    icon: "chart",
    name: "Podklady pro vedení",
    text: "Odpovídá na otázky vedení se zdrojem a chystá pondělní přehled i podklady k rozhodnutí.",
    reads: "datový sklad, ERP, CRM",
    approve: "rozeslání vedení",
    running: false,
  },
  {
    icon: "shield",
    name: "Hlídač dat",
    text: "Kontroluje, že data dorazila celá, napojení běží a náklady drží. Když data nesedí, zastaví agenty dřív, než pošlou špatné číslo.",
    reads: "napojení, testy, náklady",
    approve: "nic, jen hlásí a pozastaví",
    running: false,
  },
];

const ICONS: Record<AgentIcon, React.ReactNode> = {
  doc: (
    <>
      <path d="M7 3h7l5 5v13H7z" />
      <path d="M14 3v5h5M10 13h6M10 17h6" />
    </>
  ),
  truck: (
    <>
      <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" />
      <circle cx="7" cy="18" r="1.8" />
      <circle cx="17" cy="18" r="1.8" />
    </>
  ),
  wallet: (
    <>
      <path d="M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4zM4 7V6a2 2 0 0 1 2-2h10" />
      <circle cx="16" cy="13.5" r="1.3" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0M16 5.2a3 3 0 0 1 0 5.6M17.5 19a4.5 4.5 0 0 0-2.4-4" />
    </>
  ),
  chart: <path d="M3 20h18M6 17v-5M11 17V6M16 17v-8M21 17v-3" />,
  shield: (
    <>
      <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
};

const STEPS = [
  {
    title: "Úvodní rozhovor a mapa",
    time: "zdarma · 1–2 týdny",
    body: "Poznáme firmu, systémy a klíčové lidi. Vybereme, kde začít, sepíšeme testovací otázky a dostanete pevnou cenu.",
  },
  {
    title: "Základ a první agenti",
    time: "první výsledky do 3 měsíců",
    body: "Napojíme klíčové systémy, zapíšeme znalosti a pravidla a nasadíme 2–3 agenty. Nejdřív jen čtou, zápis přidáme po ověření.",
  },
  {
    title: "Celá firma a provoz",
    time: "do roka",
    body: "Další týmy a agendy podle toho, co ukáže používání. Provoz hlídáme my, nebo ho předáme vašemu IT.",
  },
];

/**
 * Veřejné ceny jsou skryté (Tomáš, 2026-11-20). Zpátky je zapne `true`.
 * Sekce #cena pak ukáže ceník nad kalkulačkou úspor.
 */
const SHOW_PRICES = false;

const PRICES = [
  {
    name: "Úvodní hovor",
    price: "Zdarma",
    note: "30 minut",
    body: "Projdeme jeden proces a řekneme vám, jestli se vyplatí ho automatizovat.",
  },
  {
    name: "Mapa příležitostí",
    price: "25 000 Kč",
    note: "odečte se z realizace",
    body: "Seznam automatizací s cenou a návratností. Víte, co dává smysl, ještě než cokoli objednáte.",
  },
  {
    name: "První kolo automatizací",
    price: "od 90 000 Kč",
    note: "2–3 automatizace",
    body: "Věci s největším přínosem, postavené, otestované a předané do provozu.",
  },
  {
    name: "ERP / systém na míru",
    price: "od 600 000 Kč",
    note: "po etapách",
    body: "Systém podle toho, jak firma funguje. Každá etapa má vlastní cenu a termín.",
  },
];

const TEAM = [
  {
    name: "Tomáš Andrlík",
    role: "PeakFlow · obchod, procesy a buildy",
    body: "Zjistí, kde ve firmě utíká čas, a postaví systém, který ho vrátí.",
    photo: "/podpis/tomas-andrlik-panel.jpg",
    initials: "TA",
  },
  {
    name: "Jirka Brtník",
    role: "PeakFlow · data a reporting",
    body: "Datový analytik. Python, SQL, BigQuery a Looker dělá na denní bázi.",
    photo: null,
    initials: "JB",
  },
  {
    name: "Pavel Asmus",
    role: "Partner pro Second Brain",
    body: "Léta vedl projekty automatizace a AI ve velké mezinárodní poradenské společnosti.",
    photo: null,
    initials: "PA",
  },
  {
    name: "Martin Süss",
    role: "Partner pro Second Brain",
    body: "Zaváděl automatizaci a AI pro banky, pojišťovny, výrobu, farmacii a energetiku.",
    photo: null,
    initials: "MS",
  },
];

const FAQS = [
  {
    q: "Máme Copilot nebo ChatGPT. Proč ještě Second Brain?",
    a: "Jsou dobrým začátkem a umíme je využít. Second Brain jim dodá znalost vaší firmy: napojení na ERP, CRM a účetnictví, firemní definice čísel a oprávnění podle role. Odpovědi mají zdroj a do systémů se zapisuje jen po schválení.",
  },
  {
    q: "Kde budou naše data a kdo k nim má přístup?",
    a: "Systémy stavíme tak, aby běžely v účtech, které patří vám (Cloudflare, Google, váš server). Každý vidí jen to, k čemu má oprávnění. AI modelům posíláme jen to, co daná úloha potřebuje, a zpracování držíme v EU.",
  },
  {
    q: "Nahradí to naše lidi?",
    a: "Ne. Převezme rutinu pozice, ne pozici. Lidé schvalují výjimky a dělají práci, kterou za ně systém neudělá: obchod, vztahy s klienty a rozhodování.",
  },
  {
    q: "Co když se AI modely změní nebo zdraží?",
    a: "Nejsme vázaní na jednoho dodavatele. Používáme modely od Anthropicu, OpenAI, Googlu i Mistralu a vybíráme podle úlohy a pravidel pro vaše data. Když se něco změní, model vyměníme a ověříme na stejných testovacích otázkách.",
  },
  {
    q: "Jak dlouho to trvá?",
    a: "Úvodní rozhovor a mapa 1–2 týdny, první výsledky do 3 měsíců, celá firma zhruba do roka. Automatizace a ERP stavíme po etapách a termín každé etapy dostanete v nabídce.",
  },
];

/** Weby, které jsme postavili: skutečné screenshoty a čísla z case studies (lib/cases.ts). */
const SHOWCASE = [
  { slug: "fs-composites", number: 0 },
  { slug: "dreamy", number: 0 },
  { slug: "grig", number: 1 }, // screenshot je grig.sk, tak i číslo za grig.sk
].flatMap(({ slug, number }) => {
  const c = CASES.find((x) => x.slug === slug);
  if (!c) return [];
  const domain = c.domains.find((d) => c.shot.src.includes(`-${d.split(".").pop()}-`)) ?? c.domains[0];
  return [{ ...c, domain, stat: c.numbers[number] ?? c.numbers[0] }];
});

/** Rozpracované systémy (bez webů, ty jsou ve SHOWCASE). */
const SYSTEMS = RUNNING.filter((r) => !r.href);

export default function HomePage() {
  return (
    <>
      <SiteHeader active="home" />

      <main>
        {/* ===== HERO: Second Brain ===== */}
        <section className={styles.hero} data-track-location="hero" data-hide-cta-bar>
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <span className={styles.eyebrow}>
                <i aria-hidden="true" />
                PeakFlow Second Brain
              </span>
              <h1 className={styles.h1}>
                Zeptejte se, zadejte úkol.{" "}
                <span className={styles.h1Muted}>AI, která zná vaši firmu, ho dotáhne.</span>
              </h1>
              <p className={styles.heroLead}>
                <span className={styles.leadStrong}>
                  Second Brain propojí ERP, CRM, účetnictví, e‑maily a dokumenty do jedné vrstvy.
                </span>{" "}
                AI agenti nad ní hlídají, co se ve firmě děje, připraví podklady i další krok
                a do systémů zapíšou jen to, co člověk schválí.
              </p>
              <div className={styles.heroActions}>
                <Link href="/kontakt/" className="btn btnPrimary" data-cta>
                  {BRAIN_CTA}
                </Link>
                <Link href="/#second-brain" className="btn btnLight">
                  Jak to funguje
                </Link>
              </div>
              <ul className={styles.heroChecks}>
                <li>Pracuje v nástrojích, které znáte</li>
                <li>Model si vyberete, klíče jsou vaše</li>
                <li>Data zpracováváme v EU</li>
                <li>Každý zápis schválený a dohledatelný</li>
              </ul>
            </div>

            <div className={styles.heroVisual}>
              <BrainDemo />
            </div>
          </div>
        </section>

        <LogoMarquee />

        {/* ===== KDE TO DRHNE ===== */}
        <section className={styles.section}>
          <div className={styles.inner}>
            <div className={styles.head}>
              <span className={styles.kicker}>Kde firma ztrácí čas a know‑how</span>
              <h2 className={styles.h2}>Informace firma má. Problém je dostat je včas ke správnému člověku.</h2>
            </div>
            <div className={styles.pains}>
              {PAINS.map((pain) => (
                <div key={pain.role} className={styles.pain}>
                  <span className={styles.painRole}>{pain.role}</span>
                  <h3 className={styles.painTitle}>{pain.title}</h3>
                  <p>{pain.text}</p>
                  <ul className={styles.painTools} aria-label="Dnes to řeší přes">
                    {pain.tools.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== JAK SECOND BRAIN FUNGUJE ===== */}
        <section id="second-brain" className={`${styles.section} ${styles.sectionGlass}`}>
          <div className={styles.inner}>
            <div className={styles.head}>
              <span className={styles.kicker}>Jak Second Brain funguje</span>
              <h2 className={styles.h2}>Jedna vrstva nad systémy, které už máte.</h2>
              <p className={styles.lead}>
                <span className={styles.leadStrong}>Second Brain sedí mezi lidmi a vašimi systémy.</span>{" "}
                Zná firemní pojmy, postupy i dřívější rozhodnutí, hlídá, kdo se ptá a co smí vidět,
                a čte živě ze systémů, které už používáte. Nic z toho nemusíte měnit.
              </p>
            </div>

            <div className="sb-layers" aria-label="Second Brain ve třech vrstvách">
              <div className="sb-layer">
                <h3>Vaši lidé</h3>
                <p>Ptají se tam, kde pracují.</p>
                <ul>
                  <li>ChatGPT nebo Claude</li>
                  <li>Teams</li>
                  <li>Outlook</li>
                  <li>mobil</li>
                </ul>
              </div>
              <span className="sb-wire" aria-hidden="true" />
              <div className="sb-layer core">
                <h3>Second Brain</h3>
                <p>Ví, co čísla znamenají, kdo co smí vidět a co se smí zapsat.</p>
                <ul>
                  <li>znalosti firmy</li>
                  <li>oprávnění podle role</li>
                  <li>napojení na systémy</li>
                  <li>schvalování</li>
                  <li>auditní záznam</li>
                </ul>
              </div>
              <span className="sb-wire" aria-hidden="true" />
              <div className="sb-layer">
                <h3>Vaše systémy</h3>
                <p>Zůstávají, jak jsou.</p>
                <ul>
                  <li>ERP</li>
                  <li>Raynet CRM</li>
                  <li>účetnictví</li>
                  <li>sklad a doprava</li>
                  <li>e‑mail a dokumenty</li>
                </ul>
              </div>
            </div>

            <ol className="sb-steps4">
              {HOW_STEPS.map((s) => (
                <li key={s.title}>
                  <b>{s.title}</b>
                  <span>{s.body}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ===== AGENTI ===== */}
        <section id="agenti" className={styles.section}>
          <div className={styles.inner}>
            <div className={styles.head}>
              <span className={styles.kicker}>Co Second Brain hlídá za vás</span>
              <h2 className={styles.h2}>Agenti, kteří hlídají to, co dnes nehlídá nikdo.</h2>
              <p className={styles.lead}>
                <span className={styles.leadStrong}>Každý agent má vlastníka, jasný rozsah a testovací otázky.</span>{" "}
                Sám čte, porovnává a upozorňuje. Do systémů zapisuje až po schválení.
              </p>
            </div>
            <div className="sb-agents">
              {AGENTS.map((a) => (
                <article key={a.name} className="sb-agent">
                  <div className="sb-agent-h">
                    <span className="sb-agent-ic" aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        {ICONS[a.icon]}
                      </svg>
                    </span>
                    <h3>{a.name}</h3>
                  </div>
                  <span className={`sb-lbl ${a.running ? "run" : "built"}`}>
                    {a.running ? "Běží dnes" : "Stavíme na míru"}
                  </span>
                  <p>{a.text}</p>
                  <dl>
                    <dt>Čte</dt>
                    <dd>{a.reads}</dd>
                    <dt>Po schválení</dt>
                    <dd>{a.approve}</dd>
                  </dl>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===== ŘÍDICÍ MÍSTNOST ===== */}
        <section id="ridici-mistnost" className={`${styles.section} ${styles.sectionDark}`}>
          <div className={styles.inner}>
            <div className={styles.head}>
              <span className={`${styles.kicker} ${styles.kickerLight}`}>Řídicí místnost</span>
              <h2 className={`${styles.h2} ${styles.h2Light}`}>Vidíte, co agenti dělají. A kolik to stojí.</h2>
              <p className={`${styles.lead} ${styles.leadLight}`}>
                <span className={styles.leadStrong}>Žádná černá skříňka.</span> V jednom přehledu je, co agenti
                právě dělají, co čeká na schválení, jak dopadly testovací otázky a kolik stojí modely.
                Když data nesedí, hlídač agenty zastaví a dá vědět vlastníkovi.
              </p>
            </div>
            <ControlRoom />
            <div className="sb-cr-foot">
              <span className="sb-cr-note">Návrh rozhraní · ilustrativní data</span>
              <a href="https://secondbrain.peakflow.cz/#control" target="_blank" rel="noopener">
                Celá interaktivní ukázka včetně výpadku dat (anglicky)
              </a>
            </div>
          </div>
        </section>

        {/* ===== CO K TOMU STAVÍME (bento s ukázkami) ===== */}
        <section id="sluzby" className={styles.section}>
          <div className={styles.inner}>
            <div className={styles.head}>
              <span className={styles.kicker}>Co k tomu stavíme</span>
              <h2 className={styles.h2}>Second Brain stojí na systémech, které fungují.</h2>
              <p className={styles.lead}>
                <span className={styles.leadStrong}>Ty umíme postavit i napojit.</span> Čtyři věci, které se
                v praxi kombinují. Začínáme tou, která vám vrátí nejvíc času.
              </p>
            </div>
            <Bento />
          </div>
        </section>

        {/* ===== APLIKACE V PROVOZU ===== */}
        <section id="aplikace" className={`${styles.section} ${styles.sectionDark}`}>
          <div className={styles.inner}>
            <div className={styles.head}>
              <h2 className={`${styles.h2} ${styles.h2Light}`}>Aplikace, které už běží v provozu</h2>
              <p className={`${styles.lead} ${styles.leadLight}`}>
                <span className={styles.leadStrong}>Žádné prototypy.</span> Systémy, které
                denně používají lidé ve skladu, v obchodě a v logistice.
              </p>
            </div>
            <Apps />
            <div className={`${styles.inlineCta} ${styles.inlineCtaDark}`} data-hide-cta-bar>
              <Link href="/kontakt/" className="btn btnAccent">
                {MAIN_CTA}
              </Link>
              <Link href="/katalog/" className={styles.inlineCtaLink}>
                nebo si nejdřív stáhněte katalog 15 automatizací
              </Link>
            </div>
          </div>
        </section>

        {/* ===== CO DALŠÍHO BĚŽÍ: systémy první, weby menší ===== */}
        <section id="reference" className={`${styles.section} ${styles.sectionGlass}`}>
          <div className={styles.inner}>
            <div className={styles.head}>
              <h2 className={styles.h2}>Co dalšího stavíme a provozujeme</h2>
              <p className={styles.lead}>
                <span className={styles.leadStrong}>Žádné vymyšlené reference.</span> Stav
                píšeme tak, jak je. Jména klientů uvádíme až s jejich souhlasem.
              </p>
            </div>

            <ul className={styles.running}>
              {SYSTEMS.map((item) => (
                <li key={item.title} className={styles.runningRow}>
                  <div>
                    <h3 className={styles.runningTitle}>{item.title}</h3>
                    <p className={styles.runningBody}>{item.body}</p>
                  </div>
                  <span className={`${styles.status} ${styles[`status_${item.tone}`]}`}>
                    {item.status}
                  </span>
                </li>
              ))}
            </ul>

            <h3 className={styles.subhead}>A weby, které jsme postavili</h3>
            <div className={`${styles.showcase} ${styles.showcaseCompact}`}>
              {SHOWCASE.map((c) => (
                <article key={c.slug} className={styles.shotCard}>
                  <a
                    href={`https://${c.domain}/`}
                    className={styles.browser}
                    data-autoscroll
                    target="_blank"
                    rel="noopener"
                    aria-label={`Otevřít web ${c.domain} v novém okně`}
                  >
                    <span className={styles.browserBar} aria-hidden="true">
                      <span className={styles.dots}>
                        <i />
                        <i />
                        <i />
                      </span>
                      <span className={styles.url}>{c.domain}</span>
                    </span>
                    <span className={styles.viewport}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={c.shot.src}
                        width={c.shot.width}
                        height={c.shot.height}
                        alt={`Úvodní stránka webu ${c.domain}`}
                        loading="lazy"
                        decoding="async"
                        className={styles.shot}
                      />
                    </span>
                  </a>
                  <div className={styles.shotMeta}>
                    <strong className={styles.shotNumber}>{c.stat.value}</strong>
                    <span className={styles.shotLabel}>{c.stat.label}</span>
                    <Link
                      href={`/weby/${c.slug}/`}
                      className={styles.shotLink}
                      data-track-select={`reference-${c.slug}`}
                    >
                      {c.name}: celá case study
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <p className={styles.more}>
              <Link href="/reference/">Všechny reference</Link>
              <Link href="/weby/">Všech 6 webů</Link>
            </p>
          </div>
        </section>

        {/* ===== SYSTÉMY ===== */}
        <section id="systemy" className={styles.section}>
          <div className={styles.inner}>
            <div className={styles.head}>
              <span className={styles.kicker}>Systémy, se kterými pracujeme</span>
              <h2 className={styles.h2}>Stavíme na tom, co už používáte.</h2>
              <p className={styles.lead}>
                <span className={styles.leadStrong}>Modely, datové nástroje a firemní systémy,</span> se kterými
                jsme stavěli, napojovali je nebo je pro klienty provozujeme. Chybí tu ten váš? Když má API,
                export nebo databázi, většinou se napojit dá. Ověříme to na úvodní schůzce.
              </p>
            </div>
            <SystemsGrid />
            <p className="sb-sys-note">
              Názvy a loga patří jejich vlastníkům. Uvedení neznamená partnerství ani doporučení.
            </p>
          </div>
        </section>

        {/* ===== POSTUP ===== */}
        <section id="postup" className={`${styles.section} ${styles.sectionGlass}`}>
          <div className={styles.inner}>
            <div className={styles.head}>
              <span className={styles.kicker}>Jak začneme</span>
              <h2 className={styles.h2}>Začneme jedním týmem. O dalším rozhodnete podle výsledků.</h2>
            </div>
            <ol className={styles.steps}>
              {STEPS.map((step, i) => (
                <li key={step.title} className={styles.step}>
                  <span className={styles.stepNum}>{i + 1}</span>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <span className={styles.stepTime}>{step.time}</span>
                  <p className={styles.stepBody}>{step.body}</p>
                </li>
              ))}
            </ol>
            <div className={styles.proof} data-play>
              <div>
                <h3 className={styles.proofTitle}>Hotovo znamená důkaz, ne slib.</h3>
                <p className={styles.proofBody}>
                  Než cokoli předáme, projde to automatickou kontrolou. U Second Brainu jsou to
                  testovací otázky z vaší praxe: co přesně má odpovědět, sepíšeme s vámi předem.
                  Když kontrola neprojde, nepředáváme.
                </p>
              </div>
              <div className={styles.terminal} role="img" aria-label="Ukázka výstupu kontroly: všechny kroky ok, GATE: PASS">
                <div className={styles.terminalBar} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <pre className={styles.gate} aria-hidden="true">
                  <span className={`${styles.gl} ${styles.gateDim}`}>$ npm run gate</span>
                  <span className={styles.gl}>ok   typy a testy</span>
                  <span className={styles.gl}>ok   oprávnění podle rolí</span>
                  <span className={styles.gl}>ok   testovací otázky 48/48</span>
                  <span className={styles.gl}>ok   zápis jen po schválení</span>
                  <span className={`${styles.gl} ${styles.gatePass}`}>GATE: PASS</span>
                </pre>
              </div>
            </div>
            <div className={styles.inlineCta} data-hide-cta-bar>
              <Link href="/kontakt/" className="btn btnPrimary">
                {BRAIN_CTA}
              </Link>
              <span className={styles.inlineCtaNote}>30 minut, zdarma a bez závazku</span>
            </div>
          </div>
        </section>

        {/* ===== VYPLATÍ SE TO ===== */}
        <section id="cena" className={styles.section}>
          <div className={styles.inner}>
            {SHOW_PRICES ? (
              <>
                <div className={styles.head}>
                  <h2 className={styles.h2}>Kolik to stojí</h2>
                  <p className={styles.lead}>
                    <span className={styles.leadStrong}>Ceny jsou bez DPH.</span> Přesnou nabídku
                    dostanete po mapě příležitostí, provoz a další rozvoj podle rozsahu.
                  </p>
                </div>
                <div className={styles.prices}>
                  {PRICES.map((p, i) => (
                    <div key={p.name} className={`${styles.price} ${i === 1 ? styles.priceStart : ""}`}>
                      {i === 1 && <span className={styles.priceBadge}>Doporučený začátek</span>}
                      <span className={styles.priceName}>{p.name}</span>
                      <strong className={styles.priceValue}>{p.price}</strong>
                      <span className={styles.priceNote}>{p.note}</span>
                      <p className={styles.priceBody}>{p.body}</p>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className={styles.head}>
                <h2 className={styles.h2}>Vyplatí se to?</h2>
                <p className={styles.lead}>
                  <span className={styles.leadStrong}>Spočítejte si, kolik vás dnes stojí ruční práce.</span>{" "}
                  Cenu řešení vám řekneme po úvodním hovoru. Zavedení Second Brainu má pevnou cenu
                  za potvrzený rozsah.
                </p>
              </div>
            )}
            <div className={SHOW_PRICES ? styles.roi : undefined}>
              <RoiCalculator />
            </div>
          </div>
        </section>

        {/* ===== KATALOG ZA E-MAIL (pro ty, kdo ještě nechtějí volat) ===== */}
        <section id="katalog" className={styles.magnetSection} data-hide-cta-bar>
          <div className={styles.inner}>
            <div className={styles.magnet}>
              <div className={styles.magnetCopy}>
                <span className={styles.magnetEyebrow}>Ještě nechcete volat?</span>
                <h2 className={`${styles.h2} ${styles.h2Light}`}>{magnet.title}</h2>
                <p className={styles.magnetBody}>{magnet.subtitle}</p>
                <LeadMagnetForm location="homepage" onDark />
              </div>
              <CatalogCover compact />
            </div>
          </div>
        </section>

        {/* ===== TÝM + FAQ ===== */}
        <section id="faq" className={styles.section}>
          <div className={`${styles.inner} ${styles.split}`}>
            <div>
              <h2 className={styles.h2}>Kdo za tím je</h2>
              <p className={styles.lead}>
                <span className={styles.leadStrong}>Malý tým s velkou praxí.</span> PeakFlow staví
                a provozuje, Pavel a Martin přinášejí zkušenosti z velkých firem. Každý projekt
                stavíme s AI, proto zvládneme to, na co jinde potřebují celý tým.
              </p>
              <ul className={styles.team}>
                {TEAM.map((person) => (
                  <li key={person.name} className={styles.person}>
                    {person.photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={person.photo} alt={person.name} width={80} height={80} className={styles.avatar} />
                    ) : (
                      <span className={styles.avatar} aria-hidden="true">
                        {person.initials}
                      </span>
                    )}
                    <div>
                      <strong className={styles.personName}>{person.name}</strong>
                      <span className={styles.personRole}>{person.role}</span>
                      <p className={styles.personBody}>{person.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Link href="/o-nas/" className={styles.textLink}>
                Víc o nás
              </Link>
            </div>
            <div>
              <h2 className={styles.h2}>Časté otázky</h2>
              <div className={styles.faqList}>
                {FAQS.map((item) => (
                  <details key={item.q} className={styles.faq}>
                    <summary className={styles.faqSummary}>
                      {item.q}
                      <span className={styles.faqChevron} aria-hidden="true">⌄</span>
                    </summary>
                    <p className={styles.faqBody}>{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===== CTA ===== */}
        <section className={styles.ctaSection} data-track-location="final_cta" data-hide-cta-bar>
          <div className={styles.inner}>
            <div className={styles.cta}>
              <div>
                <h2 className={styles.ctaTitle}>Začněme jedním rozhovorem.</h2>
                <p className={styles.ctaBody}>
                  Za 30 minut zjistíme, jak firma funguje, na jakých systémech běží a kde by
                  Second Brain ušetřil nejvíc času. Bez prezentace a bez závazku.
                </p>
              </div>
              <div className={styles.ctaCard}>
                <div className={styles.ctaPerson}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/podpis/tomas-andrlik-panel.jpg" alt="Tomáš Andrlík" width={72} height={72} />
                  <div>
                    <strong>Ozve se vám Tomáš</strong>
                    <span>Obchod a návrh řešení</span>
                  </div>
                </div>
                <Link href="/kontakt/" className={`btn btnPrimary ${styles.ctaButton}`}>
                  {BRAIN_CTA}
                </Link>
                <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className={styles.ctaPhone}>
                  nebo volejte {contact.phone}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter variant="full" />
      <PlayOnView />
      <AutoScrollShots />
    </>
  );
}
