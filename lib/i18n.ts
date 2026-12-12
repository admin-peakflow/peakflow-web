import type { Metadata } from "next";
import { site } from "@/lib/site";

/**
 * Jazykové verze webu (PF-1011). Čeština je hlavní a x-default; angličtina je
 * doplňková pod /en/ a má vlastní texty, ne překlad. Přeložené jsou jen
 * Úvod, Služby a Kontakt — ostatní stránky (blog, reference, katalog…) jsou
 * jen česky a hreflang nemají.
 *
 * Web se nikdy nepřeklápí sám: navigator.languages slouží jen k nabídce
 * v liště (components/LangOffer.tsx), explicitní volba se pamatuje v cookie
 * `pf_lang` (components/LangSwitch.tsx).
 */
export type Lang = "cs" | "en";

export const LANG_COOKIE = "pf_lang";

/** Páry stránek cs ↔ en (s lomítkem na konci, trailingSlash: true). */
export const PAIRS: { cs: string; en: string }[] = [
  { cs: "/", en: "/en/" },
  { cs: "/sluzby/", en: "/en/services/" },
  { cs: "/kontakt/", en: "/en/contact/" },
];

export function isEnPath(pathname: string): boolean {
  return pathname === "/en" || pathname.startsWith("/en/");
}

/** Protějšek stránky v druhém jazyce, nebo úvod druhého jazyka, když protějšek není. */
export function counterpart(pathname: string): string {
  const p = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const en = isEnPath(p);
  const pair = PAIRS.find((x) => (en ? x.en : x.cs) === p);
  if (pair) return en ? pair.cs : pair.en;
  return en ? "/" : "/en/";
}

/** canonical + hreflang (cs, en, x-default → čeština) pro jeden pár stránek. */
export function langAlternates(csPath: string, lang: Lang): Metadata["alternates"] {
  const pair = PAIRS.find((x) => x.cs === csPath);
  if (!pair) throw new Error(`No language pair for ${csPath}`);
  const abs = (p: string) => `${site.url}${p}`;
  return {
    canonical: abs(lang === "en" ? pair.en : pair.cs),
    languages: { cs: abs(pair.cs), en: abs(pair.en), "x-default": abs(pair.cs) },
  };
}

/** Zapíše explicitní volbu jazyka (1 rok). Volá se jen z prohlížeče. */
export function rememberLang(lang: Lang): void {
  document.cookie = `${LANG_COOKIE}=${lang}; Max-Age=31536000; Path=/; SameSite=Lax`;
}

export function rememberedLang(): Lang | null {
  const m = document.cookie.match(/(?:^|;\s*)pf_lang=(cs|en)/);
  return m ? (m[1] as Lang) : null;
}
