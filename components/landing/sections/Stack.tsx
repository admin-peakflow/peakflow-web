import { InlineMarkdown as Md } from "@/components/InlineMarkdown";
import { getReference, numberOrThrow } from "@/lib/references";
import type { Landing, StackPrinciple } from "@/lib/landings";
import { SYSTEM_GROUPS, type SystemItem } from "@/lib/systems";
import { Band, SectionHead, type Tone } from "./shared";
import s from "./sections.module.css";

/**
 * Sdílené principy „Na čem stavíme“. Stránka z nich vybírá 3–4 (stack.principles),
 * texty jsou ve dvou variantách, aby sousední stránky nezněly stejně (varianta podle slugu).
 * Jen doložená tvrzení (spec 2.4): vlastnictví (web, PDF 4), zálohy a 2FA (ECOTERM),
 * kontroly (Dreamy, ECOTERM), role (ECOTERM, anonymní firma), log (DreamyApp).
 */
function principleText(key: StackPrinciple, variant: number): { title: string; body: string } {
  const dreamy = numberOrThrow("dreamy-app.kontroly").value;
  const ecoterm = numberOrThrow("ecoterm-crm.kontroly").value;
  const t: Record<StackPrinciple, [string, string][]> = {
    vlastnictvi: [
      ["Kód, data i přístupy jsou vaše", "Údržbu může kdykoli převzít jiný dodavatel. Při odchodu předáme všechno, včetně hesel."],
      ["Žádné zamčení u dodavatele", "Zdrojový kód, databáze i účty patří vám od prvního dne, ne až po splacení."],
    ],
    zalohy: [
      ["Zálohy s ověřenou obnovou", "Každou noc záloha a k tomu zkouška, že se z ní dá data opravdu obnovit."],
      ["Noční zálohy, které se zkouší", "Nestačí, že záloha proběhla. Ověřuje se i obnova, jako u ECOTERMu."],
    ],
    prihlaseni: [
      ["Dvoufázové přihlášení", "Heslo nestačí, každý uživatel potvrzuje přihlášení i v telefonu."],
      ["Přihlášení ve dvou krocích", "Ukradené heslo samo o sobě do systému nepustí."],
    ],
    testy: [
      ["Kontroly před každou změnou", `Bez automatických kontrol se nic nenasadí. U Dreamy jich běží ${dreamy}, u ECOTERMu ${ecoterm}.`],
      ["Změna nerozbije zbytek", `Před nasazením proběhnou automatické kontroly: ${dreamy} u Dreamy, ${ecoterm} u ECOTERMu.`],
    ],
    role: [
      ["Role a oprávnění", "Každý vidí a mění jen to, co potřebuje ke své práci."],
      ["Kdo co smí, určujete vy", "Obchodník, dispečer i vedení mají vlastní oprávnění."],
    ],
    log: [
      ["Záznam každé akce", "U každé změny je vidět, kdo ji udělal a kdy."],
      ["Dohledatelné změny", "Kdo co změnil a kdy, se dá kdykoli zpětně zjistit."],
    ],
    soubeh: [
      ["Starý postup běží dál", "Nové řešení jede souběžně, dokud výsledky nesedí položku po položce."],
      ["Přepnutí až po shodě", "Vypínáme staré až ve chvíli, kdy nové dává stejná čísla."],
    ],
    jenCteni: [
      ["Ze zdrojů jen čteme", "Do účetnictví ani e-shopu se nic nezapisuje. Čísla se jen čtou a skládají."],
      ["Zdrojové systémy zůstanou netknuté", "Přehledy data jen čtou, nikdy je nepřepisují."],
    ],
  };
  const [title, body] = t[key][variant % 2];
  return { title, body };
}

/** „u koho“: 2. pád jmen klientů z knihovny. */
const GENITIVE: Record<string, string> = { "ECOTERM s.r.o.": "ECOTERMu", Foller: "Folleru", "Tereza Nossková": "Terezy Nosskové", Grig: "Grigu" };
function provenText(key?: string): string {
  const r = key ? getReference(key) : undefined;
  if (!r) return "napojujeme";
  if (r.kind === "anonymni") return "běží u klienta";
  if (r.kind === "vlastni-firma") return `ve vlastní firmě ${r.client}`;
  return `u ${GENITIVE[r.client] ?? r.client}`;
}

const norm = (x: string) => x.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
const SYSTEMS = new Map<string, SystemItem>(SYSTEM_GROUPS.flatMap((g) => g.items).map((it) => [norm(it.name), it]));

function Logo({ logo, name }: { logo?: string; name: string }) {
  if (logo?.startsWith("/")) {
    return (
      <span className={s.stackLogo}>
        <img src={logo} alt="" width={24} height={24} loading="lazy" />
      </span>
    );
  }
  const sys = SYSTEMS.get(norm(logo ?? name));
  return (
    <span className={s.stackLogo}>
      {sys?.icon ? (
        <svg viewBox={sys.icon.viewBox} aria-hidden="true" focusable="false">
          <path fill="currentColor" d={sys.icon.d} />
        </svg>
      ) : (
        <span className={s.stackMono} aria-hidden="true">
          {sys?.mono ?? name.slice(0, 2)}
        </span>
      )}
    </span>
  );
}

export function Stack({ l, tone }: { l: Landing; tone: Tone }) {
  const st = l.stack!;
  const variant = [...l.slug].reduce((a, ch) => a + ch.charCodeAt(0), 0);
  return (
    <Band tone={tone} track="stack">
      <SectionHead kicker={st.kicker} title={st.title} intro={st.intro} />
      <div className={s.stackGrid}>
        <ul className={s.principles}>
          {st.principles.map((p) => {
            const t = principleText(p, variant);
            return (
              <li key={p}>
                <strong>{t.title}</strong>
                <span>{t.body}</span>
              </li>
            );
          })}
        </ul>
        <ul className={s.stackItems}>
          {st.items.map((it) => {
            return (
              <li key={it.name} className={s.stackItem}>
                <Logo logo={it.logo} name={it.name} />
                <div>
                  <strong className={s.stackName}>
                    {it.name}
                    <span className={`${s.stackProof} ${it.provenBy ? "" : s.stackOpen}`}>{provenText(it.provenBy)}</span>
                  </strong>
                  <p className={s.body}>
                    <Md text={it.body} />
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Band>
  );
}
