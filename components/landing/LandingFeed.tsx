"use client";

import { useEffect, useRef, useState } from "react";
import type { FeedTone, LandingFeed as Feed } from "@/lib/landings";
import styles from "./landing.module.css";

/**
 * Mini řídicí místnost pro službu (vzor ControlRoom na homepage).
 * Všechny události jsou v DOM od začátku (SSR, bez JS i při „omezit pohyb“ je vidět
 * výsledný stav a nic neposkakuje). S pohybem se po zobrazení sekce odkrývají
 * postupně v cyklu; mimo obrazovku se cyklus zastaví.
 */

const TONE: Record<FeedTone, string> = { ok: "good", warn: "warn", info: "" };
const STEP_MS = 1700;
const HOLD_TICKS = 4; // jak dlouho zůstane plný stav, než se cyklus zopakuje
const START = 8 * 60 + 2;

const fmt = (m: number) => {
  const d = ((m % 1440) + 1440) % 1440;
  return `${String(Math.floor(d / 60)).padStart(2, "0")}:${String(d % 60).padStart(2, "0")}`;
};

function agentsLabel(n: number) {
  if (n === 1) return "1 agent";
  if (n >= 2 && n <= 4) return `${n} agenti`;
  return `${n} agentů`;
}

export function LandingFeed({ feed }: { feed: Feed }) {
  const n = feed.events.length;
  const ref = useRef<HTMLDivElement>(null);
  // shown = kolik událostí je vidět; SSR ukazuje všechny.
  const [shown, setShown] = useState(n);
  const [cycle, setCycle] = useState(0);
  const timeOf = (i: number) => fmt(START + cycle * (n * 4 + 17) + i * 4);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    let count = 0;
    let hold = 0;
    setShown(0);
    let timer: number | undefined;
    const tick = () => {
      if (count < n) {
        count += 1;
        setShown(count);
        return;
      }
      if (++hold < HOLD_TICKS) return;
      hold = 0;
      count = 0;
      setShown(0);
      setCycle((c) => c + 1);
    };
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting;
        if (visible && timer === undefined) {
          if (count === 0) tick();
          timer = window.setInterval(tick, STEP_MS);
        }
        if (!visible && timer !== undefined) {
          clearInterval(timer);
          timer = undefined;
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer !== undefined) clearInterval(timer);
    };
  }, [n]);

  const agents = feed.agents ?? [];
  const showLegend = agents.some((a) => /^L[123]$/.test(a.level));

  return (
    <div className={styles.feedWrap}>
      <div className="sb-cr" ref={ref}>
        <div className="sb-cr-bar">
          <span className="sb-cr-title">
            <i aria-hidden="true" />
            <b>Řídicí místnost</b>
            <span className={`sb-pill ${styles.tagSquare}`}>
              {agents.length ? `${agentsLabel(agents.length)} · data v EU` : "data v EU"}
            </span>
          </span>
          <span className="sb-cr-clock">{timeOf(Math.max(shown, 1) - 1)}</span>
        </div>

        <div className={`sb-cr-grid ${agents.length ? "" : styles.feedGrid2}`}>
          {agents.length > 0 && (
            <section aria-label="Agenti">
              <h3 className="sb-cr-h">Agenti</h3>
              <ul className="sb-crew">
                {agents.map((a) => (
                  <li key={a.name}>
                    <span className="sb-dot good" aria-hidden="true" />
                    <span>
                      <b>{a.name}</b>
                      <small>{a.owner}</small>
                    </span>
                    <span className="sb-lv">{a.level}</span>
                  </li>
                ))}
              </ul>
              {showLegend && (
                <p className="sb-cr-legend">L1 připraví, rozhodne člověk · L2 udělá po schválení · L3 jedná v limitech a hlásí</p>
              )}
            </section>
          )}

          <section aria-label="Co se právě děje">
            <h3 className="sb-cr-h">Co se právě děje</h3>
            <ol className="sb-feed" aria-live="off">
              {feed.events.map((ev, i) => (
                <li
                  key={i}
                  className={`${TONE[ev.tone]} ${styles.feedItem} ${i < shown ? "" : styles.feedWait} ${
                    i === shown - 1 && shown < n ? styles.feedNow : ""
                  }`}
                >
                  <time>{timeOf(i)}</time>
                  <span>
                    <b>{ev.who}</b> · {ev.text}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <section aria-label="Přehled" className="sb-cr-side">
            <h3 className="sb-cr-h">Dnes</h3>
            {feed.kpis.map((k) => (
              <div className="sb-kpi" key={k.label}>
                <b>{k.value}</b>
                <span>{k.label}</span>
              </div>
            ))}
          </section>
        </div>
      </div>
      <p className={styles.illustrative}>Návrh rozhraní · ilustrativní data</p>
    </div>
  );
}
