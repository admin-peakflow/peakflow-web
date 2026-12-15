"use client";

import { useEffect, useMemo, useRef } from "react";
import { startDemo, type DemoScript } from "@/components/home/brainEngine";
import type { LandingDemo as Demo } from "@/lib/landings";
import styles from "./landing.module.css";

/**
 * Přehrávaná ukázka v hero servisní stránky (stejný engine jako BrainDemo na homepage).
 * JSON obsahuje jen čistý text. Engine vkládá HTML, proto se tady každý text nejdřív
 * escapuje a teprve potom se `**…**` převede na <b>. Jiné HTML vzniknout nemůže.
 */

const ESC: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

/** Čistý text → bezpečné HTML (escapování + **tučně**). */
export function demoHtml(text: string): string {
  return text.replace(/[&<>"']/g, (ch) => ESC[ch]).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
}

/** Odstavce a odrážky („- “) → HTML odpovědi. */
function answerHtml(lines: string[]): string {
  let out = "";
  let list: string[] = [];
  const flush = () => {
    if (list.length) out += `<ul>${list.map((li) => `<li>${li}</li>`).join("")}</ul>`;
    list = [];
  };
  for (const line of lines) {
    if (line.startsWith("- ")) list.push(demoHtml(line.slice(2).trim()));
    else {
      flush();
      out += `<p>${demoHtml(line)}</p>`;
    }
  }
  flush();
  return out;
}

function toScript(d: Demo): DemoScript {
  return {
    ask: d.ask, // engine ho vkládá přes textContent
    tools: d.tools.map(demoHtml),
    answer: answerHtml(d.answer),
    sources: d.sources, // štítky a tooltipy jdou přes textContent/atribut
    approval: {
      title: demoHtml(d.approval.title),
      rows: d.approval.rows.map(([k, v]) => [demoHtml(k), demoHtml(v)]),
      no: demoHtml(d.approval.no),
      yes: demoHtml(d.approval.yes),
      ok: demoHtml(d.approval.ok),
    },
  };
}

export function LandingDemo({ demo }: { demo: Demo }) {
  const winRef = useRef<HTMLDivElement>(null);
  const script = useMemo(() => toScript(demo), [demo]);

  useEffect(() => {
    const win = winRef.current;
    if (!win) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stop: (() => void) | null = null;
    const play = () => {
      stop?.();
      stop = startDemo(win, script, reduce);
    };
    let io: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            io?.disconnect();
            play();
          }
        },
        { threshold: 0.3 },
      );
      io.observe(win);
    } else play();
    const replay = win.querySelector<HTMLButtonElement>(".sb-replay");
    replay?.addEventListener("click", play);
    return () => {
      io?.disconnect();
      replay?.removeEventListener("click", play);
      stop?.();
    };
  }, [script]);

  return (
    <div className={styles.demoStage}>
      <span className={styles.fictLabel}>Ukázka · fiktivní data</span>
      <div className={`sb-win glass ${styles.demoWin}`} ref={winRef}>
        <div className="sb-bar">
          <span className="sb-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="sb-title">{demo.label ?? "Second Brain"}</span>
          <span className="sb-conn">
            <i aria-hidden="true" />
            připojeno · EU
          </span>
        </div>
        <div className="sb-body">
          {/* Bez JS (a před spuštěním) je vidět aspoň dotaz. Engine log při startu vyprázdní. */}
          <div className="sb-log" aria-live="polite">
            <div className="sb-msg sb-user">{demo.ask}</div>
          </div>
        </div>
        <div className="sb-input" aria-hidden="true">
          <span className="sb-ph">Zeptejte se na cokoli o firmě…</span>
          <span className="sb-typed" />
          <span className="sb-caret" />
          <span className="sb-send">↑</span>
        </div>
        <div className={`sb-foot ${styles.demoFoot}`}>
          <button className="sb-replay" type="button">
            Přehrát znovu
          </button>
        </div>
        <div className="sb-cursor" aria-hidden="true" />
      </div>
    </div>
  );
}
