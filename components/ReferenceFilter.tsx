"use client";

import { useState } from "react";

/**
 * Filtr karet na /reference/ podle kategorie. Karty jsou vykreslené na serveru s atributem
 * data-cat; filtr jen nastaví data-filter na obal a CSS skryje ostatní. Bez JS je vidět vše.
 */
export function ReferenceFilter({
  targetId,
  options,
  className,
  buttonClassName,
}: {
  targetId: string;
  options: { value: string; label: string; count: number }[];
  className?: string;
  buttonClassName?: string;
}) {
  const [active, setActive] = useState("vse");
  const pick = (value: string) => {
    setActive(value);
    const el = document.getElementById(targetId);
    if (el) el.dataset.filter = value;
  };
  return (
    <div className={className} role="group" aria-label="Filtrovat reference">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          className={buttonClassName}
          aria-pressed={active === o.value}
          onClick={() => pick(o.value)}
        >
          {o.label} <span aria-hidden="true">{o.count}</span>
        </button>
      ))}
    </div>
  );
}
