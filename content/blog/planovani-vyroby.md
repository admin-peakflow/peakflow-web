---
title: "Plánování výroby: od Excelu po APS, postup pro menší firmu"
description: "Plánování výroby v menší firmě: kapacita pracovišť, úzké místo, materiál, Excel, nebo APS. Výpočet na dílně s pěti pracovišti a postup v 7 krocích."
date: 2026-12-26
author: Tomáš Andrlík
category: ERP
service: pro-vyrobni-firmy
draft: true
---

Plánování výroby v menší firmě stojí na pěti otázkách: co, kolik, kdy, na kterém pracovišti a z jakého materiálu. Drahý software k tomu na začátku potřeba není. Excel na to stačí, dokud plán dělá jeden člověk a zakázky se nemění každý den. Pak přichází na řadu výrobní modul ERP, plánovací tabule nad daty, která už máte, nebo APS systém, a v tomhle článku najdete, podle čeho mezi nimi vybrat.

Plánování výroby je rozhodování, co a v jakém množství vyrobit, do kdy, na kterých pracovištích a z jakého materiálu, aby firma splnila termíny zákazníkům a nepřetížila dílnu. Výsledkem je výrobní plán na týdny dopředu a z něj rozvrh na jednotlivé směny. Plán stojí na kusovníku, pracovním postupu, kapacitě pracovišť a stavu skladu.

:::kostka
- Plán musí odpovědět na pět otázek: co, kolik, kdy, na čem a z čeho. Kde chybí jedna odpověď, plán se rozpadne nejpozději ve čtvrtek.
- Kapacita se počítá z hodin, které pracoviště reálně odpracuje. Proti hodinám, kdy je dílna otevřená, bývá rozdíl desítky procent.
- Termíny určuje úzké místo. Plánujte podle něj a ostatní pracoviště mu přizpůsobte.
- Excel stačí, dokud plán dělá jeden člověk, pracovišť je pár a změn za týden málo. Nad tím se vyplatí systém, kam dílna hlásí hotovou práci.
- Bez kusovníků, postupů a skutečných časů z dílny nebude plánovat dobře žádný nástroj, ani APS, ani AI.
:::

## Co je plánování výroby

### Co plán musí zodpovědět

Dobrý výrobní plán odpoví na pět otázek. Když na kteroukoli neumí odpovědět, plán se rozpadne při první změně.

| Otázka | Odkud se bere odpověď | Co se stane, když chybí |
|---|---|---|
| Co vyrábět | potvrzené zakázky a objednávky na sklad | dílna vyrábí, co je po ruce, ne co hoří |
| Kolik | zakázka plus rezerva na zmetky | na konci chybí dva kusy a dodává se nadvakrát |
| Kdy | termín zákazníka a průběžná doba výroby | termín slíbí obchod podle pocitu |
| Na čem | pracovní postup a kalendář pracovišť | dvě zakázky se potkají na jednom stroji |
| Z čeho | kusovník a stav skladu | zakázka stojí na chybějícím profilu |

### Plánování vs. rozvrhování vs. řízení výroby

Tyhle tři pojmy se často pletou, i v textech dodavatelů softwaru.

- **Plánování** řeší týdny a měsíce. Které zakázky se do týdne vejdou, jestli stačí lidé a kdy objednat materiál.
- **Rozvrhování** řeší hodiny a dny. Která zakázka jde v úterý ráno na frézku jako první a která po ní, aby se ušetřila přestavba.
- **Řízení výroby** je to, co se děje potom: vydat práci do dílny, hlídat, jestli se plní, a reagovat na poruchu nebo nemocného svářeče.

V malé firmě dělá všechny tři věci často jeden člověk, vedoucí výroby. Proto se mu to v hlavě slévá. Pro výběr nástroje je ale rozdíl podstatný, protože každý nástroj umí dobře jen část.

### Jak vzniká výrobní plán v 7 krocích

1. Sepište zakázky na plánovací období s termíny a množstvím, potvrzené zvlášť od očekávaných.
2. Z kusovníku spočítejte potřebu materiálu a porovnejte ji se skladem a objednávkami.
3. Spočítejte dostupnou kapacitu každého pracoviště na období, po odečtení údržby, absencí a ztrát.
4. Z pracovních postupů spočítejte potřebnou kapacitu zakázek na každém pracovišti, včetně přestaveb a zmetků.
5. Porovnejte obojí, najděte úzké místo a rozhodněte, co se posune, co půjde přesčasem a co do kooperace.
6. Na úzkém místě sestavte pořadí zakázek a ostatní pracoviště mu přizpůsobte.
7. Každý den porovnejte plán se skutečností z dílny a plán upravte, ale jen mimo zamrzlé pásmo.

## Tři úrovně plánu a jejich horizonty

### Dlouhodobý plán: kapacity a lidé

Horizont půl roku až rok. Odpovídá na otázky, které se rychle změnit nedají: jestli přijmout dalšího svářeče, koupit druhou frézku nebo zavést odpolední směnu. Pracuje se s hrubými čísly, třeba hodinami za měsíc na skupinu pracovišť. Tady se rozhoduje i o tom, co budete dělat sami a co dáte do kooperace.

### Střednědobý plán: zakázky a materiál

Horizont několik týdnů až tři měsíce (v softwaru se mu říká hlavní výrobní plán, MPS). Sem patří výrobní plán v užším smyslu: které zakázky se vyrobí v kterém týdnu, kdy objednat materiál s dlouhou dodací lhůtou a jaký termín se dá slíbit novému zákazníkovi. Potřebu materiálu z něj v ERP spočítá plánování potřeby materiálu (MRP). Plánuje se po týdnech.

### Krátkodobý rozvrh směny

Horizont den až dva týdny. Konkrétní pořadí zakázek na konkrétním pracovišti, kdo na něm dělá a kdy se přestavuje. Tohle je rozvrhování a tady se plán nejčastěji láme: porucha, chybějící díl, spěšná zakázka. Pokud řešíte hlavně rozpis lidí do směn, podívejte se na stránku [plánování směn](/planovani-smen/) a na článek o tom, [jak sestavit rozpis směn podle zákoníku práce](/blog/rozpis-smen-zakonik-prace/).

### Sériová, zakázková a kusová výroba plánují jinak

| Typ výroby | Co je typické | Na co se plán soustředí |
|---|---|---|
| Sériová (na sklad) | opakované výrobky, stabilní postupy | dávky, přestavby, zásoba hotových výrobků |
| Zakázková (na objednávku) | výrobky z katalogu, ale až na objednávku, často s úpravou | termín zákazníkovi, materiál, pořadí na úzkém místě |
| Kusová (každá zakázka jiná) | kusovník a postup vznikají pro každou zakázku | odhad časů, technická příprava, rezerva |

Většina menších českých výroben je někde mezi zakázkovou a kusovou, a právě plánování zakázkové výroby hotovým nástrojům sedí nejméně, protože počítají s kusovníkem a postupem, které už existují.

## Jaká data plán potřebuje

### Kusovník a pracovní postup

Kusovník říká, z čeho se výrobek skládá: materiál, polotovary, nakupované díly a jejich množství. Pracovní postup říká, jak se vyrábí: které operace, na kterém pracovišti, v jakém pořadí a jak dlouho trvají. Bez postupu nevíte, kolik hodin zakázka spotřebuje. Bez kusovníku nevíte, jestli máte z čeho vyrábět.

### Normované vs. skutečné časy

Normovaný čas je to, kolik má operace trvat podle technologa. Skutečný čas je to, kolik trvala. Rozdíl bývá velký a plán postavený na normách, které nikdo léta nekontroloval, je od začátku optimistický. Proto plánujte s normou, ale normu pravidelně opravujte podle odvedené práce (víc v sekci o zpětné vazbě z dílny).

### Kalendář pracovišť a lidí

Kdy pracoviště jede: směny, svátky, plánovaná údržba. A kdo na něm může dělat: dovolené, nemoci, školení a hlavně kvalifikace. Frézka bez člověka, který ji umí seřídit, má nulovou kapacitu, i když stojí v hale.

### Stav skladu a dodací lhůty nákupu

Co je skladem, co je už rezervované pro jiné zakázky, co je objednané a kdy dorazí. A u každého nakupovaného dílu dodací lhůta. Plán, který neví o třítýdenní lhůtě na ložiska, slíbí zákazníkovi termín za dva týdny.

### Co dělat, když data nemáte

Většina menších firem kusovníky má jen pro opakované výrobky a časy operací zná vedoucí výroby z hlavy. To je normální stav a plánovat se dá i s ním. Postupujte takhle:

- Začněte hrubými časy na operaci podle vedoucího výroby. Napište k nim, že jsou odhadnuté.
- Kusovníky doplňte nejdřív u výrobků, které tvoří většinu objemu, ne u všech.
- Od prvního dne sbírejte skutečné časy z dílny. Po pár týdnech uvidíte, kde se odhady nejvíc mýlí.

Jak takový sběr rozjet bez čidel na strojích, popisujeme v článku [digitalizace výroby: kde začít](/blog/digitalizace-vyroby-kde-zacit/).

## Kapacitní plánování výroby krok za krokem

Celý postup si ukážeme na jedné dílně. Je vymyšlená, ale složená z běžných situací: zakázková kovovýroba s pěti pracovišti, plán na jeden týden, jedna směna, frézka na dvě směny.

### Dostupná kapacita pracoviště

Dostupná kapacita je počet hodin, které pracoviště v daném období opravdu odpracuje. Počítá se z času, kdy je k dispozici, po odečtení plánovaných výpadků, a vynásobí se faktorem, který zohlední drobné prostoje, čekání a pomalejší tempo.

:::vypocet Dostupná kapacita CNC frézky na týden
**Předpoklady (příklad, dosaďte svoje čísla):**
- 5 pracovních dní, 2 směny, čistý čas 7,5 hodiny na směnu.
- Plánovaná údržba 3 hodiny týdně.
- Faktor využitelnosti 0,80. Znamená to, že z plánovaného času stroj opravdu obrábí 80 %, zbytek jsou drobné prostoje, čekání na díly a seřízení. Toto číslo musí pocházet z vašeho měření, ne z katalogu.

**Výpočet:**
- Hrubý čas: 5 × 2 × 7,5 = 75 hodin.
- Po odečtení údržby: 75 − 3 = 72 hodin.
- Dostupná kapacita: 72 × 0,80 = 57,6 hodiny.

Bez faktoru byste plánovali se 72 hodinami a frézka by vycházela na 81 %, s rezervou. Ve skutečnosti je přetížená, jak ukáže další krok.
:::

### Potřebná kapacita ze zakázek

Potřebná kapacita je součet hodin, které zakázky na pracovišti spotřebují. Na kus se počítá čas operace, k tomu přestavba stroje a rezerva na zmetky.

**Potřebná kapacita = množství × (1 + podíl zmetků) × čas na kus + přestavba**

Na frézce má dílna v týdnu čtyři zakázky. Zmetkovitost bere z loňska, 5 %.

| Zakázka | Množství | Čas na kus | Výroba vč. 5 % zmetků | Přestavba | Celkem |
|---|---|---|---|---|---|
| Z1 rámy | 40 ks | 18 min | 12,6 h | 1,5 h | 14,1 h |
| Z2 konzoly | 200 ks | 6 min | 21,0 h | 1,0 h | 22,0 h |
| Z3 skříň, nerez | 6 ks | 45 min | 4,7 h | 2,0 h | 6,7 h |
| Z4 opakovaný díl na sklad | 120 ks | 7 min | 14,7 h | 1,0 h | 15,7 h |
| **Celkem** | | | **53,0 h** | **5,5 h** | **58,5 h** |

### Vytížení a rezerva

Vytížení je poměr potřebné a dostupné kapacity: **vytížení = potřebná kapacita ÷ dostupná kapacita × 100 %**.

Stejný výpočet udělá dílna pro všech pět pracovišť:

| Pracoviště | Typ | Dostupná kapacita | Potřebná kapacita | Vytížení |
|---|---|---|---|---|
| Pila | stroj, 1 směna, faktor 0,85 | 31,9 h | 18,0 h | 56 % |
| CNC frézka | stroj, 2 směny, faktor 0,80 | 57,6 h | 58,5 h | 102 % |
| Ohraňovací lis | stroj, 1 směna, faktor 0,85 | 31,9 h | 24,0 h | 75 % |
| Svařování | 2 svářeči, jeden den dovolené, faktor 0,85 | 57,4 h | 49,0 h | 85 % |
| Montáž a balení | 3 lidé, 4 h školení, faktor 0,90 | 97,7 h | 70,0 h | 72 % |

Frézka je přes sto procent. Ostatní pracoviště mají rezervu. Tohle je typický obraz: jedno pracoviště drží celou dílnu a přidat lidi do montáže nepomůže vůbec ničemu.

Na sto procent neplánujte ani úzké místo. Rezervu si spočítejte z historie: kolik hodin týdně v posledních dvou měsících spotřebovaly spěšné zakázky, poruchy a předělávky. Příklad: když to na frézce bylo průměrně šest hodin, plánujte ji na 51,6 hodiny, tedy zhruba na 90 %.

### Ruční pracoviště a kvalifikace lidí

U ručních pracovišť se kapacita počítá z lidí, ne ze strojů. Dva svářeči po 37,5 hodině týdně dávají 75 hodin. Jeden má den dovolené, takže 67,5 hodiny, a po faktoru 0,85 vychází 57,4 hodiny.

Jenže zakázku Z3 z nerezu umí svařit jen jeden z nich. Dovolenou má ten druhý, takže na Z3 je kapacita 37,5 × 0,85 = 31,9 hodiny, ne celých 57,4. Když onemocní, Z3 stojí, i když na svařovně zbývá volná kapacita. Proto u ručních pracovišť plánujte i podle kvalifikace: u každé operace si poznamenejte, kdo ji smí dělat, a hlídejte zakázky, které visí na jednom člověku.

## Konečná a nekonečná kapacita

### Proč MRP slíbí termín, který dílna nestihne

Plánování s nekonečnou kapacitou počítá termíny tak, jako by každé pracoviště zvládlo cokoli. Spočítá, kdy má která operace začít, aby zakázka byla hotová včas, ale nehlídá, jestli se na stejný stroj ve stejnou chvíli nepotkají tři zakázky. Takhle typicky pracuje plánování potřeby materiálu v ERP. Přetížení pak ukáže jako graf a řešit ho musí člověk.

Plánování s konečnou kapacitou bere v úvahu, kolik hodin pracoviště opravdu má. Když je frézka v úterý plná, operace se posune na středu a s ní i všechny další operace zakázky. Výsledný termín je pravdivější. Oba režimy nabízí například ABRA Gen, která podle výrobce k 2026-12-26 plánuje [dopředně i zpětně, s omezenou i neomezenou kapacitou](https://www.abra.eu/en/erp-system-abra-gen/efficient-manufacturing-and-assembly/). Siemens u svého APS uvádí, že plánovat jde [v režimu konečné nebo nekonečné kapacity](https://www.siemens.com/cs-cz/technology/advanced-planning-scheduling-aps/), po dnech, týdnech nebo měsících.

### Dopředné a zpětné plánování

- **Dopředné plánování** začne dnes a řadí operace za sebou, jak to kapacita dovolí. Odpoví na otázku „kdy nejdřív to můžeme mít hotové“.
- **Zpětné plánování** začne od termínu zákazníka a počítá pozpátku, kdy musí začít poslední operace, kdy předposlední a kdy nejpozději musí dorazit materiál. Odpoví na otázku „kdy nejpozději musíme začít“.

Obchod potřebuje hlavně dopředné plánování, aby slíbil reálný termín. Nákup potřebuje zpětné, aby věděl, kdy objednat. Například K2 podle své stránky k 2026-12-26 umí [plánovat dopředně od určitého data i zpětně k určitému datu](https://k2.cz/vyroba) a plán zobrazí v Ganttově diagramu po zdrojích.

### Kdy na rozdílu záleží

Když máte rezervu na všech pracovištích, vystačíte si s nekonečnou kapacitou a ručním dorovnáním. Jakmile je jedno pracoviště dlouhodobě nad 90 % nebo se zakázky na něm často přeskupují, nekonečná kapacita začne lhát. Termíny pak vycházejí na papíře dobře a v dílně ne.

## Úzké místo ve výrobě a pořadí zakázek

### Jak poznat úzké místo ve výrobě

Úzké místo je pracoviště, jehož kapacita omezuje výkon celé výroby. Najdete ho třemi způsoby a nejlépe všemi najednou:

- **Výpočtem.** Pracoviště s nejvyšším vytížením v tabulce výše. V příkladu frézka.
- **Okem v dílně.** Kde se hromadí rozpracované díly a čeká se. Před úzkým místem leží palety, za ním je prázdno.
- **Z historie.** Na kterém pracovišti zakázky nejčastěji nabraly skluz za posledních pár měsíců.

Pozor, úzké místo se může stěhovat. Jeden týden je to frézka, druhý týden, kdy je víc svařovaných zakázek, svařovna.

### Plánování podle úzkého místa

Teorie omezení pro to má metodu se jménem buben, zásobník, lano. Lidsky řečeno:

- **Buben:** plán úzkého místa určuje tempo celé dílny. Nejdřív naplánujete frézku, ostatní pracoviště se řídí podle ní.
- **Zásobník:** před úzkým místem držíte malou zásobu práce, aby nikdy nečekalo. Hodina ztracená na úzkém místě je hodina ztracená pro celou firmu. Hodina ztracená na pile, která má rezervu, nevadí.
- **Lano:** materiál do výroby pouštíte jen v tempu, jaké úzké místo zvládne. Jinak dílnu zaplavíte rozpracovanou výrobou, která nikam nespěchá a překáží.

Prakticky to znamená: úzké místo plánujte na konečnou kapacitu a podrobně, na směny. Ostatní pracoviště stačí plánovat hruběji, po dnech.

### Pravidla pořadí a přestavby

Na úzkém místě rozhoduje pořadí. Běžná pravidla:

- **Nejbližší termín první.** Jednoduché a obchod mu rozumí. Nehledí na přestavby.
- **Podobné zakázky za sebou.** Zakázky se stejným upnutím, materiálem nebo nástrojem dejte k sobě a ušetříte přestavby. Na úzkém místě se ušetřená přestavba rovná hodině výroby navíc.
- **Nejkratší operace první.** Rychle odbaví hodně zakázek, dlouhé zakázky ale mohou čekat.

V zakázkové dílně se obvykle osvědčí kombinace: zakázky seřadit podle termínu a v rámci dvou až tří dnů je přeskupit podle přestaveb.

### Spěšná zakázka: co se posune

Ve středu volá zákazník. Potřebuje 30 kusů do pátku. Na frézce to je 30 × 12 minut, s rezervou na zmetky 6,3 hodiny a hodina přestavby, celkem 7,3 hodiny. Frézka by šla na 65,8 hodiny z 57,6, tedy na 114 %.

Předpokládejme, že Z1 je hotová, Z2 právě běží a Z3 se Z4 jsou naplánované na čtvrtek a pátek. Zakázka zároveň míří do zamrzlého pásma, takže o ní rozhoduje ten jeden člověk, který smí schválit výjimku (viz pravidla níže).

Možnosti, které má dílna z příkladu:

| Možnost | Co přinese | Co to stojí |
|---|---|---|
| Sobotní směna na frézce | 7,5 h × 0,80 = 6 h | přesčas, nestačí sama |
| Posunout Z4 (opakovaný díl na sklad) o týden | uvolní 15,7 h, frézka klesne na 50,1 h, tedy 87 % | sklad musí mít zásobu na týden, přeplánování v zamrzlém pásmu, materiál na Z4 zůstane připravený o týden déle |
| Dát spěšnou zakázku hned za Z2, stejné upnutí | ušetří hodinu přestavby | prakticky nic |

Rozhodnutí je jasné: posunout Z4 a spěšnou zakázku zařadit za Z2. Podstatné je, že rozhodnutí padlo nad čísly a že víte, co se posunulo. Bez výpočtu by se zakázka „nějak vmáčkla“ a v pátek by se zjistilo, že nestihla Z3.

## Materiál: plán, který stojí na skladu

### Výpočet potřeby z kusovníku

Potřeba materiálu se počítá z kusovníku: množství výrobků krát spotřeba na kus, plus prořez a zmetky. Od ní se odečte, co je volně na skladě a co už je objednané. Zbytek je potřeba nakoupit. V ERP to dělá plánování potřeby materiálu, v Excelu jeden list s kusovníky a jeden se skladem.

### Rezervace a chybějící díly

Materiál na skladě ještě neznamená materiál pro vaši zakázku. Pokud ho nemáte rezervovaný, vezme ho jiná zakázka a vy to zjistíte, až mistr sáhne do prázdného regálu. Proto by plán měl před uvolněním zakázky do dílny ověřit, že je všechno: materiál, nakupované díly, výkres a přípravky. Zakázku, které něco chybí, do dílny nepouštějte. Rozpracovaná zakázka bez dílu je horší než nezačatá.

Jak se dá sklad vést tak, aby ukazoval i rezervace a minima, popisujeme na stránce [skladový systém](/sklad/) a v článku o [automatizaci skladu](/blog/automatizace-skladu/).

### Kooperace a dlouhé dodací lhůty

Lakovna, žárové zinkování, kalení. Kooperace je ve výrobním plánu operace jako každá jiná, jen ji nedělá vaše pracoviště. Má svou průběžnou dobu, kterou je potřeba znát a hlídat, a často i minimální dávku. U dílů s dlouhou dodací lhůtou se vyplatí objednávat podle střednědobého plánu, ne až podle potvrzené zakázky.

:::tip Z praxe
Z poptávky, ne z hotového projektu. Ozval se nám výrobce, u kterého je každá zakázka na míru: rozměry, barva, doplňky. Kusovník se proto musí spočítat pro každou zakázku zvlášť. Část práce jde do kooperace, typicky lakování ve vnější lakovně. Faktury vystavuje v účetním programu, obchod má v CRM, ale nákup, sklad a výroba běží ručně v Excelu. Právě tady se plán láme nejčastěji: zakázka je potvrzená, jenže materiál a kooperace se řeší, až když se na ni dostane řada.
:::

## Plánování výroby v Excelu

### Jak má tabulka vypadat

Plánování výroby v Excelu dobře funguje, když má tabulka pevnou strukturu a každý údaj je jen na jednom místě. Stačí tři listy:

- **Zakázky:** číslo zakázky, výrobek, množství, termín zákazníka, priorita, stav. Na každý řádek jedna operace zakázky: pracoviště, týden, čas na kus v minutách, přestavba a vypočtené hodiny, třeba `=množství*(1+zmetky)*čas_na_kus/60+přestavba`.
- **Kapacita:** pracoviště, dny, směny, hodiny na směnu, odečty (údržba, dovolené), faktor a vypočtená dostupná kapacita. Potřebnou kapacitu sečtete z listu Zakázky podle pracoviště a týdne, například `=SUMIFS(Zakázky!hodiny; Zakázky!pracoviště; pracoviště; Zakázky!týden; týden)`. Vytížení je podíl obou. Hodnoty nad 100 % si nechte obarvit.
- **Plán:** týdny nebo dny ve sloupcích, pracoviště v řádcích, zakázky v buňkách. Tohle je vaše plánovací tabule, v podstatě jednoduchý Ganttův diagram, a podmíněné formátování vám obarví zakázky po termínu.

Do tabulky se nic nepíše ručně dvakrát. Hodiny se počítají vzorcem, ne opisují.

### Co Excel zvládne dobře

- Kapacitní výpočet na týdny a měsíce pro pár pracovišť.
- Přehled zakázek s termíny, který obchod i dílna čtou stejně.
- Rychlé „co kdyby“: co se stane, když přidáme sobotní směnu.
- Začátek. Kdo neumí plánovat v Excelu, nebude to umět ani v APS. Excel vás donutí ujasnit si data a pravidla, a to je práce, kterou za vás žádný systém neudělá.

### Sedm signálů, že přestává stačit

1. Soubor má verze „plan_final_2_opraveno.xlsx“ a nikdo neví, která platí.
2. Plán upravuje víc lidí a přepisují si změny.
3. Dílna hlásí hotovou práci na papír nebo telefonem a někdo ji do tabulky opisuje večer nebo ráno.
4. Na termín se obchod chodí ptát do dílny, protože tabulce nevěří.
5. Po každé spěšné zakázce trvá přeplánování týdne hodinu a víc.
6. Materiál se hlídá v jiném souboru než plán a o chybějícím dílu se ví až v dílně.
7. Když vedoucí výroby onemocní, nikdo jiný plán neumí udělat.

Obecný pohled na to, kdy tabulky přestávají stačit i mimo výrobu, najdete v článku [kdy Excel nestačí](/blog/kdy-excel-nestaci/).

### Kdy Excel stačí a kdy ne

Prahy v tabulce jsou náš názor ze zkušenosti, ne norma. Berte je jako orientaci.

| Kritérium | Excel stačí | Excel přestává stačit |
|---|---|---|
| Kdo plánuje | jeden člověk | dva a víc lidí, kteří plán mění |
| Počet pracovišť | do zhruba pěti | víc, nebo pracoviště s různými kvalifikacemi lidí |
| Rozpracované zakázky | desítky | stovky operací v týdnu |
| Změny plánu | pár za týden | několik denně |
| Hlášení z dílny | nepotřebujete přesné časy | potřebujete vědět, co je hotové, ještě ten den |
| Materiál | jednoduchý, skladem | kusovníky na zakázku, kooperace, dlouhé lhůty |
| Kdo plán čte | vedoucí výroby | obchod, nákup, dílna a vedení současně |

## Software pro plánování výroby: Excel, modul ERP, APS, MES, nebo aplikace na míru

### Srovnávací tabulka

| Nástroj | Co umí dobře | Kde končí | Pro koho |
|---|---|---|---|
| Excel | kapacitní výpočet, přehled zakázek, rychlé scénáře | jeden uživatel, žádné hlášení z dílny, ruční přepisování | jeden plánovač, pár pracovišť |
| Výrobní modul ERP (MRP) | kusovníky, potřeba materiálu, výrobní příkazy, napojení na sklad a účetnictví | často nekonečná kapacita, hrubé rozvrhování | firma, která už ERP má a potřebuje hlavně materiál |
| APS systém | konečná kapacita, pořadí operací, přeplánování po změně, scénáře | potřebuje přesná data a někoho, kdo je udržuje | výroba s mnoha pracovišti, zakázkami a změnami |
| MES | sběr skutečných dat ze strojů a pracovišť, sledování v reálném čase | sám neplánuje, měří | sériová výroba s drahými stroji |
| Aplikace na míru nad stávajícím systémem | plánovací tabule a hlášení z dílny přesně podle vašeho postupu | potřebuje dodavatele a zadání | zakázková výroba, které krabice nesedí |

### Jaký je rozdíl mezi MRP, APS a MES

Rozdíl mezi MRP a APS v jedné větě: MRP spočítá, co a kdy potřebujete, a předpokládá, že kapacita je. APS hlídá, jestli kapacita opravdu je, a podle toho seřadí operace. MES pak dodá oběma čísla o tom, co se v dílně skutečně stalo.

### Co umí výrobní moduly českých ERP a co POHODA nebo Money neřeší

Systém často už máte. Podle publikace ČSÚ [Využívání informačních a komunikačních technologií v podnikatelském sektoru 2025, kapitola 7 Vybrané druhy softwaru](https://csu.gov.cz/docs/107508/1a6ac52e-394c-a4af-6231-9c073d4aaffd/06200525a07a.pdf) (graf 7.3), používalo v roce 2025 ERP 63 % podniků ve zpracovatelském průmyslu s 10 a více zaměstnanci, mezi malými podniky v tomto odvětví polovina. Nejdřív proto zjistěte, co z plánování umí ten váš. Stav jsme ověřili na stránkách výrobců k 2026-12-26.

- **POHODA.** Agenda Výroba podle [příručky Stormware](https://www.stormware.cz/prirucka-pohoda-online/Sklady/Vyroba/) slouží k zápisu výrobních listů: vydá materiál ze skladu a naskladní hotový výrobek. Výrobní list jde vytvořit z výrobních požadavků nebo přijatých objednávek. Podle [srovnání variant](https://www.stormware.cz/pohoda/varianty/) je výroba od varianty Jazz, editace výrobního listu jen v řadě E1. Kapacity pracovišť, operace ani rozvrh příručka nepopisuje. POHODA tedy pokryje materiál a sklad, plánování kapacit ne.
- **Money.** Money S3 podle [návodu výrobce](https://money.cz/navod/vzorovy-priklad-vyrobka/) eviduje výrobu skladovým dokladem Výroba: vyskladní komponenty a naskladní hotový výrobek. Z kusovníku ukáže, kolik výrobků jde sestavit a které komponenty chybí. Kapacity ani operace návod nepopisuje. U [Money ERP](https://money.cz/erp/) jsme plánování výroby na stránce produktu nenašli, rozsah proto ověřte u výrobce pro svou variantu.
- **ABRA.** [ABRA Gen](https://www.abra.eu/en/erp-system-abra-gen/efficient-manufacturing-and-assembly/) podle výrobce podporuje zakázkovou, kusovou i sériovou výrobu, plánování s omezenou i neomezenou kapacitou, frontu práce pro dílnu a sledování času operací přes terminály. Na [stránce s cenou](https://www.abra.eu/en/erp-system-abra-gen/system-pricing/) ABRA uvádí, že systém je určený pro střední a velké firmy.
- **HELIOS.** U řady Nephrite výrobce [uvádí](https://www.helios.eu/vyroba-nephrite) plánování a kontrolu dostupnosti materiálu a zdrojů, vlastní APS s optimalizací mezioperačních časů a řazení dávek na jednotlivých pracovištích a plánovací tabuli.
- **K2.** Podle [stránky výroby K2](https://k2.cz/vyroba) se plánují kapacitní úkoly podle zdrojů, jejich kalendářů a norem, dopředu i zpětně, s Ganttovým diagramem a hlášením práce od výrobních dělníků.

Pro menší firmu z toho plyne jednoduché pravidlo: POHODA i Money S3 výrobu evidují, ale kapacity neplánují. Větší systémy plánovat umí, za cenu většího a dražšího zavedení. Jak se jednotlivé programy liší v dalších věcech, rozebíráme ve [srovnání POHODA, Money a ABRA](/blog/pohoda-money-abra-srovnani/), obecně o výběru v článku [ERP pro malou firmu](/blog/erp-pro-malou-firmu/).

### Kdy dává smysl APS systém

APS se vyplatí, když platí většina z tohohle:

- Máte desítky pracovišť nebo stovky operací týdně.
- Úzké místo se stěhuje a přestavby jsou drahé.
- Plán se mění několikrát denně a přeplánovat ho ručně nestihnete.
- Máte spolehlivé postupy a časy, ideálně ze sběru dat v dílně.
- Máte člověka, který bude systém denně používat a data udržovat.

Pokud vám chybí poslední dva body, APS vám dá krásný Gantt, kterému nikdo v dílně nebude věřit.

### Mezistupeň: plánovací tabule nad daty z účetního systému

Mezi Excelem a APS je místo, o kterém dodavatelé velkých systémů nemluví. Zakázky, sklad a fakturace zůstanou v účetním programu, který máte. Nad nimi vznikne plánovací tabule: zakázky po pracovištích a týdnech, vytížení, chybějící materiál a hlášení hotové práce z telefonu. Plánovač zakázky přesouvá, systém přepočítá vytížení a termíny a obchod vidí totéž co dílna.

Pro menší zakázkovou výrobu to často stačí na roky. Nemusíte měnit účetnictví, nemusíte kupovat licence pro celou dílnu a plán sedí na vaše pracoviště. Tohle stavíme jako [aplikaci na míru](/aplikace-na-miru/) nebo jako část [ERP na míru](/erp/). Jak to vypadá pro výrobní firmy celkově, od zakázky po fakturu, popisujeme na stránce [software pro výrobní firmy](/pro-vyrobni-firmy/).

## Zpětná vazba z dílny a pravidla, bez kterých plán nevydrží týden

### Odvádění operací v telefonu nebo čtečkou

Bez zpětné vazby nevíte, jestli plán platí. Dílna potřebuje hlásit, co je hotové, ideálně u pracoviště a hned. U menší výroby k tomu nejsou potřeba čidla na strojích. Pracovník načte zakázku z kódu na průvodce nebo vybere v telefonu, zapíše operaci a počet kusů. Čas začátku a konce se zapíše sám.

Zápis musí být rychlejší než papír. Když má pracovník vyplnit deset polí, vrátí se k lístku do týdne.

:::tip Z praxe
Ve vlastní firmě PackLabs (balení a kompletace potravin) používáme od listopadu 2026 provozní aplikaci, ve které lidé zapisují docházku a hotovou práci z telefonu, s průvodcem po jednom kroku. Ve stejné aplikaci jsou směny a kontroly. Jde o naši vlastní firmu, ne o klientský projekt. Lidé předem vědí, co se eviduje a kdo to vidí.
:::

### Plán vs. skutečnost

Jakmile dílna hlásí hotovou práci, vidíte každý den, které operace jsou hotové a které ve skluzu. Skluz na úzkém místě řešte hned, na pracovišti s rezervou se často dožene sám.

### Jak z odvedených časů opravovat normy

Ze skutečných časů se po pár týdnech dá spočítat, jak moc se norma liší od reality: **plnění normy = normovaný čas odvedené práce ÷ skutečně odpracovaný čas × 100 %**. Pokud frézka u jednoho typu dílu dlouhodobě plní normu na 75 %, plánujte s delším časem, nebo zjistěte proč. Opravené normy pak zpřesní celý výrobní plán. Tohle je také zdroj faktoru využitelnosti ze sekce o kapacitě.

### Zamrzlé pásmo

Zamrzlé pásmo je období nejblíž dnešku, ve kterém se plán už nemění. Třeba nejbližší dva pracovní dny. Dílna v nich má připravený materiál, přípravky a lidi a každá změna znamená přestavbu a zmatek. Spěšná zakázka jde do plánu nejdřív za zamrzlým pásmem, výjimku schvaluje jeden konkrétní člověk. Délku pásma si nastavte podle toho, jak dlouho trvá příprava zakázky.

### Kdo smí měnit priority

Jeden člověk. Typicky vedoucí výroby nebo plánovač. Obchodník, který zavolá mistrovi „udělej mi to dřív“, plán rozbíjí, i když to myslí dobře. Ostatní mohou změnu navrhnout, rozhoduje ten jeden a ví, co se tím posune.

### Jak obchod slibuje termíny

Obchod slibuje termín z plánu. Stačí jednoduché pravidlo: obchodník vidí volnou kapacitu úzkého místa po týdnech a termín slíbí do prvního týdne, kde je místo, plus průběžnou dobu ostatních operací. U zakázky, která potřebuje materiál s dlouhou lhůtou, se k tomu přičte lhůta dodavatele. Když volná kapacita není vidět, obchodník se zeptá plánovače, ne mistra.

### Ranní porada nad plánem

Patnáct minut vestoje u plánu: co se včera nestihlo, co dnes chybí a co se změnilo v zakázkách. Výstupem je rozhodnutí a kdo co udělá. Když porada pravidelně trvá hodinu, plán je špatně, ne porada.

## Co v plánování dnes zvládne AI

### Odhad časů a návrh pořadí

AI pomůže tam, kde máte historii. Z odvedených časů podobných zakázek odhadne čas nové zakázky, což se hodí hlavně u kusové výroby, kde postup vzniká pokaždé znovu. Umí také navrhnout pořadí zakázek na úzkém místě podle termínů a přestaveb. Návrh ale schvaluje plánovač, protože ví věci, které v datech nejsou: že zákazník Z3 je důležitější, než vypadá, nebo že svářeč v pátek odchází dřív.

### Hlídání skluzu a upozornění

Tady je dnes užitek největší a nejméně se o něm mluví. Ranní přehled, které zakázky jsou ve skluzu, kterým chybí materiál, kde se rozchází plán a skutečnost a co ohrožuje termín zákazníkovi. Nikdo to nemusí ručně skládat z tabulek. Jak takové přehledy pro vedení vypadají, ukazujeme v článku [manažerský reporting bez Excelu](/blog/manazersky-reporting-bez-excelu/).

### Co AI nevyřeší

- **Špatná data.** Když normy neodpovídají realitě a dílna nehlásí hotovou práci, AI dá přesvědčivě vypadající, ale špatnou odpověď.
- **Chybějící pravidla.** Kdo smí měnit priority a jak dlouhé je zamrzlé pásmo, musí rozhodnout firma.
- **Odpovědnost.** Za termín slíbený zákazníkovi ručí člověk.

Nabídky „AI naplánuje výrobu sama“ berte s rezervou. Bez dat z dílny a bez pravidel je to marketing.

## Kolik stojí program na plánování výroby a jak dlouho trvá zavedení

### Z čeho se cena skládá

- **Licence nebo předplatné.** Za uživatele, za pracoviště nebo za firmu. U zahraničních cloudových nástrojů bývá veřejný ceník. Například MRPeasy má podle [svého ceníku](https://www.mrpeasy.com/pricing/) k 2026-12-26 při měsíční platbě tarify Starter za 49 USD, Professional za 69 USD, Enterprise za 99 USD a Unlimited za 149 USD na uživatele měsíčně (Unlimited od dvou uživatelů). Ceník neuvádí, zda je v ceně daň, počítejte proto s cenou bez DPH. Zpětné plánování a hlavní výrobní plán (MPS) jsou podle ceníku až v tarifu Enterprise. Velké české systémy a APS veřejný ceník obvykle nemají a cenu stanoví nabídkou.
- **Zavedení.** Nastavení, převod dat, zaškolení, obvykle od výrobce nebo jeho partnera. Ptejte se na ně zvlášť a zjistěte, co z toho je v ceně licence. Například ABRA u ABRA Gen [uvádí](https://www.abra.eu/en/erp-system-abra-gen/system-pricing/), že cena závisí na počtu uživatelů a složitosti celého řešení.
- **Data.** Kusovníky, postupy, normy a kalendáře. Tuhle práci platíte vždy, buď dodavateli, nebo vlastním lidem.
- **Úpravy a provoz.** Co systém neumí sám, plus podpora a aktualizace.

Jak se liší rozpočet krabicového systému a systému na míru, rozebíráme v článku [kolik stojí ERP na míru](/blog/kolik-stoji-erp-na-miru/).

### Co musí udělat firma sama

Nejvíc času při zavedení zaberou data a pravidla. Za vás to neudělá žádný dodavatel:

- rozhodnout, kdo plánuje a kdo smí měnit priority,
- dát dohromady kusovníky a postupy aspoň pro hlavní výrobky,
- odhadnout časy operací a začít sbírat skutečné,
- naučit dílnu hlásit hotovou práci,
- vyčlenit člověka, který bude systém denně používat.

Než začnete vybírat software, vyplatí se projít, z čeho dnes plán vzniká a kde se rozpadá. Takovou prohlídku děláme v rámci [analýzy procesů](/analyza-procesu/).

### Jak dlouho zavedení trvá

Délku určují hlavně tři věci: pro kolik výrobků máte hotový kusovník a postup, jak rychle dílna začne hlásit práci a kolik úprav systém potřebuje. Obecné číslo, které by platilo pro každou dílnu, proto neuvádíme. Chtějte v nabídce termín první etapy a plán dalších etap až po ní.

### Postup po etapách od jednoho pracoviště

1. **Úzké místo.** Plán a hlášení hotové práce jen na jednom pracovišti, které drží celou dílnu.
2. **Zakázky a materiál.** Přehled zakázek s termíny a kontrola materiálu před uvolněním do výroby.
3. **Ostatní pracoviště.** Hrubý plán po dnech a hlášení práce všude.
4. **Obchod.** Volná kapacita viditelná pro obchod, aby slibovat termín šlo z plánu.
5. **Přehledy.** Ranní přehled skluzů a čísla pro vedení.

Každá etapa se používá dřív, než začne další. Podobně stavíme po etapách i plán montáží a výjezdů, jak popisujeme v článku [plánování montáží](/blog/planovani-montazi/).

### Čísla, podle kterých poznáte, že plán funguje

| Ukazatel | Jak ho spočítat | Co říká |
|---|---|---|
| Plnění termínů | zakázky dodané včas ÷ všechny dodané zakázky × 100 % | jestli plán drží slib zákazníkům |
| Plnění plánu | operace hotové v plánovaném dni ÷ naplánované operace × 100 % | jestli dílna jede podle plánu |
| Průběžná doba | datum dokončení − datum uvolnění do výroby | jak dlouho zakázka leží v dílně |
| Rozpracovaná výroba | počet zakázek nebo hodin uvolněných, ale nedokončených | jestli do dílny nepouštíte víc, než zvládne |
| Vytížení úzkého místa | odpracované hodiny ÷ dostupná kapacita × 100 % | jestli úzké místo neztrácí čas |

Sledujte je týdně. Plnění termínů je číslo pro vedení a obchod, plnění plánu a rozpracovanost jsou čísla pro vedoucího výroby.

## Co s tím udělat jako první

Tohle zvládnete sami za dva týdny, bez dodavatele a bez nového softwaru:

:::kroky
1. Sepište pracoviště a ke každému spočítejte dostupnou kapacitu na týden podle výpočtu výše. Faktor zatím odhadněte s vedoucím výroby.
2. Vezměte zakázky na příští dva týdny a spočítejte potřebné hodiny na každém pracovišti, včetně přestaveb.
3. Najděte pracoviště s nejvyšším vytížením a ověřte v dílně, jestli se před ním opravdu hromadí práce.
4. Dva týdny si na tomto pracovišti zapisujte skutečné časy operací a porovnejte je s odhadem.
5. Sepište, kdo dnes mění priority a jak obchod slibuje termíny. Dohodněte jednoho člověka, který o pořadí rozhoduje.
6. Projděte sedm signálů z části o Excelu a spočítejte, kolik jich u vás platí.
:::

S těmihle čísly víte, kde je vaše úzké místo, jak moc se mýlí odhady a jestli vám stačí lépe postavená tabulka. Vezměte si je i na první telefonát s námi. Podle nich spolu projdeme, z čeho dnes plán vzniká, kde se rozpadá a co stačí doplnit k systému, který už máte. Jak postupujeme u výroby, popisujeme na stránce [pro výrobní firmy](/pro-vyrobni-firmy/).

## Časté otázky

### Kolik stojí software pro plánování výroby a jak dlouho trvá zavedení?

Cena se skládá z licence nebo předplatného, zavedení, přípravy dat a úprav. Zahraniční cloudové nástroje mají veřejný ceník, například [MRPeasy](https://www.mrpeasy.com/pricing/) 49 až 149 USD na uživatele měsíčně (k 2026-12-26, při měsíční platbě, počítejte s cenou bez DPH). Velké české systémy a APS cenu stanovují nabídkou. Délku zavedení určuje hlavně stav dat: kusovníky, postupy a časy operací. Proto se vyplatí začít jedním pracovištěm a rozšiřovat po etapách.

### Jaký je rozdíl mezi plánováním a rozvrhováním výroby?

Plánování řeší týdny a měsíce: které zakázky se do období vejdou, jestli stačí kapacita a kdy objednat materiál. Rozvrhování řeší hodiny a dny: v jakém pořadí půjdou zakázky na konkrétní stroj, kdo na něm bude dělat a kdy se přestavuje. Plán říká, co stihnout tento týden, rozvrh říká, co dělat v úterý ráno.

### Dá se výroba plánovat v Excelu a kdy už Excel nestačí?

Ano. Excel stačí, když plán dělá jeden člověk, pracovišť je zhruba do pěti a plán se mění jen párkrát za týden. Přestává stačit, když do souboru zapisuje víc lidí, hlášení z dílny se do něj opisuje, obchod se na termíny ptá v dílně a přeplánování po spěšné zakázce trvá hodinu a víc.

### Na jaké vytížení a v jakém horizontu výrobu plánovat?

Úzké místo nikdy neplánujte na sto procent. Rezervu si spočítejte z historie: kolik hodin týdně v posledních dvou měsících spotřebovaly spěšné zakázky, poruchy a předělávky. Horizont volte podle průběžné doby zakázek a dodacích lhůt materiálu. Typicky střednědobý plán po týdnech na několik týdnů dopředu a podrobný rozvrh na nejbližší dny.

### Jak plánovat zakázkovou výrobu, když se termíny a priority mění každý den?

Zaveďte zamrzlé pásmo, ve kterém se plán nemění, třeba nejbližší dva dny. O prioritách ať rozhoduje jeden člověk, ne každý, kdo zavolá do dílny. Úzké místo plánujte podrobně a na konečnou kapacitu, ostatní hruběji. Obchod ať slibuje termíny z volné kapacity úzkého místa, ne z hlavy.

### Jak najít úzké místo ve výrobě?

Spočítejte vytížení každého pracoviště jako potřebnou kapacitu zakázek děleno dostupnou kapacitou. Pracoviště s nejvyšším vytížením je kandidát na úzké místo. Ověřte to v dílně: před úzkým místem se hromadí rozpracované díly a za ním je prázdno. Podívejte se i do historie, kde zakázky nejčastěji nabraly skluz. Úzké místo se může mezi týdny stěhovat podle skladby zakázek.

### Jaký je rozdíl mezi MRP, APS a MES?

MRP spočítá z kusovníku, co a kdy je potřeba vyrobit a nakoupit, a předpokládá, že kapacita pracovišť je. APS hlídá skutečnou kapacitu pracovišť a podle ní seřadí operace, takže termíny jsou pravdivější. MES sám neplánuje, ale sbírá z dílny data o tom, co se skutečně vyrobilo a jak dlouho to trvalo.

### Umí plánovat výrobu POHODA nebo Money S3?

Výrobu evidují, kapacity neplánují. POHODA má podle [příručky Stormware](https://www.stormware.cz/prirucka-pohoda-online/Sklady/Vyroba/) agendu Výroba, která vydá materiál ze skladu a naskladní hotový výrobek. Money S3 podle [návodu výrobce](https://money.cz/navod/vzorovy-priklad-vyrobka/) eviduje výrobu skladovým dokladem a z kusovníku ukáže chybějící komponenty. Kapacity pracovišť, operace ani rozvrh tyto podklady nepopisují (ověřeno k 2026-12-26). Plánování kapacit se proto řeší v Excelu, plánovací tabulí nad daty účetního programu, nebo ve větším ERP.

Zaujalo vás, jak plánovat výrobu nad systémem, který už máte? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.
