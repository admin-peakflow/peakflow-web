"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { LandingCalculator as Calc } from "@/lib/landings";
import styles from "./landing.module.css";

/**
 * Kalkulačka: kolik firmu stojí ruční práce (žádné ceny PeakFlow).
 * formula „hoursMonth“: hodiny měsíčně = lidé × minuty denně × 21 pracovních dní / 60,
 * Kč měsíčně = hodiny × hodinové náklady, ročně × 12.
 * Výchozí hodnoty se spočítají už na serveru, takže bez JS je vidět výsledek pro ně.
 */

const WORKDAYS = 21;
const nf = new Intl.NumberFormat("cs-CZ", { maximumFractionDigits: 0 });
const nf1 = new Intl.NumberFormat("cs-CZ", { maximumFractionDigits: 1 });

export function hoursMonth(v: Record<string, number>) {
  const hours = ((v.people ?? 0) * (v.minutesPerDay ?? 0) * WORKDAYS) / 60;
  const month = hours * (v.hourlyCost ?? 0);
  return { hours, month, year: month * 12 };
}

export function LandingCalculator({ calc, slug }: { calc: Calc; slug: string }) {
  const base = useId();
  const [values, setValues] = useState<Record<string, number>>(() =>
    Object.fromEntries(calc.inputs.map((i) => [i.id, i.value])),
  );
  const r = hoursMonth(values);

  return (
    <div className={styles.calc}>
      <form className={styles.calcInputs} onSubmit={(e) => e.preventDefault()} aria-label="Vstupy kalkulačky">
        {calc.inputs.map((inp) => {
          const v = values[inp.id];
          const pct = ((v - inp.min) / (inp.max - inp.min)) * 100;
          const shownValue = `${(inp.step < 1 ? nf1 : nf).format(v)} ${inp.unit}`;
          return (
            <div key={inp.id} className={styles.calcRow}>
              <div className={styles.calcLabel}>
                <label htmlFor={`${base}-${inp.id}`}>{inp.label}</label>
                <output htmlFor={`${base}-${inp.id}`} className={styles.calcValue}>
                  {shownValue}
                </output>
              </div>
              <input
                id={`${base}-${inp.id}`}
                type="range"
                min={inp.min}
                max={inp.max}
                step={inp.step}
                value={v}
                aria-valuetext={shownValue}
                className={styles.range}
                style={{ ["--p" as string]: `${pct}%` }}
                onChange={(e) => setValues((prev) => ({ ...prev, [inp.id]: Number(e.target.value) }))}
              />
              <div className={styles.calcScale} aria-hidden="true">
                <span>{nf.format(inp.min)}</span>
                <span>{nf.format(inp.max)}</span>
              </div>
            </div>
          );
        })}
      </form>

      <div className={styles.calcResult} aria-live="polite">
        <span className={styles.calcResultLabel}>{calc.resultLabel}</span>
        <div className={styles.calcBig}>
          <b>{nf.format(Math.round(r.hours))}</b>
          <span>hodin měsíčně</span>
        </div>
        <div className={styles.calcPair}>
          <div className={styles.calcBig}>
            <b>{nf.format(Math.round(r.month / 100) * 100)} Kč</b>
            <span>měsíčně</span>
          </div>
          <div className={`${styles.calcBig} ${styles.calcYear}`}>
            <b>{nf.format(Math.round(r.year / 1000) * 1000)} Kč</b>
            <span>ročně</span>
          </div>
        </div>
        <p className={styles.calcNote}>{calc.note}</p>
        <Link href={`/kontakt/?sluzba=${slug}`} className={`btn btnPrimary ${styles.calcCta}`}>
          Probrat výsledek na 30 minut
        </Link>
      </div>
    </div>
  );
}
