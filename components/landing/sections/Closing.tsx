/** Příběh (jen typ obor), FAQ, související a závěrečné CTA nového modelu. */
import Link from "next/link";
import { InlineMarkdown as Md } from "@/components/InlineMarkdown";
import { LandingStory } from "@/components/landing/LandingStory";
import { getLanding, shorten, type Landing } from "@/lib/landings";
import { getAllPosts } from "@/lib/blog";
import { contact } from "@/lib/site";
import { Band, SAMPLE_IMAGE_LABEL, SampleTag, SectionHead, type Tone } from "./shared";
import s from "./sections.module.css";

/** Den ve firmě (story) se štítkem ukázky. Popisky sloupců z JSON. */
export function Story({ l, tone }: { l: Landing; tone: Tone }) {
  const st = l.story!;
  const lb = st.labels ?? { before: "Dřív", after: "S námi", ai: "Co s tím dělá AI" };
  return (
    <Band tone={tone} track="story">
      <SectionHead kicker={st.kicker} title={st.title} intro={st.intro} />
      <div className={s.storyTag}>
        <SampleTag label={l.sampleLabel ?? SAMPLE_IMAGE_LABEL} />
      </div>
      <LandingStory
        labels={st.tabs.map((t) => t.label)}
        panels={st.tabs.map((t, i) => (
          <div key={i} className={s.storyGrid}>
            <div className={`${s.storyCol} ${s.storyBefore}`}>
              <span className={s.storyLabel}>{lb.before}</span>
              <p>
                <Md text={t.before} />
              </p>
            </div>
            <div className={`${s.storyCol} ${s.storyAfter}`}>
              <span className={s.storyLabel}>{lb.after}</span>
              <p>
                <Md text={t.after} />
              </p>
            </div>
            <div className={`${s.storyCol} ${s.storyAi}`}>
              <span className={s.storyLabel}>{lb.ai}</span>
              <ul>
                {t.ai.map((a) => (
                  <li key={a}>
                    <Md text={a} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      />
    </Band>
  );
}

export function Faq({ l, tone }: { l: Landing; tone: Tone }) {
  return (
    <Band tone={tone} id="faq">
      <div className={s.faqInner}>
        <h2 className={s.h2}>Časté otázky</h2>
        <div className={s.faqList}>
          {l.faq.map((f) => (
            <details key={f.q} className={s.faq}>
              <summary className={s.faqSummary}>
                {f.q}
                <span className={s.faqChevron} aria-hidden="true">
                  ⌄
                </span>
              </summary>
              <p className={s.faqBody}>
                <Md text={f.a} />
              </p>
            </details>
          ))}
        </div>
      </div>
    </Band>
  );
}

export function Related({ l }: { l: Landing }) {
  const landings = (l.related?.landings ?? [])
    .filter((x) => x !== l.slug)
    .map((x) => getLanding(x))
    .filter((x): x is Landing => !!x);
  const postsBySlug = new Map(getAllPosts().map((p) => [p.slug, p]));
  const posts = (l.related?.articles ?? []).map((x) => postsBySlug.get(x)).filter((x): x is NonNullable<typeof x> => !!x);
  if (!landings.length && !posts.length) return null;
  return (
    <Band tone="light" compact>
      {landings.length > 0 && (
        <nav aria-label="Související služby" className={s.related}>
          <h2 className={s.h3}>Související služby</h2>
          <div className={s.relatedGrid}>
            {landings.map((r) => (
              <Link key={r.slug} href={`/${r.slug}/`} className={s.relatedCard} data-accent-card={r.accent ?? "teal"}>
                <strong>{r.navTitle}</strong>
                <span>{shorten(r.lead, 120)}</span>
                <span className={s.relatedMore}>Více o službě →</span>
              </Link>
            ))}
          </div>
        </nav>
      )}
      {posts.length > 0 && (
        <nav aria-label="Články k tématu" className={s.related}>
          <h2 className={s.h3}>Články k tématu</h2>
          <div className={s.relatedGrid}>
            {posts.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}/`} className={s.relatedCard}>
                <span className={s.relatedMeta}>{p.category}</span>
                <strong>{p.title}</strong>
                <span className={s.relatedMore}>Číst článek →</span>
              </Link>
            ))}
          </div>
        </nav>
      )}
    </Band>
  );
}

export function FinalCta({ l, contactHref }: { l: Landing; contactHref: string }) {
  return (
    <section className="wrap wrapTight" style={{ paddingBottom: 112 }} data-track-location="final_cta">
      <div className="ctaBand" data-hide-cta-bar>
        <div>
          <h2 className="ctaTitle">{l.cta.title}</h2>
          <p className="ctaBody">
            <Md text={l.cta.body} />
          </p>
          <p className={s.ctaContact}>
            <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
            <span aria-hidden="true">·</span>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
        </div>
        <div className="ctaActions">
          <Link href={contactHref} className="btn btnDark">
            {l.cta.button}
          </Link>
        </div>
      </div>
    </section>
  );
}
