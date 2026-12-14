/**
 * Které obsahové URL jsou zveřejněné (článek nebo servisní stránka bez `draft`).
 *
 * Obsah se zveřejňuje postupně (denní dávky). Článek proto může odkazovat na
 * stránku, která ještě vyjde. Takový odkaz se zatím vykreslí jen jako text a
 * sám se zapne v buildu, ve kterém cílová stránka vyjde. Gate tak nehlásí
 * rozbité odkazy a síť odkazů se zahušťuje s každou dávkou.
 *
 * Čte jen příznak `draft`, aby nevznikla kruhová závislost blog ↔ landings.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const SHOW_DRAFTS = process.env.BLOG_DRAFTS === "1";
const BLOG = join(process.cwd(), "content", "blog");
const SLUZBY = join(process.cwd(), "content", "sluzby");

let cache: { blog: Map<string, boolean>; landing: Map<string, boolean> } | null = null;

function scan() {
  if (cache) return cache;
  const blog = new Map<string, boolean>();
  const landing = new Map<string, boolean>();
  if (existsSync(BLOG)) {
    for (const f of readdirSync(BLOG)) {
      if (!f.endsWith(".md")) continue;
      const head = readFileSync(join(BLOG, f), "utf8").split(/\r?\n---/)[0];
      blog.set(f.slice(0, -3), !/^draft:\s*true\s*$/m.test(head));
    }
  }
  if (existsSync(SLUZBY)) {
    for (const f of readdirSync(SLUZBY)) {
      if (!f.endsWith(".json")) continue;
      try {
        const d = JSON.parse(readFileSync(join(SLUZBY, f), "utf8"));
        landing.set(f.slice(0, -5), d.draft !== true);
      } catch {
        landing.set(f.slice(0, -5), false);
      }
    }
  }
  cache = { blog, landing };
  return cache;
}

/**
 * false jen pro interní odkaz na článek nebo servisní stránku, která existuje
 * jako koncept (nebo vůbec). Ostatní cesty (/kontakt/, /katalog/ …) vrací true.
 */
export function isLive(href: string): boolean {
  if (SHOW_DRAFTS) return true;
  if (!href.startsWith("/") || href.startsWith("//")) return true;
  const path = href.split(/[?#]/)[0];
  const { blog, landing } = scan();
  const b = path.match(/^\/blog\/([^/]+)\/?$/);
  if (b) return blog.get(b[1]) === true;
  const l = path.match(/^\/([^/]+)\/?$/);
  if (l && landing.has(l[1])) return landing.get(l[1]) === true;
  return true;
}
