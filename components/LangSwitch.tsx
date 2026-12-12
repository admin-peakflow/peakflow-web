"use client";

import { usePathname } from "next/navigation";
import { counterpart, isEnPath, rememberLang } from "@/lib/i18n";

/**
 * Viditelný přepínač CZ / EN v hlavičce (PF-1011). Obyčejný <a>, ne <Link>:
 * přechod mezi jazyky musí načíst stránku celou, aby platilo <html lang>
 * a cookie lišta se přepnula. Kliknutí zapamatuje volbu v cookie pf_lang.
 */
export function LangSwitch({ className }: { className?: string }) {
  const pathname = usePathname() || "/";
  const en = isEnPath(pathname);
  const target = counterpart(pathname);
  return (
    <a
      href={target}
      hrefLang={en ? "cs" : "en"}
      lang={en ? "cs" : "en"}
      className={className}
      onClick={() => rememberLang(en ? "cs" : "en")}
      aria-label={en ? "Přepnout do češtiny" : "Switch to English"}
      data-lang-switch
    >
      {en ? "CZ" : "EN"}
    </a>
  );
}
