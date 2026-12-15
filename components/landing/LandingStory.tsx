"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import styles from "./landing.module.css";

/**
 * Záložky s příběhem (Dřív → S námi → Co s tím dělá AI). Obsah panelů vykreslí
 * server (inline markdown), tady se jen přepíná. Bez JS je vidět první záložka.
 * Klávesnice: šipky vlevo/vpravo, Home, End (WAI-ARIA tabs, automatická aktivace).
 */
export function LandingStory({ labels, panels }: { labels: string[]; panels: ReactNode[] }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number, focus: boolean) => {
    const n = (i + labels.length) % labels.length;
    setActive(n);
    const el = tabs.current[n];
    if (focus) el?.focus();
    // Na mobilu se lišta posouvá: aktivní záložku dostat do zorného pole (jen vodorovně).
    const bar = el?.parentElement;
    if (el && bar && bar.scrollWidth > bar.clientWidth) {
      const left = el.offsetLeft - (bar.clientWidth - el.offsetWidth) / 2;
      bar.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const keys: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: labels.length - 1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    select(keys[e.key], true);
  };

  return (
    <div className={styles.story}>
      <div className={styles.tabs} role="tablist" aria-label="Příklady z praxe">
        {labels.map((label, i) => (
          <button
            key={i}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${base}-t${i}`}
            aria-selected={i === active}
            aria-controls={`${base}-p${i}`}
            tabIndex={i === active ? 0 : -1}
            className={styles.tab}
            onClick={() => select(i, false)}
            onKeyDown={onKey}
          >
            {label}
          </button>
        ))}
      </div>
      {panels.map((panel, i) => (
        <div
          key={i}
          role="tabpanel"
          id={`${base}-p${i}`}
          aria-labelledby={`${base}-t${i}`}
          hidden={i !== active}
          tabIndex={0}
          className={styles.panel}
        >
          {panel}
        </div>
      ))}
    </div>
  );
}
