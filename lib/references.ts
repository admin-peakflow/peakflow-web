/**
 * Knihovna referencí: content/reference/library.json.
 *
 * Jediný zdroj jmen klientů, čísel a obrázků pro servisní stránky (redesign 2026-12)
 * a pro /reference/. Stránka v JSON dodá jen klíč reference, id čísel („dreamy-data.varianty“)
 * a větu úhlu. Jméno, číslo ani obrázek si sama nepíše.
 *
 * Pole `status` je interní (aby autor nepsal v textu nepravdu). Na webu se nezobrazuje
 * nikde, ani na kartách referencí (pokyn majitele 15. 12. 2026).
 *
 * Čísla se zdrojem „sada“ nebo „repo“ (mimo zadání redesignu) projdou jen s `approved: true`
 * (rozhodnutí majitele) nebo s REDESIGN_ALLOW_UNCONFIRMED=1 (jen náhled, nenasazovat).
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

export type ReferenceKind = "klient" | "vlastni-firma" | "anonymni" | "poptavka" | "stazeno";
export type ReferenceCategory = "aplikace" | "data" | "weby" | "ai";
export type NumberSource = "zadani" | "cases" | "sada" | "repo";

export type ReferenceImage = { src: string; alt: string; width: number; height: number; sample: boolean };

export type ReferenceNumber = {
  id: string;
  value: string;
  label: string;
  source: NumberSource;
  /** Jen u zdroje sada/repo: potvrzené majitelem. */
  approved?: boolean;
  note?: string;
};

export type Reference = {
  key: string;
  client: string;
  field: string;
  nameAllowed: boolean;
  kind: ReferenceKind;
  category: ReferenceCategory;
  showOnReferencePage: boolean;
  title: string;
  /** Interní štítek stavu. Na webu se NEZOBRAZUJE. */
  status: string;
  description: string;
  images: ReferenceImage[];
  numbers: ReferenceNumber[];
  caseStudy?: string;
  allowed: string[];
  forbidden: string[];
  note?: string;
};

/** Číslo připravené k vykreslení: hodnota, popisek a klient. */
export type ResolvedNumber = ReferenceNumber & { ref: string; key: string; client: string; ownCompany: boolean };

const FILE = join(process.cwd(), "content", "reference", "library.json");
export const ALLOW_UNCONFIRMED = process.env.REDESIGN_ALLOW_UNCONFIRMED === "1";

let cache: Map<string, Reference> | null = null;

function load(): Map<string, Reference> {
  if (cache) return cache;
  let raw: { references?: Reference[] };
  try {
    raw = JSON.parse(readFileSync(FILE, "utf8"));
  } catch (e) {
    throw new Error(`content/reference/library.json: neplatný JSON (${(e as Error).message})`);
  }
  if (!Array.isArray(raw.references)) throw new Error("content/reference/library.json: chybí references");
  const map = new Map<string, Reference>();
  for (const r of raw.references) {
    if (!r.key || map.has(r.key)) throw new Error(`content/reference/library.json: chybí nebo se opakuje key „${r.key}“`);
    map.set(r.key, r);
  }
  return (cache = map);
}

export function getReference(key: string): Reference | undefined {
  return load().get(key);
}

export function getAllReferences(): Reference[] {
  return [...load().values()];
}

/** Reference, které smí být v sekci Reference (ne poptávka, ne stažená). */
export function isUsableReference(r: Reference): boolean {
  return r.kind !== "poptavka" && r.kind !== "stazeno";
}

/** Smí se číslo zobrazit? Zdroj zadání/cases vždy, sada/repo jen potvrzené. */
export function isNumberAllowed(n: ReferenceNumber): boolean {
  if (n.source === "zadani" || n.source === "cases") return true;
  return n.approved === true || ALLOW_UNCONFIRMED;
}

/**
 * „<klíč>.<id>“ → číslo. Vrací řetězec s chybou místo výjimky, aby validace landingů
 * mohla hlásit cestu k poli.
 */
export function resolveNumber(ref: string): ResolvedNumber | string {
  const dot = ref.indexOf(".");
  if (dot < 1) return `„${ref}“ není odkaz na číslo ve tvaru „klíč.id“`;
  const key = ref.slice(0, dot);
  const id = ref.slice(dot + 1);
  const r = getReference(key);
  if (!r) return `reference „${key}“ v knihovně není`;
  if (!isUsableReference(r)) return `reference „${key}“ má kind „${r.kind}“ a nesmí se použít`;
  const n = r.numbers.find((x) => x.id === id);
  if (!n) return `číslo „${id}“ u reference „${key}“ v knihovně není`;
  if (!isNumberAllowed(n)) {
    return `číslo „${ref}“ (zdroj ${n.source}) není potvrzené majitelem${n.note ? `: ${n.note}` : ""} (náhled: REDESIGN_ALLOW_UNCONFIRMED=1)`;
  }
  return { ...n, ref, key, client: displayClient(r), ownCompany: r.kind === "vlastni-firma" };
}

/** Číslo, o kterém validace už ví, že existuje. */
export function numberOrThrow(ref: string): ResolvedNumber {
  const n = resolveNumber(ref);
  if (typeof n === "string") throw new Error(n);
  return n;
}

/** Jméno klienta pro web. Vlastní firma je vždy označená. */
export function displayClient(r: Reference): string {
  return r.kind === "vlastni-firma" ? `${r.client} (vlastní firma)` : r.client;
}

/** Krátké jméno pro podpis pod číslem („· Dreamy“, „· PackLabs, vlastní firma“). */
export function shortClient(n: Pick<ResolvedNumber, "key" | "ownCompany">): string {
  const r = getReference(n.key);
  if (!r) return "";
  const name = r.client.replace(/ s\.r\.o\.$/, "");
  return n.ownCompany ? `${name}, vlastní firma` : name;
}
