/**
 * Aplikace, které jsme postavili a které běží v provozu. Sdílí homepage
 * (components/home/Apps.tsx) a /reference/.
 *
 * Pravidla: jen ověřené funkce a stav. Screenshoty jen z ukázkové verze
 * s vymyšlenými daty, nikdy z ostrého provozu (osobní údaje zaměstnanců
 * a zákazníků). Žádná provozní čísla klienta bez podkladu. Žádná data spuštění
 * ve stavech (rozhodnutí majitele 15. 12. 2026).
 *
 * Zdroje (ověřeno 2026-12-11):
 * - PackLabs vault: 18 - PackLabs ERP/(C) PackLabsApp - Manuál (screenshoty
 *   s ukázkovými daty), (C) Zadání pro Claude chat - zpracování fotek štítků
 *   (Claude task „štítky z fotek → tabulka“ nasazen 13. 11. 2026, denně
 *   20:55), (C) Dohledatelnost expedic Finsko - rekonstrukce 2026-11-22
 *   (16 expedic, 379 530 ks, 515 fotek, 70 faktur, jistota u každého řádku),
 *   09 - Legal (formuláře a plakáty pro docházku a zápisy se od 2. 11. 2026
 *   nepoužívají, papírový záznam sanitace zrušen).
 * - Dreamy vault: 15 - Logistika/(C) DreamyApp — kompletní projektová
 *   dokumentace pro prodejní blok (2026-11-02): kap. 2.2 výchozí stav,
 *   kap. 5.27 Claude konektor (MCP) ✅ zapnutý 16. 10. 2026, zápis jen po
 *   potvrzení. Pravidla odtud: NEPSAT, že je nasazený AI asistent (desktop
 *   s „mozkem“ je ve vývoji), že prodejny aplikaci denně používají, že běží
 *   ostrý zápis do ABRY. Žádné metriky úspor (zatím nejsou).
 */
export type AppStory = {
  /** Jak to fungovalo před aplikací. */
  before: string;
  /** Co se teď zapisuje v aplikaci. */
  now: string;
  /** Co s daty z aplikace dělá AI. Jen věci, které běží. */
  ai: string[];
  /** Štítek stavu u AI části. */
  aiStatus: string;
};

export type App = {
  id: string;
  name: string;
  client: string;
  title: string;
  points: string[];
  status: string;
  stack: string;
  story: AppStory;
  /** Odkaz na související case study (např. web stejného klienta). */
  caseLink?: { href: string; text: string };
};

export const APPS: App[] = [
  {
    id: "packlabsapp",
    name: "PackLabsApp",
    client: "PackLabs · balení a kompletace potravin",
    title: "Docházka, výroba a kontroly v telefonu",
    points: [
      "Docházka a zápis hotové práce z telefonu, průvodce po jednom kroku",
      "Směny, hygienické kontroly (HACCP) a školení s podpisem na displeji",
      "Výkon každého pracovníka vůči normě produktu",
      "Česky i ukrajinsky, instaluje se na plochu jako aplikace",
    ],
    status: "V provozu",
    stack: "Cloudflare Workers + D1",
    story: {
      before:
        "Docházka a zápisy práce přes formuláře z plakátů s QR kódem, sanitace na papíře. Šarže se dohledávaly v tabulkách.",
      now:
        "Příchod a odchod, hotová práce s LOT a BBE, kontroly sanitace a teploty, školení s podpisem. Všechno v telefonu, česky i ukrajinsky.",
      ai: [
        "Každý večer přečte fotky štítků z výroby a zapíše je do evidence: produkt, kusy, LOT a BBE. Nikdo je neopisuje.",
        "Zpětně dohledala 16 expedic do Finska, 379 530 kusů. Prošla 515 fotek palet, 70 faktur dodavatelů a nákladní listy a u každého řádku uvedla, jak moc si je jistá.",
      ],
      aiStatus: "Běží",
    },
  },
  {
    id: "dreamyapp",
    name: "DreamyApp",
    client: "Dreamy · matrace a postele",
    title: "Logistika, CRM a reklamace v jedné aplikaci",
    points: [
      "Požadavky na přepravu a týdenní plán závozů místo Excelu",
      "Optimalizace trasy, přepravní štítky a listy s QR navigací pro řidiče",
      "Klienti, nabídky, objednávky a reklamace na jednom místě",
      "Napojení na ABRU, Shoptet a PPL. Obchodník může zadávat práci i Claudovi přes konektor",
    ],
    status: "V ostrém provozu",
    stack: "Node.js, React, SQLite",
    story: {
      before:
        "Plán přeprav v Excelu, žádosti bez stavů, štítky ručně, avíza e-mailem. Krabicové CRM, které nikdo nepoužíval.",
      now:
        "Přepravy, závozy s trasou, štítky a listy s QR navigací pro řidiče. Klienti, nabídky, objednávky a reklamace v jednom systému napojeném na ABRU, Shoptet a PPL. U každé akce je vidět, kdo ji udělal a kdy.",
      ai: [
        "Zapíše hovor, založí úkol, připraví a pošle nabídku nebo ji převede na objednávku s dopravou. Obchodníkovi stačí napsat jednu větu.",
        "Najde, komu se ozvat, a odpoví, kdy a čím se zákazníkovi veze. Pracuje s oprávněními daného člověka a zapisuje až po jeho potvrzení.",
      ],
      aiStatus: "Běží",
    },
    caseLink: {
      href: "/weby/dreamy/",
      text: "Pro Dreamy jsme předělali i celý e-shop na Shoptetu.",
    },
  },
];
