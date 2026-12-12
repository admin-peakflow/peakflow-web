"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { counterpart, isEnPath, rememberLang, rememberedLang } from "@/lib/i18n";

/**
 * Nabídka jazyka (PF-1011): nikdy nepřesměrovává.
 * - Na české stránce: prohlížeč nemá češtinu ani slovenštinu mezi jazyky
 *   → lišta „This site is also available in English →“.
 * - Na anglické stránce: prohlížeč má na prvním místě češtinu/slovenštinu
 *   → lišta „Tato stránka je i česky →“.
 * Jakmile člověk jednou zvolí (odkaz, přepínač, ×), lišta už se neukáže.
 */
export function LangOffer() {
  const pathname = usePathname() || "/";
  const [offer, setOffer] = useState<null | "en" | "cs">(null);

  useEffect(() => {
    if (rememberedLang()) return setOffer(null);
    const langs = (navigator.languages?.length ? navigator.languages : [navigator.language])
      .filter(Boolean)
      .map((l) => l.toLowerCase());
    const czechish = (l: string) => l.startsWith("cs") || l.startsWith("sk");
    if (isEnPath(pathname)) setOffer(langs[0] && czechish(langs[0]) ? "cs" : null);
    else setOffer(langs.length && !langs.some(czechish) ? "en" : null);
  }, [pathname]);

  if (!offer) return null;
  const href = counterpart(pathname);
  const dismiss = () => {
    rememberLang(offer === "en" ? "cs" : "en");
    setOffer(null);
  };

  return (
    <div
      role="region"
      aria-label={offer === "en" ? "Language" : "Jazyk"}
      lang={offer}
      data-lang-offer={offer}
      style={{
        position: "fixed",
        left: "50%",
        top: 12,
        transform: "translateX(-50%)",
        zIndex: 60,
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "10px 14px 10px 18px",
        borderRadius: 999,
        background: "rgba(15, 23, 42, 0.92)",
        color: "#fff",
        font: "500 14px/1.3 var(--font-dm-sans), system-ui, sans-serif",
        boxShadow: "0 8px 30px rgba(0,0,0,.25)",
        maxWidth: "calc(100vw - 24px)",
      }}
    >
      <a
        href={href}
        hrefLang={offer}
        onClick={() => rememberLang(offer)}
        style={{ color: "#fff", textDecoration: "underline", textUnderlineOffset: 3 }}
      >
        {offer === "en" ? "This site is also available in English →" : "Tato stránka je i česky →"}
      </a>
      <button
        type="button"
        onClick={dismiss}
        aria-label={offer === "en" ? "Stay on the Czech version" : "Zůstat v angličtině"}
        style={{
          border: 0,
          background: "transparent",
          color: "#fff",
          fontSize: 20,
          lineHeight: 1,
          cursor: "pointer",
          minWidth: 32,
          minHeight: 32,
        }}
      >
        ×
      </button>
    </div>
  );
}
