/**
 * „Co právě běží“: projekty, které stavíme nebo provozujeme. Sdílí homepage
 * a /reference/.
 *
 * Pravidla:
 * - Stav psát poctivě („připraveno k nasazení“, ne „nasazeno“). Žádná data spuštění.
 * - Klienty anonymně, dokud písemně neschválí jméno. Žádná čísla bez podkladu.
 * - Poptávky nejsou reference. ECOTERM vedle Raynetu nikdy (content/reference/library.json,
 *   klíč raynet-ecoterm: zavedení Raynetu je stažené).
 * - Až bude case study s čísly, přidat sem odkaz `href` na detail.
 */
export type Running = {
  title: string;
  body: string;
  status: string;
  tone: "live" | "ready" | "next";
  href?: string;
};

export const RUNNING: Running[] = [
  {
    title: "Vlastní CRM pro ECOTERM s.r.o.",
    body: "Obchodní případy, pošta ze dvou obchodních schránek tříděná ke klientům, zakázky s plánem montáží a podpis smluv v mobilu. Na vlastním serveru firmy, s dvoufázovým přihlášením a nočními zálohami.",
    status: "Nasazeno, převod dat probíhá",
    tone: "ready",
  },
  {
    title: "Firemní AI asistent v PackLabs",
    body: "Zná firemní dokumenty a postupy a odpovídá týmu. Nové znalosti navrhuje sám, do paměti je pustí až člověk.",
    status: "Běží ve vlastní firmě",
    tone: "live",
  },
  {
    title: "Weby a produktový poradce",
    body: "Šest webů naostro. Mezi nimi poradce pro Dreamy, který z 34 matrací a 21 řad polštářů doporučí kombinaci.",
    status: "Běží",
    tone: "live",
    href: "/weby/",
  },
];
