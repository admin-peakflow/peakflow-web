import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { isLive } from "@/lib/published";

/**
 * Minimální inline markdown pro texty z content/sluzby/*.json → React elementy
 * (žádné dangerouslySetInnerHTML). Umí jen:
 *
 *   [text](/cesta/)                 interní odkaz (next/link)
 *   [text](https://…)               externí odkaz, nová karta, rel="noopener"
 *   [text](https://… "affiliate")   partnerský odkaz, rel="sponsored noopener"
 *   **tučně**
 *
 * Cokoli jiného zůstane obyčejným textem. Odkaz s jiným schématem (javascript: …)
 * se vykreslí jen jako text.
 */
const TOKEN = /\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)|\*\*([^*]+)\*\*/g;

function parse(text: string, keyPrefix: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of text.matchAll(TOKEN)) {
    const at = m.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    const key = `${keyPrefix}${i++}`;
    if (m[4] !== undefined) {
      out.push(<strong key={key}>{m[4]}</strong>);
    } else {
      out.push(<Fragment key={key}>{link(m[1], m[2], m[3], key)}</Fragment>);
    }
    last = at + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function link(label: string, href: string, title: string | undefined, key: string): ReactNode {
  const children = parse(label, `${key}-`);
  if (href.startsWith("/") && !href.startsWith("//")) {
    // Cíl ještě nevyšel (postupné zveřejňování): zatím jen text.
    if (!isLive(href)) return <>{children}</>;
    return <Link href={href}>{children}</Link>;
  }
  if (href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return <a href={href}>{children}</a>;
  }
  if (/^https?:\/\//.test(href)) {
    const sponsored = title === "affiliate";
    if (/^https?:\/\/(www\.)?peakflow\.cz(\/|$)/.test(href) && !sponsored) {
      return <a href={href}>{children}</a>;
    }
    return (
      <a
        href={href}
        target="_blank"
        rel={sponsored ? "sponsored noopener" : "noopener"}
        title={title && !sponsored ? title : undefined}
        data-cta={sponsored ? "" : undefined}
      >
        {children}
      </a>
    );
  }
  return <>{children}</>;
}

export function InlineMarkdown({ text }: { text: string }) {
  return <>{parse(text, "md")}</>;
}
