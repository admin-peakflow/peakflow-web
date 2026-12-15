---
title: "Manažerský reporting bez Excelu: čísla každé ráno sama"
description: "Manažerský reporting, kterému vedení věří: která čísla sledovat, proč se obrat z CRM a účetnictví liší a jak skončit s ručním skládáním před poradou."
date: 2026-12-14
author: Tomáš Andrlík
category: AI ve firmě
service: reporting
draft: true
---

Manažerský reporting bez Excelu znamená, že čísla pro vedení se každou noc sama sejdou ze systémů, ve kterých firma pracuje, a ráno je máte v e-mailu nebo v mobilu. Nikdo je před poradou neopisuje. Začíná se ale u rozhodnutí, ne u grafů: nejdřív si ujasníte pár čísel, podle kterých firmu řídíte, a jednu definici pro každé z nich.

:::kostka
- Reportu se nevěří hlavně proto, že stejné číslo existuje ve třech verzích: v účetnictví, v CRM a v tabulce obchodního ředitele.
- Menší firmě stačí osm až deset čísel ze tří oblastí: obchod, peníze, provoz. Každé má písemnou definici a člověka, který za něj ručí.
- Než se cokoli napojí, je potřeba uklidit data: duplicitní zákazníky, chybějící údaje a rozdíly mezi systémy.
- Ranní přehled a report na poradu se dají předvyplnit automaticky. Komentář, co se stalo a co s tím, píše dál člověk.
- AI nad čísly odpovídá dobře jen tehdy, když stojí na stejných definovaných výpočtech jako přehled. Bez nich hádá.
:::

## Proč reportu nikdo nevěří (tři verze pravdy)

Pondělí, devět ráno, porada vedení. Obchodní ředitel hlásí obrat za říjen z CRM. Finanční ředitelka má z účetnictví jiné číslo. A majitel si pamatuje třetí, z tabulky, kterou mu v pátek poslal asistent. Prvních dvacet minut porady se řeší, které číslo platí. Co s ním dělat, už se nestihne.

Přitom všichni tři mají pravdu. Jen každý počítá něco jiného. CRM ukazuje vyhrané obchody podle data podpisu, účetnictví vystavené faktury bez DPH a tabulka obsahuje ještě zálohy a dobropisy z minulého měsíce. Dokud není písemně dané, co je „obrat“, budou se čísla rozcházet pořád.

Druhý důvod nedůvěry je ruční skládání. Report vzniká tak, že někdo vyexportuje data ze dvou tří systémů, vloží je do tabulky, opraví vzorec, který se zase rozbil, a vyhodí řádky, o kterých ví, že tam nepatří. Postup zná jen on. Když je na dovolené, report nevyjde. Když se jednou posune řádek, nikdo si toho nevšimne až do chvíle, kdy podle špatného čísla rozhodne.

Pokud tohle znáte, jste na hraně, kterou popisujeme v článku [kdy Excel ve firmě nestačí](/blog/kdy-excel-nestaci/). Reporting pro vedení je obvykle první místo, kde se to projeví, protože se do něj sbíhají data z celé firmy. Jak takový přehled stavíme pro konkrétní firmu, popisuje stránka [reporting pro vedení firmy](/reporting/).

## Která čísla stačí: obchod, peníze, provoz

Nejčastější chyba firemního dashboardu je, že má čtyřicet grafů a nikdo ho neotvírá. Lepší otázka než „co všechno můžeme zobrazit“ zní: podle čeho tento měsíc něco rozhodnete? Číslo, podle kterého nic nerozhodujete, do přehledu pro vedení nepatří.

Pro menší firmu s obchodem a zakázkami je dobrým startem zhruba tahle sada KPI. Upravte si ji podle oboru.

| Oblast | Číslo | Na jaké rozhodnutí odpovídá |
|---|---|---|
| Obchod | nové poptávky za týden a odkud přišly | kam dát peníze a čas obchodníků |
| Obchod | rozjednané obchody podle fáze a obchodníka | stačí to na plán, nebo přidat |
| Obchod | nabídky, kterým brzy vyprší platnost | komu dnes zavolat |
| Peníze | tržby proti plánu za měsíc | držíme kurz, nebo brzdit náklady |
| Peníze | marže po zakázkách nebo zákaznících | co dělat dál a co přecenit |
| Peníze | pohledávky po splatnosti a kdo platí pozdě | koho upomenout, komu přestat dodávat |
| Provoz | zakázky po termínu | kde je úzké místo |
| Provoz | vytížení lidí nebo kapacit na příští týdny | přijmout, odmítnout, posunout |

Osm řádků. Víc na začátku nepotřebujete. Když po měsíci zjistíte, že některé číslo nikdo nečte, vyhoďte ho. Když se na poradě opakovaně ptáte na něco, co v přehledu chybí, přidejte to.

Ke každému číslu patří dvě věci. **Písemná definice** (z čeho se počítá, k jakému datu, s DPH, nebo bez) a jméno člověka, který za číslo ručí. U marže to bývá finanční ředitel, u pipeline obchodní. Tenhle slovník čísel je nudný dokument na jednu stranu a udělá pro důvěru v report víc než jakýkoli graf.

## Odkud je brát a co je třeba nejdřív vyčistit

V menší firmě čísla obvykle leží v pěti místech. Obchod v CRM (často Raynet), faktury a úhrady v účetnictví (POHODA, Money, ABRA), objednávky v e-shopu, zakázky v ERP nebo v tabulce a k tomu pár sdílených tabulek, které žijí vedle. Žádné z těch míst samo celý obrázek nedá.

Napojit je na jedno místo jde. Samotné [propojení systémů](/propojeni-systemu/) je ale teprve první krok. Víc práce dá to, že stejný zákazník je v každém systému trochu jinak.

:::tip Typický příklad
Vezměte jednoho odběratele, třeba stavební firmu. V e-shopu je napsaná bez diakritiky, v CRM velkými písmeny a s jiným e-mailem, v účetnictví dvakrát, protože se jednou zadalo IČO a jednou ne. Tržby za tohoto zákazníka pak vyjdou v každém přehledu jinak a nikdo neví proč. Dokud se to nesjednotí, automatický report jen rychleji vyrobí špatné číslo.
:::

Před napojením se proto vyplatí projít tři věci:

- **Duplicity.** Stejný zákazník nebo produkt pod víc záznamy. Spárovat podle IČO, e-mailu nebo kódu.
- **Chybějící údaje.** Zakázky bez obchodníka, obchody bez částky, faktury bez střediska. Co chybí v systému, chybí i v přehledu.
- **Vymyšlené hodnoty.** Povinná pole, do kterých lidé píšou „0“ nebo „1111“, jen aby mohli uložit. Tohle se v přehledu tváří jako skutečné číslo a je to nejzrádnější chyba ze všech.

Opravy dat navrhne dodavatel, o sporných případech rozhoduje firma. Kdo zná zákazníky a zakázky, jste vy, proto poslední slovo zůstává u vás.

## Ranní přehled a report, který se předvyplní sám

Až jsou data na jednom místě a čísla mají definice, přichází část, kterou lidé čekají od začátku. V našem [katalogu automatizací](/katalog/) jsou na to dvě položky.

**Ranní přehled pro vedení.** Každé ráno přijde do e-mailu nebo mobilu krátký souhrn: nové zakázky, tržby, rozjednané obchody a co je po termínu. Čísla jdou přímo ze systémů, ne z něčí tabulky. Přehled má smysl, když dnes čísla vidíte až po uzávěrce a stejně jim úplně nevěříte.

**Report, který se poskládá sám.** Je to automatický report z CRM a dalších systémů: týdenní nebo měsíční report na poradu se předvyplní čísly dřív, než ho otevřete. Obchodník nebo vedoucí do něj dopíše jen komentář: co se stalo, proč a co s tím. Ten má zůstat jeho slovy, protože právě v komentáři je to, co z čísel nevyčtete. Kdo chce zůstat u Excelu, může. Tabulka zůstane jako výstup, jen přestane být místem, kde se data ručně skládají.

K tomu se hodí upozornění na odchylky. Když tržby za týden spadnou pod obvyklou úroveň nebo marže zakázky klesne pod hranici, kterou si určíte, dozví se to ten, kdo to má řešit. Nečeká se na poradu.

Kolik vás ruční skládání stojí dnes, si spočítáte za pět minut:

:::vypocet Kolik hodin ročně stojí ruční skládání reportu
**Předpoklady (dosaďte svoje čísla):**
- Report se skládá jednou týdně a zabere H hodin. V příkladu 4, tedy „půl dne před poradou“.
- Na podkladech se podílí ještě L dalších lidí po M hodinách (dohledání, kontrola, opravy). V příkladu 3 lidé po 0,5 hodiny.
- Pracovních týdnů v roce je 46 (po odečtení dovolené a svátků).

**Výpočet:**
- Týdně: H + L × M = 4 + 3 × 0,5 = 5,5 hodiny.
- Ročně: 5,5 × 46 = 253 hodin.
- Vynásobte vlastním nákladem na hodinu práce těch lidí a máte roční cenu reportu.

Čísla v příkladu jsou vymyšlená, nejsou to měření ani průměr trhu. Ve výpočtu není cena rozhodnutí udělaného podle špatného čísla ani to, že report stojí na jednom člověku.
:::

Vyšlo vám přes sto hodin ročně? Pak stojí za to ukázat nám na [úvodním hovoru](/kontakt/), jak report dnes vzniká a čemu na něm nevěříte. Řekneme vám, jestli dává smysl něco stavět, nebo stačí upravit to, co máte.

Datovou vrstvu u nás vede Jirka Brtník, datový analytik, který má na starosti napojení systémů, čištění dat a přehledy pro vedení. Každý přehled má automatickou kontrolu a bez ní ho nepředáváme. Víc o týmu je na stránce [O nás](/o-nas/).

## Ptát se dat běžnou řečí: co AI nad reportingem umí a kde hádá

Druhý krok po přehledu je ptát se. „Proč klesla marže u stavebních zakázek ve třetím čtvrtletí?“ místo proklikávání pěti grafů. Tohle AI nad firemními daty zvládá dobře, ale jen za jedné podmínky: čísla v odpovědi musí pocházet ze stejných definovaných výpočtů, jaké vidíte v ranním přehledu.

Když tahle vrstva chybí a AI dostane jen surové exporty, počítá si „obrat“ po svém. Může sečíst faktury s DPH, započítat dobropisy dvakrát nebo vzít obchody z CRM místo účetnictví. Odpověď přitom zní stejně jistě jako ta správná. To je největší riziko: chybu v Excelu občas někdo zahlédne, sebevědomě podaná chyba v hezké větě projde.

Co tedy AI postavená na definovaných číslech umí a co ne:

- **Umí** najít odpověď v datech, ukázat zakázky nebo faktury, ze kterých vychází, a připravit shrnutí týdne s návrhem, na co se podívat.
- **Má** u každého čísla uvádět zdroj a datum. Když chybí, berte odpověď jako odhad.
- **Hádá**, když se ptáte na něco, co nemá definici. Třeba „ziskovost zákazníka“, když nikde není dané, jaké náklady se zákazníkovi přičítají.
- **Neví**, co se stalo mimo systémy. Že velký klient odložil zakázku kvůli vlastním problémům, ví jen obchodník.

Reporting je proto datový základ, bez kterého AI nad firmou odpovídá špatně. U nás na něm stojí [Second Brain](/second-brain/), vrstva nad systémy firmy, které se ptáte běžnou řečí. Do systémů zapisuje jen to, co schválí člověk.

Totéž platí pro dokumenty a postupy, tomu se věnuje článek o [firemní znalostní bázi pro AI](/blog/firemni-znalostni-baze-pro-ai/). Co mít hotové dřív, než AI do firmy pustíte, rozebíráme v článku [AI ve firmě: kde začít](/blog/ai-ve-firme-kde-zacit/).

## Co reporting nevyřeší

Přehled je jen tak dobrý jako data a jako lidé, kteří podle něj jednají. Tady jsou hranice, se kterými počítejte.

:::pozor
- **Špatná data se zautomatizují taky.** Když obchodníci nevyplňují v CRM částky nebo fáze, automatický report z CRM ukáže prázdnou pipeline. Jen rychleji. Nejdřív návyky a povinná pole, potom přehled.
- **Nerozhodne za vás.** Report ukáže, že marže klesla. Proč a co s tím, je práce vedení. AI může navrhnout, kam se podívat, závěr ale zůstává na vás.
- **Nevyřeší neshodu o definicích.** Když se obchod a finance nedohodnou, co je „zakázka“, žádný nástroj to za ně neudělá. Tuhle debatu je potřeba odehrát u stolu.
- **Nevyplatí se vždy.** Máte-li všechna čísla v jednom systému a jeho vestavěné přehledy vám stačí, další vrstvu nestavějte. Nastavte si v systému pár sestav.
- **Citlivá čísla.** Mzdy nebo marže po lidech mají vidět jen ti, kdo je vidí dnes. Přístupy se určují předem.
:::

Pokud teprve hledáte, kde automatizace ve firmě vrátí nejvíc času, a reporting je jen jedna z možností, projděte si článek [co automatizovat ve firmě jako první](/blog/co-automatizovat-ve-firme/).

## Co s tím udělat jako první

Tohle zvládnete sami, ještě než komukoli zavoláte:

:::kroky
1. Vezměte poslední report na poradu a u každého čísla si napište, podle čeho jste ho naposledy něco rozhodli. Čísla bez rozhodnutí škrtněte.
2. Pro zbylá čísla sepište na jednu stranu definici (z čeho, k jakému datu, s DPH, nebo bez) a jméno člověka, který za číslo ručí.
3. Zeptejte se toho, kdo report skládá, kolik hodin týdně mu to trvá, odkud co bere a které řádky ručně opravuje.
4. Porovnejte jeden měsíc obratu z CRM, účetnictví a tabulky. Rozdíly si vysvětlete. Ukáže se, kde jsou definice a kde špinavá data.
5. Vyberte jedno číslo, na které čekáte nejdéle nebo kterému věříte nejmíň. Tím začněte.
:::

Se seznamem čísel, definicemi a rozdílem z kroku 4 máte v ruce přesně to, na co se ptáme na prvním hovoru. Stavět se pak začíná od čísla z kroku 5.

## Časté otázky

### Co by měl obsahovat manažerský reporting?

Pár čísel, podle kterých se rozhoduje: tržby proti plánu, marže, rozjednané obchody, pohledávky po splatnosti a zakázky po termínu. Každé číslo potřebuje písemnou definici a člověka, který za něj ručí. Radši osm čísel, kterým všichni rozumí, než dlouhý report, který nikdo nečte.

### Jaké KPI sledovat v malé firmě?

Začněte osmi až deseti čísly ze tří oblastí: obchod (poptávky, pipeline, vypršující nabídky), peníze (tržby, marže, pohledávky) a provoz (zakázky po termínu, vytížení). Po měsíci vyhoďte, co nikdo nečte, a přidejte, na co se na poradách opakovaně ptáte.

### Jak udělat automatický report z CRM?

Čísla z CRM se pravidelně přenášejí do přehledu nebo do šablony reportu, takže je nikdo neopisuje. Předtím je potřeba mít v CRM vyplněné částky, fáze a obchodníky, jinak report ukáže neúplná čísla. Když máte Raynet a chcete v něm víc pořádku nebo automatizací, Raynet zavádíme a rozšiřujeme, víc na stránce [Raynet CRM](/raynet/).

### Potřebuje menší firma kvůli firemnímu dashboardu velký BI projekt?

Většinou ne. Menší firmě stačí pár přehledů nad daty, která už má ve svých systémech, a ranní souhrn do e-mailu. Systémy, ve kterých lidé pracují, kvůli tomu měnit nemusíte.

### Proč se čísla v reportu liší od účetnictví?

Protože každý systém počítá něco jiného. CRM typicky vyhrané obchody podle data podpisu, účetnictví vystavené faktury, tabulka často i zálohy a dobropisy. Rozdíl zmizí, až bude mít každé číslo jednu písemnou definici a jeden zdroj.

Zaujalo vás, jak mít čísla o firmě každé ráno bez ručního skládání? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.
