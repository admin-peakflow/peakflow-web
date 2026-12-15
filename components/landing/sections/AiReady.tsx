import { InlineMarkdown as Md } from "@/components/InlineMarkdown";
import type { Landing, PageType } from "@/lib/landings";
import { Band, CheckIcon, CrossIcon, HandIcon, SectionHead, type Tone } from "./shared";
import s from "./sections.module.css";

/**
 * AI ready (spec 2.5): co AI umí, co jen se schválením, co nikdy, log, data.
 * U typu ai velká podoba: tabulka ve třech sloupcích (sám / se schválením / nikdy).
 * Jinde karty schopností a vedle seznam toho, co schvaluje člověk.
 */
export function AiReady({ l, tone, type }: { l: Landing; tone: Tone; type: PageType }) {
  const a = l.aiReady!;
  const dark = tone === "navy";
  const facts = (
    <dl className={`${s.aiFacts} ${dark ? s.aiFactsDark : ""}`}>
      <div>
        <dt>{a.labels.log}</dt>
        <dd>
          <Md text={a.log} />
        </dd>
      </div>
      <div>
        <dt>{a.labels.data}</dt>
        <dd>
          <Md text={a.data} />
        </dd>
      </div>
    </dl>
  );

  if (type === "ai") {
    return (
      <Band tone={tone} id="ai-ready" track="ai_ready">
        <SectionHead kicker={a.kicker} title={a.title} intro={a.body} dark={dark} wide />
        <div className={`${s.aiTable} ${dark ? s.aiTableDark : ""}`} role="table" aria-label={a.title}>
          <div className={`${s.aiCol} ${s.aiColCan}`} role="rowgroup">
            <h3 className={s.aiColHead}>
              <CheckIcon />
              {a.labels.can}
            </h3>
            <ul>
              {a.can.map((c) => (
                <li key={c.title}>
                  <strong>{c.title}</strong>
                  <span>
                    <Md text={c.body} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className={`${s.aiCol} ${s.aiColAsk}`} role="rowgroup">
            <h3 className={s.aiColHead}>
              <HandIcon />
              {a.labels.needsApproval}
            </h3>
            <ul>
              {a.needsApproval.map((t) => (
                <li key={t}>
                  <span>
                    <Md text={t} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className={`${s.aiCol} ${s.aiColNever}`} role="rowgroup">
            <h3 className={s.aiColHead}>
              <CrossIcon />
              {a.labels.never}
            </h3>
            <ul>
              {(a.never ?? []).map((t) => (
                <li key={t}>
                  <span>
                    <Md text={t} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {facts}
      </Band>
    );
  }

  return (
    <Band tone={tone} id="ai-ready" track="ai_ready">
      <div className={s.aiGrid}>
        <div>
          <SectionHead kicker={a.kicker} title={a.title} intro={a.body} dark={dark} />
          <div className={`${s.aiAsk} ${dark ? s.aiAskDark : ""}`}>
            <h3 className={s.aiAskHead}>
              <HandIcon />
              {a.labels.needsApproval}
            </h3>
            <ul>
              {a.needsApproval.map((t) => (
                <li key={t}>
                  <Md text={t} />
                </li>
              ))}
            </ul>
            {a.never && (
              <>
                <h3 className={s.aiAskHead}>
                  <CrossIcon />
                  {a.labels.never}
                </h3>
                <ul>
                  {a.never.map((t) => (
                    <li key={t}>
                      <Md text={t} />
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
        <div>
          <p className={`${s.aiCanHead} ${dark ? s.aiCanHeadDark : ""}`}>{a.labels.can}</p>
          <div className={s.aiCards}>
            {a.can.map((c) => (
              <article key={c.title} className={`${s.aiCard} ${dark ? s.aiCardDark : ""}`}>
                <h3 className={s.h3}>{c.title}</h3>
                <p>
                  <Md text={c.body} />
                </p>
              </article>
            ))}
          </div>
          {facts}
        </div>
      </div>
    </Band>
  );
}
