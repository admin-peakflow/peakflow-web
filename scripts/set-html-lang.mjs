// Po `next build`: stránky pod out/en/ dostanou <html lang="en"> (PF-1011).
// Statický export má jeden root layout s lang="cs". Dva root layouty přes
// route groups by znamenaly přestěhovat celý app/ a přijít o app/not-found.tsx,
// proto se jazyk dopisuje tady. Volá se z `npm run build` (build command
// v Cloudflare) i z gate. Selže, když out/en/ chybí nebo stránka nemá lang.
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join("out", "en");
if (!existsSync(ROOT)) {
  console.error("set-html-lang: out/en/ chybí — běžel next build?");
  process.exit(1);
}
let n = 0;
const walk = (dir) => {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".html")) {
      const html = readFileSync(p, "utf8");
      const next = html.replace(/<html lang="cs"/, '<html lang="en"');
      if (!next.includes('<html lang="en"')) {
        console.error(`set-html-lang: ${p} nemá <html lang="cs">`);
        process.exit(1);
      }
      writeFileSync(p, next);
      n++;
    }
  }
};
walk(ROOT);
console.log(`set-html-lang: lang="en" v ${n} stránkách pod out/en/`);
