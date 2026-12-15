import type { ReactNode } from "react";
import { InlineMarkdown as Md } from "@/components/InlineMarkdown";
import { CountUp } from "@/components/CountUp";
import { numberOrThrow, shortClient } from "@/lib/references";
import type { NumberRef } from "@/lib/landings";
import s from "./sections.module.css";

/** Popisek u obrazovek z ukázkové verze (rozhodnutí majitele 15. 12. 2026, bod 12). */
export const SAMPLE_IMAGE_LABEL = "ukázková verze s vymyšlenými daty";

export type Tone = "light" | "glass" | "navy";

/** Obal sekce: pás přes celou šířku ve světlé, matné nebo navy variantě. */
export function Band({
  tone,
  id,
  track,
  compact,
  children,
}: {
  tone: Tone;
  id?: string;
  track?: string;
  compact?: boolean;
  children: ReactNode;
}) {
  const cls = [s.band, tone === "navy" ? s.bandNavy : tone === "glass" ? s.bandGlass : "", compact ? s.bandCompact : ""]
    .filter(Boolean)
    .join(" ");
  return (
    <section id={id} className={cls} data-track-location={track} data-tone={tone}>
      <div className={s.inner}>{children}</div>
    </section>
  );
}

/** Kicker + H2 + úvod. Všechny texty z JSON, šablona žádné nepíše. */
export function SectionHead({
  kicker,
  title,
  intro,
  dark,
  wide,
  center,
}: {
  kicker?: string;
  title: string;
  intro?: string;
  dark?: boolean;
  wide?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`${s.head} ${wide ? s.headWide : ""} ${center ? s.headCenter : ""}`}>
      {kicker && <span className={`${s.kicker} ${dark ? s.kickerDark : ""}`}>{kicker}</span>}
      <h2 className={s.h2}>{title}</h2>
      {intro && (
        <p className={`${s.intro} ${dark ? s.introDark : ""}`}>
          <Md text={intro} />
        </p>
      )}
    </div>
  );
}

/** Štítek ukázky. Vždy u vymyšlených dat (demo, story, dokument, ukázková obrazovka). */
export function SampleTag({ label, dark }: { label: string; dark?: boolean }) {
  return (
    <span className={`${s.sampleTag} ${dark ? s.sampleTagDark : ""}`}>
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
        <path d="M2 4.5h12M2 8h12M2 11.5h7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      </svg>
      {label}
    </span>
  );
}

/** Velké číslo z knihovny: hodnota, popisek a malým klient („· Dreamy“). */
export function BigNumber({
  refId,
  dark,
  size = "l",
  label,
}: {
  refId: NumberRef;
  dark?: boolean;
  size?: "xl" | "l" | "m";
  /** Vlastní popisek místo popisku z knihovny (outcomes: věta stránky). */
  label?: ReactNode;
}) {
  const n = numberOrThrow(refId);
  return (
    <div className={`${s.num} ${s[`num_${size}`]} ${dark ? s.numDark : ""}`}>
      <span className={s.numValue}>
        <CountUp value={n.value} />
      </span>
      <span className={s.numLabel}>{label ?? n.label}</span>
      <span className={s.numClient}>· {shortClient(n)}</span>
    </div>
  );
}

export function CheckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" className={`${s.icCheck} ${className ?? ""}`}>
      <circle cx="10" cy="10" r="10" fill="currentColor" opacity=".14" />
      <path d="M6 10.4l2.6 2.6L14 7.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CrossIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" className={`${s.icCross} ${className ?? ""}`}>
      <circle cx="10" cy="10" r="10" fill="currentColor" opacity=".13" />
      <path d="M7 7l6 6M13 7l-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function HandIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" className={`${s.icHand} ${className ?? ""}`}>
      <circle cx="10" cy="10" r="10" fill="currentColor" opacity=".14" />
      <path d="M10 5.5v5M7 10.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type ShotLike = { src: string; alt: string; width: number; height: number; frame?: "browser" | "phone" | "plain" };

/**
 * Obrazovka ve skutečném poměru stran, nikdy ořez přes object-fit.
 * - phone: rámeček telefonu, celý obrázek,
 * - browser + dlouhá stránka (vyšší než 1,25 × šířka): okno, ve kterém se stránka
 *   celá projede (AutoScrollShots, obrázek má pořád svůj poměr, nic se neusekne do strany),
 * - jinak celý obrázek (v rámečku prohlížeče nebo bez).
 */
export function Screen({ shot, eager, className }: { shot: ShotLike; eager?: boolean; className?: string }) {
  // Bez určeného rámečku: úzký vysoký snímek (≤ 800 px, mobil) = telefon, jinak prohlížeč.
  const frame = shot.frame ?? (shot.width <= 800 && shot.height / shot.width > 1.6 ? "phone" : "browser");
  const img = (
    <img
      src={shot.src}
      alt={shot.alt}
      width={shot.width}
      height={shot.height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={s.screenImg}
    />
  );
  if (frame === "phone") {
    return (
      <div className={`${s.phone} ${className ?? ""}`}>
        <div className={s.phoneScreen}>{img}</div>
      </div>
    );
  }
  const tall = shot.height / shot.width > 1.25;
  const body = tall ? (
    <div className={s.scrollWin} data-autoscroll>
      {img}
    </div>
  ) : (
    img
  );
  if (frame === "plain") return <div className={`${s.plainShot} ${className ?? ""}`}>{body}</div>;
  return (
    <div className={`${s.browser} ${className ?? ""}`}>
      <div className={s.browserBar} aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      {body}
    </div>
  );
}
