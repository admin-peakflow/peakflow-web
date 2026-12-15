/**
 * Přehrávač ukázky Second Brainu (chat: dotaz, čtení systémů, odpověď, schválení).
 * Stejný princip jako na secondbrain.peakflow.cz: zrušitelná časová osa (Run),
 * psaní dotazu, postupné odkrývání odpovědi, simulovaný kurzor u schválení.
 *
 * Scénář dostává startDemo parametrem: homepage (BrainDemo, vlastní konstanty)
 * i servisní stránky (components/landing/LandingDemo.tsx, z content/sluzby/*.json).
 * Pole tools, answer a approval se vkládají přes innerHTML, proto volající musí
 * dodat bezpečné HTML: LandingDemo text z JSON nejdřív escapuje a pak převede
 * jen **tučně** na <b>. ask a sources jdou přes textContent.
 */

export type DemoScript = {
  ask: string;
  /** HTML, např. "<b>ERP</b> · zakázky a marže" */
  tools: string[];
  /** HTML odpovědi */
  answer: string;
  /** [štítek, tooltip] */
  sources: [string, string][];
  approval: { title: string; rows: [string, string][]; no: string; yes: string; ok: string };
};

const DEAD = Symbol("dead");

class Run {
  dead = false;
  private pending = new Set<{ t: number; reject: (e: unknown) => void }>();

  constructor(private reduce: boolean) {}

  wait(ms: number): Promise<void> {
    if (this.dead) return Promise.reject(DEAD);
    return new Promise((resolve, reject) => {
      const entry = { t: 0, reject };
      entry.t = window.setTimeout(() => {
        this.pending.delete(entry);
        if (this.dead) reject(DEAD);
        else resolve();
      }, this.reduce ? 0 : ms);
      this.pending.add(entry);
    });
  }

  kill() {
    this.dead = true;
    this.pending.forEach((e) => {
      clearTimeout(e.t);
      e.reject(DEAD);
    });
    this.pending.clear();
  }
}

function h(tag: string, cls: string, html?: string): HTMLElement {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
}

function q<T extends HTMLElement>(root: ParentNode, sel: string): T {
  const el = root.querySelector<T>(sel);
  if (!el) throw new Error(`brain demo: missing ${sel}`);
  return el;
}

type Parts = {
  win: HTMLElement;
  log: HTMLElement;
  input: HTMLElement;
  typed: HTMLElement;
  cursor: HTMLElement;
};

function parts(win: HTMLElement): Parts {
  return {
    win,
    log: q(win, ".sb-log"),
    input: q(win, ".sb-input"),
    typed: q(win, ".sb-typed"),
    cursor: q(win, ".sb-cursor"),
  };
}

function add(p: Parts, node: HTMLElement, reduce: boolean): HTMLElement {
  p.log.appendChild(node);
  p.log.scrollTo({ top: p.log.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  return node;
}

function tokenize(el: HTMLElement): HTMLElement[] {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  const out: HTMLElement[] = [];
  nodes.forEach((tn) => {
    const frag = document.createDocumentFragment();
    (tn.textContent || "").split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) {
        frag.appendChild(document.createTextNode(part));
        return;
      }
      const s = document.createElement("span");
      s.className = "sb-tk";
      s.textContent = part;
      frag.appendChild(s);
      out.push(s);
    });
    tn.parentNode?.replaceChild(frag, tn);
  });
  return out;
}

async function play(p: Parts, run: Run, s: DemoScript, reduce: boolean) {
  await run.wait(500);

  // 1) dotaz se napíše do pole a odešle
  p.input.classList.add("typing");
  if (!reduce) {
    for (let i = 1; i <= s.ask.length; i++) {
      p.typed.textContent = s.ask.slice(0, i);
      await run.wait(s.ask.charAt(i - 1) === " " ? 34 : 18 + (i % 3) * 5);
    }
  }
  p.input.classList.add("ready");
  await run.wait(380);
  p.input.classList.add("sent");
  await run.wait(150);
  p.input.classList.remove("typing", "ready", "sent");
  p.typed.textContent = "";
  const m = h("div", "sb-msg sb-user");
  m.textContent = s.ask;
  add(p, m, reduce);
  await run.wait(420);

  // 2) čtení ze systémů
  const box = add(p, h("div", "sb-tools"), reduce);
  const rows: HTMLElement[] = [];
  for (const t of s.tools) {
    const r = h("div", "sb-tool", `<span class="sb-st"></span><span>${t}</span>`);
    box.appendChild(r);
    rows.push(r);
    await run.wait(300);
  }
  for (const r of rows) {
    r.classList.add("ok");
    await run.wait(190);
  }
  await run.wait(240);

  // 3) odpověď po slovech
  const ai = add(p, h("div", "sb-ai", s.answer), reduce);
  if (!reduce) {
    const toks = tokenize(ai);
    for (let i = 0; i < toks.length; i++) {
      toks[i].classList.add("on");
      if (i % 7 === 0) p.log.scrollTo({ top: p.log.scrollHeight });
      await run.wait(22);
    }
  }
  const src = h("div", "sb-src");
  s.sources.forEach(([label, tip]) => {
    const c = h("span", "sb-chip");
    c.textContent = label;
    c.setAttribute("data-tip", tip);
    c.tabIndex = 0;
    src.appendChild(c);
  });
  add(p, src, reduce);
  await run.wait(450);

  // 4) schválení: kurzor dojede na tlačítko a klikne (nebo klikne návštěvník)
  const a = s.approval;
  const card = h(
    "div",
    "sb-ap",
    `<div class="sb-ap-h"><b>${a.title}</b></div><dl class="sb-ap-dl">${a.rows
      .map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`)
      .join("")}</dl><div class="sb-ap-btns"><button class="btn btnLight sb-sm" type="button">${a.no}</button><button class="btn btnPrimary sb-sm" type="button" data-yes>${a.yes}</button></div><div class="sb-ap-ok">${a.ok}</div>`,
  );
  add(p, card, reduce);
  const yes = q<HTMLButtonElement>(card, "[data-yes]");
  let clicked = false;
  const userClick = new Promise<void>((res) =>
    yes.addEventListener(
      "click",
      () => {
        clicked = true;
        res();
      },
      { once: true },
    ),
  );
  await Promise.race([run.wait(900), userClick]);
  if (!clicked && !reduce) {
    const wr = p.win.getBoundingClientRect();
    const tr = yes.getBoundingClientRect();
    p.cursor.style.transition = "none";
    p.cursor.style.setProperty("--cx", `${Math.round(wr.width * 0.86)}px`);
    p.cursor.style.setProperty("--cy", `${Math.round(wr.height * 0.96)}px`);
    void p.cursor.offsetWidth;
    p.cursor.style.transition = "";
    p.cursor.classList.add("on");
    await run.wait(80);
    p.cursor.style.setProperty("--cx", `${Math.round(tr.left - wr.left + tr.width * 0.55)}px`);
    p.cursor.style.setProperty("--cy", `${Math.round(tr.top - wr.top + tr.height * 0.55)}px`);
    await Promise.race([run.wait(900), userClick]);
    if (!clicked) {
      p.cursor.classList.remove("click");
      void p.cursor.offsetWidth;
      p.cursor.classList.add("click");
      await run.wait(220);
    }
  }
  yes.classList.add("press");
  await run.wait(160);
  yes.classList.remove("press");
  card.classList.add("ok");
  p.cursor.classList.remove("on");
  p.log.scrollTo({ top: p.log.scrollHeight, behavior: reduce ? "auto" : "smooth" });
}

/** Spustí ukázku v okně `win`. Vrací funkci, která ji zastaví. */
export function startDemo(win: HTMLElement, script: DemoScript, reduce: boolean): () => void {
  const p = parts(win);
  p.log.innerHTML = "";
  p.typed.textContent = "";
  p.input.classList.remove("typing", "ready", "sent");
  p.cursor.classList.remove("on", "click");
  win.classList.remove("done");
  const run = new Run(reduce);
  play(p, run, script, reduce)
    .then(() => win.classList.add("done"))
    .catch((e) => {
      if (e !== DEAD) console.error(e);
    });
  return () => run.kill();
}
