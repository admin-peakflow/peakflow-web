import Link from "next/link";
import { InlineMarkdown as Md } from "@/components/InlineMarkdown";
import { LandingDemo } from "@/components/landing/LandingDemo";
import type { HeroVisual, Landing } from "@/lib/landings";
import { BigNumber, CheckIcon, CrossIcon, SAMPLE_IMAGE_LABEL, SampleTag, Screen } from "./shared";
import { DocCard } from "./Sample";
import s from "./sections.module.css";

/** Hero nového modelu: výsledek vlevo, jeden vizuál vpravo (spec 3.1). */
export function Hero({ l, contactHref }: { l: Landing; contactHref: string }) {
  const v = l.heroVisual!;
  const wide = v.kind === "chat" || v.kind === "screenshot";
  return (
    <section className={s.hero} data-track-location="hero">
      <div className={`${s.heroInner} ${wide ? s.heroWide : ""} ${s[`hero_${v.kind}`] ?? ""}`}>
        <div className={s.heroCopy}>
          <nav aria-label="Drobečková navigace" className={s.crumbs}>
            <Link href="/sluzby/">Služby</Link>
            <span aria-hidden="true">/</span>
            <span>{l.navTitle}</span>
          </nav>
          <span className={s.kicker}>{l.kicker}</span>
          <h1 className={s.h1}>{l.h1}</h1>
          <p className={s.heroLead}>
            <Md text={l.lead} />
          </p>
          <div className={s.heroActions}>
            <Link href={contactHref} className="btn btnPrimary">
              {l.cta.button}
            </Link>
            {l.cta.heroLink && (
              <a href={l.cta.heroLink.href} className={s.textLink}>
                {l.cta.heroLink.text} <span aria-hidden="true">↓</span>
              </a>
            )}
          </div>
        </div>
        <div className={s.heroVisual}>
          <Visual v={v} l={l} />
        </div>
      </div>
    </section>
  );
}

function Visual({ v, l }: { v: HeroVisual; l: Landing }) {
  switch (v.kind) {
    case "screenshot": {
      const appSample = v.shots.some((sh) => sh.src.startsWith("/aplikace/") || sh.src.startsWith("/ukazky/"));
      const n = v.shots.length;
      return (
        <figure className={s.heroShots}>
          <div className={`${s.collage} ${s[`collage${n}`]} ${v.shots.some((x) => x.frame === "phone") ? s.collageHasPhone : ""}`}>
            {v.shots.map((sh, i) => (
              <Screen key={sh.src} shot={sh} eager={i === 0} className={`${s.collageItem} ${s[`collageItem${i}`]}`} />
            ))}
          </div>
          <figcaption className={s.caption}>
            {appSample && <SampleTag label={l.sampleLabel ?? SAMPLE_IMAGE_LABEL} />}
            <span>{v.caption}</span>
          </figcaption>
        </figure>
      );
    }
    case "numbers":
      return (
        <div className={`glass ${s.heroNumbers}`}>
          {v.items.map((r, i) => (
            <BigNumber key={r} refId={r} size={i === 0 ? "xl" : "l"} />
          ))}
          {v.note && <p className={s.heroNumbersNote}>{v.note}</p>}
        </div>
      );
    case "flow":
      return (
        <figure className={`glass ${s.flowMap}`}>
          <ol className={s.flowNodes}>
            {v.nodes.map((n) => (
              <li key={n.name} className={`${s.flowNode} ${n.proven ? "" : s.flowNodeOpen}`}>
                <strong>{n.name}</strong>
                {n.note && <span>{n.note}</span>}
              </li>
            ))}
          </ol>
          {v.caption && <figcaption className={s.caption}>{v.caption}</figcaption>}
        </figure>
      );
    case "compare":
      return (
        <div className={s.compare}>
          <div className={s.compareBefore}>
            <span className={s.compareLabel}>{v.before.label}</span>
            <ul>
              {v.before.items.map((t) => (
                <li key={t}>
                  <CrossIcon />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={s.compareAfter}>
            <span className={s.compareLabel}>{v.after.label}</span>
            <ul>
              {v.after.items.map((t) => (
                <li key={t}>
                  <CheckIcon />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      );
    case "document":
      return <DocCard doc={v} label={v.sampleLabel} hero />;
    case "chat":
      return (
        <div className={s.heroChat}>
          <LandingDemo demo={l.demo!} />
          <div className={s.caption}>
            <SampleTag label={v.sampleLabel} />
          </div>
        </div>
      );
  }
}
