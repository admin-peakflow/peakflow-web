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
  /* ---- Interaktivní sekce (volitelné) ---- */
  demo?: LandingDemo;
  story?: LandingStory;
  feed?: LandingFeed;
  calculator?: LandingCalculator;
  draft: boolean;
};

/**
 * Přehrávaná ukázka v hero (engine components/home/brainEngine.ts).
 * Jen čistý text, HTML se vyrobí v komponentě escapováním. Povolené je `**tučně**`,
 * v `answer` navíc řádek začínající „- “ = odrážka.
 */
export type LandingDemo = {
  /** Titulek okna, výchozí „Second Brain“. */
  label?: string;
  ask: string;
  tools: string[];
  answer: string[];
  /** [štítek, tooltip] */
  sources: [string, string][];
  approval: { title: string; rows: [string, string][]; no: string; yes: string; ok: string };
};

/** Záložky s příběhem Dřív → S námi → Co s tím dělá AI. Texty: inline markdown. */
export type LandingStory = {
  title: string;
  intro?: string;
  tabs: { label: string; before: string; after: string; ai: string[] }[];
};

export type FeedTone = "ok" | "warn" | "info";

/** Mini řídicí místnost. Čistý text (bez markdownu). */
export type LandingFeed = {
  title: string;
  intro?: string;
  agents?: { name: string; owner: string; level: string }[];
  events: { who: string; text: string; tone: FeedTone }[];
  kpis: { value: string; label: string }[];
};

export type CalcInput = { id: string; label: string; unit: string; min: number; max: number; step: number; value: number };

/** Kalkulačka ceny ruční práce. Zatím jen formula „hoursMonth“. */
export type LandingCalculator = {
  title: string;
  intro?: string;
  inputs: CalcInput[];
  formula: "hoursMonth";
  resultLabel: string;
  note: string;
};

/** Vstupy, které formula „hoursMonth“ potřebuje. */
export const HOURS_MONTH_INPUTS = ["people", "minutesPerDay", "hourlyCost"] as const;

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
  /** Neprázdný seznam objektů, každý přečtený funkcí `read`. */
  list<T>(o: Obj, key: string, path: string, read: (x: Obj, p: string) => T): T[] {
    const v = o[key];
    if (!Array.isArray(v) || v.length === 0) this.fail(`chybí ${path}`);
    return v.map((x, i) => {
      if (!isObj(x)) this.fail(`chybí ${path}[${i}]`);
      return read(x, `${path}[${i}]`);
    });
  }
  /** Neprázdný seznam dvojic [text, text]. */
  pairs(o: Obj, key: string, path = key): [string, string][] {
    const v = o[key];
    if (!Array.isArray(v) || v.length === 0) this.fail(`chybí ${path}`);
    return v.map((x, i) => {
      if (!Array.isArray(x) || x.length !== 2 || x.some((s) => typeof s !== "string" || !s.trim())) {
        this.fail(`${path}[${i}] musí být dvojice ["text", "text"]`);
      }
      return [x[0].trim(), x[1].trim()];
    });
  }
  num(o: Obj, key: string, path = key): number {
    const v = o[key];
    if (typeof v !== "number" || !Number.isFinite(v)) this.fail(`chybí ${path} (číslo)`);
    return v;
  }
  /** Text, který jde do HTML ukázky: nesmí obsahovat značky. */
  noHtml(value: string, path: string): string {
    if (/<\/?[a-z!][^>]*>|&[a-z#0-9]+;/i.test(value)) this.fail(`${path} nesmí obsahovat HTML (jen čistý text a **tučně**)`);
    return value;
  }
}

/* ---------- Interaktivní sekce ---------- */

function readDemo(c: Check, s: Obj): LandingDemo {
  const t = (o: Obj, key: string, path: string) => c.noHtml(c.str(o, key, path), path);
  const tl = (o: Obj, key: string, path: string) => c.strList(o, key, path).map((v, i) => c.noHtml(v, `${path}[${i}]`));
  const tp = (o: Obj, key: string, path: string) =>
    c.pairs(o, key, path).map(([a, b], i) => [c.noHtml(a, `${path}[${i}][0]`), c.noHtml(b, `${path}[${i}][1]`)] as [string, string]);
  const label = c.optStr(s, "label", "demo.label");
  const ap = c.obj(s, "approval", "demo.approval");
  return {
    label: label === undefined ? undefined : c.noHtml(label, "demo.label"),
    ask: t(s, "ask", "demo.ask"),
    tools: tl(s, "tools", "demo.tools"),
    answer: tl(s, "answer", "demo.answer"),
    sources: tp(s, "sources", "demo.sources"),
    approval: {
      title: t(ap, "title", "demo.approval.title"),
      rows: tp(ap, "rows", "demo.approval.rows"),
      no: t(ap, "no", "demo.approval.no"),
      yes: t(ap, "yes", "demo.approval.yes"),
      ok: t(ap, "ok", "demo.approval.ok"),
    },
  };
}

function readStory(c: Check, s: Obj): LandingStory {
  const tabs = c.list(s, "tabs", "story.tabs", (x, p) => ({
    label: c.str(x, "label", `${p}.label`),
    before: c.str(x, "before", `${p}.before`),
    after: c.str(x, "after", `${p}.after`),
    ai: c.strList(x, "ai", `${p}.ai`),
  }));
  if (tabs.length < 2 || tabs.length > 6) c.fail(`story.tabs má ${tabs.length} položek (má mít 2–6)`);
  return { title: c.str(s, "title", "story.title"), intro: c.optStr(s, "intro", "story.intro"), tabs };
}

const TONES: FeedTone[] = ["ok", "warn", "info"];

function readFeed(c: Check, s: Obj): LandingFeed {
  const agents =
    s.agents === undefined
      ? undefined
      : c.list(s, "agents", "feed.agents", (x, p) => ({
          name: c.str(x, "name", `${p}.name`),
          owner: c.str(x, "owner", `${p}.owner`),
          level: c.str(x, "level", `${p}.level`),
        }));
  const events = c.list(s, "events", "feed.events", (x, p) => {
    const tone = x.tone === undefined ? "info" : x.tone;
    if (!TONES.includes(tone as FeedTone)) c.fail(`${p}.tone musí být ok, warn nebo info`);
    return { who: c.str(x, "who", `${p}.who`), text: c.str(x, "text", `${p}.text`), tone: tone as FeedTone };
  });
  if (events.length < 3) c.fail(`feed.events má ${events.length} položek (má mít aspoň 3)`);
  const kpis = c.list(s, "kpis", "feed.kpis", (x, p) => ({
    value: c.str(x, "value", `${p}.value`),
    label: c.str(x, "label", `${p}.label`),
  }));
  if (kpis.length > 4) c.fail(`feed.kpis má ${kpis.length} položek (max. 4)`);
  return { title: c.str(s, "title", "feed.title"), intro: c.optStr(s, "intro", "feed.intro"), agents, events, kpis };
}

function readCalculator(c: Check, s: Obj): LandingCalculator {
  const formula = c.str(s, "formula", "calculator.formula");
  if (formula === "custom") c.fail("calculator.formula „custom“ zatím není implementovaná, použijte „hoursMonth“");
  if (formula !== "hoursMonth") c.fail(`calculator.formula „${formula}“ neznám (jen „hoursMonth“)`);
  const inputs = c.list(s, "inputs", "calculator.inputs", (x, p) => {
    const inp: CalcInput = {
      id: c.str(x, "id", `${p}.id`),
      label: c.str(x, "label", `${p}.label`),
      unit: c.str(x, "unit", `${p}.unit`),
      min: c.num(x, "min", `${p}.min`),
      max: c.num(x, "max", `${p}.max`),
      step: c.num(x, "step", `${p}.step`),
      value: c.num(x, "value", `${p}.value`),
    };
    if (inp.min >= inp.max) c.fail(`${p}: min musí být menší než max`);
    if (inp.step <= 0) c.fail(`${p}.step musí být kladné`);
    if (inp.value < inp.min || inp.value > inp.max) c.fail(`${p}.value musí být mezi min a max`);
    return inp;
  });
  const ids = inputs.map((i) => i.id);
  if (new Set(ids).size !== ids.length) c.fail("calculator.inputs: id se opakuje");
  for (const id of HOURS_MONTH_INPUTS) {
    if (!ids.includes(id)) c.fail(`calculator.inputs: pro formula „hoursMonth“ chybí vstup s id „${id}“`);
  }
  return {
    title: c.str(s, "title", "calculator.title"),
    intro: c.optStr(s, "intro", "calculator.intro"),
    inputs,
    formula: "hoursMonth",
    resultLabel: c.str(s, "resultLabel", "calculator.resultLabel"),
    note: c.str(s, "note", "calculator.note"),
  };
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
    demo: c.section(d, "demo", (s) => readDemo(c, s)),
    story: c.section(d, "story", (s) => readStory(c, s)),
    feed: c.section(d, "feed", (s) => readFeed(c, s)),
    calculator: c.section(d, "calculator", (s) => readCalculator(c, s)),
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
