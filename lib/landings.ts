/**
 * Servisní landing stránky: JSON soubory v content/sluzby/<slug>.json → stránka /<slug>/.
 * Čtou se při buildu (statický export), za běhu se nic nenačítá.
 *
 * Každý soubor se při načtení validuje. Chybějící nebo špatné pole shodí build
 * s hláškou „<slug>.json: chybí <pole>“, takže rozbitá stránka se nenasadí.
 *
 *   draft: true  → stránka se nevykreslí ani neobjeví v sitemapě
 *                  (náhled: BLOG_DRAFTS=1, stejně jako u blogu — nikdy nenasazovat)
 *
 * Textová pole (body, lead, a, intro, položky) smí obsahovat jen inline markdown
 * `[text](/cesta/)`, `[text](https://…)`, `[text](https://… "affiliate")` a `**tučně**`.
 * Vykresluje ho components/InlineMarkdown.tsx.
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const DIR = join(process.cwd(), "content", "sluzby");
const SHOW_DRAFTS = process.env.BLOG_DRAFTS === "1";

export type Card = { title: string; body: string };

export type Landing = {
  slug: string;
  /** Krátký název do patičky, drobečkové navigace a souvisejících odkazů. */
  navTitle: string;
  /** <title> bez „| PeakFlow“, max. 60 znaků. */
  title: string;
  /** Meta description, 140–160 znaků. */
  description: string;
  kicker: string;
  h1: string;
  lead: string;
  hero: { points: string[] };
  pains?: { title: string; items: Card[] };
  how?: { title: string; intro: string; steps: Card[] };
  features?: { title: string; intro?: string; items: Card[] };
  ai?: { title: string; body: string; items: Card[] };
  systems?: { title: string; items: string[] };
  table?: { title: string; head: string[]; rows: string[][] };
  proof?: { title: string; body: string };
  notFor?: { title: string; items: string[] };
  process?: { title: string; steps: Card[] };
  faq: { q: string; a: string }[];
  related?: { landings: string[]; articles: string[] };
  cta: { title: string; body: string; button: string };
  draft: boolean;
};

/** Cesty, které už web používá. Landing se stejným slugem by je přepsal. */
const RESERVED = new Set([
  "blog", "sluzby", "weby", "reference", "katalog", "kontakt", "o-nas", "ke-stazeni", "podpis",
  "aplikace", "logos", "_next", "404", "index", "sitemap", "robots", "icon",
]);

let reservedCache: Set<string> | null = null;

function reservedSlugs(): Set<string> {
  if (reservedCache) return reservedCache;
  const names = new Set(RESERVED);
  // Vše v public/ (soubory i složky, s příponou i bez) a všechny statické složky v app/.
  for (const dir of ["public", "app"]) {
    const root = join(process.cwd(), dir);
    if (!existsSync(root)) continue;
    for (const f of readdirSync(root)) {
      if (f.startsWith("[") || f.startsWith("(")) continue;
      if (dir === "app" && !statSync(join(root, f)).isDirectory()) continue;
      names.add(f);
      names.add(f.replace(/\.[^.]+$/, ""));
    }
  }
  return (reservedCache = names);
}

/* ---------- Validace ---------- */

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);

class Check {
  constructor(private file: string) {}
  fail(msg: string): never {
    throw new Error(`${this.file}: ${msg}`);
  }
  str(o: Obj, key: string, path = key): string {
    const v = o[key];
    if (typeof v !== "string" || !v.trim()) this.fail(`chybí ${path}`);
    return v.trim();
  }
  optStr(o: Obj, key: string, path = key): string | undefined {
    return o[key] === undefined ? undefined : this.str(o, key, path);
  }
  obj(o: Obj, key: string, path = key): Obj {
    const v = o[key];
    if (!isObj(v)) this.fail(`chybí ${path}`);
    return v;
  }
  strList(o: Obj, key: string, path = key): string[] {
    const v = o[key];
    if (!Array.isArray(v) || v.length === 0) this.fail(`chybí ${path}`);
    return v.map((x, i) => {
      if (typeof x !== "string" || !x.trim()) this.fail(`chybí ${path}[${i}]`);
      return x.trim();
    });
  }
  cards(o: Obj, key: string, path = key): Card[] {
    const v = o[key];
    if (!Array.isArray(v) || v.length === 0) this.fail(`chybí ${path}`);
    return v.map((x, i) => {
      if (!isObj(x)) this.fail(`chybí ${path}[${i}]`);
      return { title: this.str(x, "title", `${path}[${i}].title`), body: this.str(x, "body", `${path}[${i}].body`) };
    });
  }
  /** Volitelná sekce: když chybí, undefined; když je, musí být celá. */
  section<T>(o: Obj, key: string, read: (s: Obj) => T): T | undefined {
    if (o[key] === undefined) return undefined;
    return read(this.obj(o, key));
  }
}

function validate(slug: string, raw: unknown): Landing {
  const c: Check = new Check(`${slug}.json`);
  if (!isObj(raw)) c.fail("soubor není JSON objekt");
  const d = raw;

  const fileSlug = c.str(d, "slug");
  if (fileSlug !== slug) c.fail(`slug „${fileSlug}“ neodpovídá názvu souboru`);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) c.fail("slug smí obsahovat jen a-z, 0-9 a pomlčky");
  if (reservedSlugs().has(slug)) c.fail(`slug „${slug}“ koliduje s existující cestou webu`);

  const title = c.str(d, "title");
  if (title.length > 60) c.fail(`title má ${title.length} znaků (max. 60)`);
  const description = c.str(d, "description");
  if (description.length < 140 || description.length > 160) {
    c.fail(`description má ${description.length} znaků (má mít 140–160)`);
  }

  const hero = c.obj(d, "hero");
  const points = c.strList(hero, "points", "hero.points");
  if (points.length < 3 || points.length > 4) c.fail(`hero.points má ${points.length} položek (má mít 3–4)`);

  const faqRaw = d.faq;
  if (!Array.isArray(faqRaw) || faqRaw.length === 0) c.fail("chybí faq");
  const faq = faqRaw.map((x, i) => {
    if (!isObj(x)) c.fail(`chybí faq[${i}]`);
    return { q: c.str(x, "q", `faq[${i}].q`), a: c.str(x, "a", `faq[${i}].a`) };
  });

  const cta = c.obj(d, "cta");

  if (d.draft !== undefined && typeof d.draft !== "boolean") c.fail("draft musí být true/false");

  return {
    slug,
    navTitle: c.str(d, "navTitle"),
    title,
    description,
    kicker: c.str(d, "kicker"),
    h1: c.str(d, "h1"),
    lead: c.str(d, "lead"),
    hero: { points },
    pains: c.section(d, "pains", (s) => ({
      title: c.str(s, "title", "pains.title"),
      items: c.cards(s, "items", "pains.items"),
    })),
    how: c.section(d, "how", (s) => ({
      title: c.str(s, "title", "how.title"),
      intro: c.str(s, "intro", "how.intro"),
      steps: c.cards(s, "steps", "how.steps"),
    })),
    features: c.section(d, "features", (s) => ({
      title: c.str(s, "title", "features.title"),
      intro: c.optStr(s, "intro", "features.intro"),
      items: c.cards(s, "items", "features.items"),
    })),
    ai: c.section(d, "ai", (s) => ({
      title: c.str(s, "title", "ai.title"),
      body: c.str(s, "body", "ai.body"),
      items: c.cards(s, "items", "ai.items"),
    })),
    systems: c.section(d, "systems", (s) => ({
      title: c.str(s, "title", "systems.title"),
      items: c.strList(s, "items", "systems.items"),
    })),
    table: c.section(d, "table", (s) => {
      const head = c.strList(s, "head", "table.head");
      const rowsRaw = s.rows;
      if (!Array.isArray(rowsRaw) || rowsRaw.length === 0) c.fail("chybí table.rows");
      const rows = rowsRaw.map((r, i) => {
        if (!Array.isArray(r) || r.length !== head.length) {
          c.fail(`table.rows[${i}] musí mít ${head.length} buněk jako table.head`);
        }
        return r.map((cell, j) => {
          if (typeof cell !== "string") c.fail(`chybí table.rows[${i}][${j}]`);
          return cell.trim();
        });
      });
      return { title: c.str(s, "title", "table.title"), head, rows };
    }),
    proof: c.section(d, "proof", (s) => ({
      title: c.str(s, "title", "proof.title"),
      body: c.str(s, "body", "proof.body"),
    })),
    notFor: c.section(d, "notFor", (s) => ({
      title: c.str(s, "title", "notFor.title"),
      items: c.strList(s, "items", "notFor.items"),
    })),
    process: c.section(d, "process", (s) => ({
      title: c.str(s, "title", "process.title"),
      steps: c.cards(s, "steps", "process.steps"),
    })),
    faq,
    related: c.section(d, "related", (s) => {
      const list = (key: string) => {
        const v = s[key];
        if (v === undefined) return [];
        if (!Array.isArray(v) || v.some((x) => typeof x !== "string")) c.fail(`related.${key} musí být seznam slugů`);
        return v as string[];
      };
      return { landings: list("landings"), articles: list("articles") };
    }),
    cta: {
      title: c.str(cta, "title", "cta.title"),
      body: c.str(cta, "body", "cta.body"),
      button: c.str(cta, "button", "cta.button"),
    },
    draft: d.draft === true,
  };
}

function load(slug: string): Landing | null {
  const file = join(DIR, `${slug}.json`);
  if (!existsSync(file)) return null;
  let raw: unknown;
  try {
    raw = JSON.parse(readFileSync(file, "utf8"));
  } catch (e) {
    throw new Error(`${slug}.json: neplatný JSON (${(e as Error).message})`);
  }
  return validate(slug, raw);
}

/** Všechny soubory včetně konceptů, zvalidované (pro kontrolu i pro náhled). */
function loadAll(): Landing[] {
  if (!existsSync(DIR)) return [];
  return readdirSync(DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => load(f.replace(/\.json$/, "")))
    .filter((l): l is Landing => !!l);
}

/** Publikované landingy (koncepty jen s BLOG_DRAFTS=1), seřazené podle navTitle. */
export function getAllLandings(): Landing[] {
  return loadAll()
    .filter((l) => !l.draft || SHOW_DRAFTS)
    .sort((a, b) => a.navTitle.localeCompare(b.navTitle, "cs"));
}

export function getLanding(slug: string): Landing | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const l = load(slug);
  return l && (!l.draft || SHOW_DRAFTS) ? l : null;
}

/** Inline markdown → čistý text (JSON-LD, meta, zkrácené perexy). */
export function plainText(md: string): string {
  return md
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/** Zkrátí text na celé slovo a přidá „…“. */
export function shorten(md: string, max = 140): string {
  const text = plainText(md);
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return cut.slice(0, Math.max(cut.lastIndexOf(" "), max - 20)).replace(/[\s,.;:–-]+$/, "") + "…";
}
