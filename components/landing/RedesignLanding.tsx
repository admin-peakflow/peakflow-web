import type { ReactNode } from "react";
import { SECTION_ORDER, type Landing, type SectionId } from "@/lib/landings";
import { AutoScrollShots } from "@/components/AutoScrollShots";
import { Hero } from "./sections/Hero";
import { Features, Fit, Guarantee, How, MidCta, Outcomes, Pains, Process, ProofBar, Table, proofNumbers } from "./sections/Blocks";
import { References } from "./sections/References";
import { Sample } from "./sections/Sample";
import { Stack } from "./sections/Stack";
import { AiReady } from "./sections/AiReady";
import { Faq, FinalCta, Related, Story } from "./sections/Closing";
import type { Tone } from "./sections/shared";

/**
 * Servisní stránka v novém modelu (redesign 2026-12, spec kap. 2–3 a 7).
 * Pořadí sekcí určuje pageType (SECTION_ORDER), výjimku sectionOrder.
 *
 * Střídání pásů: „Co to přinese“ a „AI ready“ chtějí tmavý navy pás. Dva navy pásy
 * po sobě nikdy, světlé se střídají čistý / matné sklo, aby stránka nebyla jedna barva.
 */
const NAVY: SectionId[] = ["outcomes", "aiReady"];

export function RedesignLanding({ l }: { l: Landing }) {
  const type = l.pageType!;
  const order = l.sectionOrder ?? SECTION_ORDER[type];
  const contactHref = `/kontakt/?sluzba=${l.slug}`;

  let prev: Tone | "strip" = "light";
  let lightCount = 0;
  const nextTone = (id: SectionId): Tone => {
    if (NAVY.includes(id) && prev !== "navy") return (prev = "navy");
    const t: Tone = lightCount++ % 2 === 0 ? "light" : "glass";
    prev = t;
    return t;
  };

  const out: ReactNode[] = [];
  for (const id of order) {
    switch (id) {
      case "proofBar":
        if (proofNumbers(l).length >= 2 || l.proofBar?.note) {
          out.push(<ProofBar key={id} l={l} />);
          prev = proofNumbers(l).length >= 2 ? "navy" : "strip";
        }
        break;
      case "midCta":
        if (l.midCta) {
          out.push(<MidCta key={id} l={l} />);
          prev = "strip";
        }
        break;
      case "pains":
        if (l.pains) out.push(<Pains key={id} l={l} tone={nextTone(id)} />);
        break;
      case "outcomes":
        if (l.outcomes) out.push(<Outcomes key={id} l={l} tone={nextTone(id)} />);
        break;
      case "references":
        if (l.references) out.push(<References key={id} l={l} tone={nextTone(id)} />);
        break;
      case "how":
        if (l.how) out.push(<How key={id} l={l} tone={nextTone(id)} />);
        break;
      case "features":
        if (l.features) out.push(<Features key={id} l={l} tone={nextTone(id)} type={type} />);
        break;
      case "sample":
        if (l.sample) out.push(<Sample key={id} l={l} tone={nextTone(id)} />);
        break;
      case "story":
        if (l.story) out.push(<Story key={id} l={l} tone={nextTone(id)} />);
        break;
      case "stack":
        if (l.stack) out.push(<Stack key={id} l={l} tone={nextTone(id)} />);
        break;
      case "aiReady":
        if (l.aiReady) out.push(<AiReady key={id} l={l} tone={nextTone(id)} type={type} />);
        break;
      case "table":
        if (l.table) out.push(<Table key={id} l={l} tone={nextTone(id)} />);
        break;
      case "fit":
        if (l.fit) out.push(<Fit key={id} l={l} tone={nextTone(id)} />);
        break;
      case "guarantee":
        if (l.guarantee) out.push(<Guarantee key={id} l={l} tone={nextTone(id)} />);
        break;
      case "process":
        if (l.process) out.push(<Process key={id} l={l} tone={nextTone(id)} />);
        break;
    }
  }

  return (
    <>
      <Hero l={l} contactHref={contactHref} />
      {out}
      <Faq l={l} tone={(prev as Tone | "strip") === "glass" ? "light" : "glass"} />
      <Related l={l} />
      <FinalCta l={l} contactHref={contactHref} />
      <AutoScrollShots />
    </>
  );
}
