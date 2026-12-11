"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Řídicí místnost: kdo z agentů co dělá, co čeká na schválení, kolik to stojí.
 * Ilustrativní data, nové události přibývají, jen když je sekce vidět.
 * Plná interaktivní verze (EN) je na secondbrain.peakflow.cz.
 */
type Tone = "good" | "warn" | "";

const AGENTS: { name: string; owner: string; level: string; tone: Tone }[] = [
  { name: "Faktury", owner: "vedoucí účtárny", level: "L2", tone: "good" },
  { name: "Dodávky", owner: "vedoucí logistiky", level: "L1", tone: "warn" },
  { name: "Náklady obchodu", owner: "controlling", level: "L1", tone: "good" },
  { name: "Klienti a CRM", owner: "obchodní ředitel", level: "L2", tone: "good" },
  { name: "Podklady pro vedení", owner: "jednatel", level: "L1", tone: "good" },
  { name: "Hlídač dat", owner: "provoz PeakFlow", level: "L3", tone: "good" },
];

const FEED: [string, string, Tone][] = [
  ["Faktury", "23 faktur spárováno, 2 výjimky čekají na schválení", "good"],
  ["Dodávky", "Nový odhad doručení u 14 zásilek, 1 je ohrožená", "warn"],
  ["Klienti a CRM", "3 klíčoví klienti bez kontaktu přes 45 dní, přidáno do pondělního přehledu", ""],
  ["Hlídač dat", "Noční kontrola dat: ERP ✓ CRM ✓ dopravci ✓ účetnictví ✓", "good"],
  ["Náklady obchodu", "Dvakrát zaúčtovaný hotel, 9 800 Kč, poslané controllingu", ""],
  ["Podklady pro vedení", "Rozbor marže odeslán vedení po schválení", "good"],
  ["Faktury", "Palivový příplatek nad limitem smlouvy, reklamace připravená ke schválení", "warn"],
  ["Hlídač dat", "Po změně pokynů prošlo 217 z 220 testovacích otázek, změna schválena", "good"],
  ["Klienti a CRM", "Zápis ze schůzky zapsán do Raynetu po schválení, 3 úkoly", "good"],
];

type Item = { id: number; time: string; who: string; text: string; tone: Tone; fresh: boolean };

const fmt = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

export function ControlRoom() {
  const ref = useRef<HTMLDivElement>(null);
  const counter = useRef(0);
  const minutes = useRef(7 * 60 + 34);
  const [items, setItems] = useState<Item[]>(() => {
    const first: Item[] = [];
    for (let i = 0; i < 6; i++) {
      const [who, text, tone] = FEED[i];
      minutes.current += 1;
      first.unshift({ id: i, time: fmt(minutes.current), who, text, tone, fresh: false });
    }
    counter.current = 6;
    return first;
  });
  const [clock, setClock] = useState(fmt(minutes.current));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer: number | undefined;
    const tick = () => {
      const n = counter.current++;
      const [who, text, tone] = FEED[n % FEED.length];
      minutes.current += 1;
      const time = fmt(minutes.current);
      setClock(time);
      setItems((prev) => [{ id: n, time, who, text, tone, fresh: true }, ...prev].slice(0, 7));
    };
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting;
        if (visible && timer === undefined) timer = window.setInterval(tick, reduce ? 6000 : 2800);
        if (!visible && timer !== undefined) {
          clearInterval(timer);
          timer = undefined;
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer !== undefined) clearInterval(timer);
    };
  }, []);

  return (
    <div className="sb-cr" ref={ref}>
      <div className="sb-cr-bar">
        <span className="sb-cr-title">
          <i aria-hidden="true" />
          <b>Řídicí místnost</b>
          <span className="sb-pill">6 agentů · data v EU</span>
        </span>
        <span className="sb-cr-clock">Po {clock}</span>
      </div>

      <div className="sb-cr-grid">
        <section aria-label="Agenti">
          <h3 className="sb-cr-h">Agenti</h3>
          <ul className="sb-crew">
            {AGENTS.map((a) => (
              <li key={a.name}>
                <span className={`sb-dot ${a.tone}`} aria-hidden="true" />
                <span>
                  <b>{a.name}</b>
                  <small>{a.owner}</small>
                </span>
                <span className="sb-lv">{a.level}</span>
              </li>
            ))}
          </ul>
          <p className="sb-cr-legend">L1 připraví, rozhodne člověk · L2 udělá po schválení · L3 jedná v limitech a hlásí</p>
        </section>

        <section aria-label="Co se právě děje">
          <h3 className="sb-cr-h">Co se právě děje</h3>
          <ol className="sb-feed" aria-live="off">
            {items.map((it) => (
              <li key={it.id} className={`${it.tone}${it.fresh ? " fresh" : ""}`}>
                <time>{it.time}</time>
                <span>
                  <b>{it.who}</b> · {it.text}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section aria-label="Přehled" className="sb-cr-side">
          <h3 className="sb-cr-h">Dnes</h3>
          <div className="sb-kpi">
            <b>3</b>
            <span>čekají na schválení</span>
          </div>
          <div className="sb-kpi">
            <b>217/220</b>
            <span>testovacích otázek prošlo</span>
          </div>
          <div className="sb-kpi">
            <b>≈ 14 900 Kč</b>
            <span>náklady na modely tento měsíc</span>
          </div>
          <div className="sb-kpi">
            <b>0</b>
            <span>otevřených problémů s daty</span>
          </div>
        </section>
      </div>
    </div>
  );
}
