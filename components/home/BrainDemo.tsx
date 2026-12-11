"use client";

import { useEffect, useRef } from "react";
import { startDemo, type DemoScript } from "./brainEngine";

/**
 * Hero ukázka Second Brainu: vedení se zeptá, Second Brain přečte systémy,
 * odpoví se zdroji a další krok udělá až po schválení. Fiktivní data,
 * viditelně označená. Spouští se, až je okno vidět; při „omezit pohyb“
 * se ukáže rovnou výsledek.
 */
const SCRIPT: DemoScript = {
  ask: "Připrav mi pondělní přehled: co se minulý týden změnilo a o čem mám rozhodnout?",
  tools: [
    "<b>ERP</b> · zakázky a marže",
    "<b>Sledování zásilek</b> · 14 dodávek",
    "<b>Raynet CRM</b> · nabídky a obchodní případy",
    "<b>Účetnictví</b> · náklady za 3. čtvrtletí",
  ],
  answer:
    "<p><b>Minulý týden v kostce</b></p><ul>" +
    "<li>Zakázky za 3,8&nbsp;mil.&nbsp;Kč, o&nbsp;6&nbsp;% nad plánem.</li>" +
    "<li>1 ze 14 dodávek je ohrožená: materiál pro zakázku Z&#8209;2231 dorazí s&nbsp;pravděpodobností jen ≈&nbsp;35&nbsp;%.</li>" +
    "<li>Náklady obchodu jsou 8,4&nbsp;% nad rozpočtem, hlavně cesty a veletrhy.</li>" +
    "<li>2 nabídky v&nbsp;pátek vyprší.</li></ul>" +
    "<p><b>Čeká na vaše rozhodnutí:</b> objednat materiál od náhradního dodavatele, aby montáž 14.&nbsp;1. nesklouzla.</p>",
  sources: [
    ["ERP · dnes 6:00", "Zakázky a marže podle zakázek"],
    ["Dopravce · před 2 min", "Stav zásilek a odhad doručení"],
    ["Raynet", "Nabídky, obchodní případy, schůzky"],
    ["Účetnictví · září neuzavřené", "Nákladová střediska, 3. čtvrtletí"],
  ],
  approval: {
    title: "Objednat materiál a dát vědět zákazníkovi?",
    rows: [
      ["Objednávka", "2 palety profilů od náhradního dodavatele (koncept)"],
      ["Zpráva", "Potvrzení termínu montáže zákazníkovi (koncept)"],
    ],
    no: "Upravit",
    yes: "Schválit",
    ok: "✓ Hotovo po vašem schválení · zapsáno v&nbsp;auditním záznamu",
  },
};

export function BrainDemo() {
  const winRef = useRef<HTMLDivElement>(null);
  const stopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const win = winRef.current;
    if (!win) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const play = () => {
      stopRef.current?.();
      stopRef.current = startDemo(win, SCRIPT, reduce);
    };
    let started = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started) {
          started = true;
          play();
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(win);
    const replay = win.querySelector<HTMLButtonElement>(".sb-replay");
    replay?.addEventListener("click", play);
    return () => {
      io.disconnect();
      replay?.removeEventListener("click", play);
      stopRef.current?.();
    };
  }, []);

  return (
    <div className="sb-win glass" ref={winRef}>
      <div className="sb-bar">
        <span className="sb-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="sb-title">Second Brain</span>
        <span className="sb-conn">
          <i aria-hidden="true" />
          připojeno · EU
        </span>
      </div>
      <div className="sb-body">
        <div className="sb-log" aria-live="polite" />
      </div>
      <div className="sb-input" aria-hidden="true">
        <span className="sb-ph">Zeptejte se na cokoli o firmě…</span>
        <span className="sb-typed" />
        <span className="sb-caret" />
        <span className="sb-send">↑</span>
      </div>
      <div className="sb-foot">
        <span className="sb-fict">Ukázka · fiktivní data</span>
        <button className="sb-replay" type="button">
          Přehrát znovu
        </button>
      </div>
      <div className="sb-cursor" aria-hidden="true" />
    </div>
  );
}
