import type { Landing, SampleDoc } from "@/lib/landings";
import { SAMPLE_IMAGE_LABEL, SampleTag, Screen, SectionHead, type Tone, Band } from "./shared";
import s from "./sections.module.css";

/** Ukázkový dokument jako papírová karta se štítkem (hero „document“ i sekce Ukázka). */
export function DocCard({ doc, label, hero }: { doc: SampleDoc; label: string; hero?: boolean }) {
  return (
    <figure className={`${s.doc} ${hero ? s.docHero : ""}`}>
      <div className={s.docHead}>
        <SampleTag label={label} />
        <strong className={s.docTitle}>{doc.title}</strong>
        {doc.meta && <span className={s.docMeta}>{doc.meta}</span>}
      </div>
      <dl className={s.docRows}>
        {doc.rows.map(([k, v], i) => (
          <div key={i} className={s.docRow}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      {doc.highlight && <p className={s.docHighlight}>{doc.highlight}</p>}
      {doc.note && <figcaption className={s.docNote}>{doc.note}</figcaption>}
    </figure>
  );
}

/** Ukázka výstupu na vymyšlených datech (spec: proces, ai). */
export function Sample({ l, tone }: { l: Landing; tone: Tone }) {
  const x = l.sample!;
  const label = l.sampleLabel ?? SAMPLE_IMAGE_LABEL;
  const n = x.documents.length + x.shots.length;
  return (
    <Band tone={tone} id="ukazka" track="sample">
      <SectionHead kicker={x.kicker} title={x.title} intro={x.intro} />
      <div className={`${s.sampleGrid} ${n === 1 ? s.sampleGridOne : ""}`}>
        {x.documents.map((d) => (
          <DocCard key={d.title} doc={d} label={label} />
        ))}
        {x.shots.map((sh) => (
          <figure key={sh.src} className={s.sampleShot}>
            <Screen shot={sh} />
            <figcaption className={s.caption}>
              <SampleTag label={label} />
              <span>{sh.alt}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Band>
  );
}
