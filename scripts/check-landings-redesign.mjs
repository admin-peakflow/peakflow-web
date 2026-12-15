// Kontrola textů servisních stránek v novém modelu (redesign-spec.md 6.3 a 4.2–4.3).
//
//   node scripts/check-landings-redesign.mjs          stránky s pageType (gate)
//   node scripts/check-landings-redesign.mjs --all    zakázané řetězce a ECOTERM/Raynet i u starých stránek
//
// Končí řádkem `REDESIGN CHECK: PASS` nebo `REDESIGN CHECK: FAIL` (exit 1).
//
// 1. Zakázané řetězce (spec 6.3) a pomlčka jako spojka vět.
// 2. Opakované fráze ze seznamu 4.2: nejvýš na 3 stránkách (z těch v novém modelu), nikdy 2× na jedné.
//    „bez přepisování“ v H1 nejvýš 1 stránka, tlačítka „Probrat …“ nejvýš 5 stránek.
// 3. Podobnost: dvě stránky nesmí sdílet úsek delší než 8 slov (9 slov po sobě), kromě kontaktních vět.
//    Nová stránka se porovnává se všemi ostatními (i starými), staré mezi sebou ne.
// 4. ECOTERM a Raynet: stránka, která jmenuje ECOTERM (text nebo reference ecoterm-*), nesmí
//    obsahovat „Raynet“ mimo fit.notFor.
// 5. Styl (4.3): „na míru“ max. 3×, „sám/sama/samo“ max. 4×, tučně max. 2×, „jeden systém“ a
//    „na jednom místě“ vůbec.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const ALL = process.argv.includes("--all");
const DIR = join("content", "sluzby");

const FORBIDDEN = [
  "od října 2026", "od listopadu 2026", "od prosince 2026", "nahradili jsme Raynet", "Mergado", "Pobo",
  "Biolevel", "11 obchodníky", "deseti obchodníky", "jako Dreamy", "hodin týdně", "hodin měsíčně",
  "ušetří", "technici v tom jezdí", "objedná sám", "AI kolega", "samoučící", "—",
  // z knihovny a rozhodnutí majitele
  "první firma přes něj podepisuje", "jednotky dolarů", "15 Kč", "−0,8 %", "čteme chaty", "automatizujeme pozice",
];
const FORBIDDEN_NEW = [" – ", " -- ", "jeden systém", "na jednom místě", "Platíte za software"];

/** Fráze ze 4.2. `re` hledá v celém textu stránky (bez diakritiky, malými). */
const REPEATED = [
  ["Poznáváte se?", /poznavate se\?/g],
  ["Tři situace, které znáte z …", /tri situace, ktere znate z/g],
  ["Vyberte si situaci. Ukážeme, jak to probíhá dnes", /vyberte si situaci/g],
  ["Co se … děje, zatímco …", /co se [^.?!]{0,60}deje, zatimco/g],
  ["Kdy nás nepotřebujete", /kdy nas nepotrebujete/g],
  ["Jak spolupráce probíhá", /jak spoluprace probiha/g],
  ["AI a Second Brain", /ai a second brain/g],
  ["jen po schválení", /jen po schvaleni/g],
  ["Hotovo po vašem schválení", /hotovo po vasem schvaleni/g],
  ["data zpracováváme v EU", /data zpracovavame v eu/g],
  ["předem a písemně", /predem a pisemne/g],
  ["Ceník na webu nemáme", /cenik na webu nemame/g],
  ["Bez prezentace a bez závazku", /bez (obchodni )?prezentace a bez zavazku/g],
  ["Řekneme vám rovnou, jestli …", /rekneme vam rovnou, jestli/g],
  ["Když vám bude stačit …, řekneme to", /kdyz vam bude stacit[^.]{0,80}rekneme/g],
  ["Začneme tím, co vás zdržuje nejvíc", /zacneme tim, co vas zdrzuje nejvic/g],
  ["30 minut nad vaším …", /30 minut nad vasim/g],
];

/** Klíče, které nejsou text pro čtenáře. */
const SKIP_KEYS = new Set([
  "slug", "draft", "pageType", "accent", "href", "src", "logo", "key", "ref", "numbers", "image", "frame",
  "kind", "status", "provenBy", "principles", "sectionOrder", "related", "tone", "human", "proven",
]);

const fold = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Všechny texty stránky jako [cesta, text]. */
function texts(node, path = "", out = []) {
  if (typeof node === "string") out.push([path, node]);
  else if (Array.isArray(node)) node.forEach((x, i) => texts(x, `${path}[${i}]`, out));
  else if (node && typeof node === "object") {
    for (const [k, v] of Object.entries(node)) {
      if (SKIP_KEYS.has(k)) continue;
      // proofBar.items a heroVisual.items jsou odkazy na čísla
      if (k === "items" && (path === "proofBar" || path === "heroVisual") && Array.isArray(v) && v.every((x) => typeof x === "string" && /^[a-z0-9-]+\.[a-z0-9]+$/.test(x))) continue;
      texts(v, path ? `${path}.${k}` : k, out);
    }
  }
  return out;
}

const plain = (s) => s.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\*\*/g, "");

const pages = readdirSync(DIR)
  .filter((f) => f.endsWith(".json"))
  .map((f) => {
    const data = JSON.parse(readFileSync(join(DIR, f), "utf8"));
    const t = texts(data);
    return { slug: f.replace(/\.json$/, ""), data, isNew: !!data.pageType, t, full: t.map(([, s]) => plain(s)).join("\n") };
  });
const fresh = pages.filter((p) => p.isNew);
const scope = ALL ? pages : fresh;

const errors = [];
const err = (slug, msg) => errors.push(`${slug}: ${msg}`);

/* 1. Zakázané řetězce */
for (const p of scope) {
  for (const [path, s] of p.t) {
    for (const f of FORBIDDEN) if (s.includes(f)) err(p.slug, `zakázaný řetězec „${f}“ v ${path}`);
    if (p.isNew) for (const f of FORBIDDEN_NEW) if (s.includes(f)) err(p.slug, `zakázaný řetězec „${f.trim()}“ v ${path}`);
  }
}

/* 2. Opakované fráze */
for (const [label, re] of REPEATED) {
  const on = [];
  for (const p of fresh) {
    const n = (fold(p.full).match(re) || []).length;
    if (n > 1) err(p.slug, `fráze „${label}“ je na stránce ${n}×`);
    if (n) on.push(p.slug);
  }
  if (on.length > 3) errors.push(`fráze „${label}“ je na ${on.length} stránkách (max. 3): ${on.join(", ")}`);
}
const h1Rewrite = fresh.filter((p) => /bez prepisovani/.test(fold(p.data.h1 || "")));
if (h1Rewrite.length > 1) errors.push(`„bez přepisování“ v H1 na ${h1Rewrite.length} stránkách (max. 1): ${h1Rewrite.map((p) => p.slug).join(", ")}`);
const probrat = fresh.filter((p) => /^probrat/i.test(p.data.cta?.button || ""));
if (probrat.length > 5) errors.push(`tlačítko „Probrat …“ na ${probrat.length} stránkách (max. 5)`);

/* 3. Podobnost (9 slov po sobě) */
const CONTACT = /(@|\+420|telefon|e-mail|gdpr|osobnich udaju)/;
function shingles(p) {
  const set = new Map();
  for (const [path, s] of p.t) {
    for (const sentence of plain(s).split(/(?<=[.!?:;])\s+|\n+/)) {
      const f = fold(sentence);
      if (CONTACT.test(f)) continue;
      const w = f.match(/[a-z0-9]+/g) || [];
      for (let i = 0; i + 9 <= w.length; i++) {
        const k = w.slice(i, i + 9).join(" ");
        if (!set.has(k)) set.set(k, path);
      }
    }
  }
  return set;
}
const sh = new Map(pages.map((p) => [p.slug, shingles(p)]));
for (const p of fresh) {
  const mine = sh.get(p.slug);
  for (const q of pages) {
    if (q.slug === p.slug || (q.isNew && q.slug < p.slug)) continue;
    const theirs = sh.get(q.slug);
    for (const [k, path] of mine) {
      if (theirs.has(k)) {
        err(p.slug, `sdílí s ${q.slug} úsek delší než 8 slov („${k} …“, ${path})`);
        break;
      }
    }
  }
}

/* 4. ECOTERM a Raynet */
for (const p of scope) {
  const refs = JSON.stringify([p.data.references, p.data.outcomes, p.data.heroVisual, p.data.proofBar, p.data.stack?.items]);
  // Princip „testy“ v šabloně cituje kontroly ECOTERMu (components/landing/sections/Stack.tsx).
  const names = /ECOTERM/i.test(p.full) || /"ecoterm-/.test(refs) || (p.data.stack?.principles || []).includes("testy");
  if (!names) continue;
  for (const [path, s] of p.t) {
    if (/raynet/i.test(s) && !path.startsWith("fit.notFor")) err(p.slug, `jmenuje ECOTERM a zároveň Raynet v ${path}`);
  }
}

/* 5. Styl */
for (const p of fresh) {
  const f = fold(p.full);
  const count = (re) => (f.match(re) || []).length;
  if (count(/na miru/g) > 3) err(p.slug, `„na míru“ ${count(/na miru/g)}× (max. 3)`);
  const sam = count(/\bsam[aoy]?\b/g);
  if (sam > 4) err(p.slug, `„sám/sama/samo“ ${sam}× (max. 4)`);
  const bold = p.t.reduce((n, [, s]) => n + (s.match(/\*\*[^*]+\*\*/g) || []).length, 0);
  if (bold > 2) err(p.slug, `tučně ${bold}× (max. 2)`);
}

console.log(`Stránek v novém modelu: ${fresh.length} (${fresh.map((p) => p.slug).join(", ") || "žádná"})${ALL ? `, kontrola --all nad ${pages.length}` : ""}`);
if (errors.length) {
  console.log(errors.map((e) => `- ${e}`).join("\n"));
  console.log("REDESIGN CHECK: FAIL");
  process.exit(1);
}
console.log("REDESIGN CHECK: PASS");
