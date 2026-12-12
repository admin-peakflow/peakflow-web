// Kontrolní brána před nasazením: `npm run gate`.
// Končí řádkem `GATE: PASS` nebo `GATE: FAIL`. Bez PASS se nenasazuje.
//
// 1. typecheck (tsc --noEmit)
// 2. build (statický export do out/)
// 3. každá route ze sitemapy existuje v out/ jako index.html
// 4. každý lokální <img src> / href na /… v out/**/*.html míří na existující soubor
// 5. každá stránka má <title>, meta description a právě jeden <h1>
// 6. výchozí Consent Mode v2 je na každé stránce a v <head> před GTM
// 8. BLOG_DRAFTS=1 (náhled konceptů článků) není nasaditelný build
// 7. GTM import: každá {{proměnná}} v tazích existuje a každý parametr z lib/analytics.ts má proměnnou
// 9. servisní landingy (content/sluzby/*.json): validaci dělá lib/landings.ts při buildu (rozbitý
//    soubor build shodí); tady jen JSON parse a pak každá publikovaná stránka out/<slug>/index.html
//    má právě jeden <h1> a JSON-LD Service + FAQPage
// 10. texty stránek v novém modelu (s pageType): scripts/check-landings-redesign.mjs
//    (zakázané řetězce, opakované fráze, podobnost vět, ECOTERM vs. Raynet)
//
// Lint zatím není: `next lint` v projektu nemá ESLint konfiguraci.
import { execSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const failures = [];
const step = (name, fn) => {
  try {
    fn();
    console.log(`ok   ${name}`);
  } catch (e) {
    failures.push(`${name}: ${e.message.split("\n")[0]}`);
    console.log(`FAIL ${name}`);
  }
};
const run = (cmd) => execSync(cmd, { stdio: "inherit" });

step("no blog drafts in a deployable build", () => {
  if (process.env.BLOG_DRAFTS === "1") throw new Error("BLOG_DRAFTS=1 shows unreviewed articles, preview only");
});
const LANDINGS_DIR = join("content", "sluzby");
const landings = [];
step("service landing JSON parses", () => {
  if (!existsSync(LANDINGS_DIR)) return;
  const bad = [];
  for (const f of readdirSync(LANDINGS_DIR).filter((f) => f.endsWith(".json"))) {
    try {
      const data = JSON.parse(readFileSync(join(LANDINGS_DIR, f), "utf8"));
      if (data.draft !== true) landings.push(f.replace(/\.json$/, ""));
    } catch (e) {
      bad.push(`${f}: ${e.message}`);
    }
  }
  if (bad.length) throw new Error(bad.join("; "));
});
step("redesigned service landings: texts (check-landings-redesign)", () => run("node scripts/check-landings-redesign.mjs"));
step("typecheck", () => run("npx tsc --noEmit"));
// Build zároveň validuje content/sluzby/*.json (lib/landings.ts hodí chybu u chybějícího pole).
// `npm run build` = next build + scripts/set-html-lang.mjs (lang="en" pod /en/, PF-1011).
step("build", () => run("npm run build"));

const OUT = "out";
const htmlFiles = [];
const walk = (dir) => {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".html")) htmlFiles.push(p);
  }
};

step("sitemap routes exist", () => {
  const xml = readFileSync(join(OUT, "sitemap.xml"), "utf8");
  const routes = [...xml.matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]);
  if (!routes.length) throw new Error("sitemap.xml has no routes");
  const missing = routes.filter((r) => !existsSync(join(OUT, r, "index.html")));
  if (missing.length) throw new Error(`missing: ${missing.join(", ")}`);
});

step("local links and images resolve", () => {
  walk(OUT);
  const broken = new Set();
  for (const file of htmlFiles) {
    const html = readFileSync(file, "utf8");
    for (const m of html.matchAll(/(?:src|href)="(\/[^"#?]*)/g)) {
      const url = decodeURI(m[1]);
      if (url.startsWith("//")) continue;
      const target = join(OUT, url);
      const ok =
        existsSync(target) &&
        (statSync(target).isFile() || existsSync(join(target, "index.html")));
      if (!ok) broken.add(`${url} (in ${file})`);
    }
  }
  if (broken.size) throw new Error([...broken].slice(0, 10).join(", "));
});

step("every page has title, description, one h1", () => {
  const bad = [];
  for (const file of htmlFiles) {
    if (file.includes("404") || file.includes("_not-found")) continue;
    const html = readFileSync(file, "utf8");
    const h1 = (html.match(/<h1[\s>]/g) || []).length;
    if (!/<title>[^<]+<\/title>/.test(html)) bad.push(`${file}: no <title>`);
    if (!/<meta name="description" content="[^"]+"/.test(html)) bad.push(`${file}: no description`);
    if (h1 !== 1) bad.push(`${file}: ${h1}× <h1>`);
  }
  if (bad.length) throw new Error(bad.join("; "));
});

step("service landings: one h1, Service + FAQPage JSON-LD", () => {
  const bad = [];
  for (const slug of landings) {
    const file = join(OUT, slug, "index.html");
    if (!existsSync(file)) {
      bad.push(`${file}: missing`);
      continue;
    }
    const html = readFileSync(file, "utf8");
    const h1 = (html.match(/<h1[\s>]/g) || []).length;
    if (h1 !== 1) bad.push(`${file}: ${h1}× <h1>`);
    const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .flatMap((m) => {
        try {
          const d = JSON.parse(m[1]);
          return Array.isArray(d) ? d : [d];
        } catch {
          return [];
        }
      })
      .map((d) => d["@type"]);
    if (!ld.includes("Service")) bad.push(`${file}: no Service JSON-LD`);
    if (!ld.includes("FAQPage")) bad.push(`${file}: no FAQPage JSON-LD`);
  }
  if (bad.length) throw new Error(bad.join("; "));
});

step("consent default runs before GTM on every page", () => {
  const bad = [];
  for (const file of htmlFiles) {
    // Zástupná 404 servisních stránek (jen dokud žádná nevyšla, viz app/[landing]/page.tsx) nemá layout.
    if (file.includes("_404-sluzby")) continue;
    const html = readFileSync(file, "utf8");
    const consent = html.indexOf('<script id="consent-default">');
    const gtm = html.indexOf("googletagmanager.com/gtm.js");
    if (consent === -1) bad.push(`${file}: no consent default`);
    else if (gtm !== -1 && gtm < consent) bad.push(`${file}: GTM before consent default`);
    if (!html.includes("'consent','default'")) bad.push(`${file}: consent default not set`);
  }
  if (bad.length) throw new Error(bad.join("; "));
});

step("GTM import is consistent with lib/analytics.ts", () => {
  const c = JSON.parse(readFileSync("docs/gtm/peakflow-gtm-import.json", "utf8")).containerVersion;
  const names = new Set(c.variable.map((v) => v.name));
  const builtIn = new Set(["Event", "_event"]);
  const refs = new Set(JSON.stringify(c.tag).match(/\{\{[^}]+\}\}/g) || []);
  JSON.stringify(c.trigger).match(/\{\{[^}]+\}\}/g)?.forEach((r) => refs.add(r));
  const missing = [...refs].map((r) => r.slice(2, -2)).filter((n) => !names.has(n) && !builtIn.has(n));
  const src = readFileSync("lib/analytics.ts", "utf8");
  const keys = [...(src.match(/const PARAM_KEYS = \[([\s\S]*?)\]/)?.[1] ?? "").matchAll(/"([a-z_]+)"/g)].map((m) => m[1]);
  if (!keys.length) throw new Error("PARAM_KEYS not found in lib/analytics.ts");
  const noVar = keys.filter((k) => !names.has(`DLV – ${k}`));
  const errs = [];
  if (missing.length) errs.push(`undefined variables: ${missing.join(", ")}`);
  if (noVar.length) errs.push(`params without GTM variable: ${noVar.join(", ")}`);
  if (errs.length) throw new Error(errs.join("; "));
});

// 9. Jazykové verze (PF-1011): <html lang>, hreflang oboustranně v hlavičce
//    i v sitemapě, x-default = čeština, a nikde žádné přesměrování podle jazyka.
const PAIRS = [
  ["/", "/en/"],
  ["/sluzby/", "/en/services/"],
  ["/kontakt/", "/en/contact/"],
];
const SITE = "https://peakflow.cz";
const pageHtml = (p) => readFileSync(join(OUT, p, "index.html"), "utf8");
const hreflangs = (html) =>
  Object.fromEntries(
    [...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]),
  );

step("html lang matches the route", () => {
  const bad = [];
  for (const file of htmlFiles) {
    const rel = file.slice(OUT.length).replace(/\\/g, "/");
    const want = rel.startsWith("/en/") ? "en" : "cs";
    const got = readFileSync(file, "utf8").match(/<html lang="([^"]+)"/)?.[1];
    if (got !== want) bad.push(`${rel}: lang=${got}, want ${want}`);
  }
  if (bad.length) throw new Error(bad.slice(0, 10).join("; "));
});

step("hreflang cs/en/x-default reciprocal in <head>", () => {
  const bad = [];
  for (const [cs, en] of PAIRS) {
    const want = { cs: SITE + cs, en: SITE + en, "x-default": SITE + cs };
    for (const [path, canon] of [[cs, SITE + cs], [en, SITE + en]]) {
      const html = pageHtml(path);
      const got = hreflangs(html);
      for (const k of Object.keys(want)) if (got[k] !== want[k]) bad.push(`${path}: hreflang ${k}=${got[k]}`);
      if (!html.includes(`<link rel="canonical" href="${canon}"`)) bad.push(`${path}: canonical != ${canon}`);
    }
  }
  if (bad.length) throw new Error(bad.join("; "));
});

step("sitemap carries the same hreflang pairs", () => {
  const xml = readFileSync(join(OUT, "sitemap.xml"), "utf8");
  const bad = [];
  for (const [cs, en] of PAIRS) {
    for (const loc of [cs, en]) {
      const block = xml.split("<url>").find((b) => b.includes(`<loc>${SITE}${loc}</loc>`));
      if (!block) { bad.push(`${loc}: not in sitemap`); continue; }
      for (const [k, v] of [["cs", cs], ["en", en], ["x-default", cs]])
        if (!block.includes(`hreflang="${k}" href="${SITE}${v}"`)) bad.push(`${loc}: sitemap hreflang ${k}`);
    }
  }
  if (bad.length) throw new Error(bad.join("; "));
});

step("no language redirect anywhere", () => {
  const bad = [];
  for (const file of htmlFiles) {
    const html = readFileSync(file, "utf8");
    if (/http-equiv="refresh"/i.test(html)) bad.push(`${file}: meta refresh`);
  }
  for (const f of ["components/LangOffer.tsx", "components/LangSwitch.tsx", "lib/i18n.ts"]) {
    const src = readFileSync(f, "utf8");
    if (/location\.(assign|replace)|location\.href\s*=|router\.(push|replace)|redirect\(/.test(src)) bad.push(`${f}: redirects`);
  }
  if (existsSync(join(OUT, "_redirects")) && /\/en/.test(readFileSync(join(OUT, "_redirects"), "utf8"))) bad.push("_redirects touches /en");
  if (/"main"\s*:/.test(readFileSync("wrangler.jsonc", "utf8"))) bad.push("wrangler.jsonc has a Worker entrypoint (main)");
  if (bad.length) throw new Error(bad.join("; "));
});

if (failures.length) {
  console.log("\n" + failures.map((f) => `- ${f}`).join("\n"));
  console.log("GATE: FAIL");
  process.exit(1);
}
console.log("GATE: PASS");
