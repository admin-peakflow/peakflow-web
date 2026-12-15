import Link from "next/link";
import { InlineMarkdown as Md } from "@/components/InlineMarkdown";
import { CountUp } from "@/components/CountUp";
import { displayClient, getReference, numberOrThrow, type Reference } from "@/lib/references";
import type { Landing } from "@/lib/landings";
import { Band, SAMPLE_IMAGE_LABEL, SampleTag, Screen, SectionHead, type Tone } from "./shared";
import s from "./sections.module.css";

/**
 * Karta reference: obrázek, klient, obor, úhel, 1–3 velká čísla, odkaz na case study.
 * Štítek stavu se NEZOBRAZUJE (pokyn majitele 15. 12. 2026). Sdílí /reference/.
 */
export function ReferenceCard({
  r,
  angle,
  numbers,
  image,
  lead,
  headingLevel = 3,
}: {
  r: Reference;
  /** Věta úhlu (inline markdown). Bez ní popis z knihovny. */
  angle?: string;
  /** Odkazy „klíč.id“; bez nich se nic nezvýrazní. */
  numbers: string[];
  image?: string;
  /** Velká karta (první na stránce): obrázek vedle textu. */
  lead?: boolean;
  headingLevel?: 2 | 3;
}) {
  const img = image ? r.images.find((x) => x.src === image) : undefined;
  const H = headingLevel === 2 ? "h2" : "h3";
  const nums = numbers.map((n) => numberOrThrow(n));
  return (
    <article className={`${s.refCard} ${lead ? s.refLead : ""} ${img ? "" : s.refNoImg}`}>
      {img && (
        <figure className={s.refMedia}>
          <Screen shot={img} />
          {img.sample && (
            <figcaption className={s.refMediaCap}>
              <SampleTag label={SAMPLE_IMAGE_LABEL} />
            </figcaption>
          )}
        </figure>
      )}
      <div className={s.refBody}>
        <p className={s.refField}>{r.field}</p>
        <H className={s.refClient}>{displayClient(r)}</H>
        <p className={s.refTitle}>{r.title}</p>
        <p className={s.refAngle}>
          <Md text={angle ?? r.description} />
        </p>
        {nums.length > 0 && (
          <dl className={s.refNums}>
            {nums.map((n) => (
              <div key={n.ref} className={s.refNum}>
                <dt>
                  <CountUp value={n.value} />
                </dt>
                <dd>{n.label}</dd>
              </div>
            ))}
          </dl>
        )}
        {r.caseStudy && (
          <Link href={r.caseStudy} className={s.refLink} data-track-select={`reference-${r.key}`}>
            {r.caseStudy.startsWith("/weby/") ? "Celá case study" : "Ukázka aplikace"} <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
    </article>
  );
}

/** Sekce Reference: 1–3 karty z knihovny, pod nimi vždy odkaz na /reference/. */
export function References({ l, tone }: { l: Landing; tone: Tone }) {
  const x = l.references!;
  return (
    <Band tone={tone} id="reference" track="references">
      <SectionHead kicker={x.kicker} title={x.title} intro={x.intro} />
      {x.items.length > 0 && (
        <div className={`${s.refGrid} ${x.items.length === 1 ? s.refGridOne : ""}`}>
          {x.items.map((it, i) => (
            <ReferenceCard
              key={it.key}
              r={getReference(it.key)!}
              angle={it.angle}
              numbers={it.numbers}
              image={it.image}
              lead={i === 0}
            />
          ))}
        </div>
      )}
      {x.gapNote && (
        <p className={s.gapNote}>
          <Md text={x.gapNote} />
        </p>
      )}
      <p className={s.allRefs}>
        <Link href="/reference/">
          Všechny reference <span aria-hidden="true">→</span>
        </Link>
      </p>
    </Band>
  );
}
