/**
 * Menší sekce nového modelu servisní stránky: pruh důkazu, co řešíme, co to přinese,
 * mikro-CTA, jak to funguje, co dostanete, srovnání, pro koho, garance, jak začneme.
 * Kickery a nadpisy vždy z JSON.
 */
import Link from "next/link";
import { InlineMarkdown as Md } from "@/components/InlineMarkdown";
import { CountUp } from "@/components/CountUp";
import { numberOrThrow, shortClient } from "@/lib/references";
import type { Landing, NumberRef, PageType } from "@/lib/landings";
import { Band, BigNumber, CheckIcon, CrossIcon, SectionHead, type Tone } from "./shared";
import s from "./sections.module.css";

const pad = (i: number) => String(i + 1).padStart(2, "0");

/** Čísla pro pruh důkazu: explicitní, nebo první číslo každé reference (max. 3). */
export function proofNumbers(l: Landing): NumberRef[] {
  if (l.proofBar?.items) return l.proofBar.items;
  return (l.references?.items ?? []).map((r) => r.numbers[0]).filter((x): x is string => !!x).slice(0, 3);
}

/** Pruh důkazu pod hero: 2–3 čísla s klientem. Bez čísel jen věta (když ji stránka má). */
export function ProofBar({ l }: { l: Landing }) {
  const items = proofNumbers(l);
  if (items.length < 2) {
    if (!l.proofBar?.note) return null;
    return (
      <div className={s.proofNote}>
        <div className={s.inner}>
          <p>{l.proofBar.note}</p>
        </div>
      </div>
    );
  }
  return (
    <section className={s.proofBar} aria-label="Čísla z referencí" data-track-location="proof_bar">
      <div className={`${s.inner} ${s.proofGrid}`} style={{ ["--n" as string]: items.length }}>
        {items.map((r) => (
          <BigNumber key={r} refId={r} dark size="m" />
        ))}
      </div>
    </section>
  );
}

/** Co řešíme: scény řečí zákazníka. Číslovaný seznam vedle nadpisu, ne mřížka karet. */
export function Pains({ l, tone }: { l: Landing; tone: Tone }) {
  const p = l.pains!;
  return (
    <Band tone={tone} track="pains">
      <div className={s.split}>
        <div className={s.splitAside}>
          <SectionHead kicker={p.kicker} title={p.title} intro={p.intro} />
        </div>
        <ol className={s.painList} data-reveal>
          {p.items.map((c, i) => (
            <li key={c.title} className={s.painItem}>
              <span className={s.painNum} aria-hidden="true">
                {pad(i)}
              </span>
              <div>
                <h3 className={s.h3}>{c.title}</h3>
                <p className={s.body}>
                  <Md text={c.body} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Band>
  );
}

/** Co to přinese: výsledky. S číslem velké číslo + klient, bez čísla věta s fajfkou. */
export function Outcomes({ l, tone }: { l: Landing; tone: Tone }) {
  const o = l.outcomes!;
  const dark = tone === "navy";
  const withNum = o.items.filter((x) => x.ref);
  const plain = o.items.filter((x) => !x.ref);
  return (
    <Band tone={tone} track="outcomes">
      <SectionHead kicker={o.kicker} title={o.title} intro={o.intro} dark={dark} />
      {withNum.length > 0 && (
        <div className={s.outcomeNums} style={{ ["--n" as string]: withNum.length }}>
          {withNum.map((x) => {
            const n = numberOrThrow(x.ref!);
            return (
              <article key={x.title} className={`${s.outcomeNum} ${dark ? s.outcomeNumDark : ""}`}>
                <span className={s.outcomeValue}>
                  <CountUp value={n.value} />
                </span>
                <span className={s.outcomeLabel}>{n.label}</span>
                <h3 className={s.outcomeTitle}>{x.title}</h3>
                {x.body && (
                  <p className={s.outcomeBody}>
                    <Md text={x.body} />
                  </p>
                )}
                <span className={s.outcomeClient}>· {shortClient(n)}</span>
              </article>
            );
          })}
        </div>
      )}
      {plain.length > 0 && (
        <ul className={`${s.outcomeList} ${dark ? s.outcomeListDark : ""}`}>
          {plain.map((x) => (
            <li key={x.title}>
              <CheckIcon />
              <div>
                <strong>{x.title}</strong>
                {x.body && (
                  <span>
                    {" "}
                    <Md text={x.body} />
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </Band>
  );
}

/** Mikro-CTA uprostřed: menší nabídka než hovor. */
export function MidCta({ l }: { l: Landing }) {
  const m = l.midCta!;
  const external = m.href.startsWith("https://");
  return (
    <div className={s.midCta} data-track-location="mid_cta">
      <div className={`${s.inner} ${s.midCtaInner}`}>
        <p className={s.midCtaText}>
          <Md text={m.text} />
        </p>
        {external ? (
          <a href={m.href} className="btn btnLight" target="_blank" rel="noopener">
            {m.button}
          </a>
        ) : (
          <Link href={m.href} className="btn btnLight">
            {m.button}
          </Link>
        )}
      </div>
    </div>
  );
}

/** Jak to funguje: kroky, krok s rozhodnutím člověka je zvýrazněný. */
export function How({ l, tone }: { l: Landing; tone: Tone }) {
  const h = l.how!;
  return (
    <Band tone={tone} id="jak-to-funguje" track="how">
      <SectionHead kicker={h.kicker} title={h.title} intro={h.intro} />
      <ol className={s.steps} style={{ ["--steps" as string]: h.steps.length }} data-play>
        {h.steps.map((st, i) => (
          <li key={st.title} className={`${s.step} ${st.human ? s.stepHuman : ""}`} style={{ ["--i" as string]: i }}>
            <span className={s.stepNum} aria-hidden="true">
              {st.human ? (
                <svg viewBox="0 0 20 20" width="20" height="20">
                  <circle cx="10" cy="6.5" r="3.2" fill="currentColor" />
                  <path d="M3.5 17.5c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5" fill="currentColor" />
                </svg>
              ) : (
                i + 1
              )}
            </span>
            <h3 className={s.h3}>{st.title}</h3>
            <p className={s.body}>
              <Md text={st.body} />
            </p>
          </li>
        ))}
      </ol>
    </Band>
  );
}

/**
 * Co dostanete. Podle typu: system = moduly (první velký), obor = rozcestník odkazů,
 * sluzba = výstupy do ruky (dokumenty).
 */
export function Features({ l, tone, type }: { l: Landing; tone: Tone; type: PageType }) {
  const f = l.features!;
  if (type === "obor") {
    return (
      <Band tone={tone} track="features">
        <SectionHead kicker={f.kicker} title={f.title} intro={f.intro} />
        <div className={s.hubGrid}>
          {f.items.map((it) => (
            <Link key={it.title} href={it.href!} className={s.hubCard}>
              <strong>{it.title}</strong>
              <span>{it.body.replace(/\*\*/g, "")}</span>
              <span className={s.hubArrow} aria-hidden="true">
                →
              </span>
            </Link>
          ))}
        </div>
      </Band>
    );
  }
  if (type === "sluzba") {
    return (
      <Band tone={tone} track="features">
        <SectionHead kicker={f.kicker} title={f.title} intro={f.intro} />
        <div className={s.deliverables}>
          {f.items.map((it) => (
            <article key={it.title} className={s.deliverable}>
              <span className={s.deliverableIc} aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22">
                  <path d="M6 3h8l4 4v14H6z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                  <path d="M14 3v4h4M9 12h6M9 16h6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
              </span>
              <h3 className={s.h3}>{it.title}</h3>
              <p className={s.body}>
                <Md text={it.body} />
              </p>
            </article>
          ))}
        </div>
      </Band>
    );
  }
  return (
    <Band tone={tone} track="features">
      <SectionHead kicker={f.kicker} title={f.title} intro={f.intro} />
      <div className={s.bento}>
        {f.items.map((it, i) => (
          <article key={it.title} className={`${s.bentoItem} ${i === 0 ? s.bentoLead : ""}`}>
            <span className={s.bentoNum} aria-hidden="true">
              {pad(i)}
            </span>
            <h3 className={s.h3}>{it.title}</h3>
            <p className={s.body}>
              <Md text={it.body} />
            </p>
            {it.href && (
              <Link href={it.href} className={s.more}>
                Více →
              </Link>
            )}
          </article>
        ))}
      </div>
    </Band>
  );
}

/** Srovnání (krabice vs. na míru, doplněk vs. napojení). */
export function Table({ l, tone }: { l: Landing; tone: Tone }) {
  const t = l.table!;
  return (
    <Band tone={tone} track="table">
      <SectionHead kicker={t.kicker} title={t.title} intro={t.intro} />
      <div className={`${s.tableWrap} ${t.head.length >= 3 ? s.tableCards : ""}`}>
        <table className={s.table}>
          <thead>
            <tr>
              {t.head.map((h, j) => (
                <th key={h} scope="col" className={j === t.head.length - 1 ? s.thAccent : undefined}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j} data-label={t.head[j]} className={j === row.length - 1 ? s.tdAccent : undefined}>
                    <Md text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Band>
  );
}

/** Pro koho to je a není: dva sloupce. */
export function Fit({ l, tone }: { l: Landing; tone: Tone }) {
  const f = l.fit!;
  return (
    <Band tone={tone} track="fit">
      <SectionHead kicker={f.kicker} title={f.title} />
      <div className={s.fit}>
        <div className={s.fitFor}>
          <h3 className={s.h3}>{f.forLabel}</h3>
          <ul>
            {f.for.map((t) => (
              <li key={t}>
                <CheckIcon />
                <span>
                  <Md text={t} />
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className={s.fitNot}>
          <h3 className={s.h3}>{f.notForLabel}</h3>
          <ul>
            {f.notFor.map((t) => (
              <li key={t}>
                <CrossIcon />
                <span>
                  <Md text={t} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Band>
  );
}

/** Garance a otevřeně napsaná rizika. */
export function Guarantee({ l, tone }: { l: Landing; tone: Tone }) {
  const g = l.guarantee!;
  return (
    <Band tone={tone} track="guarantee">
      <SectionHead kicker={g.kicker} title={g.title} />
      <div className={`${s.guarantee} ${g.risks ? s.guaranteeWithRisks : ""}`}>
        <ul className={s.promises}>
          {g.items.map((c) => (
            <li key={c.title} className={s.promise}>
              <span className={s.promiseIc} aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22">
                  <path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                  <path d="M8.8 12.2l2.2 2.2 4.2-4.4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <h3 className={s.h3}>{c.title}</h3>
                <p className={s.body}>
                  <Md text={c.body} />
                </p>
              </div>
            </li>
          ))}
        </ul>
        {g.risks && (
          <div className={s.risks}>
            <h3 className={s.risksTitle}>{g.risksLabel}</h3>
            <dl>
              {g.risks.map((r) => (
                <div key={r.title} className={s.risk}>
                  <dt>{r.title}</dt>
                  <dd>
                    <Md text={r.body} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </Band>
  );
}

/** Jak začneme: kroky s výstupem (u typu sluzba hlavní sekce). */
export function Process({ l, tone }: { l: Landing; tone: Tone }) {
  const p = l.process!;
  return (
    <Band tone={tone} id="jak-zacneme" track="process">
      <SectionHead kicker={p.kicker} title={p.title} intro={p.intro} />
      <ol className={s.timeline}>
        {p.steps.map((st, i) => (
          <li key={st.title} className={s.tlStep}>
            <span className={s.tlNum} aria-hidden="true">
              {i + 1}
            </span>
            <div className={s.tlBody}>
              <h3 className={s.h3}>{st.title}</h3>
              <p className={s.body}>
                <Md text={st.body} />
              </p>
            </div>
            {st.output && (
              <div className={s.tlOutput}>
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path d="M6 3h8l4 4v14H6z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                  <path d="M14 3v4h4" fill="none" stroke="currentColor" strokeWidth="1.8" />
                </svg>
                <span>{st.output}</span>
              </div>
            )}
          </li>
        ))}
      </ol>
    </Band>
  );
}
