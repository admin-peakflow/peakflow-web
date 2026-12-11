import { SYSTEM_GROUPS } from "@/lib/systems";

/** Stěna systémů, se kterými pracujeme (data v lib/systems.ts, generovaná). */
export function SystemsGrid() {
  return (
    <div className="sb-sys">
      {SYSTEM_GROUPS.map((g) => (
        <div className="sb-sys-g" key={g.label}>
          <h3>
            {g.label}
            <span>{g.items.length}</span>
          </h3>
          <ul>
            {g.items.map((it) => (
              <li key={it.name}>
                <span className="sb-sy-ic">
                  {it.icon ? (
                    <svg viewBox={it.icon.viewBox} aria-hidden="true" focusable="false">
                      <path fill="currentColor" d={it.icon.d} />
                    </svg>
                  ) : (
                    <span className="sb-mono" aria-hidden="true">
                      {it.mono}
                    </span>
                  )}
                </span>
                <span className="sb-sy-t">
                  <b>{it.name}</b>
                  <small>{it.sub}</small>
                </span>
              </li>
            ))}
            {g.items.length % 4 ? (
              <li className="sb-sy-more">
                <span className="sb-sy-ic">
                  <span className="sb-mono" aria-hidden="true">
                    +
                  </span>
                </span>
                <span className="sb-sy-t">
                  <b>Váš systém</b>
                  <small>API, export nebo databáze</small>
                </span>
              </li>
            ) : null}
          </ul>
        </div>
      ))}
    </div>
  );
}
