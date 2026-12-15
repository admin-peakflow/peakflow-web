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
import { getReference, isUsableReference, resolveNumber } from "./references";
import { publicFileExists, publicImageSize } from "./imageSize";

const DIR = join(process.cwd(), "content", "sluzby");
const SHOW_DRAFTS = process.env.BLOG_DRAFTS === "1";

export type Card = { title: string; body: string };

/* ---- Redesign 2026-12 (redesign-spec.md kap. 6) ---- */

export type PageType = "system" | "integrace" | "obor" | "sluzba" | "ai" | "proces";
export type Accent = "teal" | "blue" | "coral" | "green" | "amber" | "violet";
export const PAGE_TYPES: PageType[] = ["system", "integrace", "obor", "sluzba", "ai", "proces"];
export const ACCENTS: Accent[] = ["teal", "blue", "coral", "green", "amber", "violet"];

/** Odkaz na číslo v knihovně referencí: "<klíč reference>.<id čísla>", např. "dreamy-data.varianty". */
export type NumberRef = string;

/** Obrázek z public/ s rozměry dopočítanými při buildu (skutečný poměr stran). */
export type Shot = { src: string; alt: string; frame: "browser" | "phone" | "plain"; width: number; height: number };

/** Ukázkový dokument (protokol, přehled, karta smlouvy). Vždy vymyšlená data se štítkem. */
export type SampleDoc = { title: string; meta?: string; rows: [string, string][]; highlight?: string; note?: string };

export type HeroVisual =
  | { kind: "screenshot"; shots: Shot[]; caption: string }
  | { kind: "numbers"; items: NumberRef[]; note?: string }
  | { kind: "flow"; nodes: { name: string; note?: string; proven: boolean }[]; caption?: string }
  | { kind: "compare"; before: { label: string; items: string[] }; after: { label: string; items: string[] } }
  | { kind: "document"; title: string; meta?: string; rows: [string, string][]; highlight?: string; sampleLabel: string }
  | { kind: "chat"; sampleLabel: string };

export type Outcome = { ref?: NumberRef; title: string; body?: string };

export type LandingReference = { key: string; angle: string; numbers: NumberRef[]; image?: string };

export type StackPrinciple = "vlastnictvi" | "zalohy" | "prihlaseni" | "testy" | "role" | "log" | "soubeh" | "jenCteni";
export const STACK_PRINCIPLES: StackPrinciple[] = ["vlastnictvi", "zalohy", "prihlaseni", "testy", "role", "log", "soubeh", "jenCteni"];

/** `badge` přepíše štítek „napojujeme“ / „u <klient>“ (např. „používáme“ u nástroje bez reference). */
export type StackItem = { name: string; body: string; logo?: string; provenBy?: string; badge?: string };

export type AiReady = {
  kicker?: string;
  title: string;
  body?: string;
  can: Card[];
  needsApproval: string[];
  never?: string[];
  /** Nadpisy sloupců (sám / se schválením / nikdy). Šablona je nepíše. */
  labels: { can: string; needsApproval: string; never?: string; log: string; data: string };
  log: string;
  data: string;
  /** Interní, na webu se nezobrazuje jako štítek. Řídí jen čas sloves v textu. */
  status: "bezi" | "pripraveno" | "nabizime";
};

/** Sekce, které se skládají podle typu stránky. Hero, FAQ, Související a CTA jsou vždy. */
export type SectionId =
  | "proofBar" | "pains" | "outcomes" | "references" | "midCta" | "how" | "features"
  | "sample" | "story" | "stack" | "aiReady" | "table" | "fit" | "guarantee" | "process";

/** Pořadí sekcí podle typu (spec kap. 3). Pruh důkazu je tam, kde stránka má čísla. */
export const SECTION_ORDER: Record<PageType, SectionId[]> = {
  system: ["proofBar", "pains", "outcomes", "references", "midCta", "features", "aiReady", "stack", "table", "fit", "guarantee"],
  integrace: ["proofBar", "pains", "how", "outcomes", "references", "midCta", "table", "stack", "aiReady", "fit"],
  obor: ["references", "story", "outcomes", "features", "aiReady", "stack", "fit"],
  sluzba: ["proofBar", "features", "process", "pains", "references", "guarantee", "midCta", "stack", "aiReady", "fit"],
  ai: ["pains", "sample", "aiReady", "references", "midCta", "outcomes", "stack", "guarantee", "fit"],
  proces: ["proofBar", "pains", "how", "outcomes", "sample", "references", "midCta", "aiReady", "stack", "fit"],
};

/** Povinné sekce podle typu (spec kap. 3 a 6.2 bod 5). */
const REQUIRED: Record<PageType, SectionId[]> = {
  system: ["pains", "outcomes", "references", "features", "aiReady", "stack", "table", "fit"],
  integrace: ["pains", "how", "outcomes", "references", "table", "stack", "aiReady", "fit"],
  obor: ["references", "story", "outcomes", "features", "aiReady", "stack", "fit"],
  sluzba: ["features", "process", "pains", "references", "guarantee", "stack", "aiReady", "fit"],
  ai: ["pains", "sample", "aiReady", "references", "outcomes", "stack", "guarantee", "fit"],
  proces: ["pains", "how", "outcomes", "sample", "references", "aiReady", "stack", "fit"],
};

/** Povolené hero podle typu (spec 3.1). */
const HERO_BY_TYPE: Record<PageType, HeroVisual["kind"][]> = {
  system: ["screenshot", "numbers"],
  integrace: ["flow", "screenshot", "compare"],
  obor: ["screenshot", "numbers", "document"],
  sluzba: ["screenshot", "numbers", "compare", "document"],
  ai: ["chat", "numbers"],
  proces: ["document", "compare"],
};

/** Pásy, které se do limitu 9 obsahových sekcí nepočítají. */
const STRIPS: SectionId[] = ["proofBar", "midCta"];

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
  pains?: { kicker?: string; title: string; intro?: string; items: Card[] };
  /** `human: true` = krok, kde rozhoduje člověk (povinný u typu proces). */
  how?: { kicker?: string; title: string; intro?: string; steps: (Card & { human?: boolean })[] };
  /** U typu obor rozcestník: položka s `href` je odkaz na stránku služby. */
  features?: { kicker?: string; title: string; intro?: string; items: (Card & { href?: string })[] };
  ai?: { title: string; body: string; items: Card[] };
  systems?: { title: string; items: string[] };
  table?: { kicker?: string; title: string; intro?: string; head: string[]; rows: string[][] };
  proof?: { title: string; body: string };
  notFor?: { title: string; items: string[] };
  /** `output` = co klient po kroku dostane do ruky (povinné u typu sluzba). */
  process?: { kicker?: string; title: string; intro?: string; steps: (Card & { output?: string })[] };
  faq: { q: string; a: string }[];
  related?: { landings: string[]; articles: string[] };
  /** `heroLink` = druhý odkaz v hero (kotva na důkaz, např. #reference). */
  cta: { title: string; body: string; button: string; heroLink?: { text: string; href: string } };
  /* ---- Interaktivní sekce (volitelné) ---- */
  demo?: LandingDemo;
  story?: LandingStory;
  feed?: LandingFeed;
  calculator?: LandingCalculator;
  draft: boolean;

  /* ---- Redesign 2026-12: stránka bez pageType se vykreslí starou cestou ---- */
  pageType?: PageType;
  accent?: Accent;
  heroVisual?: HeroVisual;
  /** Pruh důkazu pod hero. Bez `items` se vezme první číslo každé reference. */
  proofBar?: { items?: NumberRef[]; note?: string };
  outcomes?: { kicker?: string; title: string; intro?: string; items: Outcome[] };
  references?: { kicker?: string; title: string; intro?: string; items: LandingReference[]; gapNote?: string };
  stack?: { kicker?: string; title: string; intro?: string; principles: StackPrinciple[]; items: StackItem[] };
  aiReady?: AiReady;
  fit?: { kicker?: string; title: string; forLabel: string; notForLabel: string; for: string[]; notFor: string[] };
  guarantee?: { kicker?: string; title: string; items: Card[]; risksLabel?: string; risks?: Card[] };
  midCta?: { text: string; button: string; href: string };
  /** Ukázka výstupu na vymyšlených datech (dokumenty a/nebo obrazovky). */
  sample?: { kicker?: string; title: string; intro?: string; documents: SampleDoc[]; shots: Shot[] };
  /** Štítek ukázky („ukázka s vymyšlenými daty“). Povinný u demo, feed, story, sample. */
  sampleLabel?: string;
  /** Výjimka z pořadí daného typem. Jen se zdůvodněním v review. */
  sectionOrder?: SectionId[];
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
  kicker?: string;
  title: string;
  intro?: string;
  /** Popisky sloupců (výchozí Dřív / S námi / Co s tím dělá AI jen u staré šablony). */
  labels?: { before: string; after: string; ai: string };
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
  const labels = c.section(s, "labels", (lb) => ({
    before: c.str(lb, "before", "story.labels.before"),
    after: c.str(lb, "after", "story.labels.after"),
    ai: c.str(lb, "ai", "story.labels.ai"),
  }));
  return { kicker: c.optStr(s, "kicker", "story.kicker"), title: c.str(s, "title", "story.title"), intro: c.optStr(s, "intro", "story.intro"), labels, tabs };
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

/* ---------- Redesign 2026-12: nová pole a pravidla (spec 6.2) ---------- */

const words = (s: string) => plainText(s).split(/\s+/).filter(Boolean).length;

/** Obrázek z public/: musí existovat, rozměry se dopočítají. */
function readShot(c: Check, x: Obj, p: string, frames = true): Shot {
  const src = c.str(x, "src", `${p}.src`);
  if (!publicFileExists(src)) c.fail(`${p}.src „${src}“ v public/ neexistuje`);
  const size = publicImageSize(src);
  if (!size) c.fail(`${p}.src „${src}“: neumím přečíst rozměry (jen WebP, PNG, JPEG)`);
  const frame = x.frame === undefined ? "plain" : x.frame;
  if (!frames && frame !== "plain") c.fail(`${p}.frame tady nejde`);
  if (frame !== "browser" && frame !== "phone" && frame !== "plain") c.fail(`${p}.frame musí být browser, phone nebo plain`);
  return { src, alt: c.str(x, "alt", `${p}.alt`), frame, ...size };
}

/** Ukázková obrazovka aplikace (vymyšlená data) potřebuje popisek „ukázková verze“. */
const isAppSample = (src: string) => src.startsWith("/aplikace/") || src.startsWith("/ukazky/");

function numberRef(c: Check, ref: unknown, p: string): NumberRef {
  if (typeof ref !== "string" || !ref.trim()) c.fail(`chybí ${p}`);
  const n = resolveNumber(ref.trim());
  if (typeof n === "string") c.fail(`${p}: ${n}`);
  return ref.trim();
}

function numberRefs(c: Check, o: Obj, key: string, p: string, min: number, max: number): NumberRef[] {
  const v = o[key] ?? [];
  if (!Array.isArray(v)) c.fail(`${p} musí být seznam odkazů „klíč.id“`);
  if (v.length < min || v.length > max) c.fail(`${p} má ${v.length} položek (má mít ${min}–${max})`);
  return v.map((r, i) => numberRef(c, r, `${p}[${i}]`));
}

function readDoc(c: Check, x: Obj, p: string): SampleDoc {
  return {
    title: c.str(x, "title", `${p}.title`),
    meta: c.optStr(x, "meta", `${p}.meta`),
    rows: c.pairs(x, "rows", `${p}.rows`),
    highlight: c.optStr(x, "highlight", `${p}.highlight`),
    note: c.optStr(x, "note", `${p}.note`),
  };
}

function readHeroVisual(c: Check, s: Obj): HeroVisual {
  const kind = c.str(s, "kind", "heroVisual.kind");
  switch (kind) {
    case "screenshot": {
      const shots = c.list(s, "shots", "heroVisual.shots", (x, p) => readShot(c, x, p));
      if (shots.length > 3) c.fail(`heroVisual.shots má ${shots.length} obrázků (max. 3)`);
      const caption = c.str(s, "caption", "heroVisual.caption");
      if (shots.some((sh) => isAppSample(sh.src)) && !/ukázkov/i.test(caption)) {
        c.fail("heroVisual.caption: u obrazovky aplikace musí popisek říct „ukázková verze“");
      }
      return { kind: "screenshot", shots, caption };
    }
    case "numbers":
      return { kind: "numbers", items: numberRefs(c, s, "items", "heroVisual.items", 2, 3), note: c.optStr(s, "note", "heroVisual.note") };
    case "flow": {
      const nodes = c.list(s, "nodes", "heroVisual.nodes", (x, p) => {
        if (typeof x.proven !== "boolean") c.fail(`chybí ${p}.proven (true/false)`);
        return { name: c.str(x, "name", `${p}.name`), note: c.optStr(x, "note", `${p}.note`), proven: x.proven as boolean };
      });
      if (nodes.length < 2 || nodes.length > 6) c.fail(`heroVisual.nodes má ${nodes.length} položek (má mít 2–6)`);
      return { kind: "flow", nodes, caption: c.optStr(s, "caption", "heroVisual.caption") };
    }
    case "compare": {
      const side = (key: "before" | "after") => {
        const o = c.obj(s, key, `heroVisual.${key}`);
        return { label: c.str(o, "label", `heroVisual.${key}.label`), items: c.strList(o, "items", `heroVisual.${key}.items`) };
      };
      return { kind: "compare", before: side("before"), after: side("after") };
    }
    case "document":
      return { kind: "document", ...readDoc(c, s, "heroVisual"), sampleLabel: c.str(s, "sampleLabel", "heroVisual.sampleLabel") };
    case "chat":
      return { kind: "chat", sampleLabel: c.str(s, "sampleLabel", "heroVisual.sampleLabel") };
    default:
      c.fail(`heroVisual.kind „${kind}“ neznám (screenshot, numbers, flow, compare, document, chat)`);
  }
}

function readRedesign(c: Check, d: Obj, base: Landing): Landing {
  const type = d.pageType as PageType;
  if (!PAGE_TYPES.includes(type)) c.fail(`pageType „${String(d.pageType)}“ neznám (${PAGE_TYPES.join(", ")})`);
  const accent = c.str(d, "accent") as Accent;
  if (!ACCENTS.includes(accent)) c.fail(`accent „${accent}“ neznám (${ACCENTS.join(", ")})`);
  const kick = (s: Obj, path: string) => c.optStr(s, "kicker", `${path}.kicker`);

  const heroVisual = readHeroVisual(c, c.obj(d, "heroVisual"));
  if (!HERO_BY_TYPE[type].includes(heroVisual.kind)) {
    c.fail(`heroVisual.kind „${heroVisual.kind}“ u typu ${type} nejde (povoleno: ${HERO_BY_TYPE[type].join(", ")})`);
  }
  if (heroVisual.kind === "chat" && !base.demo) c.fail("heroVisual „chat“ potřebuje pole demo");

  const proofBar = c.section(d, "proofBar", (s) => ({
    items: s.items === undefined ? undefined : numberRefs(c, s, "items", "proofBar.items", 2, 3),
    note: c.optStr(s, "note", "proofBar.note"),
  }));

  const outcomes = c.section(d, "outcomes", (s) => {
    const items = c.list(s, "items", "outcomes.items", (x, p) => ({
      ref: x.ref === undefined ? undefined : numberRef(c, x.ref, `${p}.ref`),
      title: c.str(x, "title", `${p}.title`),
      body: c.optStr(x, "body", `${p}.body`),
    }));
    if (items.length < 3 || items.length > 5) c.fail(`outcomes.items má ${items.length} položek (má mít 3–5)`);
    return { kicker: kick(s, "outcomes"), title: c.str(s, "title", "outcomes.title"), intro: c.optStr(s, "intro", "outcomes.intro"), items };
  });

  const references = c.section(d, "references", (s) => {
    const raw = s.items ?? [];
    if (!Array.isArray(raw)) c.fail("references.items musí být seznam");
    const items = raw.map((x, i): LandingReference => {
      const p = `references.items[${i}]`;
      if (!isObj(x)) c.fail(`chybí ${p}`);
      const key = c.str(x, "key", `${p}.key`);
      const ref = getReference(key);
      if (!ref) c.fail(`${p}.key „${key}“ v knihovně referencí není`);
      if (!isUsableReference(ref)) c.fail(`${p}.key „${key}“ má kind „${ref.kind}“ a do sekce Reference nesmí`);
      const numbers = numberRefs(c, x, "numbers", `${p}.numbers`, 0, 3);
      for (const n of numbers) if (!n.startsWith(`${key}.`)) c.fail(`${p}.numbers: „${n}“ nepatří k referenci „${key}“`);
      const image = c.optStr(x, "image", `${p}.image`);
      if (image && !ref.images.some((im) => im.src === image)) c.fail(`${p}.image „${image}“ není mezi obrázky reference „${key}“ v knihovně`);
      return { key, angle: c.str(x, "angle", `${p}.angle`), numbers, image };
    });
    if (items.length > 3) c.fail(`references.items má ${items.length} položek (max. 3)`);
    const gapNote = c.optStr(s, "gapNote", "references.gapNote");
    if (items.length === 0 && !gapNote) c.fail("references: bez položek je povinné gapNote");
    return { kicker: kick(s, "references"), title: c.str(s, "title", "references.title"), intro: c.optStr(s, "intro", "references.intro"), items, gapNote };
  });

  const stack = c.section(d, "stack", (s) => {
    const principles = c.strList(s, "principles", "stack.principles") as StackPrinciple[];
    for (const pr of principles) if (!STACK_PRINCIPLES.includes(pr)) c.fail(`stack.principles: „${pr}“ neznám (${STACK_PRINCIPLES.join(", ")})`);
    if (principles.length < 3 || principles.length > 4) c.fail(`stack.principles má ${principles.length} položek (má mít 3–4)`);
    const items = c.list(s, "items", "stack.items", (x, p) => {
      const logo = c.optStr(x, "logo", `${p}.logo`);
      if (logo && logo.startsWith("/") && !publicFileExists(logo)) c.fail(`${p}.logo „${logo}“ v public/ neexistuje`);
      const provenBy = c.optStr(x, "provenBy", `${p}.provenBy`);
      if (provenBy && !getReference(provenBy)) c.fail(`${p}.provenBy „${provenBy}“ v knihovně referencí není`);
      const badge = c.optStr(x, "badge", `${p}.badge`);
      if (badge && provenBy) c.fail(`${p}: badge a provenBy zároveň nejde`);
      return { name: c.str(x, "name", `${p}.name`), body: c.str(x, "body", `${p}.body`), logo, provenBy, badge };
    });
    if (items.length < 2 || items.length > 6) c.fail(`stack.items má ${items.length} položek (má mít 2–6)`);
    return { kicker: kick(s, "stack"), title: c.str(s, "title", "stack.title"), intro: c.optStr(s, "intro", "stack.intro"), principles, items };
  });

  const aiReady = c.section(d, "aiReady", (s): AiReady => {
    const status = c.str(s, "status", "aiReady.status");
    if (status !== "bezi" && status !== "pripraveno" && status !== "nabizime") c.fail("aiReady.status musí být bezi, pripraveno nebo nabizime");
    const can = c.cards(s, "can", "aiReady.can");
    const maxCan = type === "sluzba" ? 2 : 4;
    if (can.length < 2 || can.length > maxCan) c.fail(`aiReady.can má ${can.length} položek (má mít 2–${maxCan})`);
    const needsApproval = c.strList(s, "needsApproval", "aiReady.needsApproval");
    if (needsApproval.length > 4) c.fail(`aiReady.needsApproval má ${needsApproval.length} položek (max. 4)`);
    const never = s.never === undefined ? undefined : c.strList(s, "never", "aiReady.never");
    const lb = c.obj(s, "labels", "aiReady.labels");
    return {
      kicker: kick(s, "aiReady"),
      title: c.str(s, "title", "aiReady.title"),
      body: c.optStr(s, "body", "aiReady.body"),
      can,
      needsApproval,
      never,
      labels: {
        can: c.str(lb, "can", "aiReady.labels.can"),
        needsApproval: c.str(lb, "needsApproval", "aiReady.labels.needsApproval"),
        never: never ? c.str(lb, "never", "aiReady.labels.never") : undefined,
        log: c.str(lb, "log", "aiReady.labels.log"),
        data: c.str(lb, "data", "aiReady.labels.data"),
      },
      log: c.str(s, "log", "aiReady.log"),
      data: c.str(s, "data", "aiReady.data"),
      status,
    };
  });

  const fit = c.section(d, "fit", (s) => {
    const f = { kicker: kick(s, "fit"), title: c.str(s, "title", "fit.title"), forLabel: c.str(s, "forLabel", "fit.forLabel"), notForLabel: c.str(s, "notForLabel", "fit.notForLabel"), for: c.strList(s, "for", "fit.for"), notFor: c.strList(s, "notFor", "fit.notFor") };
    for (const k of ["for", "notFor"] as const) if (f[k].length < 2 || f[k].length > 4) c.fail(`fit.${k} má ${f[k].length} položek (má mít 2–4)`);
    return f;
  });

  const guarantee = c.section(d, "guarantee", (s) => {
    const items = c.cards(s, "items", "guarantee.items");
    if (items.length > 4) c.fail(`guarantee.items má ${items.length} položek (max. 4)`);
    const risks = s.risks === undefined ? undefined : c.cards(s, "risks", "guarantee.risks");
    return { kicker: kick(s, "guarantee"), title: c.str(s, "title", "guarantee.title"), items, risksLabel: risks ? c.str(s, "risksLabel", "guarantee.risksLabel") : undefined, risks };
  });

  const midCta = c.section(d, "midCta", (s) => {
    const href = c.str(s, "href", "midCta.href");
    if (!href.startsWith("/") && !href.startsWith("https://")) c.fail("midCta.href musí být /cesta/ nebo https://");
    return { text: c.str(s, "text", "midCta.text"), button: c.str(s, "button", "midCta.button"), href };
  });

  const sample = c.section(d, "sample", (s) => {
    const documents = s.documents === undefined ? [] : c.list(s, "documents", "sample.documents", (x, p) => readDoc(c, x, p));
    const shots = s.shots === undefined ? [] : c.list(s, "shots", "sample.shots", (x, p) => readShot(c, x, p));
    if (!documents.length && !shots.length) c.fail("sample: chybí documents nebo shots");
    return { kicker: kick(s, "sample"), title: c.str(s, "title", "sample.title"), intro: c.optStr(s, "intro", "sample.intro"), documents, shots };
  });

  const sampleLabel = c.optStr(d, "sampleLabel");
  let sectionOrder: SectionId[] | undefined;
  if (d.sectionOrder !== undefined) {
    sectionOrder = c.strList(d, "sectionOrder") as SectionId[];
    const known = new Set(Object.values(SECTION_ORDER).flat());
    for (const id of sectionOrder) if (!known.has(id)) c.fail(`sectionOrder: sekci „${id}“ neznám`);
  }

  const l: Landing = { ...base, pageType: type, accent, heroVisual, proofBar, outcomes, references, stack, aiReady, fit, guarantee, midCta, sample, sampleLabel, sectionOrder };

  /* --- Pravidla podle typu a limity (spec 6.2) --- */
  const order = sectionOrder ?? SECTION_ORDER[type];
  for (const old of ["proof", "ai", "systems", "notFor", "calculator"] as const) {
    if (d[old] !== undefined) c.fail(`pole „${old}“ se v novém modelu nepoužívá (nahrazuje ho ${{ proof: "references", ai: "aiReady", systems: "stack", notFor: "fit", calculator: "nic, kalkulačka je zakázaná" }[old]})`);
  }
  if (base.feed && base.slug !== "second-brain") c.fail("feed smí být jen na /second-brain/");
  if (base.story && type !== "obor") c.fail("story smí být jen u typu obor");
  if (base.story && !base.story.labels) c.fail("story.labels: v novém modelu popisky sloupců píše stránka");
  const has = (id: SectionId): boolean => (id === "proofBar" ? true : id === "story" ? !!l.story : !!(l as Record<string, unknown>)[id]);
  for (const id of REQUIRED[type]) if (!has(id)) c.fail(`typ ${type}: chybí povinná sekce ${id}`);
  for (const id of ["pains", "outcomes", "references", "midCta", "how", "features", "sample", "story", "stack", "aiReady", "table", "fit", "guarantee", "process"] as SectionId[]) {
    if (id === "story" ? l.story : (l as Record<string, unknown>)[id]) {
      if (!order.includes(id)) c.fail(`sekce ${id} se u typu ${type} nevykresluje (pořadí: ${order.join(", ")})`);
    }
  }
  const content = order.filter((id) => !STRIPS.includes(id) && has(id));
  if (content.length > 9) c.fail(`stránka má ${content.length} obsahových sekcí (max. 9)`);
  const leadWords = words(base.lead);
  if (leadWords > 45) c.fail(`lead má ${leadWords} slov (max. 45)`);
  if (base.pains && base.pains.items.length > 4) c.fail(`pains.items má ${base.pains.items.length} položek (max. 4)`);
  if (base.features && base.features.items.length > 6) c.fail(`features.items má ${base.features.items.length} položek (max. 6)`);
  if (base.table && base.table.rows.length > 6) c.fail(`table.rows má ${base.table.rows.length} řádků (max. 6)`);
  if (base.faq.length < 5 || base.faq.length > 7) c.fail(`faq má ${base.faq.length} otázek (má mít 5–7)`);
  if (base.how && (base.how.steps.length < 3 || base.how.steps.length > 5)) c.fail(`how.steps má ${base.how.steps.length} kroků (má mít 3–5)`);
  if (base.process && (base.process.steps.length < 3 || base.process.steps.length > 4)) c.fail(`process.steps má ${base.process.steps.length} kroků (má mít 3–4)`);

  // Ukázky vždy se štítkem.
  if ((base.demo || base.feed || base.story || sample || heroVisual.kind === "document" || heroVisual.kind === "chat") && !sampleLabel) {
    c.fail("stránka má ukázku (demo, feed, story, sample nebo hero document/chat), chybí sampleLabel");
  }
  if (sample?.shots.length && !sample.intro && !sampleLabel) c.fail("sample.shots: chybí popisek ukázky");

  // Typové povinnosti.
  if (type === "system" && stack) {
    for (const pr of ["zalohy", "prihlaseni", "testy"] as StackPrinciple[]) if (!stack.principles.includes(pr)) c.fail(`typ system: stack.principles musí obsahovat „${pr}“`);
  }
  if (type === "ai" && !aiReady?.never?.length) c.fail("typ ai: aiReady.never je povinné (tabulka sám / se schválením / nikdy)");
  if (type === "proces" && !base.how?.steps.some((s) => s.human)) c.fail("typ proces: how.steps potřebuje krok, kde rozhoduje člověk (human: true)");
  if (type === "sluzba" && base.process?.steps.some((s) => !s.output)) c.fail("typ sluzba: každý krok process.steps potřebuje output (co klient dostane)");
  if (type === "obor" && base.features?.items.some((it) => !it.href)) c.fail("typ obor: features je rozcestník, každá položka potřebuje href");
  return l;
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

  const isNew = d.pageType !== undefined;
  let points: string[] = [];
  if (!isNew) {
    const hero = c.obj(d, "hero");
    points = c.strList(hero, "points", "hero.points");
    if (points.length < 3 || points.length > 4) c.fail(`hero.points má ${points.length} položek (má mít 3–4)`);
  } else if (d.hero !== undefined) {
    c.fail("hero.points se v novém modelu (pageType) nepoužívá, hero určuje heroVisual");
  }
  const kick = (s: Obj, path: string) => c.optStr(s, "kicker", `${path}.kicker`);
  const intro = (s: Obj, path: string) => c.optStr(s, "intro", `${path}.intro`);

  const faqRaw = d.faq;
  if (!Array.isArray(faqRaw) || faqRaw.length === 0) c.fail("chybí faq");
  const faq = faqRaw.map((x, i) => {
    if (!isObj(x)) c.fail(`chybí faq[${i}]`);
    return { q: c.str(x, "q", `faq[${i}].q`), a: c.str(x, "a", `faq[${i}].a`) };
  });

  const cta = c.obj(d, "cta");

  if (d.draft !== undefined && typeof d.draft !== "boolean") c.fail("draft musí být true/false");

  const base: Landing = {
    slug,
    navTitle: c.str(d, "navTitle"),
    title,
    description,
    kicker: c.str(d, "kicker"),
    h1: c.str(d, "h1"),
    lead: c.str(d, "lead"),
    hero: { points },
    pains: c.section(d, "pains", (s) => ({
      kicker: kick(s, "pains"),
      title: c.str(s, "title", "pains.title"),
      intro: intro(s, "pains"),
      items: c.cards(s, "items", "pains.items"),
    })),
    how: c.section(d, "how", (s) => ({
      kicker: kick(s, "how"),
      title: c.str(s, "title", "how.title"),
      intro: isNew ? intro(s, "how") : c.str(s, "intro", "how.intro"),
      steps: c.list(s, "steps", "how.steps", (x, p) => ({
        title: c.str(x, "title", `${p}.title`),
        body: c.str(x, "body", `${p}.body`),
        human: x.human === undefined ? undefined : x.human === true,
      })),
    })),
    features: c.section(d, "features", (s) => ({
      kicker: kick(s, "features"),
      title: c.str(s, "title", "features.title"),
      intro: c.optStr(s, "intro", "features.intro"),
      items: c.list(s, "items", "features.items", (x, p) => ({
        title: c.str(x, "title", `${p}.title`),
        body: c.str(x, "body", `${p}.body`),
        href: c.optStr(x, "href", `${p}.href`),
      })),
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
      return { kicker: kick(s, "table"), title: c.str(s, "title", "table.title"), intro: intro(s, "table"), head, rows };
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
      kicker: kick(s, "process"),
      title: c.str(s, "title", "process.title"),
      intro: intro(s, "process"),
      steps: c.list(s, "steps", "process.steps", (x, p) => ({
        title: c.str(x, "title", `${p}.title`),
        body: c.str(x, "body", `${p}.body`),
        output: c.optStr(x, "output", `${p}.output`),
      })),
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
      heroLink: c.section(cta, "heroLink", (h) => ({
        text: c.str(h, "text", "cta.heroLink.text"),
        href: c.str(h, "href", "cta.heroLink.href"),
      })),
    },
    demo: c.section(d, "demo", (s) => readDemo(c, s)),
    story: c.section(d, "story", (s) => readStory(c, s)),
    feed: c.section(d, "feed", (s) => readFeed(c, s)),
    calculator: c.section(d, "calculator", (s) => readCalculator(c, s)),
    draft: d.draft === true,
  };
  return isNew ? readRedesign(c, d, base) : base;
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
