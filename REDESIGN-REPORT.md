# Redesign servisních stránek: report

Větev `redesign-sluzby`, nic nepushnuto, `main` nedotčen.
Ověřeno: `npm run typecheck`, `nice -n 10 npm run build` (71 stránek) a `node scripts/gate.mjs` → **GATE: PASS**.
Vizuálně zkontrolováno v headless Chrome: 6 pilotních stránek a /reference/ na desktopu (1440 px) i mobilu (390 px).

## Co je hotové

1. **Knihovna referencí** `content/reference/library.json` + `lib/references.ts`.
   Klíče, čísla (`klíč.id`), obrázky se skutečnými rozměry (čtené z hlavičky souboru, `lib/imageSize.ts`), povolené a zakázané formulace. Pole `status` se nikde nevypisuje. Čísla ze zdroje „sada/repo“ se dají použít jen s `approved: true` (náhled jde pustit s `REDESIGN_ALLOW_UNCONFIRMED=1`).
2. **Datový model** v `lib/landings.ts`: `pageType`, `accent`, `heroVisual` (6 druhů), proof bar, outcomes, reference, stack, AI ready, fit, garance, mid CTA, ukázka + `sampleLabel`, pořadí sekcí podle typu. Validace 6.2 běží při buildu, takže chybný JSON build zastaví. Kontroluje klíče a čísla z knihovny, existenci obrázků, povinné sekce podle typu, limity délek a počtů, zakázaná stará pole a povinné položky stacku (zálohy, přihlášení, testy). U typu `ai` musí být sekce „nikdy“, u typu `proces` lidský krok.
3. **Šablona ze sekcí** (`components/landing/sections/*`, `RedesignLanding.tsx`). Stránky bez `pageType` se dál vykreslují starou šablonou (`LegacyLanding.tsx`) a nic se na nich nemění.
4. **Vizuál.** Světlé a navy pásy se střídají (dva navy pásy nikdy za sebou). Šest akcentů přes `main[data-accent]`, kontrast ověřen (≥ 4,5 na světlém, ≥ 7 na navy). Velká čísla s CountUp. Screenshoty v reálném poměru stran bez ořezu; vysoké obrázky se posouvají v okně. Tlačítka a štítky mají radius 8–10 px. Mobil funguje na 390 px.
5. **`scripts/check-landings-redesign.mjs`** podle 6.3. Hlídá zakázané řetězce, limity frází napříč stránkami, překryv 9 slov, ECOTERM + Raynet, „na míru“, „sám“ a tučné. Je zapojený do `gate.mjs`. `--all` pouští základní kontroly i nad starými stránkami (teď PASS nad všemi 31).
6. **Šest pilotů přepsaných**:

   | Stránka | Typ | Akcent |
   |---|---|---|
   | shoptet | integrace | coral |
   | erp | system | teal |
   | pro-montazni-firmy | obor | teal |
   | tvorba-webu | sluzba | coral |
   | second-brain | ai | violet |
   | reporting | proces | amber |

7. **/reference/** je postavená z knihovny a má filtr podle kategorie (bez stavů a dat). Data spuštění a dvojice ECOTERM + Raynet jsou odstraněné z `lib/running.ts`, `lib/apps.ts`, `app/sluzby/page.tsx`, `components/home/Bento.tsx` a ze všech `content/sluzby/*.json`. U Raynetu je místo nich FS Composites (poptávky z webu do Raynetu).

Commity jsou po krocích; poslední je `c6a2e9e`.

## Co zbývá

- **24 stránek ve staré šabloně** (bez `ukazka-sablony`): abra, ai-asistenti, analyza-procesu, aplikace-na-miru, automatizace, crm, elektronicky-podpis, evidence-smluv, google-workspace, kontrola-kvality, migrace-dat, nabor-a-onboarding, planovani-smen, pohoda, pro-e-shopy, pro-vyrobce-potravin, pro-vyrobni-firmy, propojeni-systemu, raynet, sklad, sprava-google-workspace, sprava-webu-a-hostingu, vytezovani-faktur, weby-pro-instituce. Opravené jsou jen data spuštění, ECOTERM + Raynet a vybrané zakázané formulace. Plný přepis do nového modelu byl mimo pilot.
- **Data v EU na starých stránkách a na homepage.** Majitel povolil „data v EU“ bez výhrady jen u elektronického podpisu. Jinde má stát „kde data poběží, si určíte“. Piloti to dodržují a z chatové ukázky (`LandingDemo`) jsem štítek „EU“ odstranil. Věta „data zpracováváme v EU“ nebo titulek „data v EU“ ale zůstává ve většině starých JSON a na homepage (`ControlRoom.tsx`: „6 agentů · data v EU“, `BrainDemo.tsx`: „připojeno · EU“). Opraví se při přepisu stránek. Do kontrolního skriptu jsem to zatím nedal, protože by shodil gate na starých stránkách.
- **Homepage ukazuje štítky stavu** (`components/home/Apps.tsx`, `PillarTabs.tsx` z `RUNNING`/`APPS`), což je proti rozhodnutí „žádné štítky stavu“. Odstranil jsem z nich jen data. Homepage nebyla v zadání.
- **Čísla čekající na schválení** v knihovně: `dreamy-data.obrat`, `dreamy-web.editor`, `dreamy-app.tabulky`, `packlabs-app.finsko`. Dokud nemají `approved: true`, validace je nepustí.

## Co jsem nechal a proč

- **Obrat (Dreamy) a čísla editoru** nejsou použité. Jsou na seznamu zakázaných nebo nepotvrzených čísel. „Tabulky“ v DreamyApp čekají na potvrzení. Finsko (PackLabs, 16 expedic) podle bodu 6 rozhodnutí zůstává jen tam, kde je dnes (homepage, `lib/apps.ts`), a na nové stránky nejde.
- **Feed** jsem ze second-brain odstranil (podle plánu je jen ukázka chatu). Komponenta `LandingFeed` zůstala kvůli starým stránkám.
- **Podpis na starých stránkách** (elektronicky-podpis, evidence-smluv) zní „napojený na systém zakázek klienta z oboru montáží“ bez jména ECOTERM, protože tytéž stránky zmiňují Raynet a obě jména pohromadě se nesmí objevit.
- **Tabulky s výpočtem úspor** (automatizace, vytezovani-faktur) jsem smazal. Šlo o vymyšlená čísla, jaká rozhodnutí zakazují.
- **Python/SQL a BigQuery/Looker** na stránce reporting mají ve stacku štítek „používáme“ a „podle rozsahu“ (`badge`) místo „u klienta“. V knihovně k nim není reference, kterou by šlo doložit.
- **Vysoké screenshoty webů** (např. 960×3200) se ukazují v okně, které se samo posouvá, protože ořezávat se nesmí a v plné výšce by zabraly celou stránku.
- **Bez citací klientů** (rozhodnutí majitele), sekce story na oboru je proto postavená na situacích z ukázkových dat.
- **Pole nad rámec specifikace** (nutná pro texty bez vymýšlení): `stack.items[].badge`, `proofBar.items/note`, `cta.heroLink`, `story.labels`, `aiReady.labels`. Jsou volitelná a validovaná.
- **Čísla „0“ na headless screenshotech** jsou artefakt CountUp, který počítá až při zobrazení. Ve statickém HTML jsou skutečné hodnoty.
